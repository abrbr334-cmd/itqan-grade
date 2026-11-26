import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Plus,
  Sparkles,
  ArrowUpLeft,
  Loader2,
  BookOpen,
  Copy,
  Check,
  Settings2,
  Trash2,
  MessageSquare,
} from 'lucide-react';
import { StudyText } from './StudyText';
import { BrandMark } from './Brand';
import { useAuth } from '../context/AuthContext';
import { auth } from '../lib/firebase';
interface Props {
  isOpen: boolean;
  onClose: () => void;
  contextSubject?: string;
  contextLesson?: string;
}
type Conversation = { id: string; title: string; messages: Message[]; subject?: string; lesson?: string };
type Message = { role: 'user' | 'model'; text: string; error?: boolean };
export function AiTutorModal({
  isOpen,
  onClose,
  contextSubject,
  contextLesson,
}: Props) {
  const { firebaseUser } = useAuth();
  const storageKey = 'itqan_tutor_v3_' + (firebaseUser?.uid || 'guest');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string>(() => crypto.randomUUID());
  const [ready, setReady] = useState(false);
  const [loadedKey, setLoadedKey] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [style, setStyle] = useState('friendly');
  const [detail, setDetail] = useState('balanced');
  const [saveNotice, setSaveNotice] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(-1);
  const bottom = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [subject, setSubject] = useState(contextSubject);
  const [lesson, setLesson] = useState(contextLesson);
  useEffect(() => {
    abort.current?.abort();
    setLoading(false);
    setReady(false);
    setMessages([]);
    setConversations([]);
    setActiveId(crypto.randomUUID());
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
      const chats: Conversation[] = Array.isArray(stored.chats) ? stored.chats.filter((c: any) => typeof c.id === 'string' && typeof c.title === 'string' && Array.isArray(c.messages)).slice(0, 30).map((c: Conversation) => ({...c, messages: c.messages.filter(m => m && ['user', 'model'].includes(m.role) && typeof m.text === 'string').slice(-100)})) : [];
      setConversations(chats);
      if (stored.style === 'formal' || stored.style === 'friendly') setStyle(stored.style);
      if (['brief', 'balanced', 'detailed'].includes(stored.detail)) setDetail(stored.detail);
    } catch { setSaveNotice('تعذر قراءة السجل المحفوظ على هذا الجهاز.'); }
    setLoadedKey(storageKey);
    setReady(true);
  }, [storageKey]);
  useEffect(() => {
    if (!ready || loadedKey !== storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ chats: conversations, style, detail }));
      setSaveNotice('');
    } catch { setSaveNotice('تعذر الحفظ على الجهاز. قد تكون المساحة ممتلئة.'); }
  }, [conversations, style, detail, ready, storageKey, loadedKey]);
  useEffect(() => {
    if (!ready || loadedKey !== storageKey || !messages.length) return;
    setConversations(previous => [{ id: activeId, title: messages.find(m => m.role === 'user')?.text.slice(0, 45) || 'محادثة جديدة', messages: messages.slice(-100), subject, lesson }, ...previous.filter(c => c.id !== activeId)].slice(0, 30));
  }, [messages, activeId, ready, subject, lesson, loadedKey, storageKey]);
  useEffect(() => {
    abort.current?.abort();
    setLoading(false);
    setMessages([]);
    setActiveId(crypto.randomUUID());
    setSubject(contextSubject);
    setLesson(contextLesson);
  }, [contextSubject, contextLesson]);
  function newChat() {
    abort.current?.abort();
    setLoading(false);
    setMessages([]);
    setActiveId(crypto.randomUUID());
    setSubject(contextSubject);
    setLesson(contextLesson);
  }
  useEffect(() => {
    if (isOpen) bottom.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);
  useEffect(() => () => abort.current?.abort(), []);
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);
  async function send(value = input, retryIndex?: number) {
    const question = value.trim();
    if (!question || loading) return;
    setInput('');
    const base = retryIndex === undefined ? messages : messages.slice(0, retryIndex - 1);
    const history = base.filter((m) => !m.error);
    setMessages([...base, { role: 'user', text: question }]);
    setLoading(true);
    const controller = new AbortController();
    abort.current = controller;
    try {
      const token = await auth.currentUser?.getIdToken();
      const r = await fetch('/api/ai-tutor', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          question,
          subject,
          lesson,
          preferences: { style, detail },
          history: history.slice(-12),
        }),
      });
      const d = await r.json().catch(() => null);
      if (!d) throw new Error('خدمة المعلم الذكي غير متصلة بهذه النسخة من إتقان حالياً.');
      if (!r.ok) throw new Error(typeof d.error === 'string' ? d.error : 'تعذر إكمال الإجابة.');
      if (typeof d.reply !== 'string' || !d.reply.trim()) {
        throw new Error('لم تصل إجابة من المعلم. حاول مرة ثانية.');
      }
      if (!controller.signal.aborted) setMessages((prev) => [...prev, { role: 'model', text: d.reply }]);
    } catch (e: any) {
      if (e.name !== 'AbortError' && !controller.signal.aborted)
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            text: e.message || 'تعذر الاتصال. حاول مجدداً.',
            error: true,
          },
        ]);
    } finally {
      if (abort.current === controller) setLoading(false);
    }
  }
  if (!isOpen) return null;
  const prompts = contextLesson
    ? [
        'اشرح الفكرة الأساسية بمثال',
        'اختبرني بسؤال واحد بدون الحل',
        'ساعدني أفهم أصعب نقطة في هذا الدرس',
      ]
    : [
        'اشرح لي الفرق بين التخمين والبرهان',
        'كيف أحوّل من البايت إلى البت؟',
        'ساعدني أراجع درسي خطوة بخطوة',
      ];
  return (
    <div
      className="tutor-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="معلم إتقان"
    >
      <div className="tutor-shell">
        <aside className="tutor-sidebar">
          <BrandMark />
          <h2>نفهمها معاً.</h2>
          <p>
            مساحة لسؤالك،
            <br />
            ومحاولة جديدة للفهم.
          </p>
          <button
            onClick={newChat}
          >
            <Plus size={16} />
            محادثة جديدة
          </button>
          <div className="tutor-history" aria-label="محادثاتك المحفوظة">
            <small>محادثاتك السابقة</small>
            {conversations.map(chat => <div key={chat.id} className={chat.id === activeId ? 'selected' : ''}>
              <button onClick={() => { abort.current?.abort(); setLoading(false); setActiveId(chat.id); setMessages(chat.messages); setSubject(chat.subject); setLesson(chat.lesson); }}><MessageSquare size={14}/><span>{chat.title}</span></button>
              <button aria-label={'حذف محادثة ' + chat.title} onClick={() => { if (chat.id === activeId) newChat(); setConversations(previous => previous.filter(c => c.id !== chat.id)); }}><Trash2 size={13}/></button>
            </div>)}
            {!conversations.length && <p>أول سؤال يبدأ حكاية الفهم.</p>}
          </div>
          <small className="tutor-save-note">آخر 30 محادثة محفوظة على هذا الجهاز لحسابك.</small>
          {saveNotice && <small role="status">{saveNotice}</small>}
          <div className="tutor-context">
            <BookOpen size={17} />
            <span>
              {subject || 'أول ثانوي'}
              <small>{lesson || 'اختر مفهوماً أو ابدأ بسؤال'}</small>
            </span>
          </div>
          <small className="tutor-disclaimer">
            قد يخطئ المعلم. راجع خطوات الحل ومصادر درسك.
          </small>
        </aside>
        <section className="tutor-main">
          <header>
            <div>
              <Sparkles size={17} />
              <strong>معلم إتقان</strong>
              <span>نفهم، ثم نطبّق.</span>
            </div>
            <button aria-label="إعدادات المعلم" aria-expanded={settingsOpen} onClick={() => setSettingsOpen(!settingsOpen)}><Settings2 size={20}/></button>
            <button aria-label="إغلاق المعلم"  onClick={onClose}>
              <X size={21} />
            </button>
          </header>
          {settingsOpen && <div className="tutor-settings">
            <label>أسلوب الحديث<select value={style} onChange={e => setStyle(e.target.value)}><option value="friendly">ودّي وبلهجة سعودية خفيفة</option><option value="formal">عربية فصحى مبسطة</option></select></label>
            <label>تفصيل الإجابة<select value={detail} onChange={e => setDetail(e.target.value)}><option value="brief">مختصر</option><option value="balanced">متوازن</option><option value="detailed">مفصّل مع أمثلة</option></select></label>
            <p>تُحفظ إعداداتك على هذا الجهاز وتُطبّق على الإجابات القادمة.</p>
          </div>}
          <div className="tutor-messages" aria-live="polite">
            {!messages.length && (
              <div className="tutor-welcome">
                <BrandMark />
                <span className="eyebrow">الفكرة أوضح مما تتوقع</span>
                <h2>وش ودّك نفهم اليوم؟</h2>
                <p>
                  {contextLesson
                    ? `معك في درس «${contextLesson}».`
                    : 'اسأل عن فكرة، مسألة، أو خطوة توقفت عندها.'}
                </p>
                <div>
                  {prompts.map((s) => (
                    <button key={s} onClick={() => send(s)}>
                      {s}
                      <ArrowUpLeft size={17} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <article
                key={i}
                className={`tutor-message ${m.role} ${m.error ? 'error' : ''}`}
              >
                <span>{m.role === 'user' ? 'أنت' : 'إتقان'}</span>
                <StudyText text={m.text} />
                {m.role === 'model' && !m.error && (
                  <button
                    className="copy-answer"
                    aria-label="نسخ الإجابة"
                    onClick={() =>
                      navigator.clipboard
                        .writeText(m.text)
                        .then(() => setCopied(i))
                    }
                  >
                    {copied === i ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                )}
                {m.error && (
                  <button
                    onClick={() => {
                      const last = [...messages.slice(0, i)]
                        .reverse()
                        .find((x) => x.role === 'user');
                      if (last) send(last.text, i);
                    }}
                  >
                    إعادة المحاولة
                  </button>
                )}
              </article>
            ))}
            {loading && (
              <div className="tutor-thinking">
                <Loader2 size={17} className="animate-spin" />
                يرتب الشرح على سؤالك...
              </div>
            )}
            <div ref={bottom} />
          </div>
          <form
            className="tutor-composer"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <textarea
              autoFocus
              aria-label="سؤالك للمعلم"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="اكتب سؤالك..."
              rows={2}
              maxLength={8000}
            />
            <button
              disabled={loading || !input.trim()}
              aria-label="إرسال السؤال"
            >
              <Send size={19} />
            </button>
            <small>Enter للإرسال · Shift + Enter لسطر جديد</small>
          </form>
        </section>
      </div>
    </div>
  );
}
