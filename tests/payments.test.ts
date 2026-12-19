import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import {createHmac} from 'node:crypto';
import {MemoryStore} from './memory-store';
import {BillingService,key} from '../server/billing/service';
import {billingConfig,validProductUrl} from '../server/billing/config';
import {GumroadGateway,BillingError,addCalendarMonth} from '../server/billing/gumroad';
import {installBillingRoutes,verifySignature} from '../server/billing/routes';
import {hasActiveSubscription,canUseAI,canUseFeature} from '../src/config/subscriptionConfig';
import {env,fixture,subscription,lifecycleContract} from './fixtures';
test('purchase, duplicate, renewal, scheduled cancellation, partial/full refund and late sale',async()=>{await lifecycleContract(new MemoryStore());});
for(const [id,limit,price] of [['monthly',50,19],['term',150,29],['annual',400,39]] as const) {
 test(`${id}: fixed monthly plan, SAR ${price}, correct Firebase permissions`,async()=>{
  const f=fixture();const {saleId}=await f.start(id,'1',id==='annual');await f.service.reconcile({event:'sale',saleId});
  const e=await subscription(f);assert.equal(e.planId,id);assert.equal(e.aiUsageLimit,limit);assert.equal(e.mode,'test');assert.equal(e.expiresAt,'2026-02-15T12:00:00.000Z');
  assert.equal(await f.store.get('entitlements/student'),undefined);assert.equal((await f.store.list(f.service.c.orders))[0].listedPriceSar,price);
 });
}
test('a closed Pro plan cannot create a new checkout', async () => {
 const f = fixture();
 await assert.rejects(() => f.service.createIntent(f.user, 'annual'), /PLAN_UNAVAILABLE/);
 assert.equal((await f.store.list(f.service.c.intents)).length, 0);
});
test('live checkout requires merchant eligibility, tests and explicit approval',()=>{
 for(const missing of ['GUMROAD_LIVE_APPROVED','GUMROAD_TESTS_PASSED','GUMROAD_APPROVED_BY','GUMROAD_APPROVED_AT','GUMROAD_MERCHANT_ELIGIBLE']) {
  const live:any={...env('live'),GUMROAD_LIVE_APPROVED:'true',GUMROAD_TESTS_PASSED:'true',GUMROAD_APPROVED_BY:'eligible owner',GUMROAD_APPROVED_AT:'2026-12-12T12:00:00Z',GUMROAD_MERCHANT_ELIGIBLE:'true'};delete live[missing];assert.throws(()=>billingConfig(live),/LIVE_APPROVAL_REQUIRED/);
 }
 assert.equal(billingConfig({}).mode,'test');assert.equal(billingConfig({...env(),PAYMENTS_MODE:'test'}).liveApproved,false);
});
test('approved live intent redirects only to configured Gumroad and writes live data for actual sales',async()=>{
 const f=fixture();const config=billingConfig({...env('live'),GUMROAD_LIVE_APPROVED:'true',GUMROAD_TESTS_PASSED:'true',GUMROAD_APPROVED_BY:'fixture-owner',GUMROAD_APPROVED_AT:'2026-12-12T12:00:00Z',GUMROAD_MERCHANT_ELIGIBLE:'true'});
 const s=new BillingService(f.store,f.service.gateway,config,()=>Date.parse('2026-01-15T12:00:00Z'));
 const intent=await s.createIntent(f.user,'monthly');assert.match(intent.checkoutUrl!,/^https:\/\/merchant.gumroad.com\/l\/standard\?/);
 const started=await f.start();f.sales[started.saleId].url_params.itqan_ref=intent.intentId;f.sales[started.saleId].purchaser_id='buyer';
 await s.reconcile({event:'sale',saleId:started.saleId});assert.equal((await f.store.get('entitlements/student'))?.mode,'live');
});
const mutations:Record<string,(f:any,x:any)=>void>={
 'wrong seller':(f,x)=>f.sales[x.saleId].seller_id='attacker',
 'unknown product':(f,x)=>f.subscriptions[x.subId].product_id='attacker-product',
 'wrong price':f=>f.products.p1.price=100,
 'wrong currency':f=>f.products.p1.currency='usd',
 'one time product':f=>f.products.p1.subscription_duration=null,
 'wrong subscription interval':(f,x)=>f.subscriptions[x.subId].recurrence='yearly',
 'wrong checkout email':(f,x)=>f.sales[x.saleId].email='other@example.test',
 'missing reference':(f,x)=>f.sales[x.saleId].url_params={},
 'future sale':(f,x)=>f.sales[x.saleId].created_at='2030-01-01T00:00:00Z',
 'live sale into test':(f,x)=>f.sales[x.saleId].purchaser_id='actual-buyer',
 'wrong sale id':(f,x)=>f.sales[x.saleId].id='different',
 'zero payment':(f,x)=>f.sales[x.saleId].price=0,
 'gift purchase':(f,x)=>f.sales[x.saleId].is_gift_sender_purchase=true,
 'wrong product link':f=>f.products.p1.short_url='https://merchant.gumroad.com/l/other',
};
for(const [name,mutate] of Object.entries(mutations)) test('reject '+name,async()=>{
 const f=fixture();const x=await f.start();mutate(f,x);await assert.rejects(()=>f.service.reconcile({event:'sale',saleId:x.saleId}));
 assert.equal(await subscription(f),undefined);assert.equal((await f.store.list(f.service.c.orders)).length,0);
});
test('single fixed-price monthly membership tier is supported',async()=>{
 const f=fixture();f.products.p1={...f.products.p1,subscription_duration:null,is_tiered_membership:true,recurrences:['monthly'],variants:[{title:'Tier',options:[{name:'Standard',recurrence_prices:{monthly:{price_cents:1900}}}]}]};
 const {saleId}=await f.start();await f.service.reconcile({event:'sale',saleId});assert.equal((await subscription(f)).status,'active');
});
test('test purchases excluded by subscriber purchase_ids can be verified from canonical creator sale',async()=>{
 const f=fixture();const {saleId,subId}=await f.start();f.subscriptions[subId].purchase_ids=[];
 await f.service.reconcile({event:'sale',saleId});await f.service.reconcile({event:'cancellation',subscriptionId:subId});assert.equal((await subscription(f)).status,'active');
});
test('creator tests use the account external id while sales still require its legacy seller id',async()=>{
 const f=fixture();f.config.merchantUserId='creator-external-id';const {saleId,subId}=await f.start();
 f.sales[saleId].purchaser_id='creator-external-id';f.subscriptions[subId].purchase_ids=[];
 await f.service.reconcile({event:'sale',saleId});assert.equal((await subscription(f)).status,'active');
 f.sales[saleId].seller_id='another-seller';await assert.rejects(()=>f.service.reconcile({event:'sale',saleId}),/SALE_SELLER_MISMATCH/);
});
test('binding uses the canonical checkout email rather than a different purchaser profile email',async()=>{
 const f=fixture();const {saleId}=await f.start();f.sales[saleId].purchase_email=f.user.email;f.sales[saleId].email='merchant-or-updated-profile@example.test';
 await f.service.reconcile({event:'sale',saleId});assert.equal((await subscription(f)).status,'active');
});
test('a different canonical checkout email is rejected even when the purchaser profile matches',async()=>{
 const f=fixture();const {saleId}=await f.start();f.sales[saleId].purchase_email='other@example.test';
 await assert.rejects(()=>f.service.reconcile({event:'sale',saleId}),/CHECKOUT_REFERENCE_MISMATCH/);assert.equal(await subscription(f),undefined);
});
test('unverified and unlisted test users cannot create checkout',async()=>{
 const f=fixture();await assert.rejects(()=>f.service.createIntent({...f.user,email_verified:false},'monthly'),/VERIFIED_EMAIL_REQUIRED/);
 await assert.rejects(()=>f.service.createIntent({...f.user,uid:'other'},'monthly'),/TESTER_REQUIRED/);
});
test('only a verified allowlisted tester receives a private test link; live checkout stays disabled',async(t)=>{
 const f=fixture();const app=express();app.use(express.json());
 installBillingRoutes(app,()=>f.service,async req=>{
  if(req.get('Authorization')!=='Bearer fixture-auth')throw new Error();
  return {...f.user,...(req.get('X-Other')?{uid:'other'}:{}),...(req.get('X-Unverified')?{email_verified:false}:{})};
 });
 const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));t.after(()=>{server.closeAllConnections();server.close();});
 const base=`http://127.0.0.1:${(server.address() as any).port}`;const headers={Authorization:'Bearer fixture-auth'};
 assert.equal((await fetch(base+'/api/billing/test-access')).status,401);
 for(const extra of [{'X-Other':'1'},{'X-Unverified':'1'}]) {
  assert.equal((await(await fetch(base+'/api/billing/test-access',{headers:{...headers,...extra}})).json()).testCheckoutEnabled,false);
  assert.equal((await fetch(base+'/api/subscription/checkout',{method:'POST',headers:{...headers,...extra,'Content-Type':'application/json'},body:'{"planId":"monthly"}'})).status,409);
 }
 assert.equal((await(await fetch(base+'/api/billing/test-access',{headers})).json()).testCheckoutEnabled,true);
 const r=await fetch(base+'/api/subscription/checkout',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:'{"planId":"monthly"}'});
 assert.equal(r.status,200);assert.equal(r.headers.get('Cache-Control'),'no-store');
 const d=await r.json();assert.equal(d.mode,'test');assert.equal(d.checkoutUrl,null);
 const url=new URL(d.testCheckoutUrl);assert.equal(url.searchParams.get('itqan_ref'),d.intentId);assert.equal(url.searchParams.get('email'),f.user.email);
 assert.equal((await(await fetch(base+'/api/billing/config')).json()).checkoutEnabled,false);
 assert.equal(await f.store.get('entitlements/student'),undefined);
});
test('used reference cannot bind a second subscription',async()=>{
 const f=fixture();const a=await f.start();const b=await f.start('monthly','2');
 f.sales[b.saleId].url_params=f.sales[a.saleId].url_params;
 await f.service.reconcile({event:'sale',saleId:a.saleId});
 await assert.rejects(()=>f.service.reconcile({event:'sale',saleId:b.saleId}),/CHECKOUT_REFERENCE_MISMATCH/);
});
test('dispute holds access; winning dispute restores only a paid, unexpired period',async()=>{
 const f=fixture();const {saleId,subId}=await f.start();f.sales[saleId].disputed=true;
 await f.service.reconcile({event:'dispute',saleId});assert.equal((await subscription(f)).status,'disputed');
 f.sales[saleId].dispute_won=true;await f.service.reconcile({event:'dispute_won',saleId});assert.equal((await subscription(f)).status,'active');
 f.setNow('2026-02-16T00:00:00Z');await f.service.reconcile({event:'dispute_won',saleId});assert.equal((await subscription(f)).status,'expired');
 f.subscriptions[subId].failed_at='2026-02-15T12:00:00Z';f.subscriptions[subId].status='failed_payment';
 await f.service.reconcile({event:'subscription_ended',subscriptionId:subId});assert.equal((await subscription(f)).status,'past_due');
});
test('cancellation ending now revokes access; restart needs valid paid period',async()=>{
 const f=fixture();const {saleId,subId}=await f.start();f.subscriptions[subId].cancelled_at='2026-01-15T12:00:00Z';f.subscriptions[subId].status='cancelled';
 await f.service.reconcile({event:'subscription_ended',subscriptionId:subId});assert.equal((await subscription(f)).status,'cancelled');
 f.subscriptions[subId].cancelled_at=null;f.subscriptions[subId].status='alive';
 await f.service.reconcile({event:'subscription_restarted',subscriptionId:subId});assert.equal((await subscription(f)).status,'active');
});
test('retryable provider failure never grants access; persistent job survives worker restart',async()=>{
 const f=fixture();const {saleId}=await f.start();const get=f.service.gateway.getSale;
 f.service.gateway.getSale=async()=>{throw new BillingError('GATEWAY_UNAVAILABLE',true);};
 await f.service.enqueue({event:'sale',saleId});await f.service.runJobs();assert.equal(await subscription(f),undefined);
 assert.equal((await f.store.list(f.service.c.jobs))[0].state,'pending');
 f.service.gateway.getSale=get;f.setNow('2026-01-15T12:01:00Z');
 const restarted=new BillingService(f.store,f.service.gateway,f.config,()=>Date.parse('2026-01-15T12:01:00Z'));
 await restarted.runJobs();assert.equal((await subscription(f)).status,'active');assert.equal((await f.store.list(f.service.c.jobs))[0].state,'done');
});
test('concurrent notices cannot overwrite a newer snapshot',async()=>{
 const f=fixture();const {saleId}=await f.start();
 const result=await Promise.allSettled([f.service.reconcile({event:'sale',saleId}),f.service.reconcile({event:'sale',saleId})]);
 assert.equal(result.filter(x=>x.status==='fulfilled').length,1);
 assert.equal((result.find(x=>x.status==='rejected') as PromiseRejectedResult).reason.code,'STALE_SNAPSHOT');
 assert.equal((await f.store.list(f.service.c.orders)).length,1);
});
test('calendar month and expiry gates prevent access after expiry',()=>{
 assert.equal(addCalendarMonth('2028-01-31T08:00:00Z'),'2028-02-29T08:00:00.000Z');
 assert.equal(addCalendarMonth('2026-01-31T08:00:00Z'),'2026-02-28T08:00:00.000Z');
 const user:any={subscription:{status:'trial',expiresAt:'2000-01-01',aiUsageCount:0}};
 assert.equal(canUseAI(user).allowed,false);assert.equal(canUseFeature(user,'content'),false);assert.equal(hasActiveSubscription(user),false);
});
test('checkout URL validation rejects unsafe redirects',()=>{
 for(const u of ['http://merchant.gumroad.com/l/a','https://gumroad.com.attacker.com/l/a','https://a.gumroad.com@attacker.com/l/a','javascript:alert(1)','https://gumroad.com/l/a?next=bad']) assert.equal(validProductUrl(u),false);
});
test('Gumroad credentials are sent in Authorization and never query strings; network failure fails closed',async()=>{
 let seen:any;
 const client=new GumroadGateway('fixture-secret',async(url,init)=>{seen={url:String(url),init};return new Response(JSON.stringify({success:true,sale:{id:'a'}}),{status:200});});
 await client.getSale('a');assert(!seen.url.includes('fixture-secret'));assert.equal(seen.init.headers.Authorization,'Bearer fixture-secret');
 const bad=new GumroadGateway('fixture',async()=>new Response('{}',{status:503}));await assert.rejects(()=>bad.getSale('a'),/GATEWAY_HTTP_503/);
});
test('optional HMAC verifies raw bytes and freshness',()=>{
 const body=Buffer.from('sale_id=abc');const now=Date.now();const t=Math.floor(now/1000);const secret='fixture-signing';
 const v=createHmac('sha256',secret).update(`${t}.`).update(body).digest('hex');
 assert(verifySignature(`t=${t},v1=${v}`,body,secret,now));assert(!verifySignature(`t=${t},v1=${v}`,Buffer.from('sale_id=attacker'),secret,now));assert(!verifySignature(`t=${t},v1=${v}`,body,secret,now+3600000));
});
test('HTTP webhook persistence, forged notices, account isolation, unknown cursor and unavailable storage',async(t)=>{
 const f=fixture();const {saleId}=await f.start();let unavailable=false;
 const app=express();app.use((req,res,next)=>req.path.includes('/webhook')?next():express.json()(req,res,next));
 installBillingRoutes(app,()=>unavailable?null:f.service,async req=>{if(req.get('Authorization')!=='Bearer fixture-auth')throw new Error();return req.get('X-Other')?{...f.user,uid:'other'}:f.user;});
 const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));t.after(()=>{server.closeAllConnections();server.close();});
 const base=`http://127.0.0.1:${(server.address() as any).port}`;
 const post=(body:string,token=f.config.secret)=>fetch(base+'/api/billing/gumroad/webhook?token='+token,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});
 assert.equal((await post('sale_id='+saleId,'wrong')).status,401);assert.equal((await f.store.list(f.service.c.jobs)).length,0);
 assert.equal((await post('sale_id='+saleId+'&resource_name=unknown')).status,400);
 assert.equal((await post('sale_id='+saleId+'&price=0&uid=attacker&refunded=true')).status,200);
 assert.equal(await subscription(f),undefined);await f.service.runJobs();assert.equal((await subscription(f)).status,'active');
 const save=f.store.set.bind(f.store);f.store.set=async()=>{throw new Error('fixture storage outage');};
 assert.equal((await post('sale_id='+saleId)).status,503);f.store.set=save;
 f.config.signingSecret='fixture-signing-key';assert.equal((await post('sale_id='+saleId)).status,401);f.config.signingSecret='';
 assert.equal((await fetch(base+'/api/account/orders')).status,401);
 const headers={Authorization:'Bearer fixture-auth'};
 const orders=await (await fetch(base+'/api/account/orders',{headers})).json();assert.equal(orders.orders.length,1);assert.equal(orders.orders[0].uid,undefined);assert.equal(orders.orders[0].email,undefined);
 assert.equal((await (await fetch(base+'/api/account/orders',{headers:{...headers,'X-Other':'1'}})).json()).orders.length,0);
 assert.equal((await fetch(base+'/api/account/orders?cursor=other-users-sale',{headers})).status,400);
 const config=await (await fetch(base+'/api/billing/config')).json();assert.equal(config.checkoutEnabled,false);assert(!JSON.stringify(config).includes(f.config.secret));
 const intent=await fetch(base+'/api/subscription/checkout',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:'{"planId":"monthly"}'});assert.equal(intent.status,409);
 unavailable=true;assert.equal((await post('sale_id='+saleId)).status,503);
});

test('winning a dispute preserves already consumed AI allowance',async()=>{
 const f=fixture();const {saleId}=await f.start();await f.service.reconcile({event:'sale',saleId});
 await f.store.set(f.service.c.entitlements+'/student',{...await subscription(f),aiUsageCount:17});
 f.sales[saleId].disputed=true;await f.service.reconcile({event:'dispute',saleId});
 f.sales[saleId].dispute_won=true;await f.service.reconcile({event:'dispute_won',saleId});
 assert.equal((await subscription(f)).aiUsageCount,17);
});
test('multiple paid memberships aggregate permissions without a lower plan event downgrading the user',async()=>{
 const f=fixture();const low=await f.start('monthly');const high=await f.start('annual','3',true);
 await f.service.reconcile({event:'sale',saleId:low.saleId});await f.service.reconcile({event:'sale',saleId:high.saleId});
 assert.equal((await subscription(f)).planId,'annual');
 f.sales[low.saleId].refunded=true;await f.service.reconcile({event:'refund',saleId:low.saleId});
 assert.equal((await subscription(f)).planId,'annual');assert.equal((await subscription(f)).status,'active');
});
test('expired checkout reference and live/test mixing never activate subscriptions',async()=>{
 const f=fixture();const {saleId}=await f.start();f.setNow('2026-01-18T12:00:00Z');f.sales[saleId].created_at='2026-01-18T12:00:00Z';
 await assert.rejects(()=>f.service.reconcile({event:'sale',saleId}),/CHECKOUT_REFERENCE_MISMATCH/);
 assert.throws(()=>billingConfig({...env('live'),FIRESTORE_EMULATOR_HOST:'localhost:8086'}),/LIVE_EMULATORS_FORBIDDEN/);
});

test('changing the public product price cannot prevent a verified refund of an existing membership',async()=>{
 const f=fixture();const {saleId}=await f.start();await f.service.reconcile({event:'sale',saleId});
 f.products.p1.price=2500;f.sales[saleId].refunded=true;
 await f.service.reconcile({event:'refund',saleId});assert.equal((await subscription(f)).status,'refunded');
 await assert.rejects(()=>f.service.createIntent(f.user,'monthly'),/PRODUCT_CONFIGURATION_MISMATCH/);
});
