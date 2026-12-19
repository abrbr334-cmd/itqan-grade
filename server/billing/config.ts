import { SUBSCRIPTION_PLANS } from '../../src/config/subscriptionConfig';
export type Mode = 'test' | 'live';
export type BillingConfig = ReturnType<typeof billingConfig>;
export function billingConfig(env: NodeJS.ProcessEnv = process.env) {
  const mode = env.PAYMENTS_MODE || 'test';
  if (!['disabled', 'test', 'live'].includes(mode)) throw new Error('INVALID_PAYMENTS_MODE');
  const liveApproved = env.GUMROAD_LIVE_APPROVED === 'true' &&
    env.GUMROAD_TESTS_PASSED === 'true' && Boolean(env.GUMROAD_APPROVED_BY?.trim()) &&
    Boolean(env.GUMROAD_APPROVED_AT && Number.isFinite(Date.parse(env.GUMROAD_APPROVED_AT))) &&
    env.GUMROAD_MERCHANT_ELIGIBLE === 'true';
  if (mode === 'live' && (env.FIREBASE_AUTH_EMULATOR_HOST || env.FIRESTORE_EMULATOR_HOST)) throw new Error('LIVE_EMULATORS_FORBIDDEN');
  if (mode === 'live' && !liveApproved) throw new Error('LIVE_APPROVAL_REQUIRED');
  const keys = { monthly: 'STANDARD', term: 'PLUS', annual: 'PRO' };
  const plans = SUBSCRIPTION_PLANS.map(p => ({
    id: p.id, name: p.name, sar: p.price, aiLimit: p.aiLimit,
    purchaseAvailable: p.purchaseAvailable !== false,
    productId: env[`GUMROAD_${keys[p.id]}_PRODUCT_ID`] || '',
    url: env[`GUMROAD_${keys[p.id]}_URL`] || '',
  }));
  const token = env.GUMROAD_ACCESS_TOKEN || '';
  const secret = env.GUMROAD_WEBHOOK_SECRET || '';
  const sellerId = env.GUMROAD_SELLER_ID || '';
  const configured = Boolean(token && secret.length >= 32 && sellerId &&
    plans.every(p => p.productId && validProductUrl(p.url)) &&
    new Set(plans.map(p => p.productId)).size === 3);
  if (mode === 'live' && !configured) throw new Error('LIVE_CONFIGURATION_REQUIRED');
  return { mode, liveApproved, configured, token, secret, sellerId, plans,
    merchantUserId: env.GUMROAD_MERCHANT_USER_ID || sellerId,
    signingSecret: env.GUMROAD_SIGNING_SECRET || '',
    testers: (env.BILLING_TEST_UIDS || '').split(',').map(x => x.trim()).filter(Boolean),
  };
}
export function validProductUrl(raw: string) {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' && (u.hostname === 'gumroad.com' || u.hostname.endsWith('.gumroad.com')) &&
      /^\/l\/[^/]+$/.test(u.pathname) && !u.username && !u.password && !u.port && !u.search && !u.hash;
  } catch { return false; }
}
export const collections = (mode: Mode) => ({
  intents: `billing_${mode}_intents`, subscriptions: `billing_${mode}_subscriptions`,
  orders: `billing_${mode}_orders`, jobs: `billing_${mode}_jobs`, audit: `billing_${mode}_audit`,
  entitlements: mode === 'live' ? 'entitlements' : 'billing_test_entitlements',
});
