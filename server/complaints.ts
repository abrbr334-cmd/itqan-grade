import express from 'express';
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

export function installComplaintRoutes(
  app: express.Express,
  inbox = process.env.COMPLAINTS_EMAIL?.trim(),
  send = fetch,
) {
  // Keep only counters, never complaint text or contact details.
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

    let stage = 'configuration';
    try {
      // Keep the same form identity across tabs and never relay query parameters.
      const origin = new URL(process.env.APP_BASE_URL || 'https://itqan-grade-node.onrender.com').origin;
      stage = 'connection';
      const response = await send('https://formsubmit.co/ajax/' + inbox, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', Accept: 'application/json',
          'User-Agent': 'Itqan/1.0 (+' + origin + ')',
          Origin: origin, Referer: origin + '/',
        },
        redirect: 'manual',
        signal: AbortSignal.timeout(45_000),
        body: JSON.stringify({
          _subject: 'إتقان | ' + report.topic,
          _url: origin + '/',
          _template: 'table',
          'الصفحة': report.page,
          'نوع الشكوى': report.topic,
          message: report.message,
          ...(report.email ? {email: report.email} : {}),
        }),
      });
      stage = 'HTTP ' + response.status;
      if (response.headers.get('cf-mitigated') === 'challenge') stage += ' challenge';
      if (!response.ok) throw new Error();
      const data = await response.json();
      stage += ' rejected';
      if (data.success === true || data.success === 'true') {
        res.json({status: 'accepted'});
        return;
      }
      // FormSubmit holds submissions until the recipient activates the form.
      if (/this form needs activation/i.test(data.message ?? '')) {
        res.status(202).json({status: 'pending_activation'});
        return;
      }
      throw new Error();
    } catch (error) {
      // Do not log the provider URL, raw errors, submission or provider response.
      const cause = error instanceof Error ? error.cause as {code?: string} : undefined;
      const code = cause?.code && /^[A-Z_0-9]{2,40}$/.test(cause.code) ? cause.code : '';
      console.warn('Complaint forwarding failed', stage, code);
      res.status(502).json({error: 'تعذّر تأكيد إرسال الشكوى. احتفظنا بالنص هنا لتعيد المحاولة.'});
    }
  });
}
