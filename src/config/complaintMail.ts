export type Complaint = {
  page: string;
  topic: string;
  message: string;
  email: string;
  reference?: string;
};

// FormSubmit's AJAX endpoint accepts the public form ID in place of an email.
// Only the verified recipient can use their own address in their private inbox.
export async function forwardComplaint(report: Complaint, destination: string) {
  const response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(destination).replace('%40', '@'), {
    method: 'POST', keepalive: true,
    // FormSubmit verifies the site's origin. Never include the page path or query.
    referrerPolicy: 'strict-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // The provider can take over a minute to acknowledge a valid submission.
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify({
      _subject: ['إتقان', report.topic, report.reference].filter(Boolean).join(' | '),
      _url: location.origin + '/',
      'الصفحة': report.page,
      'نوع الشكوى': report.topic,
      message: report.message,
      ...(report.email ? { email: report.email } : {}),
    }),
  });
  if (!response.ok) return false;
  const data = await response.json();
  return data.success === true || data.success === 'true';
}

// Keep the support record even if the mail service is slow or unavailable.
export async function notifySupport(report: Complaint, formId: string, receipt?: string) {
  const accepted = await forwardComplaint(report, formId).catch(() => false);
  if (!receipt) return;
  await fetch('/api/complaints/notification', {
    method: 'POST', keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ receipt, accepted }),
  }).catch(() => {});
}
