import assert from 'node:assert/strict';
import { once } from 'node:events';
import test, { type TestContext } from 'node:test';
import express from 'express';
import { installComplaintRoutes } from '../server/complaints';

const report = {page: 'pricing', topic: 'مشكلة تقنية', message: 'لا تظهر الباقات عندي'};
async function fixture(t: TestContext, send: typeof fetch, inbox = 'owner@example.test') {
  const app = express();
  installComplaintRoutes(app, inbox, send);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => { server.close(); });
  const address = server.address();
  assert(address && typeof address !== 'string');
  return (fields = {}, headers = {}) => fetch(`http://127.0.0.1:${address.port}/api/complaints`, {
    method: 'POST', headers: {'Content-Type': 'application/json', ...headers},
    body: JSON.stringify({...report, ...fields}),
  });
}

test('guest complaint uses one fixed destination, a whitelisted subject and optional reply address', async t => {
  const payloads: any[] = [];
  const post = await fixture(t, async (url, options) => {
    assert.equal(url, 'https://formsubmit.co/ajax/owner@example.test');
    payloads.push(JSON.parse(String(options?.body)));
    return Response.json({success:'true'});
  });
  const res = await post({email:'reply@example.test', _cc:'extra@example.test', _subject:'custom', accountId:'unknown'});
  assert.deepEqual(await res.json(), {status:'accepted'});
  assert.equal(payloads[0].email, 'reply@example.test');
  assert.equal(payloads[0]._cc, undefined);
  assert.equal(payloads[0].accountId, undefined);
  assert.equal(payloads[0]._subject, 'إتقان | مشكلة تقنية');
  assert.equal(payloads[0]['الصفحة'], 'الاشتراكات');
  assert.equal(payloads[0].message, report.message);
  assert.equal((await post()).status, 200);
  assert.equal(payloads[1].email, undefined);
});

test('reject invalid fields, header injection, bot submissions and cross-site requests before forwarding', async t => {
  let sent = 0;
  const post = await fixture(t, async () => { sent++; return Response.json({success:true}); });
  for (const fields of [{page:'__proto__'}, {topic:'bad'}, {message:'   '}, {message:'x'.repeat(2001)},
    {website:'spam'}, {email:'a@b.com\r\nBcc: a@a.com'}, {email: ['a@b.com']}]) {
    assert.equal((await post(fields)).status, 400);
  }
  assert.equal((await post({}, {'sec-fetch-site':'cross-site'})).status, 403);
  assert.equal(sent, 0);
  for (let i = 0; i < 4; i++) assert.equal((await post()).status, 200);
  const throttled = await post();
  assert.equal(throttled.status, 429);
  assert(throttled.headers.has('Retry-After'));
  assert.equal(sent, 4);
});

test('distinguish held complaints from delivery errors without exposing contact data', async t => {
  const pending = await fixture(t, async () => Response.json({success:'false', message:'This form needs Activation.'}));
  const response = await pending();
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), {status:'pending_activation'});
  for (const send of [
    async () => Response.json({success:'false', message:'owner@example.test'}),
    async () => Response.json({success:true}, {status:500}),
    async () => { throw new Error('owner@example.test'); },
  ]) {
    const post = await fixture(t, send);
    const res = await post();
    assert.equal(res.status, 502);
    assert(!(await res.text()).includes('owner@example.test'));
  }
  const unconfigured = await fixture(t, async () => Response.json({success:true}), '');
  assert.equal((await unconfigured()).status, 503);
});
