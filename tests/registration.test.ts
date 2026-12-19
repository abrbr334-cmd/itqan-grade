import test from 'node:test';
import assert from 'node:assert/strict';
import {registerBillingWebhooks} from '../server/billing/registration';
import {fixture} from './fixtures';
import {EVENTS} from '../server/billing/service';
test('register all eight webhook resources against the approved HTTPS site',async()=>{
 const f=fixture();const writes:any[]=[];
 const result=await registerBillingWebhooks(f.service,'https://itqan-grade-node.onrender.com',{request:async(_p,method,params)=>{
  if(method==='PUT'){writes.push(params);return{success:true};}return{resource_subscriptions:[]};
 }});
 assert.equal(result.events,8);assert.equal(writes.length,8);assert.deepEqual(writes.map(v=>v.resource_name),[...EVENTS]);
 for(const item of writes){const u=new URL(item.post_url);assert.equal(u.origin,'https://itqan-grade-node.onrender.com');assert.equal(u.pathname,'/api/billing/gumroad/webhook');assert.equal(u.searchParams.get('token'),f.config.secret);}
});
test('webhook registration preserves existing resources and avoids duplicates',async()=>{
 const f=fixture();let writes=0;
 const url='https://itqan-grade-node.onrender.com/api/billing/gumroad/webhook?token='+f.config.secret;
 const r=await registerBillingWebhooks(f.service,'https://itqan-grade-node.onrender.com',{request:async(_p,method)=>{if(method==='PUT')writes++;return{resource_subscriptions:[{post_url:url}]};}});
 assert.equal(writes,0);assert.equal(r.created,0);
});
test('webhook registration refuses HTTP and missing configuration',async()=>{
 const f=fixture();await assert.rejects(()=>registerBillingWebhooks(f.service,'http://example.test'),/HTTPS_APP_BASE_URL_REQUIRED/);
 f.config.configured=false;await assert.rejects(()=>registerBillingWebhooks(f.service,'https://example.test'),/BILLING_NOT_CONFIGURED/);
});
