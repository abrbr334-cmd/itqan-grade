import assert from 'node:assert/strict';
import {MemoryStore} from './memory-store';
import {BillingService,key} from '../server/billing/service';
import {billingConfig} from '../server/billing/config';
export function env(mode='test') {
 return {PAYMENTS_MODE:mode,GUMROAD_ACCESS_TOKEN:'fixture-access-token',GUMROAD_SELLER_ID:'seller',GUMROAD_WEBHOOK_SECRET:'fixture-webhook-secret-32-characters-long',BILLING_TEST_UIDS:'student',
 GUMROAD_STANDARD_PRODUCT_ID:'p1',GUMROAD_PLUS_PRODUCT_ID:'p2',GUMROAD_PRO_PRODUCT_ID:'p3',
 GUMROAD_STANDARD_URL:'https://merchant.gumroad.com/l/standard',GUMROAD_PLUS_URL:'https://merchant.gumroad.com/l/plus',GUMROAD_PRO_URL:'https://merchant.gumroad.com/l/pro'};
}
export function fixture(store: any = new MemoryStore()) {
 let now=Date.parse('2026-01-15T12:00:00Z');
 const products:any={p1:{id:'p1',currency:'sar',price:1900,subscription_duration:'monthly',variants:[],short_url:'https://merchant.gumroad.com/l/standard'},p2:{id:'p2',currency:'sar',price:2900,subscription_duration:'monthly',variants:[],short_url:'https://merchant.gumroad.com/l/plus'},p3:{id:'p3',currency:'sar',price:3900,subscription_duration:'monthly',variants:[],short_url:'https://merchant.gumroad.com/l/pro'}};
 const sales:any={};const subscriptions:any={};
 const gateway={getSale:async(id:string)=>structuredClone(sales[id]),getSubscriber:async(id:string)=>structuredClone(subscriptions[id]),getProduct:async(id:string)=>structuredClone(products[id])};
 const config=billingConfig(env());const service=new BillingService(store,gateway,config,()=>now);
 const user={uid:'student',email:'student@example.test',email_verified:true};
 const start=async(planId='monthly',suffix='1',historical=false)=>{
  const checkoutService = historical ? new BillingService(store, gateway, {
    ...config, plans: config.plans.map(plan => ({...plan, purchaseAvailable: true})),
  }, () => now) : service;
  const intent=await checkoutService.createIntent(user,planId);const p=config.plans.find(p=>p.id===planId)!;
  const subId='sub'+suffix;const saleId='sale'+suffix;
  subscriptions[subId]={id:subId,email:user.email,product_id:p.productId,recurrence:'monthly',purchase_ids:[saleId],status:'alive',created_at:new Date(now).toISOString()};
  sales[saleId]={id:saleId,email:user.email,seller_id:'seller',purchaser_id:'seller',product_id:p.productId,subscription_id:subId,
   subscription_duration:'monthly',quantity:1,price:507,currency:'sar',created_at:new Date(now).toISOString(),url_params:{itqan_ref:intent.intentId},refunded:false,partially_refunded:false,disputed:false,dispute_won:false};
  return {intent,subId,saleId};
 };
 return {store,config,service,user,sales,subscriptions,products,start,setNow:(v:string)=>now=Date.parse(v)};
}
export const subscription=async(f:any)=>(await f.store.get(f.service.c.entitlements+'/student'))!;
export async function lifecycleContract(store:any) {
 const f=fixture(store);const {saleId,subId}=await f.start();
 await f.service.reconcile({event:'sale',saleId});
 assert.equal((await subscription(f)).status,'active');
 assert.equal((await subscription(f)).aiUsageLimit,50);
 await f.store.set(f.service.c.entitlements+'/student',{...await subscription(f),aiUsageCount:7});
 await f.service.reconcile({event:'sale',saleId});
 assert.equal((await subscription(f)).aiUsageCount,7);
 assert.equal((await f.store.list(f.service.c.orders)).length,1);
 f.setNow('2026-02-15T12:00:00Z');
 f.sales.renewal={...f.sales[saleId],id:'renewal',created_at:'2026-02-15T12:00:00Z',url_params:{},recurring_charge:true};
 f.subscriptions[subId].purchase_ids.push('renewal');
 await f.service.reconcile({event:'sale',saleId:'renewal'});
 assert.equal((await subscription(f)).aiUsageCount,0);
 assert.equal((await subscription(f)).expiresAt,'2026-03-15T12:00:00.000Z');
 assert.equal((await f.store.list(f.service.c.orders)).length,2);
 f.subscriptions[subId].status='pending_cancellation';f.subscriptions[subId].user_requested_cancellation_at='2026-02-16T00:00:00Z';f.subscriptions[subId].cancelled_at='2026-03-15T12:00:00Z';
 await f.service.reconcile({event:'cancellation',subscriptionId:subId});
 assert.equal((await subscription(f)).status,'active');assert.equal((await subscription(f)).cancelAtPeriodEnd,true);
 f.sales[saleId].refunded=true;
 await f.service.reconcile({event:'refund',saleId});assert.equal((await subscription(f)).status,'active');
 f.sales.renewal.partially_refunded=true;
 await f.service.reconcile({event:'refund',saleId:'renewal'});assert.equal((await subscription(f)).status,'active');
 assert.equal((await f.store.get(f.service.c.orders+'/'+key('renewal'))).status,'partially_refunded');
 f.sales.renewal.refunded=true;
 await f.service.reconcile({event:'refund',saleId:'renewal'});assert.equal((await subscription(f)).status,'refunded');
 await f.service.reconcile({event:'sale',saleId});assert.equal((await subscription(f)).status,'refunded');
}
