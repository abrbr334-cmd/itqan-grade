// Subscription & Plans Configuration for Itqan Grade 1 Platform
export type SubscriptionPlanId = 'monthly' | 'term' | 'annual';
export type SubscriptionStatus = 'none' | 'active' | 'trial' | 'expired' | 'cancelled' | 'refunded' | 'disputed' | 'past_due';

export interface PlanFeature {
  title: string;
  included: boolean;
}

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  badge?: string;
  price: number;
  currency: string;
  durationLabel: string;
  description: string;
  aiLimit: number; // Monthly AI operations limit
  purchaseAvailable?: boolean;
  popular?: boolean;
  savings?: string;
  features: string[];
}

export interface UserSubscription {
  planId: SubscriptionPlanId;
  status: SubscriptionStatus;
  startsAt: string;
  expiresAt: string;
  aiUsageCount: number;
  aiUsageLimit: number;
  trialQuestionsUsed: number;
  trialSummariesUsed: number;
  cancelAtPeriodEnd?: boolean;
  billingStatus?: string;
  mode?: 'test' | 'live';
  source?: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone?: string;
  grade: string;
  subscription: UserSubscription;
}

// Configurable Plans (No hardcoded values in UI components)
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
 {id:'monthly',name:'إتقان Standard',price:19,currency:'ر.س',durationLabel:'شهرياً',description:'أساس قوي لمذاكرة أكثر انتظاماً.',aiLimit:50,features:['كل الدروس المتاحة لأول ثانوي','بنك الأسئلة والاختبارات التفاعلية','الملخصات وبطاقات المراجعة','سجل الأخطاء والستريك اليومي']},
 {id:'term',name:'إتقان Plus',price:29,currency:'ر.س',durationLabel:'شهرياً',description:'مساحة أوسع للفهم والتدريب اليومي.',aiLimit:150,popular:true,badge:'للمذاكرة اليومية',features:['كل مزايا Standard','تلخيص ذكي بثلاثة مستويات','مراجعة الأخطاء ونتائج الاختبارات','عرض الملخصات وحفظها PDF']},
 {id:'annual',name:'إتقان Pro',price:39,currency:'ر.س',durationLabel:'شهرياً',description:'لمن يجعل التعلّم جزءاً من يومه.',aiLimit:400,purchaseAvailable:false,features:['كل مزايا Plus','وصول لكل المحتوى المنشور','مساحة أكبر للشرح وحل المسائل','متابعة التقدم في حسابك']}
];

// Free Trial Limits
export const TRIAL_LIMITS = {
  maxQuestions: 50,
  maxSummaries: 2,
  maxAiRequests: 10
};

export const PLAN_TRIALS = {
  monthly: { days: 2, label: 'يومين', available: true },
  term: { days: 7, label: 'أسبوع', available: true },
  annual: { days: 7, label: 'أسبوع', available: false },
} satisfies Record<SubscriptionPlanId, { days: number; label: string; available: boolean }>;

export const EMPTY_SUBSCRIPTION: UserSubscription = {
  planId: 'monthly', status: 'none', startsAt: '', expiresAt: '',
  aiUsageCount: 0, aiUsageLimit: 0, trialQuestionsUsed: 0, trialSummariesUsed: 0,
};

export function createTrialSubscription(planId: SubscriptionPlanId, start = new Date()): UserSubscription {
  return {
    ...EMPTY_SUBSCRIPTION,
    planId,
    status: 'trial',
    startsAt: start.toISOString(),
    expiresAt: new Date(start.getTime() + PLAN_TRIALS[planId].days * 86_400_000).toISOString(),
    aiUsageLimit: TRIAL_LIMITS.maxAiRequests,
    source: 'trial',
  };
}

export function canStartPlanTrial(planId: SubscriptionPlanId, current: UserSubscription): boolean {
  if (!PLAN_TRIALS[planId]?.available) return false;
  if (current.status === 'none') return true;
  if (planId !== 'term' || current.planId !== 'monthly') return false;
  if (current.status === 'trial') return true;
  const wasTrial = current.source === 'trial' ||
    (current.source === undefined && current.aiUsageLimit === TRIAL_LIMITS.maxAiRequests);
  return current.status === 'expired' && wasTrial;
}

export const DEFAULT_USER_ACCOUNT: UserAccount = {
 id:'guest',name:'طالب إتقان',email:'',grade:'أول ثانوي — مسارات',
 subscription: EMPTY_SUBSCRIPTION,
};

export function hasStudyAccess(status: SubscriptionStatus, expiresAt: string): boolean {
  return (status === 'active' || status === 'trial') && Date.parse(expiresAt) > Date.now();
}

// Central Permission Helpers
export function hasActiveSubscription(user: UserAccount): boolean {
  if (!user || !user.subscription) return false;
  if (user.subscription.status === 'active') {
    const expires = new Date(user.subscription.expiresAt).getTime();
    return expires > Date.now();
  }
  return false;
}

export function hasActiveTrial(user: UserAccount): boolean {
  return user?.subscription?.status === 'trial' && Date.parse(user.subscription.expiresAt) > Date.now();
}

export function hasTrialRemaining(user: UserAccount, feature: 'question' | 'summary' | 'ai'): boolean {
  if (hasActiveSubscription(user)) return true;
  if (!hasActiveTrial(user)) return false;

  if (feature === 'question') {
    return (user.subscription.trialQuestionsUsed || 0) < TRIAL_LIMITS.maxQuestions;
  }
  if (feature === 'summary') {
    return (user.subscription.trialSummariesUsed || 0) < TRIAL_LIMITS.maxSummaries;
  }
  if (feature === 'ai') {
    return (user.subscription.aiUsageCount || 0) < TRIAL_LIMITS.maxAiRequests;
  }
  return false;
}

export function canUseFeature(user: UserAccount, feature: 'content' | 'quiz' | 'mistakes' | 'ai'): boolean {
  if (hasActiveSubscription(user)) return true;
  if (hasActiveTrial(user)) {
    if (feature === 'content') return true;
    if (feature === 'quiz') return (user.subscription.trialQuestionsUsed || 0) < TRIAL_LIMITS.maxQuestions;
    if (feature === 'ai') return (user.subscription.aiUsageCount || 0) < TRIAL_LIMITS.maxAiRequests;
  }
  return false;
}

export function canUseAI(user: UserAccount): { allowed: boolean; reason?: 'expired' | 'limit_reached' | 'no_sub' } {
  if (!hasActiveSubscription(user)) {
    if (hasTrialRemaining(user, 'ai')) {
      return { allowed: true };
    }
    return { allowed: false, reason: 'no_sub' };
  }

  if (user.subscription.aiUsageCount >= user.subscription.aiUsageLimit) {
    return { allowed: false, reason: 'limit_reached' };
  }

  return { allowed: true };
}
