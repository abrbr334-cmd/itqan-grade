import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const port=3188;const base=`http://127.0.0.1:${port}`;
const server=spawn(process.execPath,['dist-server/server.cjs'],{stdio:'pipe',env:{...process.env,
 NODE_ENV:'production',PORT:String(port),PAYMENTS_MODE:'test',FIREBASE_SERVICE_ACCOUNT_JSON:'',GOOGLE_APPLICATION_CREDENTIALS:'',
 GUMROAD_ACCESS_TOKEN:'',GUMROAD_WEBHOOK_SECRET:'',GUMROAD_SIGNING_SECRET:'',BILLING_TEST_UIDS:'',GUMROAD_LIVE_APPROVED:'false'}});
let output='';server.stdout.on('data',x=>output+=x);server.stderr.on('data',x=>output+=x);
let browser;
try {
 for(let i=0;i<100;i++) {try{const r=await fetch(base+'/api/health');if(r.ok)break;}catch{} await new Promise(r=>setTimeout(r,100));}
 assert.equal((await fetch(base+'/api/health')).status,200);
 assert.equal((await (await fetch(base+'/api/billing/config')).json()).checkoutEnabled,false);
 assert.equal((await fetch(base+'/api/account/orders')).status,401);
 assert.equal((await fetch(base+'/api/subscription/verify-payment',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"paid":true,"planId":"annual"}'})).status,409);
 assert.equal((await fetch(base+'/api/unknown')).status,404);
 for(const path of ['/server.cjs','/server.cjs.map','/.env','/server/billing/config.ts']) {
  const body=await(await fetch(base+path)).text();assert(!body.includes('GUMROAD_ACCESS_TOKEN')&&!body.includes('PRIVATE KEY'),path);
 }
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||undefined,headless:true,args:['--no-sandbox']});
 for(const width of [1440,390]) {
  const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  for(const [id,name,price] of [['monthly','Standard','19'],['term','Plus','29'],['annual','Pro','39']]) {
   await page.goto(`${base}/checkout?plan=${id}`,{waitUntil:'networkidle'});
   await page.getByRole('heading',{name:'إتمام الاشتراك',exact:true}).waitFor();
   await page.getByRole('heading',{name:`إتقان ${name}`,exact:true}).waitFor();
   assert.equal(await page.locator('.plan-price strong').textContent(),price);
   assert(await page.getByRole('button',{name:'الدفع قيد الاختبار — لا تحصيل',exact:true}).isDisabled());
   assert.equal(await page.locator('a[href*="gumroad.com"]').count(),0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width);
  }
  await page.getByRole('button',{name:'العودة للباقات',exact:true}).click();
  const standard = page.locator('.plan-card').filter({has: page.getByRole('heading', {name: 'إتقان Standard', exact: true})});
  const plus = page.locator('.plan-card').filter({has: page.getByRole('heading', {name: 'إتقان Plus', exact: true})});
  const pro = page.locator('.plan-card').filter({has: page.getByRole('heading', {name: 'إتقان Pro', exact: true})});
  assert.equal(await standard.locator('.plan-trial p').textContent(), 'تجربة مجانية لمدة يومين');
  assert.equal(await plus.locator('.plan-trial p').textContent(), 'تجربة مجانية لمدة أسبوع');
  assert.equal(await pro.locator('.plan-trial p').textContent(), 'تجربة مجانية لمدة أسبوع · قريبًا');
  assert.equal(await pro.getByRole('button', {name: 'ابدأ التجربة المجانية'}).count(), 0);
  await plus.getByRole('button', {name: 'ابدأ التجربة المجانية'}).click();
  await page.getByRole('button', {name: 'المتابعة باستخدام Google'}).waitFor();
  assert.equal(new URL(page.url()).searchParams.get('login'), 'trial');
  await page.reload({waitUntil: 'networkidle'});
  await page.getByRole('button', {name: 'المتابعة باستخدام Google'}).waitFor();
  await page.getByRole('button', {name: 'العودة للرئيسية'}).click();
  await page.goto(`${base}/checkout?plan=monthly`, {waitUntil: 'networkidle'});
  await page.getByRole('button',{name:'العودة للباقات',exact:true}).click();
  await page.getByRole('button',{name:'اختر Standard',exact:true}).click();
  assert(new URL(page.url()).pathname==='/checkout');
  await page.getByRole('heading',{name:'إتمام الاشتراك',exact:true}).waitFor();
  assert.equal(errors.length,0,errors.join('\n'));
  await page.close();console.log(`PASS production checkout, all 3 plans, safe mode and width ${width}`);
 }
 console.log('PASS authenticated billing APIs, rejected browser payment claims, private server files and production health');
} finally {if(browser)await browser.close();server.kill('SIGTERM');}
