import { createHash, randomBytes } from 'node:crypto';
import type { Store, Row } from './store';
import { collections, type BillingConfig, type Mode } from './config';
import { BillingError, type Gateway, configuredPlan, truth, timestamp, addCalendarMonth } from './gumroad';
export const key = (value: string) => createHash('sha256').update(value).digest('hex');
export const EVENTS = ['sale', 'refund', 'dispute', 'dispute_won', 'cancellation', 'subscription_updated', 'subscription_ended', 'subscription_restarted'] as const;
export type Notice = { event: string; saleId?: string; subscriptionId?: string };
export class BillingService {
  readonly c: ReturnType<typeof collections>;
  readonly mode: Mode;
  constructor(readonly store: Store, readonly gateway: Gateway, readonly config: BillingConfig, readonly now = () => Date.now()) {
    this.mode = config.mode === 'live' ? 'live' : 'test';
    this.c = collections(this.mode);
  }
  async createIntent(user: { uid: string; email?: string; email_verified?: boolean }, planId: string) {
    if (!user.email_verified || !user.email) throw new BillingError('VERIFIED_EMAIL_REQUIRED');
    if (this.config.mode === 'disabled') throw new BillingError('PAYMENTS_DISABLED');
    if (this.mode === 'test' && !this.config.testers.includes(user.uid)) throw new BillingError('TESTER_REQUIRED');
    if (!this.config.configured) throw new BillingError('BILLING_NOT_CONFIGURED');
    const plan = this.config.plans.find(p => p.id === planId);
    if (!plan) throw new BillingError('UNKNOWN_PLAN');
    if (!plan.purchaseAvailable) throw new BillingError('PLAN_UNAVAILABLE');
    await this.validateProduct(plan.productId);
    const id = randomBytes(32).toString('hex');
    const intent = { id, uid: user.uid, email: user.email.toLowerCase().trim(), planId, mode: this.mode,
      productId: plan.productId, createdAt: new Date(this.now()).toISOString(),
      expiresAt: new Date(this.now() + 48 * 3600000).toISOString(), subscriptionId: null };
    await this.store.atomic(async tx => {
      const existing = await tx.list(this.c.subscriptions, 'uid', user.uid);
      if (existing.some(s => s.status === 'active' && timestamp(s.expiresAt) > this.now()))
        throw new BillingError('ALREADY_SUBSCRIBED');
      tx.set(`${this.c.intents}/${id}`, intent);
    });
    const url = new URL(plan.url);
    url.searchParams.set('itqan_ref', id);
    url.searchParams.set('email', user.email);
    url.searchParams.set('wanted', 'true');
    url.searchParams.set('recurrence', 'monthly');
    return { intentId: id, mode: this.mode, checkoutUrl: this.mode === 'live' ? url.toString() : null,
      testCheckoutUrl: this.mode === 'test' ? url.toString() : null,
      message: this.mode === 'live' ? 'سيتم تحويلك للدفع الآمن.' : 'تم تجهيز مرجع اختبار؛ لا تُحصّل أي مبالغ في هذا الوضع.' };
  }
  async validateProduct(id: string) {
    const plan = configuredPlan(this.config, id);
    const p = await this.gateway.getProduct(id);
    const categories = Array.isArray(p?.variants) ? p.variants : [];
    const option = categories.length === 1 && categories[0].options?.length === 1 ? categories[0].options[0] : null;
    const tierMonthly = option?.recurrence_prices?.monthly;
    const monthly = p?.subscription_duration === 'monthly' ||
      (truth(p?.is_tiered_membership) && Array.isArray(p.recurrences) && p.recurrences.length === 1 && p.recurrences[0] === 'monthly');
    const amount = tierMonthly?.price_cents ?? p?.price;
    if (!p || p.id !== id || String(p.currency).toLowerCase() !== 'sar' ||
      Number(amount) !== plan.sar * 100 || !monthly || truth(p.customizable_price) || p.deleted === true)
      throw new BillingError('PRODUCT_CONFIGURATION_MISMATCH');
    // Three separate products: a single fixed monthly tier per product is supported.
    if (categories.length && (!option || !tierMonthly || option.is_pay_what_you_want))
      throw new BillingError('PRODUCT_VARIANTS_NOT_SUPPORTED');
    if (!p.short_url || new URL(p.short_url).host !== new URL(plan.url).host || new URL(p.short_url).pathname !== new URL(plan.url).pathname)
      throw new BillingError('PRODUCT_URL_MISMATCH');
    return plan;
  }
  async reconcile(notice: Notice) {
    if (!EVENTS.includes(notice.event as any) && notice.event !== 'reconcile') throw new BillingError('UNKNOWN_EVENT');
    let hintedSale: any;
    if (notice.saleId) hintedSale = await this.gateway.getSale(notice.saleId);
    if (hintedSale && hintedSale.id !== notice.saleId) throw new BillingError('SALE_ID_MISMATCH');
    const subscriptionId = hintedSale?.subscription_id || notice.subscriptionId;
    if (!subscriptionId || (notice.subscriptionId && notice.subscriptionId !== subscriptionId)) throw new BillingError('INVALID_SUBSCRIPTION');
    const path = `${this.c.subscriptions}/${key(subscriptionId)}`;
    // Optimistic revision before provider I/O prevents a stale concurrent snapshot overwriting a newer one.
    const before = await this.store.get(path);
    const sub = await this.gateway.getSubscriber(subscriptionId);
    if (!sub || sub.id !== subscriptionId || sub.recurrence !== 'monthly') throw new BillingError('INVALID_SUBSCRIPTION');
    // Existing paid memberships keep their original binding even if the merchant
    // later edits the public product price. Refunds and cancellations must still apply.
    const plan = before ? configuredPlan(this.config, sub.product_id) : await this.validateProduct(sub.product_id);
    if (before && before.productId !== sub.product_id) throw new BillingError('SUBSCRIPTION_PRODUCT_CHANGED');
    const testExtras = this.mode === 'test' ? [...(before?.saleIds || []), ...(hintedSale && hintedSale.purchaser_id === this.config.merchantUserId ? [hintedSale.id] : [])] : [];
    const ids: string[] = Array.from(new Set<string>([...(sub.purchase_ids || []), ...testExtras]));
    if (notice.saleId && !ids.includes(notice.saleId)) throw new BillingError('SALE_NOT_IN_SUBSCRIPTION', true);
    if (!ids.length || ids.length > 400 || ids.some(id => typeof id !== 'string')) throw new BillingError('INVALID_PURCHASE_LIST');
    const sales: any[] = [];
    // Small concurrency batches avoid a burst against the provider while fetching canonical states.
    for (let i = 0; i < ids.length; i += 4) {
      const batch = await Promise.all(ids.slice(i, i + 4).map(id => this.gateway.getSale(id)));
      sales.push(...batch);
    }
    sales.forEach((s, i) => {
      if (!s || s.id !== ids[i]) throw new BillingError('SALE_ID_MISMATCH');
      if (s.seller_id !== this.config.sellerId) throw new BillingError('SALE_SELLER_MISMATCH');
      if (s.product_id !== plan.productId || s.subscription_id !== subscriptionId) throw new BillingError('SALE_MEMBERSHIP_MISMATCH');
      if ((s.subscription_duration && s.subscription_duration !== 'monthly') || (s.recurrence && s.recurrence !== 'monthly'))
        throw new BillingError('SALE_INTERVAL_MISMATCH');
      if (Number(s.quantity) !== 1) throw new BillingError('SALE_QUANTITY_INVALID');
      if (!Number.isSafeInteger(Number(s.price)) || Number(s.price) <= 0) throw new BillingError('SALE_AMOUNT_INVALID');
      if (truth(s.is_gift_receiver_purchase) || truth(s.is_gift_sender_purchase) || truth(s.is_preorder_authorization))
        throw new BillingError('SALE_TYPE_UNSUPPORTED');
      if ((truth(s.test) || s.purchaser_id === this.config.merchantUserId) !== (this.mode === 'test')) throw new BillingError('PAYMENT_MODE_MISMATCH');
      if (timestamp(s.created_at) > this.now() + 300000) throw new BillingError('FUTURE_SALE');
    });
    sales.sort((a,b) => timestamp(a.created_at) - timestamp(b.created_at) || a.id.localeCompare(b.id));
    const original = sales[0];
    const reference = original.url_params?.itqan_ref || original.custom_fields?.itqan_ref;
    if (typeof reference !== 'string' || !/^[a-f0-9]{64}$/.test(reference)) throw new BillingError('MISSING_CHECKOUT_REFERENCE');
    const intentPath = `${this.c.intents}/${reference}`;
    const intent = await this.store.get(intentPath);
    if (!intent || intent.productId !== plan.productId || intent.planId !== plan.id || intent.mode !== this.mode ||
      // The immutable checkout/receipt email can differ from the purchaser account's current email.
      String(original.purchase_email || original.email).trim().toLowerCase() !== intent.email ||
      timestamp(original.created_at) < timestamp(intent.createdAt) - 300000 ||
      timestamp(original.created_at) > timestamp(intent.expiresAt) ||
      (intent.subscriptionId && intent.subscriptionId !== subscriptionId) ||
      (this.mode === 'test' && !this.config.testers.includes(intent.uid)))
      throw new BillingError('CHECKOUT_REFERENCE_MISMATCH');
    if (before && before.uid !== intent.uid) throw new BillingError('SUBSCRIPTION_OWNER_MISMATCH');
    const latest = sales[sales.length - 1];
    const nowIso = new Date(this.now()).toISOString();
    let expiresAt = addCalendarMonth(latest.created_at);
    let status = 'active';
    let billingStatus = sub.status || 'alive';
    const terminal = ['cancelled_at', 'ended_at', 'failed_at'].map(f => sub[f]).filter(Boolean);
    terminal.forEach(d => { if (timestamp(d) < timestamp(expiresAt)) expiresAt = new Date(timestamp(d)).toISOString(); });
    if (truth(latest.refunded)) { status = 'refunded'; expiresAt = latest.created_at; }
    else if (truth(latest.disputed) && !truth(latest.dispute_won)) { status = 'disputed'; expiresAt = latest.created_at; }
    else if (timestamp(expiresAt) <= this.now()) {
      status = terminal.length ? (sub.failed_at ? 'past_due' : 'cancelled') : 'expired';
    }
    if (['cancelled','failed_payment','fixed_subscription_period_ended'].includes(sub.status) && !terminal.length) {
      status = sub.status === 'failed_payment' ? 'past_due' : 'cancelled'; expiresAt = latest.created_at;
    }
    const cancelAtPeriodEnd = sub.status === 'pending_cancellation' || terminal.some(d => timestamp(d) > this.now());
    const record: Row = { uid: intent.uid, subscriptionId, planId: plan.id, productId: plan.productId,
      mode: this.mode, status, billingStatus, cancelAtPeriodEnd, startsAt: original.created_at, expiresAt,
      saleIds: ids, nextReconcileAt: this.now() + 6 * 3600000, latestSaleId: latest.id, periodKey: latest.id, periodStartsAt: latest.created_at, verifiedAt: nowIso };
    const stateHash = key(JSON.stringify({ sub, sales: sales.map(s => ({ id:s.id, price:s.price, refunded:s.refunded,
      partially_refunded:s.partially_refunded, refundedCents:s.refunded_amount_cents, disputed:s.disputed, dispute_won:s.dispute_won })) }));
    await this.store.atomic(async tx => {
      const current = await tx.get(path);
      const lockedIntent = await tx.get(intentPath);
      const entitlementPath = `${this.c.entitlements}/${intent.uid}`;
      const previous = await tx.get(entitlementPath);
      const owned = await tx.list(this.c.subscriptions, 'uid', intent.uid);
      if ((current?.revision || 0) !== (before?.revision || 0)) throw new BillingError('STALE_SNAPSHOT', true);
      if (!lockedIntent || lockedIntent.uid !== intent.uid || lockedIntent.productId !== intent.productId) throw new BillingError('CHECKOUT_REFERENCE_MISMATCH');
      if (lockedIntent.subscriptionId && lockedIntent.subscriptionId !== subscriptionId) throw new BillingError('REFERENCE_ALREADY_USED');
      const candidates = [...owned.filter(s => s.subscriptionId !== subscriptionId), record]
        .filter(s => s.status === 'active' && timestamp(s.expiresAt) > this.now())
        .sort((a,b) => this.config.plans.find(p => p.id === b.planId)!.aiLimit - this.config.plans.find(p => p.id === a.planId)!.aiLimit || timestamp(b.expiresAt) - timestamp(a.expiresAt));
      const chosen = candidates[0];
      const selectedPlan = chosen ? this.config.plans.find(p => p.id === chosen.planId)! : plan;
      const samePeriod = previous?.periodKey === chosen?.periodKey;
      const entitlement = chosen ? { planId: chosen.planId, status: 'active', startsAt: chosen.startsAt,
        expiresAt: chosen.expiresAt, cancelAtPeriodEnd: chosen.cancelAtPeriodEnd, billingStatus: chosen.billingStatus,
        periodKey: chosen.periodKey, aiUsageCount: samePeriod ? previous?.aiUsageCount || 0 : 0,
        aiUsageLimit: selectedPlan.aiLimit, trialQuestionsUsed: previous?.trialQuestionsUsed || 0,
        trialSummariesUsed: previous?.trialSummariesUsed || 0, source: 'gumroad', mode: this.mode } :
        previous?.status === 'trial' && timestamp(previous.expiresAt) > this.now() ? previous :
        { planId: plan.id, status, periodKey: record.periodKey, startsAt: record.startsAt, expiresAt: record.expiresAt,
          aiUsageCount: previous?.aiUsageCount || 0, aiUsageLimit: plan.aiLimit, trialQuestionsUsed: previous?.trialQuestionsUsed || 0,
          trialSummariesUsed: previous?.trialSummariesUsed || 0, source: 'gumroad', mode: this.mode, cancelAtPeriodEnd, billingStatus };
      tx.set(path, { ...record, stateHash, revision: (current?.revision || 0) + 1 });
      tx.set(intentPath, { ...lockedIntent, subscriptionId });
      tx.set(entitlementPath, entitlement);
      for (const sale of sales) {
        tx.set(`${this.c.orders}/${key(sale.id)}`, {
          uid: intent.uid, saleId: sale.id, subscriptionId, planId: plan.id, planName: plan.name,
          mode: this.mode, createdAt: sale.created_at, verifiedAt: nowIso,
          // price is the canonical Gumroad USD-cents amount. currency is the listing currency.
          amountCents: Number(sale.price), currency: 'USD', listingCurrency: String(sale.currency || 'sar').toUpperCase(),
          listedPriceSar: plan.sar, refunded: truth(sale.refunded), partiallyRefunded: truth(sale.partially_refunded),
          status: truth(sale.refunded) ? 'refunded' : truth(sale.disputed) && !truth(sale.dispute_won) ? 'disputed' : truth(sale.partially_refunded) ? 'partially_refunded' : 'paid',
          recurring: truth(sale.recurring_charge) || truth(sale.is_recurring_charge) || sale.id !== original.id,
          displayPrice: typeof sale.formatted_display_price === 'string' ? sale.formatted_display_price : null,
        });
      }
      if (current?.stateHash !== stateHash) tx.set(`${this.c.audit}/${key(subscriptionId + stateHash)}`, {
        uid: intent.uid, subscriptionId, event: notice.event, stateHash, status, recordedAt: nowIso, mode: this.mode,
      });
    });
    return { uid: intent.uid, status, subscriptionId };
  }
  async enqueue(notice: Notice) {
    const id = randomBytes(16).toString('hex');
    await this.store.set(`${this.c.jobs}/${id}`, { ...notice, id, state: 'pending', attempts: 0,
      nextAt: this.now(), createdAt: new Date(this.now()).toISOString(), leaseUntil: 0 });
    return id;
  }
  async runJobs() {
    const jobs = (await this.store.list(this.c.jobs, 'state', 'pending')).filter(j => j.nextAt <= this.now() && (j.leaseUntil || 0) <= this.now()).slice(0, 8);
    for (const job of jobs) {
      const path = `${this.c.jobs}/${job.id}`;
      const lease = randomBytes(16).toString('hex');
      const claimed = await this.store.atomic(async tx => {
        const current = await tx.get(path);
        if (!current || current.state !== 'pending' || current.nextAt > this.now() || current.leaseUntil > this.now()) return false;
        tx.set(path, { ...current, lease, leaseUntil: this.now() + 600000 }); return true;
      });
      if (!claimed) continue;
      let error: BillingError | undefined;
      try { await this.reconcile(job as Notice); }
      catch (e) { error = e instanceof BillingError ? e : new BillingError('STORAGE_OR_PROCESSING_ERROR', true); }
      await this.store.atomic(async tx => {
        const current = await tx.get(path);
        if (current?.lease !== lease) return;
        const attempts = current.attempts + 1;
        const retry = error?.retryable && attempts < 12;
        tx.set(path, { ...current, attempts, leaseUntil: 0, state: error ? retry ? 'pending' : 'failed' : 'done',
          errorCode: error?.code || null, nextAt: this.now() + Math.min(3600000, 1000 * 2 ** attempts),
          completedAt: retry ? null : new Date(this.now()).toISOString() });
      });
    }
  }
}
