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
 assert.equal((await fetch(base+'/api/study/curriculum')).status,401);
 for (const route of ['/api/gemini/ask-tutor','/api/ai-tutor','/api/gemini/explain-question']) {
  const response = await fetch(base+route,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"question":"سؤال عن درس"}'});
  assert.equal(response.status,403);
  assert.equal((await response.json()).error,'المعلم الذكي مقفل حاليًا.');
 }
 assert.equal((await fetch(base+'/api/subscription/verify-payment',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"paid":true,"planId":"annual"}'})).status,409);
 assert.equal((await fetch(base+'/api/unknown')).status,404);
 for(const path of ['/server.cjs','/server.cjs.map','/.env','/server/billing/config.ts']) {
  const body=await(await fetch(base+path)).text();assert(!body.includes('GUMROAD_ACCESS_TOKEN')&&!body.includes('PRIVATE KEY'),path);
 }
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||undefined,headless:true,args:['--no-sandbox']});
 for(const width of [1440,390]) {
  const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  for(const [id,name,price] of [['monthly','Standard','19'],['term','Plus','29']]) {
   await page.goto(`${base}/checkout?plan=${id}`,{waitUntil:'networkidle'});
   await page.getByRole('heading',{name:'إتمام الاشتراك',exact:true}).waitFor();
   await page.getByRole('heading',{name:`إتقان ${name}`,exact:true}).waitFor();
   assert.equal(await page.locator('.plan-price strong').textContent(),price);
   assert(await page.getByRole('button',{name:'الدفع قيد الاختبار — لا تحصيل',exact:true}).isDisabled());
   assert.equal(await page.locator('a[href*="gumroad.com"]').count(),0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width);
  }
  await page.goto(`${base}/checkout?plan=annual`, {waitUntil:'networkidle'});
  await page.getByRole('heading',{name:'إتقان Pro',exact:true}).waitFor();
  assert.match(await page.locator('.pricing-intro p').textContent(), /مقفلة/);
  assert.equal(await page.getByRole('button',{name:/الدفع|Gumroad/}).count(), 0);
  await page.getByRole('button',{name:'العودة للباقات',exact:true}).click();
  const standard = page.locator('.plan-card').filter({has: page.getByRole('heading', {name: 'إتقان Standard', exact: true})});
  const plus = page.locator('.plan-card').filter({has: page.getByRole('heading', {name: 'إتقان Plus', exact: true})});
  const pro = page.locator('.plan-card').filter({has: page.getByRole('heading', {name: 'إتقان Pro', exact: true})});
  assert.equal(await standard.locator('.plan-trial p').textContent(), 'تجربة مجانية لمدة يومين');
  assert.equal(await plus.locator('.plan-trial p').textContent(), 'تجربة مجانية لمدة أسبوع');
  assert.equal(await pro.locator('.plan-trial p').textContent(), 'تجربة مجانية لمدة أسبوع · قريبًا');
  assert(await pro.getByRole('button', {name: 'Pro مقفلة · قريبًا'}).isDisabled());
  const pause = page.getByRole('button', {name: 'إيقاف حركة الخلفية', exact: true});
  const play = page.getByRole('button', {name: 'تشغيل حركة الخلفية', exact: true});
  const motionState = () => page.locator('.lake-scene').evaluateAll(scenes =>
   scenes.flatMap(scene => scene.getAnimations({subtree: true}).map(animation => animation.playState)));
  const running = await motionState();
  assert(running.length && running.every(state => state === 'running'));
  await pause.click();
  assert((await motionState()).every(state => state === 'paused'));
  await plus.getByRole('button', {name: 'اشتراك أسبوع مجاني', exact: true}).click();
  await page.getByRole('button', {name: 'المتابعة باستخدام Google'}).waitFor();
  assert.equal(new URL(page.url()).searchParams.get('login'), 'trial');
  await page.reload({waitUntil: 'networkidle'});
  await page.getByRole('button', {name: 'المتابعة باستخدام Google'}).waitFor();
  const dialog = page.getByRole('dialog', {name: 'الشكاوى والإبلاغ عن مشكلة'});
  await page.getByRole('button', {name: 'الشكاوى والإبلاغ عن مشكلة'}).click();
  await dialog.getByText(/صفحة تسجيل الدخول/).waitFor();
  await page.keyboard.press('Escape');
  await play.waitFor();
  const paused = await motionState();
  assert(paused.length && paused.every(state => state === 'paused'));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'login overflow');
  await page.getByRole('button', {name: 'العودة للرئيسية'}).click();
  await play.click();
  await page.waitForFunction(() => document.querySelector('.hero-stage .lake-sail')?.getAnimations()[0]?.playState === 'running');
  await page.emulateMedia({reducedMotion: 'reduce'});
  assert.deepEqual(await motionState(), []);
  assert(await pause.isHidden());
  await page.emulateMedia({reducedMotion: 'no-preference'});
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'home overflow');
  console.log('PASS landscape motion, saved pause and reduced motion at width ' + width);
  assert(await page.getByRole('button',{name:'المعلم الذكي مقفل',exact:true}).isDisabled());
  assert.equal(await page.locator('.hero-actions button').first().textContent().then(text => text.trim()), 'انتقل إلى الاشتراكات');
  assert.equal(await page.locator('#subjects-grid').count(),0);
  assert.equal(await page.getByText('خمس أسئلة. فكرة أوضح.').count(),0);
  const submissions = [];
  const notifications = [];
  const referrers = [];
  const receipts = [];
  await page.route('**/api/complaints/notification', route => {
   receipts.push(route.request().postDataJSON());
   return route.fulfill({status:204});
  });
  await page.route('https://formsubmit.co/ajax/**', async route => {
   if (route.request().method() === 'POST') {
    notifications.push(route.request().postDataJSON());
    referrers.push(await route.request().headerValue('referer'));
   }
   const retry = route.request().method() === 'POST' && width === 1440 && notifications.length === 1;
   return route.fulfill({status:retry ? 503 : 200,headers: {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type'},json:{success:width===1440?'true':'false'}});
  });
  await page.route('**/api/complaints', route => {
   submissions.push(route.request().postDataJSON());
   return submissions.length === 1
    ? route.fulfill({status:502,json:{error:'تعذّر الإرسال'}})
    : route.fulfill({status:200,json:{status:'saved',formId:'a'.repeat(32),receipt:'test-receipt',reference:'ITQ-FORMTEST01'}});
  });
  await page.getByRole('button',{name:'الشكاوى',exact:true}).click();
  await dialog.getByRole('combobox').selectOption({label:'مشكلة تقنية'});
  const description = dialog.getByLabel('وصف المشكلة');
  await description.fill('المشكلة في عرض الصفحة');
  const submit = dialog.getByRole('button',{name:'إرسال الشكوى'});
  await submit.click();
  await dialog.getByRole('alert').waitFor();
  assert.equal(await description.inputValue(),'المشكلة في عرض الصفحة');
  await submit.click();
  await dialog.getByText(/استلمنا شكواك/).waitFor();
  await dialog.getByText('ITQ-FORMTEST01').waitFor();
  for(let i=0; !receipts.length && i<200; i++) await page.waitForTimeout(50);
  assert.deepEqual(receipts, [{receipt:'test-receipt',accepted:width===1440}]);
  assert.equal(notifications[0]._subject,'إتقان | مشكلة تقنية | ITQ-FORMTEST01');
  assert.equal(notifications.length, width === 1440 ? 2 : 1);
  assert(referrers.every(referrer => referrer === base + '/'));
  if (width === 1440) assert.deepEqual(notifications[0], notifications[1]);
  assert.equal(notifications[0]['الصفحة'],'الرئيسية');
  assert.equal(notifications[0].email,undefined);
  assert.equal(submissions.length,2);
  assert.equal(submissions[0].page,'home');
  assert.equal(submissions[0].email,'');
  await dialog.getByRole('button',{name:'تم',exact:true}).click();
  await page.locator('footer').getByRole('button',{name:'الشكاوى والإبلاغ عن مشكلة'}).click();
  assert.equal(await description.inputValue(),'');
  await dialog.getByRole('button',{name:'إغلاق الشكاوى'}).click();
  console.log('PASS complaint form, guest access and retry at width ' + width);
  const nav = page.getByRole('navigation', {name: 'التنقل الرئيسي'});
  for (const label of ['المواد','بنك الأسئلة','الاختبارات','الملخصات','أخطائي','تقدمي']) {
   await nav.getByRole('button',{name:label,exact:true}).click();
   await page.locator('.pricing-page .plans-grid').waitFor();
   await nav.getByRole('button',{name:'الرئيسية',exact:true}).click();
  }
  for (const label of ['انتقل إلى الاشتراكات','انتقل إلى المواد','ابدأ أول درس','ابدأ التحدي']) {
   await page.getByRole('button',{name:new RegExp(label)}).first().click();
   await page.locator('.pricing-page .plans-grid').waitFor();
   await nav.getByRole('button',{name:'الرئيسية',exact:true}).click();
  }
  await page.goto(`${base}/checkout?plan=monthly`, {waitUntil: 'networkidle'});
  await page.getByRole('button',{name:'العودة للباقات',exact:true}).click();
  await page.getByRole('button',{name:'اختر Standard',exact:true}).click();
  assert(new URL(page.url()).pathname==='/checkout');
  await page.getByRole('heading',{name:'إتمام الاشتراك',exact:true}).waitFor();
  assert.equal(errors.length,0,errors.join('\n'));
  await page.close();console.log(`PASS checkout, plan locks, homepage and guest redirects at width ${width}`);
 }
 console.log('PASS authenticated billing APIs, rejected browser payment claims, private server files and production health');
} finally {if(browser)await browser.close();server.kill('SIGTERM');}
