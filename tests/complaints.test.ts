import assert from 'node:assert/strict';
import { once } from 'node:events';
import test, { type TestContext } from 'node:test';
import express from 'express';
import { installComplaintRoutes } from '../server/complaints';

const reportData = {page: 'pricing', topic: 'مشكلة تقنية', message: 'لا تظهر الباقات عندي'};
async function fixture(t: TestContext, save: (report: typeof reportData) => Promise<void>, inbox = 'owner@example.test') {
  const app = express();
  installComplaintRoutes(app, inbox, save);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => { server.close(); });
  const address = server.address();
  assert(address && typeof address !== 'string');
  return (fields = {}, headers = {}) => fetch(`http://127.0.0.1:${address.port}/api/complaints`, {
    method: 'POST', headers: {'Content-Type': 'application/json', ...headers},
    body: JSON.stringify({...reportData, ...fields}),
  });
}

test('save only intended report fields and return the public form ID without exposing the recipient', async t => {
  const payloads: unknown[] = [];
  const post = await fixture(t, async report => { payloads.push(report); });
  const original = process.env.COMPLAINTS_PUBLIC_FORM_ID;
  t.after(() => {
    if (original) process.env.COMPLAINTS_PUBLIC_FORM_ID = original;
    else delete process.env.COMPLAINTS_PUBLIC_FORM_ID;
  });
  process.env.COMPLAINTS_PUBLIC_FORM_ID = 'owner@example.test';
  const res = await post({email:'reply@example.test', _cc:'extra@example.test', _subject:'custom', accountId:'unknown'});
  assert.deepEqual(await res.json(), {status:'saved'});
  assert.deepEqual(payloads[0], {...reportData, page:'الاشتراكات', email:'reply@example.test'});
  process.env.COMPLAINTS_PUBLIC_FORM_ID = 'a'.repeat(32);
  assert.deepEqual(await (await post()).json(), {status:'saved', formId:'a'.repeat(32)});
  assert.deepEqual(payloads[1], {...reportData, page:'الاشتراكات', email:''});
});

test('reject invalid fields, header injection, bot submissions and cross-site requests before forwarding', async t => {
  let sent = 0;
  const post = await fixture(t, async () => { sent++; });
  for (const fields of [{page:'__proto__'}, {topic:'bad'}, {message:'   '}, {message:'x'.repeat(2001)},
    {website:'spam'}, {email:'a@b.com\r\nBcc: a@a.com'}, {email: ['a@b.com']}]) {
    assert.equal((await post(fields)).status, 400);
  }
  assert.equal((await post({}, {'sec-fetch-site':'cross-site'})).status, 403);
  assert.equal(sent, 0);
  for (let i = 0; i < 4; i++) assert.equal((await post()).status, 201);
  const throttled = await post();
  assert.equal(throttled.status, 429);
  assert(throttled.headers.has('Retry-After'));
  assert.equal(sent, 4);
});

test('storage errors and unconfigured inbox do not report success or leak addresses', async t => {
  const save = async () => { throw new Error('owner@example.test'); };
  const post = await fixture(t, save);
  const res = await post();
  assert.equal(res.status, 503);
  assert(!(await res.text()).includes('owner@example.test'));
  const unconfigured = await fixture(t, save, '');
  assert.equal((await unconfigured()).status, 503);
});
