import { adminConfigured, adminServices } from '../admin';
import { billingConfig } from './config';
import { FirestoreStore } from './store';
import { GumroadGateway } from './gumroad';
import { BillingService } from './service';
import { syncSales } from './sync';
let service: BillingService | null | undefined;
export function billingService() {
  if (service !== undefined) return service;
  const config = billingConfig();
  if (!adminConfigured) {
    if (config.mode === 'live') throw new Error('FIREBASE_ADMIN_REQUIRED');
    return service = null;
  }
  return service = new BillingService(new FirestoreStore(adminServices().db), new GumroadGateway(config.token), config);
}
export function entitlementCollection(uid: string) {
  const config = billingConfig();
  return config.mode === 'test' && config.testers.includes(uid) ? 'billing_test_entitlements' : 'entitlements';
}
export function startBillingWorker() {
  let busy = false;
  let nextCheck = 0;
  let nextScan = 0;
  const tick = async () => {
    if (busy) return;
    const s = billingService();
    if (!s?.config.configured || s.config.mode === 'disabled') return;
    busy = true;
    try {
      await s.runJobs();
      if (Date.now() >= nextScan) {
        try { await syncSales(s); nextScan = Date.now() + 3600000; }
        catch { nextScan = Date.now() + 60000; console.error('Billing sales reconciliation will retry'); }
      }
      if (Date.now() < nextCheck) return;
      nextCheck = Date.now()+60000;
      const subs = await s.store.list(s.c.subscriptions);
      for (const sub of subs.filter(v => v.nextReconcileAt <= Date.now()).slice(0,5)) {
        await s.enqueue({event:'reconcile', subscriptionId:sub.subscriptionId});
        // Duplicate enqueue after restart is harmless; order and permission writes are idempotent.
        await s.store.atomic(async tx => {
          const path = `${s.c.subscriptions}/${sub._id}`;
          const current = await tx.get(path);
          if (current) tx.set(path, {...current, nextReconcileAt:Date.now()+3600000});
        });
      }
    } catch { console.error('Billing worker temporarily unavailable'); }
    finally { busy = false; }
  };
  const timer = setInterval(() => { void tick(); }, 5000); timer.unref();
  void tick();
  return () => clearInterval(timer);
}
