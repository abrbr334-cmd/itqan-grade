import express from 'express';
import { randomUUID } from 'node:crypto';
import { adminConfigured, adminServices, requestUser } from './admin';
import type { Complaint } from '../src/config/complaintMail';
import { complaintPages, complaintTopics } from '../src/config/complaints';

const validEmail = (value: string) =>
  value.length <= 254 && /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value);

function parseComplaint(body: any) {
  const { page, topic, message, email = '', website } = body ?? {};
  if (website || typeof page !== 'string' || !Object.hasOwn(complaintPages, page)
    || !complaintTopics.includes(topic) || typeof message !== 'string'
    || message.trim().length < 5 || message.length > 2000
    || typeof email !== 'string' || (email !== '' && !validEmail(email))) return null;
  return { page: complaintPages[page], topic, message: message.trim(), email };
}

const retention = 30 * 86400_000;

function complaints() {
  return adminServices().db.collection('support_complaints');
}

async function saveComplaint(report: Complaint) {
  const doc = complaints().doc();
  const reference = 'ITQ-' + doc.id.slice(0, 10).toUpperCase();
  await doc.create({ ...report, createdAt: Date.now(), reference });
  return { reference, doc };
}

async function removeExpired() {
  const expired = await complaints().where('createdAt', '<=', Date.now() - retention).limit(200).get();
  if (!expired.empty) {
    const batch = adminServices().db.batch();
    expired.docs.forEach(doc => batch.delete(doc.ref));
    await batch.commit();
  }
}

export function installComplaintRoutes(
  app: express.Express,
  inbox = process.env.COMPLAINTS_EMAIL?.trim(),
  save: (report: Complaint) => Promise<Awaited<ReturnType<typeof saveComplaint>> | void> = saveComplaint,
) {
  if (adminConfigured) {
    const clean = () => void removeExpired().catch(() => console.warn('Support retention cleanup unavailable'));
    setInterval(clean, 3600_000).unref();
    clean();
  }

  // Only the verified owner of the configured inbox can read reports.
  app.get('/api/complaints/inbox', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const owner = await requestUser(req).catch(() => null);
    if (!owner?.email_verified || !inbox || owner.email?.toLowerCase() !== inbox.toLowerCase()) {
      res.status(403).json({error:'غير مصرح'});
      return;
    }
    try {
      const before = Number(req.query.before) || Date.now() + 1;
      const result = await complaints().where('createdAt', '>', Date.now() - retention)
        .where('createdAt', '<', before).orderBy('createdAt', 'desc').limit(51).get();
      res.json({ reports: result.docs.slice(0,50).map(doc => ({...doc.data(), id:doc.id})), more: result.size > 50 });
    } catch {
      res.status(503).json({error:'تعذّر فتح الشكاوى حاليًا.'});
    }
  });

  // A one-time receipt lets the submitting browser report the relay result.
  // This is diagnostic only. It cannot prove delivery to the inbox.
  const pending = new Map<string, Awaited<ReturnType<typeof saveComplaint>>['doc']>();
  app.post('/api/complaints/notification', express.json({limit:'1kb'}), async (req, res) => {
    const { receipt, accepted } = req.body ?? {};
    const doc = pending.get(receipt);
    if (!doc || typeof accepted !== 'boolean') {
      res.sendStatus(400);
      return;
    }
    pending.delete(receipt);
    try {
      await doc.update({ browserMailStatus: accepted ? 'accepted' : 'unconfirmed' });
      res.sendStatus(204);
    } catch {
      res.sendStatus(503);
    }
  });

  // Rate limits are local and do not save IP addresses with the reports.
  const counts = new Map<string, number>();
  let total = 0;
  let resetAt = 0;
  app.post('/api/complaints', express.json({limit: '16kb'}), async (req, res) => {
    res.set('Cache-Control', 'no-store');
    if (!req.is('application/json') || req.get('sec-fetch-site') === 'cross-site') {
      res.status(403).json({error: 'أرسل الشكوى من موقع إتقان.'});
      return;
    }
    const report = parseComplaint(req.body);
    if (!report) {
      res.status(400).json({error: 'راجع وصف المشكلة وبريد الرد ثم حاول مجددًا.'});
      return;
    }
    if (!inbox || !validEmail(inbox)) {
      res.status(503).json({error: 'استقبال الشكاوى غير متاح مؤقتًا.'});
      return;
    }

    const now = Date.now();
    if (now >= resetAt) {
      counts.clear();
      total = 0;
      resetAt = now + 10 * 60_000;
    }
    const ip = req.ip ?? 'unknown';
    const count = counts.get(ip) ?? 0;
    if (count >= 4 || total >= 100) {
      res.set('Retry-After', String(Math.ceil((resetAt - now) / 1000)));
      res.status(429).json({error: 'وصلنا عدد كبير من المحاولات. حاول بعد بضع دقائق.'});
      return;
    }
    counts.set(ip, count + 1);
    total++;

    try {
      const saved = await save(report);
      // This optional, public ID is provided by FormSubmit after activation.
      // Never expose the destination email, even if misconfigured as an ID.
      const id = process.env.COMPLAINTS_PUBLIC_FORM_ID?.trim();
      const formId = id && /^[a-f0-9]{32}$/i.test(id) ? id : undefined;
      let receipt: string | undefined;
      if (saved && formId) {
        const key = randomUUID();
        pending.set(key, saved.doc);
        setTimeout(() => pending.delete(key), 5 * 60_000).unref();
        receipt = key;
      }
      res.set('Cache-Control','no-store');
      res.status(201).json({status:'saved', formId, reference: saved ? saved.reference : undefined, receipt});
    } catch {
      res.status(503).json({error: 'تعذّر حفظ الشكوى. احتفظنا بالنص هنا لتعيد المحاولة.'});
    }
  });
}
