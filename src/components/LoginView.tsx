import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserAccount } from '../config/subscriptionConfig';
import { Brand, LearningSculpture, GoogleIcon } from './Brand';
import {
  ArrowRight,
  ArrowUpLeft,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
interface Props {
  user: UserAccount;
  onNavigateHome: () => void;
  onNavigateAccount: () => void;
  onNavigatePricing: () => void;
}
export function LoginView(p: Props) {
  const a = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (a.firebaseUser) p.onNavigateAccount();
  }, [a.firebaseUser?.uid, p.onNavigateAccount]);

  const google = async () => {
    setBusy(true);
    try {
      await a.signInWithGoogle();
    } finally {
      setBusy(false);
    }
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      if (mode === 'reset') {
        if (await a.resetPassword(email))
          setMessage('إذا كان البريد مسجلاً، ستصلك رسالة استعادة كلمة المرور.');
      } else {
        const ok = await a.signInWithEmail(
          email,
          password,
          mode === 'register' ? name : undefined,
        );
        if (ok) p.onNavigateAccount();
      }
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="auth-page">
      <section className="auth-visual">
        <Brand />
        <span className="auth-kicker">MAKE ROOM FOR WHAT YOU CAN BECOME.</span>
        <LearningSculpture />
        <div className="auth-promise">
          <span className="eyebrow light">المعرفة تبني أكثر من درجة</span>
          <h2>
            قدراتك أكبر.
            <br />
            <span>خلّها تظهر.</span>
          </h2>
          <p>
            دروسك، أسئلتك، وإنجازاتك.
            <br />
            كلها في مساحة تساعدك تكمل.
          </p>
        </div>
        <span className="auth-index">ITQAN / FIRST SECONDARY</span>
      </section>
      <section className="auth-form-wrap">
        <button className="auth-back" onClick={p.onNavigateHome}>
          <ArrowRight size={15} />
          العودة للرئيسية
        </button>
        <div className="auth-form">
          <span className="eyebrow">
            {a.firebaseUser ? 'YOUR NEXT CHAPTER' : 'A FRESH START'}
          </span>
          <h1>
            {a.firebaseUser
              ? 'مكانك، محفوظ.'
              : mode === 'register'
                ? 'بدايتك تستاهل.'
                : mode === 'reset'
                  ? 'نرجعك لحسابك.'
                  : 'حيّاك من جديد.'}
          </h1>
          <p className="auth-subtitle">
            {a.firebaseUser
              ? 'كل خطوة تعلّمتها تقرّبك من اللي تبغاه.'
              : mode === 'register'
                ? 'أنشئ حسابك، وابدأ رحلة أول ثانوي بخطوة أوضح.'
                : mode === 'reset'
                  ? 'أدخل بريدك لنرسل لك رابط استعادة كلمة المرور.'
                  : 'ادخل حسابك، وكمّل من آخر فكرة أتقنتها.'}
          </p>
          {a.authError && (
            <div role="alert" className="auth-error">
              {a.authError}
            </div>
          )}
          {a.syncMessage && (
            <div role="status" className="auth-note">
              {a.syncMessage}
            </div>
          )}
          {message && (
            <div role="status" className="auth-note">
              {message}
            </div>
          )}
          {a.firebaseUser ? (
            <div className="signed-card">
              <CheckCircle2 />
              <h3>{p.user.name}</h3>
              <p dir="ltr">{p.user.email}</p>
              <button className="btn-light" onClick={p.onNavigateAccount}>
                اذهب لمساحتك
                <ArrowUpLeft size={17} />
              </button>
              <button className="auth-link" onClick={a.signOutUser}>
                تسجيل الخروج
              </button>
            </div>
          ) : (
            <>
              {mode !== 'reset' && (
                <>
                  <button
                    type="button"
                    disabled={busy || a.isLoading}
                    aria-busy={busy}
                    className="google-button"
                    onClick={google}
                  >
                    {busy ? <Loader2 className="animate-spin" size={18} /> : <GoogleIcon />}
                    {busy ? 'جارٍ تسجيل الدخول…' : 'المتابعة باستخدام Google'}
                  </button>
                  <div className="auth-divider">
                    <span>أو باستخدام البريد الإلكتروني</span>
                  </div>
                  {a.authError?.includes('النافذة') && (
                    <button
                      className="auth-link"
                      onClick={a.signInWithGoogleRedirect}
                    >
                      المتابعة بإعادة التوجيه
                    </button>
                  )}
                </>
              )}
              <form onSubmit={submit} className="login-fields">
                {mode === 'register' && (
                  <label>
                    <span>اسمك</span>
                    <input
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="بماذا نناديك؟"
                    />
                  </label>
                )}
                <label>
                  <span>البريد الإلكتروني</span>
                  <div className="auth-input">
                    <Mail size={18} />
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      dir="ltr"
                    />
                  </div>
                </label>
                {mode !== 'reset' && (
                  <label>
                    <span>كلمة المرور</span>
                    <div className="auth-input">
                      <Lock size={18} />
                      <input
                        type={show ? 'text' : 'password'}
                        minLength={6}
                        required
                        autoComplete={
                          mode === 'register'
                            ? 'new-password'
                            : 'current-password'
                        }
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="كلمة المرور"
                      />
                      <button
                        type="button"
                        aria-label={
                          show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'
                        }
                        onClick={() => setShow(!show)}
                      >
                        {show ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </label>
                )}
                {mode === 'login' && (
                  <button
                    type="button"
                    className="forgot-link"
                    onClick={() => {
                      setMode('reset');
                      a.clearAuthError();
                    }}
                  >
                    نسيت كلمة المرور؟
                  </button>
                )}
                <button className="btn-light auth-submit" disabled={busy}>
                  {busy ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <>
                      {mode === 'register'
                        ? 'أنشئ حسابك'
                        : mode === 'reset'
                          ? 'أرسل رابط الاستعادة'
                          : 'تسجيل الدخول'}
                      <ArrowUpLeft size={18} />
                    </>
                  )}
                </button>
              </form>
              <div className="auth-switch">
                {mode === 'login' ? 'أول مرة هنا؟' : 'عندك حساب؟'}
                <button
                  onClick={() => {
                    setMode(mode === 'login' ? 'register' : 'login');
                    a.clearAuthError();
                    setMessage('');
                  }}
                >
                  {mode === 'login' ? 'أنشئ حسابك' : 'تسجيل الدخول'}
                </button>
              </div>
            </>
          )}
          <div className="auth-fine">تعلّم على وتيرتك. كل يوم خطوة جديدة.</div>
        </div>
      </section>
    </div>
  );
}
