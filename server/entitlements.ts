import { adminServices, adminConfigured, requestUser } from './admin';
const limits: Record<string, number> = { monthly: 50, term: 150, annual: 400 };
export async function accountEntitlement(uid: string) {
  const db = adminServices().db;
  const ref = db.doc(`entitlements/${uid}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists) return snap.data()!;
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
    } catch {
      res.status(401).json({ error: 'سجّل الدخول للمتابعة.' });
    }
  });
}
export async function reserveAiMessage(req: any) {
  if (!adminConfigured) return { release: async () => {} };
  const user = await requestUser(req);
  await accountEntitlement(user.uid);
  const ref = adminServices().db.doc(`entitlements/${user.uid}`);
  await adminServices().db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.data()!;
    if (
      !['trial', 'active'].includes(d.status) ||
      Date.parse(d.expiresAt) <= Date.now()
    )
      throw new Error('SUBSCRIPTION_EXPIRED');
    const limit = d.status === 'trial' ? 10 : limits[d.planId] || 50;
    if ((d.aiUsageCount || 0) >= limit) throw new Error('AI_LIMIT');
    tx.update(ref, {
      aiUsageCount: (d.aiUsageCount || 0) + 1,
      aiUsageLimit: limit,
    });
  });
  return {
    release: async () => {
      await adminServices().db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        tx.update(ref, {
          aiUsageCount: Math.max(0, (snap.data()?.aiUsageCount || 1) - 1),
        });
      });
    },
  };
}
