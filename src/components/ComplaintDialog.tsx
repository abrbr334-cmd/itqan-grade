import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageSquareWarning, Send, X } from 'lucide-react';
import { complaintPages, complaintTopics } from '../config/complaints';

import { notifySupport } from '../config/complaintMail';

export function ComplaintDialog({ dialogRef, page }: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  page: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    if (message.trim().length < 5) {
      setError('اكتب وصفًا للمشكلة من ٥ أحرف على الأقل.');
      return;
    }
    const fields = new FormData(form);
    const report = {
      topic: String(fields.get('topic')), message: message.trim(),
      email: String(fields.get('email') ?? '').trim(), page,
    };
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(25_000),
        body: JSON.stringify({ ...report, website: fields.get('website') }),
      });
      const data = await response.json();
      if (!response.ok || data.status !== 'saved') {
        setError(data.error || 'تعذّر تأكيد الإرسال. حاول مرة أخرى.');
        return;
      }
      // Storage succeeds independently of a blocked or interrupted email notification.
      if (data.formId) {
        void notifySupport({ ...report, reference: data.reference, page: complaintPages[page] }, data.formId, data.receipt);
      }
      setReference(data.reference || '');
      setSaved(true);
      setMessage('');
    } catch {
      setError('تعذّر تأكيد الإرسال. تأكد من اتصالك وحاول مرة أخرى.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <dialog className="complaint" ref={dialogRef} aria-labelledby="complaint-heading"
      onClose={() => { setSaved(false); setError(''); }}>
      <header>
        <MessageSquareWarning size={23} />
        <h2 id="complaint-heading">الشكاوى والإبلاغ عن مشكلة</h2>
        <button type="button" aria-label="إغلاق الشكاوى" onClick={() => dialogRef.current?.close()}><X size={19} /></button>
      </header>
      {saved ? (
        <section className="complaint-result" role="status">
          <CheckCircle2 size={40} />
          <h3>شكرًا لك، استلمنا شكواك.</h3>
          {reference && <p>رقم الشكوى <strong><bdi>{reference}</bdi></strong></p>}
          <p>حُفظت في صندوق شكاوى إتقان لمراجعتها.</p>
          <button className="btn-dark" onClick={() => dialogRef.current?.close()}>تم</button>
        </section>
      ) : (
        <form onSubmit={submit}>
          <p>أنت تبلّغ عن مشكلة في صفحة <strong>{complaintPages[page]}</strong>.</p>
          <label>نوع الشكوى
            <select name="topic" required defaultValue="">
              <option value="" disabled>اختر نوع المشكلة</option>
              {complaintTopics.map(topic => <option key={topic}>{topic}</option>)}
            </select>
          </label>
          <label>وصف المشكلة
            <textarea name="message" rows={4} required minLength={5} maxLength={2000}
              value={message} onChange={event => setMessage(event.target.value)}
              placeholder="وش صار معك؟ إذا كان الخطأ في سؤال، اذكر المادة والدرس ورقم السؤال." />
          </label>
          <label>بريدك للرد عليك (اختياري)
            <input name="email" type="email" dir="ltr" autoComplete="email" maxLength={254} placeholder="name@example.com" />
          </label>
          <input name="website" type="text" hidden tabIndex={-1} autoComplete="off" />
          <p className="complaint-note">لا تكتب كلمة المرور أو بيانات الدفع. تُحفظ الشكوى لدى إتقان ٣٠ يومًا. قد نرسل نسخة إلى بريد الفريق عبر FormSubmit التي تحتفظ بها ٣٠ يومًا.</p>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="btn-dark" disabled={busy} aria-busy={busy}>
            {busy ? <><Loader2 size={16} className="animate-spin" /> جارٍ الإرسال…</> : <><Send size={16} /> إرسال الشكوى</>}
          </button>
        </form>
      )}
    </dialog>
  );
}
