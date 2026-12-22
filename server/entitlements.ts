import { entitlementCollection } from './billing/runtime';
import { adminServices, adminConfigured, requestUser } from './admin';
import {
  canStartPlanTrial, createTrialSubscription, EMPTY_SUBSCRIPTION, PLAN_TRIALS,
  SUBSCRIPTION_PLANS, TRIAL_LIMITS, type SubscriptionPlanId, type UserSubscription,
} from '../src/config/subscriptionConfig';

const limits: Record<string, number> = { monthly: 50, term: 150, annual: 400 };
export async function accountEntitlement(uid: string, trialPlanId?: SubscriptionPlanId): Promise<Record<string, any>> {
  const db = adminServices().db;
  const ref = db.doc(`${entitlementCollection(uid)}/${uid}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const existing = snap.data() as UserSubscription | undefined;
    const now = new Date();
    if (trialPlanId) {
      if (existing?.status === 'trial' && existing.planId === trialPlanId &&
          Date.parse(existing.expiresAt) > now.getTime()) return existing;
      if (!canStartPlanTrial(trialPlanId, existing ?? EMPTY_SUBSCRIPTION))
        throw new Error('TRIAL_UNAVAILABLE');
      const trial = createTrialSubscription(trialPlanId, now);
      tx.set(ref, trial);
      return trial;
    }
    if (existing) {
      const stillValid = Date.parse(existing.expiresAt) > now.getTime();
      if (['active', 'trial'].includes(existing.status) && !stillValid) {
        const expired = { ...existing, status: 'expired' };
        tx.update(ref, { status: expired.status });
        return expired;
      }
      return existing;
    }
    return EMPTY_SUBSCRIPTION;
  });
}
export function installAccountRoutes(app: any) {
  app.get('/api/account/subscription', async (req: any, res: any) => {
    if (!adminConfigured)
      return res.status(503).json({ error: 'خدمة الحساب غير مهيأة.' });
    try {
      const user = await requestUser(req);
      res.json({ subscription: await accountEntitlement(user.uid) });
    } catch (e: any) {
      res.status(e?.message === 'UNAUTHORIZED' || String(e?.code).startsWith('auth/') ? 401 : 503).json({ error: 'تعذر التحقق من الاشتراك. سجّل الدخول أو حاول لاحقًا.' });
    }
  });
  app.post('/api/account/trial', async (req: any, res: any) => {
    if (!adminConfigured)
      return res.status(503).json({ error: 'خدمة الحساب غير مهيأة.' });
    try {
      const user = await requestUser(req);
      const plan = SUBSCRIPTION_PLANS.find(({ id }) => id === req.body?.planId);
      if (!plan || !PLAN_TRIALS[plan.id].available)
        return res.status(400).json({ error: 'التجربة المجانية غير متاحة لهذه الباقة حاليًا.' });
      return res.json({ subscription: await accountEntitlement(user.uid, plan.id) });
    } catch (error: any) {
      if (error?.message === 'TRIAL_UNAVAILABLE')
        return res.status(409).json({ error: 'هذه التجربة غير متاحة لحسابك.' });
      if (error?.message === 'UNAUTHORIZED' || String(error?.code).startsWith('auth/'))
        return res.status(401).json({ error: 'سجّل الدخول لبدء التجربة.' });
      return res.status(503).json({ error: 'تعذّر بدء التجربة. حاول مرة أخرى.' });
    }
  });
}
export async function reserveAiMessage(req: any) {
  if (!adminConfigured) throw new Error('ADMIN_NOT_CONFIGURED');
  const user = await requestUser(req);
  await accountEntitlement(user.uid);
  const ref = adminServices().db.doc(`${entitlementCollection(user.uid)}/${user.uid}`);
  const reservedPeriod = await adminServices().db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.data();
    if (
      !d || !['trial', 'active'].includes(d.status) ||
      (!Number.isFinite(Date.parse(d.expiresAt)) || Date.parse(d.expiresAt) <= Date.now())
    )
      throw new Error('SUBSCRIPTION_EXPIRED');
    const limit = d.status === 'trial' ? TRIAL_LIMITS.maxAiRequests : limits[d.planId] || 50;
    if ((d.aiUsageCount || 0) >= limit) throw new Error('AI_LIMIT');
    tx.update(ref, {
      aiUsageCount: (d.aiUsageCount || 0) + 1,
      aiUsageLimit: limit,
    });
    return d.periodKey || 'trial';
  });
  return {
    release: async () => {
      await adminServices().db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if ((snap.data()?.periodKey || 'trial') !== reservedPeriod) return;
        tx.update(ref, {
          aiUsageCount: Math.max(0, (snap.data()?.aiUsageCount || 1) - 1),
        });
      });
    },
  };
}
