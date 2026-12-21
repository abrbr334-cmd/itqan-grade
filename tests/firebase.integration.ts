import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import express from 'express';
import { FirestoreStore } from '../server/billing/store';
import { lifecycleContract } from './fixtures';
if (!process.env.FIRESTORE_EMULATOR_HOST || !process.env.FIREBASE_AUTH_EMULATOR_HOST) throw new Error('Run only through npm run test:firebase');
const projectId='demo-itqan-billing';
const app=initializeApp({projectId},'billing-integration');
const db=getFirestore(app);
const root=`http://${process.env.FIRESTORE_EMULATOR_HOST}`;
const authRoot=`http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}`;
let token='';let uid='';
test.before(async()=>{
 await fetch(`${root}/emulator/v1/projects/${projectId}/databases/(default)/documents`,{method:'DELETE'});
 const r=await fetch(`${authRoot}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo`,{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'rules@example.test',password:'fixture-password',returnSecureToken:true})});
 const data=await r.json();assert(r.ok,JSON.stringify(data));token=data.idToken;uid=data.localId;
});
test.after(async()=>{await db.terminate();await deleteApp(app);});
const request=(path:string,method='GET',body?:any,authenticated=true)=>fetch(`${root}/v1/projects/${projectId}/databases/(default)/documents/${path}`,{
 method,headers:{'Content-Type':'application/json',...(authenticated?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})});
test('Firestore actual transactions: purchase, renewal, cancellation, refund and idempotency',async()=>{
 await lifecycleContract(new FirestoreStore(db));
 assert.equal((await db.collection('billing_test_orders').get()).size,2);
 assert.equal((await db.collection('entitlements').get()).size,0);
});
test('Firebase token verifies server-side; forged and revoked tokens are rejected',async()=>{
 const auth=getAuth(app);const decoded=await auth.verifyIdToken(token,true);assert.equal(decoded.uid,uid);
 await assert.rejects(()=>auth.verifyIdToken('forged',true));
 await new Promise(resolve=>setTimeout(resolve,1100));
 await auth.revokeRefreshTokens(uid);
 await assert.rejects(()=>auth.verifyIdToken(token,true),/revoked/);
});
test('Firestore billing permissions deny client reads and client writes in every mode',async()=>{
 for(const col of ['entitlements','billing_test_entitlements','billing_live_orders','billing_test_orders','billing_live_intents','billing_test_intents','billing_live_jobs','billing_test_jobs','billing_live_subscriptions','billing_test_subscriptions','billing_live_audit','billing_test_audit']) {
  const path=`${col}/${uid}`;
  assert.equal((await request(path,'PATCH',{fields:{status:{stringValue:'active'}}})).status,403,col+' client write');
  assert.equal((await request(path)).status,403,col+' client read');
 }
});
test('Firestore keeps profile editing but blocks privilege fields, cross-account reads and anonymous access',async()=>{
 const fields={userId:{stringValue:uid},email:{stringValue:'rules@example.test'},displayName:{stringValue:'طالب'}};
 assert.equal((await request(`users/${uid}`,'PATCH',{fields})).status,200);
 assert.equal((await request(`users/${uid}`)).status,200);
 assert.equal((await request(`users/${uid}`,'PATCH',{fields:{...fields,subscriptionTier:{stringValue:'Pro'}}})).status,403);
 assert.equal((await request('users/someone-else')).status,403);
 assert.equal((await request(`users/${uid}`,'GET',undefined,false)).status,403);
});
test('Firestore retains progress features and blocks injected subscription or streak fields',async()=>{
 const fields={userId:{stringValue:uid},completedLessonIds:{arrayValue:{values:[]}},bookmarkedLessonIds:{arrayValue:{values:[]}}};
 assert.equal((await request(`user_progress/${uid}`,'PATCH',{fields})).status,200);
 for(const name of ['subscription','streak','streakDays'])assert.equal((await request(`user_progress/${uid}`,'PATCH',{fields:{...fields,[name]:{integerValue:'99'}}})).status,403);
});
test('actual account entitlement and AI reservations follow verified identity, quotas, renewal and expiry',async()=>{
 // An initialized emulator Admin app needs no real service-account credential.
 process.env.GOOGLE_APPLICATION_CREDENTIALS='emulator-only-initialized-app';
 process.env.PAYMENTS_MODE='test';process.env.BILLING_TEST_UIDS=uid;
 const {accountEntitlement,reserveAiMessage}=await import('../server/entitlements');
 const {requestUser}=await import('../server/admin');
 const response=await fetch(`${authRoot}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo`,{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'rules@example.test',password:'fixture-password',returnSecureToken:true})});
 const login=await response.json();assert(response.ok);
 const req={headers:{authorization:`Bearer ${login.idToken}`},body:{uid:'attacker'}};
 assert.equal((await requestUser(req)).uid,uid);
 assert.equal((await accountEntitlement(uid)).status, 'none');
 await assert.rejects(() => reserveAiMessage(req), /SUBSCRIPTION_EXPIRED/);
 const trial=await accountEntitlement(uid, 'monthly');assert.equal(trial.status,'trial');
 const path=`billing_test_entitlements/${uid}`;
 const base={...trial,status:'active',planId:'monthly',expiresAt:new Date(Date.now()+86400000).toISOString(),periodKey:'p1',aiUsageCount:49};
 await db.doc(path).set(base);
 const reservation=await reserveAiMessage(req);assert.equal((await db.doc(path).get()).data()?.aiUsageCount,50);
 await assert.rejects(()=>reserveAiMessage(req),/AI_LIMIT/);
 await reservation.release();assert.equal((await db.doc(path).get()).data()?.aiUsageCount,49);
 const old=await reserveAiMessage(req);await db.doc(path).set({...base,periodKey:'p2',aiUsageCount:3});
 await old.release();assert.equal((await db.doc(path).get()).data()?.aiUsageCount,3);
 await db.doc(path).set({...base,expiresAt:'2000-01-01T00:00:00Z'});
 assert.equal((await accountEntitlement(uid)).status,'expired');
 await assert.rejects(()=>reserveAiMessage(req),/SUBSCRIPTION_EXPIRED/);
 assert.equal((await db.doc(`entitlements/${uid}`).get()).exists,false);
});

test('the verified account can start Standard and move to Plus once for the server-selected duration', async () => {
  const createAccount = async (email: string) => {
    const response = await fetch(`${authRoot}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: 'fixture-password', returnSecureToken: true }),
    });
    const account = await response.json();
    assert(response.ok, JSON.stringify(account));
    return account;
  };
  const [standard, plus, pending, legacy] = await Promise.all(
    ['standard', 'plus', 'pending', 'legacy'].map(name => createAccount(`${name}@example.test`)),
  );
  const { installAccountRoutes } = await import('../server/entitlements');
  const { installStudyRoutes } = await import('../server/study');
  const api = express();
  api.use(express.json());
  installAccountRoutes(api);
  installStudyRoutes(api);
  const server = await new Promise<ReturnType<typeof api.listen>>(resolve => {
    const listening = api.listen(0, '127.0.0.1', () => resolve(listening));
  });
  const address = server.address();
  assert(address && typeof address !== 'string');
  const requestAccount = (account: typeof standard | null, body?: object) => fetch(
    `http://127.0.0.1:${address.port}/api/account/${body ? 'trial' : 'subscription'}`,
    {
      method: body ? 'POST' : 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(account ? { Authorization: `Bearer ${account.idToken}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    },
  );
  const requestCurriculum = (account: typeof standard | null) => fetch(
    `http://127.0.0.1:${address.port}/api/study/curriculum`,
    { headers: account ? { Authorization: `Bearer ${account.idToken}` } : {} },
  );
  try {
    const doc = (account: typeof standard) => db.doc(`entitlements/${account.localId}`);
    assert.equal((await requestAccount(null, { planId: 'term' })).status, 401);
    assert.equal((await requestAccount(pending, { planId: 'annual' })).status, 400);
    assert.equal((await (await requestAccount(pending)).json()).subscription.status, 'none');
    assert.equal((await doc(pending).get()).exists, false);
    assert.equal((await requestCurriculum(null)).status, 401);
    assert.equal((await requestCurriculum(plus)).status, 403);

    const standardResponse = await requestAccount(standard, { planId: 'monthly', uid: plus.localId, expiresAt: '2099-01-01' });
    assert.equal(standardResponse.status, 200);
    const standardTrial = (await standardResponse.json()).subscription;
    assert.equal(standardTrial.planId, 'monthly');
    assert.equal(Date.parse(standardTrial.expiresAt) - Date.parse(standardTrial.startsAt), 2 * 86_400_000);
    assert.equal((await doc(plus).get()).exists, false);

    const plusResponses = await Promise.all([requestAccount(plus, { planId: 'term' }), requestAccount(plus, { planId: 'term' })]);
    assert.deepEqual(plusResponses.map(response => response.status), [200, 200]);
    const [plusTrial, retriedTrial] = await Promise.all(plusResponses.map(async response => (await response.json()).subscription));
    assert.equal(plusTrial.planId, 'term');
    assert.equal(Date.parse(plusTrial.expiresAt) - Date.parse(plusTrial.startsAt), 7 * 86_400_000);
    assert.deepEqual(plusTrial, retriedTrial);
    const curriculumResponse = await requestCurriculum(plus);
    assert.equal(curriculumResponse.status, 200);
    assert.equal(curriculumResponse.headers.get('Cache-Control'), 'no-store');
    const curriculum = await curriculumResponse.json();
    const math = curriculum.term1.find((s: any) => s.id === 'math-1');
    assert.deepEqual(math.units.map((u: any) => u.lessons.length), [10, 9, 9, 9]);
    const core = math.units[0].lessons.filter((l: any) => l.syllabusCode);
    assert.equal(core.flatMap((l: any) => l.questions).filter((q: any) => q.id.startsWith(q.lessonId + '-review-')).length, 124);
    assert.match(math.units[3].lessons[8].summaryContent, /نظرية المفصلة/);
    assert.equal((await requestCurriculum(pending)).status, 403);
    assert.deepEqual((await (await requestAccount(standard)).json()).subscription, standardTrial);
    assert.deepEqual((await (await requestAccount(plus)).json()).subscription, plusTrial);
    assert.equal((await requestAccount(plus, { planId: 'monthly' })).status, 409);

    const { source: _trialSource, ...legacyFields } = standardTrial;
    await doc(standard).set(legacyFields);
    const upgradeResponses = await Promise.all([
      requestAccount(standard, { planId: 'term' }), requestAccount(standard, { planId: 'term' }),
    ]);
    assert.deepEqual(upgradeResponses.map(response => response.status), [200, 200]);
    const [upgradedTrial, retriedUpgrade] = await Promise.all(
      upgradeResponses.map(async response => (await response.json()).subscription),
    );
    assert.equal(upgradedTrial.planId, 'term');
    assert.equal(Date.parse(upgradedTrial.expiresAt) - Date.parse(upgradedTrial.startsAt), 7 * 86_400_000);
    assert(Date.parse(upgradedTrial.startsAt) >= Date.parse(standardTrial.startsAt));
    assert.deepEqual(upgradedTrial, retriedUpgrade);
    assert.deepEqual((await (await requestAccount(standard)).json()).subscription, upgradedTrial);
    assert.equal((await requestAccount(standard, { planId: 'monthly' })).status, 409);

    await doc(standard).update({ expiresAt: '2000-01-01T00:00:00.000Z' });
    assert.equal((await (await requestAccount(standard)).json()).subscription.status, 'expired');
    assert.equal((await requestCurriculum(standard)).status, 403);
    assert.equal((await requestAccount(standard, { planId: 'monthly' })).status, 409);
    assert.equal((await requestAccount(standard, { planId: 'term' })).status, 409);
    const legacyTrial = { ...legacyFields, expiresAt: new Date(Date.now() + 14 * 86_400_000).toISOString() };
    await doc(legacy).set(legacyTrial);
    assert.deepEqual((await (await requestAccount(legacy)).json()).subscription, legacyTrial);
    await doc(legacy).update({ expiresAt: '2000-01-01T00:00:00.000Z' });
    assert.equal((await (await requestAccount(legacy)).json()).subscription.status, 'expired');
    assert.equal((await requestAccount(legacy, { planId: 'term' })).status, 200);

    const paid = { ...standardTrial, status: 'active', source: 'gumroad', aiUsageLimit: 50 };
    await doc(pending).set(paid);
    assert.equal((await requestAccount(pending, { planId: 'term' })).status, 409);
    assert.deepEqual((await doc(pending).get()).data(), paid);
    await doc(pending).update({ status: 'expired', expiresAt: '2000-01-01T00:00:00.000Z' });
    assert.equal((await requestAccount(pending, { planId: 'term' })).status, 409);
  } finally {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

test('private support inbox accepts guest complaints and requires the verified recipient to read them', async () => {
  process.env.GOOGLE_APPLICATION_CREDENTIALS = 'emulator-only-initialized-app';
  const {installComplaintRoutes} = await import('../server/complaints');
  const {adminServices} = await import('../server/admin');
  const email = 'inbox@example.test';
  const api = express();
  const previousId = process.env.COMPLAINTS_PUBLIC_FORM_ID;
  process.env.COMPLAINTS_PUBLIC_FORM_ID = 'b'.repeat(32);
  installComplaintRoutes(api, email);
  const server = api.listen(0,'127.0.0.1');
  try {
    await new Promise<void>(resolve => server.once('listening',resolve));
    const address = server.address();
    assert(address && typeof address !== 'string');
    const endpoint = `http://127.0.0.1:${address.port}/api/complaints`;
    const submit = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({page:'home',topic:'مشكلة تقنية',message:'مشكلة في عرض الصفحة'})});
    assert.equal(submit.status,201);
    const {reference, receipt} = await submit.json();
    assert.match(reference,/^ITQ-[A-Z0-9]{10}$/);
    const notify = (key:string, accepted:boolean) => fetch(endpoint+'/notification', {
      method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({receipt:key,accepted}),
    });
    assert.equal((await notify(reference,true)).status,400);
    assert.equal((await notify(receipt,false)).status,204);
    assert.equal((await notify(receipt,true)).status,400);
    const read = (id = '') => fetch(endpoint + '/inbox', {headers: {Authorization:'Bearer ' + id}});
    assert.equal((await read()).status,403);
    const signin = async (action: string, address: string) => {
      const res = await fetch(`${authRoot}/identitytoolkit.googleapis.com/v1/accounts:${action}?key=demo`, {
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email:address,password:'fixture-password',returnSecureToken:true})});
      assert(res.ok);
      return res.json();
    };
    const owner = await signin('signUp',email);
    assert.equal((await read(owner.idToken)).status,403);
    for (const id of [uid,owner.localId]) await getAuth(app).updateUser(id,{emailVerified:true});
    const other = await signin('signInWithPassword','rules@example.test');
    assert.equal((await read(other.idToken)).status,403);
    const verified = await signin('signInWithPassword',email);
    const res = await read(verified.idToken);
    assert.equal(res.status,200);
    const {reports} = await res.json();
    assert.equal(reports[0].reference,reference);
    assert.equal(reports[0].browserMailStatus,'unconfirmed');
    assert.equal(reports[0].receipt,undefined);
    assert.equal(reports[0].message,'مشكلة في عرض الصفحة');
    const path = 'support_complaints/' + reports[0].id;
    assert.equal((await request(path,'GET',undefined,false)).status,403);
    assert.equal((await request(path)).status,403);
    await adminServices().db.doc(path).delete();
  } finally {
    server.close();
    if (previousId) process.env.COMPLAINTS_PUBLIC_FORM_ID = previousId;
    else delete process.env.COMPLAINTS_PUBLIC_FORM_ID;
  }
});
