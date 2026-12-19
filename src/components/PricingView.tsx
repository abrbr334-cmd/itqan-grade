import React, { useState } from 'react';
import {
  SUBSCRIPTION_PLANS,
  PLAN_TRIALS,
  SubscriptionPlanId,
  UserAccount,
  hasActiveSubscription,
  hasActiveTrial,
} from '../config/subscriptionConfig';
import { useAuth } from '../context/AuthContext';
import {
  Check,
  ArrowUpLeft,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Loader2,
} from 'lucide-react';
interface Props {
  user: UserAccount;
  onNavigateHome: () => void;
  onSignInForTrial: () => void;
  onOpenCheckout?: (id: string) => void;
}
export function PricingView({ user, onNavigateHome, onSignInForTrial, onOpenCheckout }: Props) {
  const { firebaseUser, isLoading, startTrial } = useAuth();
  const [busy, setBusy] = useState<SubscriptionPlanId | null>(null);
  const [error, setError] = useState('');
  const checkout = (id: string) => window.location.assign('/checkout?plan='+encodeURIComponent(id));
  const beginTrial = async (id: SubscriptionPlanId) => {
    if (!firebaseUser) {
      onSignInForTrial();
      return;
    }
    setBusy(id);
    setError('');
    try {
      await startTrial(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذّر بدء التجربة. حاول مرة أخرى.');
    } finally {
      setBusy(null);
    }
  };
  return (
    <div className="pricing-page">
      <button className="back-link" onClick={onNavigateHome}>
        <ArrowRight size={16} />
        الرئيسية
      </button>
      <div className="pricing-intro">
        <span className="eyebrow">مساحة أكبر لطموحك</span>
        <h1>
          خطتك اليوم.
          <br />
          <span>فرصتك لبكرة.</span>
        </h1>
        <p>
          اختر المساحة التي تناسب مذاكرتك.
          <br />
          أدوات واضحة، ومزايا تعرفها قبل الاشتراك.
        </p>
        <span className="billing-pill">
          اشتراك شهري <span>بالريال السعودي</span>
        </span>
      </div>
      {error && (
        <div role="alert" className="checkout-error">
          {error}
        </div>
      )}
      <div className="plans-grid">
        {SUBSCRIPTION_PLANS.map((p, i) => {
          const current =
            hasActiveSubscription(user) && user.subscription.planId === p.id;
          const trial = PLAN_TRIALS[p.id];
          const currentTrial = Boolean(firebaseUser) && hasActiveTrial(user) && user.subscription.planId === p.id;
          const canStartTrial = !firebaseUser || user.subscription.status === 'none';
          return (
            <article
              key={p.id}
              className={`plan-card ${p.popular ? 'featured' : ''}`}
            >
              <div className="plan-label">
                <span>{['للبداية', 'للاستمرار', 'للأفق الأوسع'][i]}</span>
                {p.popular && (
                  <span>
                    <Sparkles size={13} />
                    {p.badge}
                  </span>
                )}
              </div>
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <div className="plan-price">
                <strong>{p.price}</strong>
                <div>
                  ر.س<small>في الشهر</small>
                </div>
              </div>
              <button
                disabled={current}
                className={p.popular ? 'btn-light' : 'btn-dark'}
                onClick={() => onOpenCheckout ? onOpenCheckout(p.id) : checkout(p.id)}
              >
                {current ? (
                  'خطتك الحالية'
                ) : (
                  `اختر ${p.name.split(' ')[1]}`
                )}
                <ArrowUpLeft size={17} />
              </button>
              <div className="plan-trial">
                <p>تجربة مجانية لمدة {trial.label}{!trial.available && ' · قريبًا'}</p>
                {trial.available && (canStartTrial || currentTrial) && (
                  <button
                    type="button"
                    className="plan-trial-button"
                    disabled={isLoading || busy !== null || currentTrial}
                    onClick={() => beginTrial(p.id)}
                    aria-busy={busy === p.id}
                  >
                    {busy === p.id && <Loader2 size={16} className="animate-spin" />}
                    {currentTrial ? 'تجربتك مفعّلة' : busy === p.id ? 'جارٍ بدء التجربة…' : 'ابدأ التجربة المجانية'}
                  </button>
                )}
              </div>
              <div className="plan-divider" />
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={16} />
                    {f}
                  </li>
                ))}
              </ul>
              <small className="plan-foot">
                راجع تفاصيل الدفع الآمن قبل إتمام الاشتراك.
              </small>
            </article>
          );
        })}
      </div>
      <section className="plan-compare">
        <h2>كل شيء واضح، قبل ما تختار.</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ما الذي تحصل عليه؟</th>
                {SUBSCRIPTION_PLANS.map((p) => (
                  <th key={p.id}>{p.name.split(' ')[1]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['الدروس والأسئلة المتاحة', 'متاح', 'متاح', 'متاح'],
                ['رسائل المعلم شهرياً', '50', '150', '400'],
                ['نتائج الاختبارات وسجل الأخطاء', 'متاح', 'متاح', 'متاح'],
                ['عرض وحفظ الملخصات PDF', 'متاح', 'متاح', 'متاح'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) =>
                    i ? <td key={i}>{v}</td> : <th key={i}>{v}</th>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="pricing-faq">
        <span className="eyebrow">أسئلة تستحق جواباً</span>
        <h2>قبل خطوتك التالية.</h2>
        {[
          [
            'هل أقدر أجرب قبل الاشتراك؟',
            'تبدأ التجربة عند تفعيلها من صفحة الباقات بعد تسجيل الدخول. التجربة متاحة مرة واحدة لكل حساب، ولا تتطلب بطاقة دفع.',
          ],
          [
            'هل المعلم يعطي إجابات جاهزة ومكررة؟',
            'المعلم يستخدم السؤال وسياق الدرس والمحادثة لإعداد إجابة. إذا كانت خدمة الذكاء الاصطناعي غير متاحة، يظهر تنبيه واضح.',
          ],
          [
            'متى يتفعّل الاشتراك؟',
            'بعد إتمام الدفع وتحقق الخادم من إشعار البوابة. الضغط على اختيار الباقة وحده لا يفعّل اشتراكاً.',
          ],
          [
            'هل الاشتراك يتجدد تلقائياً؟',
            'تعرض صفحة بوابة الدفع شروط التجديد والإلغاء قبل تأكيد الشراء.',
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={17} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
