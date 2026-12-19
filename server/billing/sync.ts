import { BillingService } from './service';
import { GumroadGateway, BillingError } from './gumroad';
// Read-only against Gumroad. Keeps an overlapping durable cursor so an outage does not lose sales.
export async function syncSales(s: BillingService, afterOverride?: string) {
  if (!(s.gateway instanceof GumroadGateway)) throw new Error('REAL_GATEWAY_REQUIRED');
  const path = `billing_${s.mode}_sync/sales`;
  const checkpoint = await s.store.get(path);
  const after = afterOverride || new Date((checkpoint?.through || Date.now() - 7 * 86400000) - 2 * 86400000).toISOString().slice(0,10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(after) || !Number.isFinite(Date.parse(after))) throw new Error('INVALID_AFTER_DATE');
  const started = Date.now();
  let pageKey: string | undefined;
  let count = 0;
  for (let page=0;page<100;page++) {
    const data = await s.gateway.request('/sales','GET',{after,paginated:'true',...(pageKey ? {page_key:pageKey} : {})});
    if (!Array.isArray(data.sales)) throw new BillingError('INVALID_SALES_RESPONSE',true);
    for (const sale of data.sales) {
      if (sale.subscription_id && s.config.plans.some(p=>p.productId === sale.product_id)) {
        await s.enqueue({event:'reconcile',saleId:sale.id}); count++;
      }
    }
    if (!data.next_page_key && !data.next_page_url) {
      if (!afterOverride) await s.store.atomic(async tx=>{
        const current=await tx.get(path);
        tx.set(path,{through:Math.max(current?.through||0,started),lastCount:count,updatedAt:new Date().toISOString()});
      });
      return count;
    }
    pageKey = data.next_page_key;
    if (!pageKey && data.next_page_url) {
      const u = new URL(data.next_page_url,'https://api.gumroad.com');
      pageKey = u.searchParams.get('page_key') || undefined;
    }
    if (!pageKey) throw new BillingError('INVALID_PAGINATION',true);
  }
  throw new BillingError('SALES_SCAN_LIMIT',true);
}
