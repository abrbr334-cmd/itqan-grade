import { discoverBillingCatalog } from '../server/billing/discovery';
import 'dotenv/config';
import { billingService } from '../server/billing/runtime';
import { EVENTS } from '../server/billing/service';
import { GumroadGateway } from '../server/billing/gumroad';
import { syncSales } from '../server/billing/sync';
async function main() {
  await discoverBillingCatalog();
  const s=billingService();
  if(!s?.config.configured) throw new Error('BILLING_NOT_CONFIGURED');
  const command=process.argv[2];
  if(command==='check') {
    for(const plan of s.config.plans) await s.validateProduct(plan.productId);
    await s.store.get('billing_health/probe');
    console.log('Firebase connection and all three monthly SAR products verified. Mode:',s.mode);
  } else if(command==='register') {
    if(process.env.GUMROAD_REGISTER_WEBHOOKS!=='true') throw new Error('Set GUMROAD_REGISTER_WEBHOOKS=true before registering webhook URLs.');
    const base=new URL(process.env.APP_BASE_URL || '');
    if(base.protocol!=='https:' || base.username || base.password || base.search || base.hash) throw new Error('HTTPS_APP_BASE_URL_REQUIRED');
    const endpoint=new URL('/api/billing/gumroad/webhook',base);
    endpoint.searchParams.set('token',s.config.secret);
    const gateway=s.gateway as GumroadGateway;
    for(const resource_name of EVENTS) {
      const existing=await gateway.request('/resource_subscriptions','GET',{resource_name});
      if(!existing.resource_subscriptions?.some((r:any)=>r.post_url===endpoint.toString()))
        await gateway.request('/resource_subscriptions','PUT',{resource_name,post_url:endpoint.toString()});
      console.log('Registered:',resource_name);
    }
  } else if(command==='sync') {
    const after=process.argv.find(x=>x.startsWith('--after='))?.slice(8);
    console.log('Sales queued:',await syncSales(s,after));
    await s.runJobs();
  } else if(command==='retry') {
    const jobs=await s.store.list(s.c.jobs,'state','failed');
    for(const job of jobs) await s.store.atomic(async tx=>{
      const path=`${s.c.jobs}/${job._id}`; const current=await tx.get(path);
      if(current?.state==='failed') tx.set(path,{...current,state:'pending',attempts:0,nextAt:Date.now(),leaseUntil:0});
    });
    console.log('Failed notices queued:',jobs.length);
  } else if(command==='status') {
    const jobs=await s.store.list(s.c.jobs);
    console.log(JSON.stringify({mode:s.mode,pending:jobs.filter(j=>j.state==='pending').length,failed:jobs.filter(j=>j.state==='failed').length,done:jobs.filter(j=>j.state==='done').length}));
    for(const job of jobs.filter(j=>j.state==='failed')) console.log(job.id,job.errorCode);
  } else if(command==='test-intent') {
    if(s.mode!=='test') throw new Error('TEST_MODE_REQUIRED');
    const uid=process.argv[3]; const planId=process.argv[4]||'monthly';
    const {adminServices}=await import('../server/admin');
    const user=await adminServices().auth.getUser(uid);
    const d=await s.createIntent({uid,email:user.email,email_verified:user.emailVerified},planId);
    const plan=s.config.plans.find(p=>p.id===planId)!;
    const url=new URL(plan.url);url.searchParams.set('itqan_ref',d.intentId);url.searchParams.set('email',user.email!);
    console.log('Open only while signed into the eligible merchant account. Confirm Gumroad labels it a test purchase:');
    console.log(url.toString());
  } else throw new Error('Usage: billing.ts check|register|sync [--after=YYYY-MM-DD]|retry|status|test-intent FIREBASE_UID [monthly|term|annual]');
}
main().catch(e=>{console.error('Billing command failed:',e.code || (['BILLING_NOT_CONFIGURED','TEST_MODE_REQUIRED','TESTER_REQUIRED','VERIFIED_EMAIL_REQUIRED'].includes(e.message)?e.message:'Check configuration and command arguments.'));process.exitCode=1;});
