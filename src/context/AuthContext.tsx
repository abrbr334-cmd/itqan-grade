import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  FirebaseUser,
} from '../lib/firebase';
import {
  signInWithRedirect,
  getRedirectResult,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  UserAccount,
  DEFAULT_USER_ACCOUNT,
  EMPTY_SUBSCRIPTION,
  createTrialSubscription,
  SubscriptionPlanId,
  SubscriptionStatus,
} from '../config/subscriptionConfig';
import { StudentProgress } from '../types';
export function authErrorMessage(code?: string): string {
  const errors: Record<string, string> = {
    'auth/unauthorized-domain':
      'هذا النطاق غير مضاف إلى نطاقات تسجيل الدخول المسموحة. أضف localhost أو نطاق الموقع في إعدادات Firebase Authentication.',
    'auth/operation-not-allowed':
      'مزود تسجيل الدخول غير مفعل. فعّل Google أو البريد وكلمة المرور من Firebase Authentication.',
    'auth/popup-blocked':
      'المتصفح منع النافذة. اسمح بالنوافذ المنبثقة أو استخدم المتابعة بإعادة التوجيه.',
    'auth/popup-closed-by-user': 'أُغلقت نافذة Google قبل إكمال الدخول.',
    'auth/cancelled-popup-request':
      'توجد محاولة تسجيل دخول أخرى، انتظر اكتمالها.',
    'auth/network-request-failed':
      'تعذر الاتصال بخدمة تسجيل الدخول. تحقق من اتصالك.',
    'auth/invalid-credential': 'البريد أو كلمة المرور غير صحيحة.',
    'auth/invalid-api-key':
      'إعداد مفتاح Firebase غير صحيح. راجع متغيرات البيئة.',
    'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
      'مفتاح Firebase غير صالح.',
    'auth/email-already-in-use': 'البريد مسجل بالفعل؛ استخدم تسجيل الدخول.',
    'auth/weak-password': 'استخدم كلمة مرور من 6 أحرف على الأقل.',
    'auth/too-many-requests': 'محاولات كثيرة. انتظر قليلاً ثم حاول مجدداً.',
    'auth/invalid-email': 'اكتب بريداً إلكترونياً صحيحاً.',
  };
  return errors[code || ''] || 'تعذر إكمال تسجيل الدخول. حاول مرة أخرى.';
}
interface Context {
  firebaseUser: FirebaseUser | null;
  userAccount: UserAccount;
  isLoading: boolean;
  authError: string | null;
  syncMessage: string | null;
  signInWithGoogle: () => Promise<void>;
  signInWithGoogleRedirect: () => Promise<void>;
  signInWithEmail: (
    email: string,
    password: string,
    name?: string,
  ) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
  signOutUser: () => Promise<void>;
  updateUserAccount: (
    u: UserAccount | ((p: UserAccount) => UserAccount),
  ) => void;
  updateUserSubscription: (
    p: SubscriptionPlanId,
    s: SubscriptionStatus,
    d?: number,
  ) => Promise<void>;
  syncProgressToFirestore: (p: StudentProgress) => Promise<void>;
  clearAuthError: () => void;
  refreshSubscription: () => Promise<void>;
  startTrial: (planId: SubscriptionPlanId) => Promise<void>;
}
const AuthContext = createContext<Context | undefined>(undefined);
const freshGuest = (): UserAccount => {
  let start = new Date();
  try {
    const saved = Date.parse(localStorage.getItem('itqan_trial_started_v2') || '');
    if (Number.isFinite(saved)) start = new Date(saved);
    else localStorage.setItem('itqan_trial_started_v2', start.toISOString());
  } catch {}
  return {
    ...DEFAULT_USER_ACCOUNT,
    subscription: createTrialSubscription('monthly', start),
  };
};
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userAccount, setUserAccount] = useState<UserAccount>(freshGuest);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const uidRef = useRef<string | null>(null);
  const subscriptionRevision = useRef(0);
  const refreshSubscription = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) return;
    const revision = subscriptionRevision.current;
    const token = await user.getIdToken();
    const response = await fetch('/api/account/subscription', { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) throw new Error('SUBSCRIPTION_UNAVAILABLE');
    const data = await response.json();
    if (uidRef.current === user.uid && subscriptionRevision.current === revision) {
      setUserAccount(prev => prev.id === user.uid ? { ...prev, subscription: data.subscription } : prev);
    }
  }, []);
  const startTrial = useCallback(async (planId: SubscriptionPlanId) => {
    const user = auth.currentUser;
    if (!user) throw new Error('سجّل الدخول لبدء التجربة.');
    const token = await user.getIdToken();
    const response = await fetch('/api/account/trial', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'تعذّر بدء التجربة. حاول مرة أخرى.');
    if (uidRef.current !== user.uid) throw new Error('تغيّر الحساب. تحقّق من حسابك الحالي.');
    subscriptionRevision.current++;
    setUserAccount(prev => prev.id === user.uid ? { ...prev, subscription: data.subscription } : prev);
  }, []);
  useEffect(() => {
    const refresh = () => { void refreshSubscription().catch(() => {}); };
    window.addEventListener('focus', refresh);
    const timer = window.setInterval(refresh, 60000);
    return () => { window.removeEventListener('focus', refresh); window.clearInterval(timer); };
  }, [refreshSubscription]);
  useEffect(() => {
    getRedirectResult(auth).catch((e) =>
      setAuthError(authErrorMessage(e.code)),
    );
    return onAuthStateChanged(auth, (user) => {
      subscriptionRevision.current++;
      uidRef.current = user?.uid || null;
      setFirebaseUser(user);
      setIsLoading(false);
      if (user) setAuthError(null);
      if (!user) {
        setUserAccount(freshGuest());
        return;
      }
      const base = {
        ...DEFAULT_USER_ACCOUNT,
        id: user.uid,
        name: user.displayName || 'طالب إتقان',
        email: user.email || '',
        subscription: EMPTY_SUBSCRIPTION,
      };
      setUserAccount(base);
      void refreshSubscription().catch(() => setSyncMessage('تعذر التحقق من الاشتراك. حاول تحديث الحالة لاحقًا.'));
      const ref = doc(db, 'users', user.uid);
      getDoc(ref)
        .then(async (snap) => {
          if (uidRef.current !== user.uid) return;
          if (snap.exists()) {
            const d = snap.data();
            setUserAccount((prev) => ({
              ...prev,
              name: d.displayName || base.name,
            }));
          } else {
            await setDoc(ref, {
              userId: user.uid,
              email: base.email,
              displayName: base.name,
              photoURL: user.photoURL || '',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            });
          }

          setSyncMessage(null);
        })
        .catch(() =>
          setSyncMessage(
            'تم تسجيل الدخول. المزامنة السحابية غير متاحة حالياً؛ بياناتك محفوظة على الجهاز.',
          ),
        );
    });
  }, []);
  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e: any) {
      setAuthError(authErrorMessage(e.code));
    }
  };
  const signInWithGoogleRedirect = async () => {
    setAuthError(null);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (e: any) {
      setAuthError(authErrorMessage(e.code));
    }
  };
  const signInWithEmail = async (
    email: string,
    password: string,
    name?: string,
  ) => {
    setAuthError(null);
    try {
      if (name) {
        const r = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(r.user, { displayName: name.trim() });
        setUserAccount((p) => ({ ...p, name: name.trim() }));
      } else await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (e: any) {
      setAuthError(authErrorMessage(e.code));
      return false;
    }
  };
  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (e: any) {
      setAuthError(authErrorMessage(e.code));
      return false;
    }
  };
  const signOutUser = async () => {
    try {
      await signOut(auth);
      setUserAccount(freshGuest());
    } catch {
      setAuthError('تعذر تسجيل الخروج. حاول مجدداً.');
    }
  };
  const updateUserAccount = useCallback(
    (u: UserAccount | ((p: UserAccount) => UserAccount)) =>
      setUserAccount((p) => {
        const n = typeof u === 'function' ? u(p) : u;
        return { ...n, subscription: p.subscription };
      }),
    [],
  );
  const updateUserSubscription = useCallback(
    async (_p: SubscriptionPlanId, _s: SubscriptionStatus) => {
      setSyncMessage('تحديث الاشتراك يتم بعد تأكيد الدفع من الخادم فقط.');
    },
    [],
  );
  const syncProgressToFirestore = useCallback(
    async (progress: StudentProgress) => {
      if (!firebaseUser) return;
      try {
        const { streak: _streak, streakDays: _days, ...safe } = progress;
        await setDoc(
          doc(db, 'user_progress', firebaseUser.uid),
          JSON.parse(
            JSON.stringify({
              ...safe,
              userId: firebaseUser.uid,
              updatedAt: new Date().toISOString(),
            }),
          ),
          { merge: true },
        );
      } catch {
        setSyncMessage('التقدم محفوظ على الجهاز؛ تعذرت المزامنة السحابية.');
      }
    },
    [firebaseUser?.uid],
  );
  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        userAccount,
        isLoading,
        authError,
        syncMessage,
        signInWithGoogle,
        signInWithGoogleRedirect,
        signInWithEmail,
        resetPassword,
        signOutUser,
        updateUserAccount,
        updateUserSubscription,
        syncProgressToFirestore,
        refreshSubscription,
        startTrial,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export function useAuth() {
  const c = useContext(AuthContext);
  if (!c) throw new Error('AuthProvider required');
  return c;
}
