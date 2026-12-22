import { ComplaintInbox } from './ComplaintInbox';
import { OrdersView } from './OrdersView';
import React, { useState } from 'react';
import {
  UserAccount,
  SUBSCRIPTION_PLANS,
  hasActiveSubscription,
  hasActiveTrial,
} from '../config/subscriptionConfig';
import { StudentProgress, Subject } from '../types';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from './Brand';
import { updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  ArrowUpLeft,
  LogOut,
  BookOpen,
  Target,
  Flame,
  CheckCircle2,
  LayoutDashboard,
  Trophy,
  ChevronDown,
  UserRound,
  Settings,
  ShoppingBag,
  LockKeyhole,
} from 'lucide-react';
interface Props {
  user: UserAccount;
  canStudy: boolean;
  onUpdateUser: (x: any) => void;
  onNavigatePricing: () => void;
  progress: StudentProgress;
  subjects: Subject[];
  onOpenLesson: (s: string, u: string, l: string) => void;
  onOpenSubject: (s: string) => void;
  onNavigateTab: (s: string) => void;
}
export function AccountView(p: Props) {
  const a = useAuth();
  const [section, setSection] = useState<'overview' | 'achievements' | 'courses' | 'profile' | 'settings' | 'orders'>('overview');
  const [courseFilter, setCourseFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [displayName, setDisplayName] = useState(p.user.name);
  const [saving, setSaving] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState('');
  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    const name = displayName.trim();
    if (!a.firebaseUser || !name || name.length > 128) return;
    setSaving(true);
    setSettingsMessage('');
    try {
      await updateProfile(a.firebaseUser, { displayName: name });
      p.onUpdateUser((previous: UserAccount) => ({ ...previous, name }));
      try {
        await setDoc(doc(db, 'users', a.firebaseUser.uid), { displayName: name, updatedAt: new Date().toISOString() }, { merge: true });
        setSettingsMessage('تم حفظ الاسم بنجاح.');
      } catch {
        setSettingsMessage('تم تحديث اسم حسابك، وتعذرت مزامنة الملف التعليمي حاليًا.');
      }
    } catch {
      setSettingsMessage('تعذر حفظ الاسم. تحقق من الاتصال وحاول مجددًا.');
    } finally {
      setSaving(false);
    }
  };
  const completedIds = new Set(p.progress.completedLessonIds);
  const startedIds = new Set(p.progress.inProgressLessonIds);
  const courses = p.subjects.map(subject => {
    const lessons = subject.units.flatMap(unit => unit.lessons);
    const completed = lessons.filter(lesson => completedIds.has(lesson.id)).length;
    const finished = lessons.length > 0 && completed === lessons.length;
    const started = completed > 0 || lessons.some(lesson => startedIds.has(lesson.id)) ||
      p.progress.lastOpenedLesson?.subjectId === subject.id ||
      p.progress.quizAttempts.some(attempt => attempt.subjectId === subject.id);
    return { subject, lessons, completed, finished, started };
  });
  const visibleCourses = courses.filter(course => courseFilter === 'all' ||
    (courseFilter === 'completed' ? course.finished : course.started && !course.finished));
  const counts = { all: courses.length, active: courses.filter(c => c.started && !c.finished).length,
    completed: courses.filter(c => c.finished).length };

  const plan = SUBSCRIPTION_PLANS.find(
    (x) => x.id === p.user.subscription.planId,
  );
  const paid = hasActiveSubscription(p.user);
  const trial = Boolean(a.firebaseUser) && hasActiveTrial(p.user);
  const subscriptionTitle = trial ? `تجربة ${plan?.name}` : paid ? plan?.name : 'تجربتك مع إتقان';
  return (
    <div className="account-page account-layout" dir="rtl">
      <aside className="account-sidebar" aria-label="قائمة حسابي">
        <div className="account-sidebar-heading"><span className="eyebrow">مساحتك التعليمية</span><h2>حسابي</h2></div>
        <nav>
          <button className={section === 'overview' ? 'is-active' : ''} onClick={() => setSection('overview')} aria-current={section === 'overview' ? 'page' : undefined}><LayoutDashboard size={19} />لوحة التحكم</button>
          <button className={section === 'profile' ? 'is-active' : ''} onClick={() => setSection('profile')} aria-current={section === 'profile' ? 'page' : undefined}><UserRound size={19} />ملفي الشخصي</button>
          <button className={section === 'achievements' ? 'is-active' : ''} onClick={() => p.canStudy ? setSection('achievements') : p.onNavigatePricing()} aria-current={section === 'achievements' ? 'page' : undefined}><Trophy size={19} />إنجازاتي</button>
          <button className={section === 'courses' ? 'is-active' : ''} onClick={() => p.canStudy ? setSection('courses') : p.onNavigatePricing()} aria-expanded={p.canStudy && section === 'courses'}><BookOpen size={19} />الدورات<ChevronDown size={16} /></button>
          {p.canStudy && section === 'courses' && <div className="account-course-subnav">
            {([['all', 'كل الدورات'], ['active', 'الدورات النشطة'], ['completed', 'الدورات المكتملة']] as const).map(([id, label]) =>
              <button key={id} className={courseFilter === id ? 'is-active' : ''} onClick={() => setCourseFilter(id)} aria-current={courseFilter === id ? 'page' : undefined}>{label}<span>{counts[id]}</span></button>)}
          </div>}
          <button className={section === 'orders' ? 'is-active' : ''} onClick={() => setSection('orders')} aria-current={section === 'orders' ? 'page' : undefined}><ShoppingBag size={19} />الطلبات والمدفوعات</button>
          <button className={section === 'settings' ? 'is-active' : ''} onClick={() => setSection('settings')} aria-current={section === 'settings' ? 'page' : undefined}><Settings size={19} />الإعدادات</button>
        </nav>
        <button className="account-sidebar-plan" onClick={p.onNavigatePricing}>إدارة الاشتراك<ArrowUpLeft size={16} /></button>
        {a.firebaseUser && <button className="account-sidebar-logout" onClick={a.signOutUser}><LogOut size={17} />تسجيل الخروج</button>}
      </aside>
      <div className="account-content">
      {section === "overview" && a.firebaseUser?.emailVerified && <ComplaintInbox key={a.firebaseUser.uid} user={a.firebaseUser} />}
      {section === 'orders' && <OrdersView />}
      {section === 'profile' && <section className="account-profile">
        <span className="eyebrow">بيانات حسابك</span><h1>ملفي الشخصي</h1><p>معلوماتك الأساسية في إتقان.</p>
        <div className="account-detail-card">
          <dl className="account-profile-fields">
            <div><dt>الاسم</dt><dd>{p.user.name}</dd></div>
            <div><dt>البريد الإلكتروني</dt><dd dir="ltr">{p.user.email || 'لم تسجّل الدخول بعد'}</dd></div>
            <div><dt>المرحلة الدراسية</dt><dd>{p.user.grade}</dd></div>
            <div><dt>طريقة تسجيل الدخول</dt><dd>{a.firebaseUser ? (a.firebaseUser.providerData.some(provider => provider.providerId === 'google.com') ? 'حساب Google' : 'البريد الإلكتروني') : 'زائر'}</dd></div>
          </dl>
          <button className="btn-dark" onClick={() => a.firebaseUser ? setSection('settings') : p.onNavigateTab('login')}>{a.firebaseUser ? 'تعديل بياناتي' : 'تسجيل الدخول'}<ArrowUpLeft size={16} /></button>
        </div>
      </section>}
      {section === 'settings' && <section className="account-settings">
        <span className="eyebrow">إدارة حسابك</span><h1>الإعدادات</h1><p>حدّث اسمك وأدر خيارات حسابك.</p>
        {a.firebaseUser ? <form className="account-detail-card account-settings-form" onSubmit={saveProfile}>
          <h2>المعلومات الشخصية</h2>
          <label htmlFor="account-display-name">الاسم</label>
          <input id="account-display-name" value={displayName} onChange={event => setDisplayName(event.target.value)} maxLength={128} required autoComplete="name" disabled={saving} />
          <label htmlFor="account-email">البريد الإلكتروني</label>
          <input id="account-email" value={p.user.email} readOnly dir="ltr" />
          <p>البريد مرتبط بحساب تسجيل الدخول.</p>
          <button className="btn-dark" disabled={saving || !displayName.trim()} type="submit">{saving ? 'جارٍ الحفظ…' : 'حفظ التغييرات'}</button>
          {settingsMessage && <p role="status">{settingsMessage}</p>}
        </form> : <div className="account-detail-card"><p>سجّل دخولك لإدارة بيانات حسابك.</p><button className="btn-dark" onClick={() => p.onNavigateTab('login')}>تسجيل الدخول</button></div>}
        <div className="account-detail-card"><h2>الاشتراك</h2><p>{subscriptionTitle}</p><button className="btn-dark" onClick={p.onNavigatePricing}>عرض الخطط وإدارة الاشتراك<ArrowUpLeft size={16} /></button></div>
      </section>}

      {(section === 'overview' || (!p.canStudy && (section === 'courses' || section === 'achievements'))) && <>
      <header className="account-hero">
        <div className="account-avatar">
          {a.firebaseUser?.photoURL ? (
            <img
              src={a.firebaseUser.photoURL}
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : (
            <BrandMark />
          )}
        </div>
        <div>
          <span className="eyebrow light">مساحتك الشخصية</span>
          <h1>
            {a.firebaseUser
              ? `أهلاً، ${p.user.name.split(' ')[0]}.`
              : 'خطوتك التالية تبدأ هنا.'}
          </h1>
          <p>
            {a.firebaseUser ? p.user.email : 'سجّل دخولك لحفظ رحلتك في حسابك.'}
          </p>
        </div>
        <button
          className="btn-light"
          onClick={() => p.onNavigateTab('subjects')}
        >
          {p.canStudy ? 'تابع التعلم' : 'انتقل إلى الاشتراكات'}
          <ArrowUpLeft size={18} />
        </button>
      </header>
      {a.syncMessage && <p className="checkout-error">{a.syncMessage}</p>}
      <section className="account-stats">
        {[
          [BookOpen, 'دروس مكتملة', p.progress.completedLessonIds.length],
          [Target, 'أسئلة أجبت عنها', p.progress.totalQuestionsSolved || 0],
          [Flame, 'سلسلة المذاكرة', p.progress.streakDays],
          [CheckCircle2, 'اختبارات أنهيتها', p.progress.quizAttempts.length],
        ].map(([Icon, label, n]: any) => (
          <div key={label}>
            <Icon size={20} />
            <strong>{n}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>
      <div className="account-panels">
        <section>
          <span className="eyebrow">الاشتراك</span>
          <h2>
            {subscriptionTitle}
          </h2>
          <p>
            {trial
              ? `تنتهي تجربتك في ${new Date(p.user.subscription.expiresAt).toLocaleString('ar-SA', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Riyadh' })} بتوقيت الرياض.`
              : paid
                ? `متاح حتى ${new Date(p.user.subscription.expiresAt).toLocaleDateString('ar-SA')}`
                : 'جرّب المحتوى ثم اختر المساحة التي تناسبك.'}
          </p>
          <button className="btn-dark" onClick={p.onNavigatePricing}>
            إدارة خطتك
            <ArrowUpLeft size={16} />
          </button>
        </section>
        <section>
          <span className="eyebrow">كل محاولاتك لها قيمة</span>
          <h2>تقدّمك، كما أنجزته.</h2>
          <p>
            شاهد نتائج الاختبارات والدروس المكتملة والأسئلة التي تحتاج مراجعة.
          </p>
          <button
            className="btn-dark"
            onClick={() => p.onNavigateTab('progress')}
          >
            عرض التقدم
            <ArrowUpLeft size={16} />
          </button>
        </section>
      </div>
      </>}
      {p.canStudy && section === 'achievements' && <section className="account-achievements">
        <span className="eyebrow">كل خطوة تصنع فرقًا</span><h1>إنجازاتي</h1><p>رحلتك في إتقان بالأرقام، من واقع تقدّمك.</p>
        <div className="account-stats">
          {[[BookOpen, 'دروس مكتملة', completedIds.size], [CheckCircle2, 'دورات مكتملة', counts.completed],
            [Target, 'اختبارات أنهيتها', p.progress.quizAttempts.length], [Flame, 'أيام سلسلة المذاكرة', p.progress.streakDays]].map(([Icon, label, n]: any) =>
            <div key={label}><Icon size={22} /><strong>{n}</strong><span>{label}</span></div>)}
        </div>
        <div className="account-achievement-note"><Trophy size={28} /><h2>{completedIds.size ? 'إنجازك يستحق أن تكمل.' : 'أول إنجاز بانتظارك.'}</h2><p>أكمل الدروس والاختبارات لتتابع نمو إنجازاتك هنا.</p>
          <button className="btn-dark" onClick={() => { setSection('courses'); setCourseFilter('all'); }}>استعرض الدورات<ArrowUpLeft size={16} /></button>
        </div>
        <button className="back-link" onClick={() => p.onNavigateTab('progress')}>عرض تفاصيل التقدم<ArrowUpLeft size={16} /></button>
      </section>}
      {p.canStudy && section === 'courses' && <section className="account-courses">
        <span className="eyebrow">تعلّم على وتيرتك</span><h1>الدورات</h1><p>جميع المواد في مكان واحد، وتقدّمك محفوظ مع كل درس.</p>
        <div className="account-course-tabs" role="tablist" aria-label="تصفية الدورات">
          {([['all', 'كل الدورات'], ['active', 'الدورات النشطة'], ['completed', 'الدورات المكتملة']] as const).map(([id, label]) =>
            <button key={id} role="tab" id={'course-tab-' + id} aria-selected={courseFilter === id} aria-controls="account-course-results" onClick={() => setCourseFilter(id)} className={courseFilter === id ? 'is-active' : ''}>{label}<span>{counts[id]}</span></button>)}
        </div>
        <div id="account-course-results" role="tabpanel" aria-labelledby={'course-tab-' + courseFilter} className="account-course-grid">
          {visibleCourses.map(({subject, lessons, completed, finished, started}) => {
            const percentage = lessons.length ? Math.round(completed / lessons.length * 100) : 0;
            return <article className="account-course-card" key={subject.id}>
              <div className="account-course-cover"><img className="account-course-art" src={`/subjects/${subject.id}.svg`} alt="" loading="lazy" /><BookOpen size={34} /><span>{subject.semester}</span></div>
              <div className="account-course-body"><span className="account-course-status">{finished ? 'مكتملة' : started ? 'نشطة' : 'ابدأ رحلتك'}</span><h2>{subject.title}</h2>
                <p>{subject.description}</p><div className="account-course-progress"><span>{completed} / {lessons.length} درس</span><strong>{percentage}%</strong></div>
                <progress value={completed} max={lessons.length || 1} aria-label={'تقدمك في ' + subject.title} />
                <button className="btn-dark" onClick={() => {
                  const last = p.progress.lastOpenedLesson;
                  if (!finished && last?.subjectId === subject.id) p.onOpenLesson(last.subjectId, last.unitId, last.lessonId);
                  else p.onOpenSubject(subject.id);
                }}>{finished ? 'مراجعة الدورة' : started ? 'مواصلة التعلم' : 'استعراض الدورة'}<ArrowUpLeft size={16} /></button>
              </div>
            </article>;
          })}
        </div>
        {!visibleCourses.length && <div className="account-empty"><BookOpen size={32} /><h2>{courseFilter === 'completed' ? 'لم تكمل دورة بعد' : 'لا توجد دورات نشطة بعد'}</h2><p>ابدأ درسًا من كل الدورات، وسيظهر تقدّمك هنا تلقائيًا.</p><button className="btn-dark" onClick={() => setCourseFilter('all')}>استعراض كل الدورات</button></div>}
      </section>}
      </div>
    </div>
  );
}
