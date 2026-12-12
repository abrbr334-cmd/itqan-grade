import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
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
 const trial=await accountEntitlement(uid);assert.equal(trial.status,'trial');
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
