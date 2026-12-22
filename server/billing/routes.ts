import express from 'express';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { BillingService } from './service';
import { EVENTS, type Notice } from './service';
import { BillingError } from './gumroad';
import { billingConfig } from './config';
export function safeEqual(a: string, b: string) {
  const x = Buffer.from(a); const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x,y);
}
export function verifySignature(header: string, body: Buffer, secret: string, now = Date.now()) {
  const fields = Object.fromEntries(header.split(',').map(s => s.trim().split('=')));
  const t = Number(fields.t);
  if (!Number.isInteger(t) || Math.abs(now / 1000 - t) > 300 || !/^[a-f0-9]{64}$/.test(fields.v1 || '')) return false;
  const digest = createHmac('sha256', secret).update(`${t}.`).update(body).digest('hex');
  return safeEqual(digest, fields.v1);
}
export const messages: Record<string, string> = {
  VERIFIED_EMAIL_REQUIRED: 'فعّل بريد حسابك ثم سجّل الدخول مجددًا لإكمال الاشتراك.',
  TESTER_REQUIRED: 'الدفع في مرحلة الاختبار ومتاح لحسابات الاختبار المحددة فقط.',
  BILLING_NOT_CONFIGURED: 'خدمة الدفع غير مهيأة بعد.',
  PAYMENTS_DISABLED: 'الدفع متوقف حاليًا.',
  ALREADY_SUBSCRIBED: 'لديك اشتراك ساري. أدره من إيصال Gumroad قبل شراء اشتراك آخر.',
  UNKNOWN_PLAN: 'الباقة غير معروفة.',
  PLAN_UNAVAILABLE: 'هذه الباقة مقفلة حاليًا.',
  PRODUCT_CONFIGURATION_MISMATCH: 'إعداد الباقة لدى بوابة الدفع يحتاج مراجعة.',
};
const limit = (max: number) => {
  const state = new Map<string, { n: number; until: number }>();
  return (req: any, res: any, next: any) => {
    const now = Date.now(); const id = req.ip || 'unknown';
    if (state.size > 10000) for (const [k,v] of state) if (v.until < now) state.delete(k);
    const s = state.get(id) || {n:0,until:now+60000};
    if (s.until < now) { s.n=0; s.until=now+60000; }
    state.set(id,s);
    if (++s.n > max) return res.status(429).json({error:'طلبات كثيرة. حاول بعد دقيقة.'});
    next();
  };
};
export function installBillingRoutes(app: any, getService: () => BillingService | null,
  userFor: (req: any) => Promise<{uid:string;email?:string;email_verified?:boolean}>) {
  app.use(['/api/billing', '/api/subscription/checkout', '/api/account/orders'], (_req: any,res: any,next: any) => {
    res.set('Cache-Control', 'no-store'); res.set('Referrer-Policy','no-referrer'); next();
  });
  app.get('/api/billing/config', (_req: any, res: any) => {
    const s = getService();
    res.json({ mode: s?.config.mode || billingConfig().mode, checkoutEnabled: Boolean(s?.config.mode === 'live' && s.config.configured),
      configured: Boolean(s?.config.configured), currencyNote: 'الأسعار المعروضة بالريال. العضوية قد تُخصم بالدولار بحسب Gumroad؛ راجع المبلغ والعملة والضرائب قبل التأكيد.' });
  });
  app.get('/api/billing/test-access', limit(30), async (req: any, res: any) => {
    let user;
    try { user = await userFor(req); } catch { return res.status(401).json({testCheckoutEnabled:false}); }
    const s = getService();
    res.json({testCheckoutEnabled: Boolean(s?.config.mode === 'test' && s.config.configured &&
      s.config.testers.includes(user.uid) && user.email_verified && user.email)});
  });
  app.post('/api/subscription/checkout', limit(8), async (req: any, res: any) => {
    let user;
    try { user = await userFor(req); } catch { return res.status(401).json({error:'سجّل الدخول للمتابعة.'}); }
    const s = getService();
    if (!s) return res.status(503).json({error:'خدمة الدفع غير مهيأة.'});
    try { res.json(await s.createIntent(user, req.body?.planId)); }
    catch (e) { const code = e instanceof BillingError ? e.code : 'INTERNAL';
      res.status(e instanceof BillingError ? 409 : 503).json({error: messages[code] || 'تعذر تجهيز الدفع. حاول لاحقًا.'}); }
  });
  // Persist an allowlisted notice before returning 200; the worker re-reads every fact from Gumroad.
  app.post('/api/billing/gumroad/webhook', limit(120), express.raw({ type: '*/*', limit: '32kb' }), async (req: any,res: any) => {
    const s = getService();
    if (!s || !s.config.configured || s.config.mode === 'disabled') return res.status(503).json({error:'BILLING_UNAVAILABLE'});
    if (typeof req.query.token !== 'string' || !safeEqual(req.query.token, s.config.secret)) return res.status(401).json({error:'INVALID_WEBHOOK_TOKEN'});
    if (!Buffer.isBuffer(req.body)) return res.status(400).json({error:'INVALID_BODY'});
    // If signed Ping is available on the merchant account, require the configured signing key.
    if (s.config.signingSecret && !verifySignature(req.get('X-Gumroad-Signature') || '', req.body, s.config.signingSecret))
      return res.status(401).json({error:'INVALID_SIGNATURE'});
    let body: any;
    try {
      if (req.is('application/json')) body = JSON.parse(req.body.toString('utf8'));
      else if (req.is('application/x-www-form-urlencoded')) body = Object.fromEntries(new URLSearchParams(req.body.toString('utf8')));
      else return res.status(415).json({error:'UNSUPPORTED_CONTENT_TYPE'});
    } catch { return res.status(400).json({error:'INVALID_BODY'}); }
    const event = body.resource_name || 'sale';
    const saleId = typeof body.sale_id === 'string' ? body.sale_id : undefined;
    const subscriptionId = typeof body.subscription_id === 'string' ? body.subscription_id : undefined;
    if (!EVENTS.includes(event) || (!saleId && !subscriptionId) || [saleId,subscriptionId].some(v => v && (v.length > 180 || /[\r\n]/.test(v))))
      return res.status(400).json({error:'INVALID_NOTICE'});
    const notice: Notice = {event, ...(saleId ? {saleId} : {}), ...(subscriptionId ? {subscriptionId} : {})};
    try { await s.enqueue(notice); res.status(200).json({received:true}); }
    catch { res.status(503).json({error:'PERSISTENCE_UNAVAILABLE'}); }
  });
  app.get('/api/account/orders', limit(60), async (req: any,res: any) => {
    let user;
    try { user = await userFor(req); } catch { return res.status(401).json({error:'سجّل الدخول لعرض طلباتك.'}); }
    const s = getService();
    if (!s) return res.status(503).json({error:'خدمة الطلبات غير مهيأة.'});
    try {
      if (s.mode === 'test' && !s.config.testers.includes(user.uid)) return res.json({orders:[], mode:'test', nextCursor:null});
      let orders = await s.store.list(s.c.orders, 'uid', user.uid);
      orders.sort((a,b) => b.createdAt.localeCompare(a.createdAt) || b.saleId.localeCompare(a.saleId));
      if (req.query.cursor) {
        const at = orders.findIndex(o => o.saleId === req.query.cursor);
        if (at === -1) return res.status(400).json({error:'صفحة غير صالحة.'});
        orders = orders.slice(at + 1);
      }
      const page = orders.slice(0,25).map(({_id,uid,verifiedAt,...o}) => o);
      res.json({orders:page, mode:s.mode, nextCursor:orders.length > 25 ? page.at(-1)?.saleId : null});
    } catch { res.status(503).json({error:'تعذر تحميل الطلبات.'}); }
  });
}
