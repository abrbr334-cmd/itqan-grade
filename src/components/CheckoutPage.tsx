import React, { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, CreditCard, RefreshCw, LockKeyhole } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../config/subscriptionConfig';
import { useAuth } from '../context/AuthContext';
export function CheckoutPage({planId,onBack}:{planId:string;onBack:()=>void}) {
  const plan = SUBSCRIPTION_PLANS.find(p=>p.id===planId);
  const auth = useAuth();
  const [config,setConfig] = useState<{mode:string;checkoutEnabled:boolean;currencyNote:string}|null>(null);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [tester,setTester] = useState(false);
  const [testLink,setTestLink] = useState<{uid:string;planId:string;url:string}|null>(null);
  useEffect(() => {
    if (plan?.purchaseAvailable === false) return;
    const controller = new AbortController();
    fetch('/api/billing/config',{signal:controller.signal}).then(r => { if(!r.ok) throw new Error(); return r.json(); })
      .then(setConfig).catch(() => { if(!controller.signal.aborted) setMessage('تعذر تحميل حالة الدفع. أعد فتح الصفحة.'); });
    return () => controller.abort();
  },[plan]);
  useEffect(() => {
    const controller = new AbortController();
    setTester(false); setTestLink(null);
    const user = auth.firebaseUser;
    if(user && config?.mode === 'test') user.getIdToken().then(token =>
      fetch('/api/billing/test-access',{headers:{Authorization:`Bearer ${token}`},signal:controller.signal}))
      .then(r=>r.ok?r.json():{testCheckoutEnabled:false})
      .then(data=>{if(!controller.signal.aborted)setTester(data.testCheckoutEnabled===true);})
      .catch(()=>{});
    return ()=>controller.abort();
  },[auth.firebaseUser?.uid,config?.mode,planId]);
  const checkout = async () => {
    if (!auth.firebaseUser) { setMessage('سجّل دخولك أولًا ثم ارجع إلى صفحة الدفع.'); return; }
    const user = auth.firebaseUser;
    setBusy(true); setMessage(''); setTestLink(null);
    try {
      const token = await auth.firebaseUser.getIdToken();
      const r = await fetch('/api/subscription/checkout', { method:'POST', headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({planId}) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || 'تعذر تجهيز الدفع.');
      if (data.checkoutUrl && data.mode === 'live') {
        const target = new URL(data.checkoutUrl);
        if(target.protocol !== 'https:' || !(target.hostname === 'gumroad.com' || target.hostname.endsWith('.gumroad.com'))) throw new Error('رابط الدفع غير صالح.');
        window.location.assign(target.toString());
      } else if(data.mode === 'test' && data.testCheckoutUrl && tester) {
        const target = new URL(data.testCheckoutUrl);
        if(target.protocol !== 'https:' || !target.hostname.endsWith('.gumroad.com')) throw new Error('رابط الاختبار غير صالح.');
        setTestLink({uid:user.uid,planId,url:target.toString()});
        setMessage('افتح الرابط وأنت داخل حساب التاجر. أكمل فقط إذا عرض Gumroad عبارة Test purchase ولم يطلب بطاقة أو تحصيلًا.');
      } else setMessage(data.message || 'الدفع الحقيقي متوقف.');
    } catch(e) { setMessage(e instanceof Error ? e.message : 'تعذر الاتصال بخدمة الدفع.'); }
    finally { setBusy(false); }
  };
  const refresh = async () => {
    setBusy(true); setMessage('');
    try { await auth.refreshSubscription(); setMessage('تم تحديث حالة الاشتراك. الإشعار قد يحتاج وقتًا قصيرًا للوصول.'); }
    catch { setMessage('تعذر تحديث الحالة. سجّل الدخول ثم حاول مجددًا.'); }
    finally { setBusy(false); }
  };
  if(!plan) return <button onClick={onBack}>العودة للباقات</button>;
  if (plan.purchaseAvailable === false) return (
    <div dir="rtl" className="pricing-page">
      <button className="back-link" onClick={onBack}><ArrowRight size={18} /> العودة للباقات</button>
      <div className="pricing-intro"><LockKeyhole size={24} /><h1>{plan.name}</h1><p>الباقة مقفلة حاليًا. ترقّب تجربتها المجانية لمدة أسبوع قريبًا.</p></div>
    </div>
  );
  const paid = auth.userAccount.subscription.status === 'active';
  return <main dir="rtl" className="pricing-page">
    <button className="back-link" onClick={onBack}><ArrowRight size={18}/> العودة للباقات</button>
    <div className="pricing-intro"><span className="eyebrow">إتقان | الاشتراكات</span><h1>إتمام الاشتراك</h1><p>راجع تفاصيل باقتك قبل الانتقال إلى صفحة الدفع الآمنة.</p></div>
    <div style={{maxWidth:650,margin:'0 auto'}}><article className="plan-card">
      <ShieldCheck size={28}/><h2>{plan.name}</h2><div className="plan-price"><strong>{plan.price}</strong><div>ر.س<small>شهريًا</small></div></div>
      <ul>{plan.features.map(f=><li key={f}>{f}</li>)}</ul>
      <p>اشتراك متجدد شهريًا حتى الإلغاء. أدر التجديد أو الإلغاء من «Subscription settings» في إيصال Gumroad. يبقى وصولك حتى نهاية الفترة المدفوعة ما لم تُسترد الدفعة أو يُنهَ الاشتراك.</p>
      <p>{config?.currencyNote || 'راجع المبلغ النهائي والعملة والضرائب في Gumroad قبل تأكيد الدفع.'}</p>
      {auth.firebaseUser && <p>استخدم بريد حسابك نفسه: <bdi>{auth.firebaseUser.email}</bdi></p>}
      {paid && <p role="status">اشتراكك الحالي مفعّل{auth.userAccount.subscription.mode === 'test' ? ' للاختبار' : ''}.</p>}
      <button className="btn-dark" onClick={checkout} disabled={busy || (!config?.checkoutEnabled && !tester) || paid}><CreditCard size={18}/>{busy ? 'جارٍ التحقق…' : config?.checkoutEnabled ? 'متابعة إلى Gumroad' : tester ? 'تجهيز شراء تجريبي لحساب الاختبار' : config?.mode === 'test' ? 'الدفع قيد الاختبار — لا تحصيل' : 'الدفع غير متاح حاليًا'}</button>
      {testLink?.uid === auth.firebaseUser?.uid && testLink?.planId === planId && <p><a className="back-link" href={testLink.url} target="_blank" rel="noopener noreferrer">فتح اختبار Gumroad — دون دفع حقيقي</a></p>}
      {auth.firebaseUser && <button className="back-link" onClick={refresh} disabled={busy}><RefreshCw size={16}/> تحديث حالة اشتراكي</button>}
      {message && <p role="status" className="checkout-error">{message}</p>}
      <small className="plan-foot">{config?.checkoutEnabled ? 'بيانات البطاقة تُدخل لدى Gumroad. يبدأ الوصول بعد تأكيد الدفع.' : 'الدفع الحقيقي معطّل حتى اكتمال الاختبارات وموافقة صاحب حساب التاجر المؤهل.'}</small>
    </article></div>
  </main>;
}
