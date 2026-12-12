import { entitlementCollection } from './billing/runtime';
import { adminServices, adminConfigured, requestUser } from './admin';
const limits: Record<string, number> = { monthly: 50, term: 150, annual: 400 };
export async function accountEntitlement(uid: string): Promise<Record<string, any>> {
  const db = adminServices().db;
  const ref = db.doc(`${entitlementCollection(uid)}/${uid}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists) {
      const existing = snap.data()!;
      if (['active','trial'].includes(existing.status) && Date.parse(existing.expiresAt) <= Date.now()) {
        const expired = {...existing, status:'expired'}; tx.set(ref, expired); return expired;
      }
      return existing;
    }
    const now = new Date();
    const data = {
      planId: 'monthly',
      status: 'trial',
      startsAt: now.toISOString(),
      expiresAt: new Date(+now + 14 * 86400000).toISOString(),
      aiUsageCount: 0,
      aiUsageLimit: 10,
      trialQuestionsUsed: 0,
      trialSummariesUsed: 0,
    };
    tx.set(ref, data);
    return data;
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
}
export async function reserveAiMessage(req: any) {
  if (!adminConfigured) throw new Error('ADMIN_NOT_CONFIGURED');
  const user = await requestUser(req);
  await accountEntitlement(user.uid);
  const ref = adminServices().db.doc(`${entitlementCollection(user.uid)}/${user.uid}`);
  const reservedPeriod = await adminServices().db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.data()!;
    if (
      !['trial', 'active'].includes(d.status) ||
      (!Number.isFinite(Date.parse(d.expiresAt)) || Date.parse(d.expiresAt) <= Date.now())
    )
      throw new Error('SUBSCRIPTION_EXPIRED');
    const limit = d.status === 'trial' ? 10 : limits[d.planId] || 50;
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
