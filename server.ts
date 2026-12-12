import { registerBillingWebhooks } from './server/billing/registration';
import { discoverBillingCatalog } from './server/billing/discovery';
import 'dotenv/config';
import { installBillingRoutes } from './server/billing/routes';
import { billingService, startBillingWorker } from './server/billing/runtime';
import { requestUser } from './server/admin';
import { installAccountRoutes, reserveAiMessage, accountEntitlement } from './server/entitlements';
import { installStudyRoutes } from './server/study';
import { curriculumContext, TUTOR_SYSTEM } from './server/tutor';
import { adminConfigured } from './server/admin';
import { localSummary } from './src/utils/localSummary';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// In-memory cache for AI responses to save cost and avoid duplicate API calls
const aiCache = new Map<string, any>();

function getCacheKey(prefix: string, data: any): string {
  return `${prefix}:${JSON.stringify(data)}`;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  let billingWebhookEvents = 0;

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use((_req, res, next) => { res.set('X-Content-Type-Options','nosniff'); res.set('Referrer-Policy','no-referrer'); res.set('X-Frame-Options','DENY'); next(); });
  try { await discoverBillingCatalog(); }
  catch {
    if (process.env.PAYMENTS_MODE === 'live') throw new Error('BILLING_CATALOG_UNAVAILABLE');
    console.error('Billing catalog unavailable; checkout remains disabled');
  }
  billingService(); // Fail closed before listening if live configuration is incomplete.
  app.use((req,res,next) => req.path === '/api/billing/gumroad/webhook' ? next() : express.json({limit:'10mb'})(req,res,next));
  installBillingRoutes(app, billingService, requestUser);
  // Diagnostic endpoint only: never grants entitlements or processes payments.
  app.get('/api/gumroad/ping-test', (_req, res) => res.json({ mode: 'diagnostic', paymentsEnabled: false }));
  app.post('/api/gumroad/ping-test', express.urlencoded({ extended: false, limit: '32kb' }), (_req, res) => {
    res.status(200).json({ received: true, mode: 'diagnostic', paymentsEnabled: false });
  });


  // Initialize Gemini AI client server-side
  const AI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || 'not-configured',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  installStudyRoutes(app);
  app.use('/api/account',(_req,res,next)=>{res.set('Cache-Control','no-store');next();});
  installAccountRoutes(app);
  app.use(['/api/gemini/explain-question','/api/gemini/summarize'], async (req,res,next) => {
    try {
      const user=await requestUser(req); const entitlement=await accountEntitlement(user.uid);
      if (!['active','trial'].includes(entitlement.status) || Date.parse(entitlement.expiresAt)<=Date.now())
        return res.status(403).json({error:'انتهت الفترة المتاحة. راجع اشتراكك.'});
      next();
    } catch { res.status(401).json({error:'سجّل الدخول للتحقق من اشتراكك.'}); }
  });
  const rateMap = new Map<string, { count: number; until: number }>();
  app.use('/api/ai-tutor', (req, res, next) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    if (rateMap.size > 10000) rateMap.clear();
    const state = rateMap.get(key);
    if (!state || state.until < now) {
      rateMap.set(key, { count: 1, until: now + 60000 });
      return next();
    }
    if (state.count++ >= 12)
      return res
        .status(429)
        .json({ error: 'طلبات كثيرة. انتظر دقيقة ثم حاول مجدداً.' });
    next();
  });
  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      model: AI_MODEL,
      cloudStreakReady: adminConfigured,
      billingConfigured: Boolean(billingService()?.config.configured),
      billingWebhookEvents,
      time: new Date().toISOString(),
    });
  });

  app.post(['/api/gemini/ask-tutor', '/api/ai-tutor'], async (req, res) => {
    const { question, subject, lesson, history, preferences } = req.body || {};
    if (
      typeof question !== 'string' ||
      !question.trim() ||
      question.length > 8000
    )
      return res
        .status(400)
        .json({ error: 'اكتب سؤالاً واضحاً لا يتجاوز 8000 حرف.' });
    if (
      !process.env.GEMINI_API_KEY ||
      process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY'
    )
      return res
        .status(503)
        .json({
          error:
            'المعلم الذكي غير متصل حالياً. يلزم إعداد مفتاح الخدمة على الخادم؛ يمكنك متابعة ملخصات الدروس والأسئلة.',
        });
    const safeHistory = Array.isArray(history)
      ? history
          .slice(-12)
          .filter(
            (m) =>
              m &&
              ['user', 'model'].includes(m.role) &&
              typeof m.text === 'string',
          )
          .map((m) => ({
            role: m.role,
            parts: [{ text: m.text.slice(0, 8000) }],
          }))
      : [];
    const context = curriculumContext(subject, lesson, question);
    let reservation: Awaited<ReturnType<typeof reserveAiMessage>>;
    try {
      reservation = await reserveAiMessage(req);
    } catch (e: any) {
      const code =
        e.message === 'AI_LIMIT'
          ? 429
          : e.message === 'SUBSCRIPTION_EXPIRED'
            ? 403
            : 401;
      return res
        .status(code)
        .json({
          error:
            code === 429
              ? 'استخدمت رصيد رسائلك المتاح لهذه الفترة.'
              : code === 403
                ? 'انتهت الفترة المتاحة لحسابك. راجع خطتك.'
                : 'سجّل الدخول لاستخدام المعلم الذكي.',
        });
    }
    try {
      const response = await ai.models.generateContent({
        model: AI_MODEL,
        contents: [
          ...safeHistory,
          {
            role: 'user',
            parts: [
              {
                text: `سياق مرجعي للدرس:\n${context || 'لم يُحدد درس. استوضح عند الحاجة.'}\n\nسؤال الطالب: ${question}`,
              },
            ],
          },
        ],
        config: {
          systemInstruction: TUTOR_SYSTEM + '\n' +
            (preferences?.style === 'formal' ? 'اكتب بالفصحى المبسطة.' : 'تحدث بود وبلهجة سعودية خفيفة. يمكنك السوالف العامة والرد الطبيعي، واربط بالتعلم عند الحاجة فقط.') +
            '\n' + (preferences?.detail === 'brief' ? 'اجعل الإجابة مختصرة.' : preferences?.detail === 'detailed' ? 'فصّل الشرح مع أمثلة واضحة.' : 'وازن بين الاختصار والتوضيح.'),
          temperature: 0.35,
          maxOutputTokens: 4096,
          httpOptions: { timeout: 45000 },
        },
      });
      if (!response.text?.trim()) throw new Error('empty');
      res.json({
        reply: response.text,
        answer: response.text,
        source: AI_MODEL,
      });
    } catch (error) {
      await reservation.release().catch(() => {});
      console.error('Tutor request failed');
      res
        .status(502)
        .json({
          error:
            'تعذر الوصول للمعلم الآن. أعد المحاولة؛ لم تُنشأ إجابة بديلة محفوظة.',
        });
    }
  });

  // API Route: AI Explain Question (Explain & Explain Simpler)
  app.post('/api/gemini/explain-question', async (req, res) => {
    try {
      const {
        questionText,
        options,
        correctAnswer,
        userAnswer,
        subject,
        mode,
      } = req.body;
      const isSimpler = mode === 'simpler';

      const cacheKey = getCacheKey('explain-q', {
        questionText,
        correctAnswer,
        isSimpler,
      });
      if (aiCache.has(cacheKey)) {
        return res.json(aiCache.get(cacheKey));
      }

      if (!process.env.GEMINI_API_KEY)
        return res
          .status(503)
          .json({
            error: 'الشرح الذكي غير متاح حالياً. راجع شرح السؤال الأصلي.',
          });

      const prompt = `أنت معلم ثانوي سعودي تشرح لطالب في الصف الأول ثانوي سبب صحة إجابة سؤال اختباري أخطأ فيه.
السؤال: "${questionText}"
الخيارات: ${JSON.stringify(options || [])}
الإجابة الصحيحة: "${correctAnswer}"
إجابة الطالب غير الصحيحة: "${userAnswer || 'لم يُحدد'}"
المادة: "${subject || 'أول ثانوي'}"
النمط المطلوب: ${isSimpler ? 'اشرح بطريقة مبسطة جداً وبالعامية المهذبة أو بمثال واقعي بسيط جداً' : 'اشرح بطريقة تعليمية أكاديمية واضحة وبنقاط مرتبة'}

اكتب شرحاً مشجعاً يزيل الالتباس لدى الطالب ويجعله لا يكرر هذا الخطأ.`;

      try {
        const response = await ai.models.generateContent({
          model: AI_MODEL,
          contents: prompt,
          config: {
            systemInstruction: TUTOR_SYSTEM,
            httpOptions: { timeout: 45000 },
            maxOutputTokens: 2048,
          },
        });

        const explanation =
          response?.text ||
          `الإجابة الصحيحة هي (${correctAnswer}). تذكر تطبيق القوانين والمفاهيم المقررة في الدرس.`;
        const result = { explanation };
        aiCache.set(cacheKey, result);
        return res.json(result);
      } catch (geminiError: any) {
        return res
          .status(502)
          .json({
            error: 'تعذر إنشاء شرح إضافي الآن. راجع الشرح الأصلي للسؤال.',
          });
      }
    } catch (error: any) {
      res.status(500).json({ error: 'حدث خطأ أثناء إعداد الشرح' });
    }
  });

  // API Route: AI Structured Summarizer with 3 Levels
  app.post('/api/gemini/summarize', async (req, res) => {
    try {
      const { text, targetLength, subject, lesson } = req.body;
      if (!text || text.trim().length === 0) {
        return res
          .status(400)
          .json({ error: 'الرجاء إدخال أو لصق نص للمذاكرة للبدء بالتلخيص.' });
      }

      const level = targetLength || 'medium'; // short | medium | detailed
      const cacheKey = getCacheKey('summarize', { text, level, lesson });
      if (aiCache.has(cacheKey)) {
        return res.json(aiCache.get(cacheKey));
      }

      let levelDesc = 'متوسط: أهم معلومات الدرس مع الشرح الواضح.';
      if (level === 'short')
        levelDesc =
          'مختصر جداً: ملخص سريع من نقاط محددة للمراجعة السريعة قبل الاختبار.';
      if (level === 'detailed')
        levelDesc =
          'مفصل: شرح عميق وشامل ومنظم لكافة المفاهيم والأمثلة والقوانين.';

      const prompt = `أنت معلم ومختص تلخيص أكاديمي لمنهج الصف الأول الثانوي بالسعودية.
قم بتلخيص المحتوى التالي بمستوى: ${levelDesc}

المحتوى:
"""
${text}
"""

المطلوب إخراجه كـ JSON منظم يحتوي على:
1. summary: ملخص منظم بتنسيق Markdown يشمل الأقسام: الفكرة الأساسية، أهم النقاط، التعاريف المهمة، القوانين إن وجدت، الأشياء التي يجب حفظها، أخطاء شائعة، مراجعة سريعة.
2. keyPoints: مصفوفة من أهم النقاط.
3. terms: مصفوفة بالمصطلحات وتعريفاتها.
4. generatedFlashcards: بطاقات استذكار تفاعلية (سؤال وجواب).
5. generatedQuiz: 3 أسئلة اختيار من متعدد مع الإجابة الصحيحة والشرح.`;

      if (!process.env.GEMINI_API_KEY) {
        return res.json(localSummary(text, level));
      }

      try {
        const response = await ai.models.generateContent({
          model: AI_MODEL,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                terms: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      term: { type: Type.STRING },
                      definition: { type: Type.STRING },
                    },
                    required: ['term', 'definition'],
                  },
                },
                generatedFlashcards: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      question: { type: Type.STRING },
                      answer: { type: Type.STRING },
                    },
                    required: ['id', 'question', 'answer'],
                  },
                },
                generatedQuiz: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      question: { type: Type.STRING },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      correctAnswerIndex: { type: Type.INTEGER },
                      explanation: { type: Type.STRING },
                    },
                    required: [
                      'id',
                      'question',
                      'options',
                      'correctAnswerIndex',
                      'explanation',
                    ],
                  },
                },
              },
              required: ['summary', 'keyPoints', 'terms'],
            },
          },
        });

        const parsed = JSON.parse(response.text || '{}');
        aiCache.set(cacheKey, parsed);
        res.json(parsed);
      } catch (geminiError: any) {
        console.warn('Summarize fallback triggered');
        res.json(localSummary(text, level));
      }
    } catch (error: any) {
      console.error('Summarize request failed');
      res
        .status(500)
        .json({ error: error?.message || 'حدث خطأ أثناء معالجة النص' });
    }
  });

  // Never activate paid access from a browser-provided amount or a failed request.
  app.post('/api/subscription/verify-payment', (_req, res) =>
    res
      .status(409)
      .json({ error: 'لا يمكن تفعيل الاشتراك دون تأكيد دفع موثق من البوابة.' }),
  );
  app.use('/api', (_req,res) => { res.status(404).json({error:'API_NOT_FOUND'}); });
  app.use((err: any, _req: any, res: any, _next: any) => { res.status(err.status === 413 ? 413 : 400).json({error:'INVALID_REQUEST'}); });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { dotfiles:'deny', index:false }));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  startBillingWorker();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    const billing = billingService();
    if (process.env.GUMROAD_AUTO_REGISTER_WEBHOOKS === 'true' && billing?.config.configured) {
      void registerBillingWebhooks(billing, process.env.APP_BASE_URL || '').then(result => {
        billingWebhookEvents = result.events; console.log('Gumroad webhook subscriptions ready');
      }).catch(() => console.error('Gumroad webhook registration requires attention'));
    }
  });
}

startServer();
