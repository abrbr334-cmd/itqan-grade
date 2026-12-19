import type { BillingConfig } from './config';
export class BillingError extends Error {
  constructor(public code: string, public retryable = false) { super(code); }
}
export interface Gateway {
  getSale(id: string): Promise<any>;
  getSubscriber(id: string): Promise<any>;
  getProduct(id: string): Promise<any>;
}
export class GumroadGateway implements Gateway {
  constructor(private token: string, private fetcher: typeof fetch = fetch) {}
  async request(endpoint: string, method = 'GET', params: Record<string, string> = {}) {
    // Credentials never travel in URL query strings or browser bundles.
    const u = new URL(`https://api.gumroad.com/v2${endpoint}`);
    if (method === 'GET') Object.entries(params).forEach(([k,v]) => u.searchParams.set(k,v));
    let response: Response;
    try {
      response = await this.fetcher(u, { method, redirect: 'error',
        headers: { Authorization: `Bearer ${this.token}`, ...(method === 'GET' ? {} : { 'Content-Type': 'application/x-www-form-urlencoded' }) },
        ...(method === 'GET' ? {} : { body: new URLSearchParams(params) }),
        signal: AbortSignal.timeout(15000),
      });
    } catch { throw new BillingError('GATEWAY_UNAVAILABLE', true); }
    if (!response.ok) throw new BillingError(`GATEWAY_HTTP_${response.status}`, response.status === 429 || response.status >= 500);
    const data = await response.json().catch(() => null);
    if (!data?.success) throw new BillingError('GATEWAY_REJECTED', true);
    return data;
  }
  async getSale(id: string) { return (await this.request(`/sales/${encodeURIComponent(id)}`)).sale; }
  async getSubscriber(id: string) { return (await this.request(`/subscribers/${encodeURIComponent(id)}`)).subscriber; }
  async getProduct(id: string) { return (await this.request(`/products/${encodeURIComponent(id)}`)).product; }
}
export function configuredPlan(config: BillingConfig, productId: string) {
  const plan = config.plans.find(p => p.productId === productId);
  if (!plan) throw new BillingError('UNKNOWN_PRODUCT');
  return plan;
}
export const truth = (v: unknown) => v === true || v === 'true';
export function timestamp(v: unknown): number {
  const n = typeof v === 'string' ? Date.parse(v) : NaN;
  if (!Number.isFinite(n)) throw new BillingError('INVALID_PROVIDER_DATE');
  return n;
}
export function addCalendarMonth(iso: string) {
  const d = new Date(timestamp(iso));
  const day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + 1);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d.toISOString();
}
