import React, { useEffect, useState } from 'react';
import { Inbox, Mail } from 'lucide-react';
import type { User } from 'firebase/auth';
import { forwardComplaint, type Complaint } from '../config/complaintMail';

type Report = Complaint & { id: string; createdAt: number; browserMailStatus?: 'accepted' | 'unconfirmed' };

function SendCopy({ report, email }: { report: Report; email: string }) {
  const [state, setState] = useState('idle');
  const forward = async () => {
    setState('busy');
    const ok = await forwardComplaint(report, email).catch(() => false);
    setState(ok ? 'sent' : 'failed');
  };
  return (
    <div>
      <button className="btn-dark" disabled={state === 'busy' || state === 'sent'} onClick={forward}>
        <Mail size={15} />
        {state === 'busy' ? 'جارٍ الإرسال…' : state === 'sent' ? 'قُبل طلب الإرسال' : 'أرسل نسخة إلى بريدي'}
      </button>
      {state === 'failed' && <p role="alert">تعذّر تأكيد الإرسال. تأكد من تفعيل بريد FormSubmit.</p>}
    </div>
  );
}

export function ComplaintInbox({ user }: { user: User }) {
  const [reports, setReports] = useState<Report[] | null>(null);
  const [more, setMore] = useState(false);
  const [before, setBefore] = useState<number>();
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      const token = await user.getIdToken();
      const response = await fetch('/api/complaints/inbox' + (before ? '?before=' + before : ''), {
        headers: { Authorization: 'Bearer ' + token }, signal: controller.signal,
      });
      if (response.status === 403) return;
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (controller.signal.aborted) return;
      setReports(prev => before ? [...(prev || []), ...data.reports] : data.reports);
      setMore(data.more);
    };
    void load().catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [user, before]);

  if (!reports || !user.email) return null;
  return (
    <details className="support-inbox account-detail-card">
      <summary><Inbox size={20} /> صندوق الشكاوى</summary>
      <p>بلاغات آخر ٣٠ يومًا. لا تظهر إلا لصاحب بريد الاستقبال الموثّق.</p>
      {!reports.length && <p>ما عندك بلاغات حاليًا.</p>}
      {reports.map(report => (
        <article key={report.id}>
          <h3>{report.topic} · {report.page}</h3>
          {report.reference && (
            <p>
              <bdi>{report.reference}</bdi> · {report.browserMailStatus === 'accepted'
                ? 'أبلغ المتصفح أن خدمة البريد قبلت الطلب'
                : 'لا يوجد تأكيد من خدمة البريد'}
              {' · '}
              <a target="_blank" rel="noreferrer" className="underline"
                href={'https://mail.google.com/mail/u/?authuser=' + encodeURIComponent(user.email!) +
                  '#search/' + encodeURIComponent('in:anywhere from:submissions@formsubmit.co subject:"' + report.reference + '"')}>
                ابحث في Gmail
              </a>
            </p>
          )}
          <time>{new Date(report.createdAt).toLocaleString('ar-SA', {timeZone:'Asia/Riyadh'})}</time>
          <p dir="auto">{report.message}</p>
          {report.email && <p>بريد الرد <bdi>{report.email}</bdi></p>}
          <SendCopy report={report} email={user.email} />
        </article>
      ))}
      {more && <button className="btn-dark" onClick={() => setBefore(reports.at(-1)?.createdAt)}>بلاغات أقدم</button>}
      {error && <p role="alert">تعذّر تحميل البلاغات الأقدم. أعد فتح حسابك.</p>}
    </details>
  );
}
