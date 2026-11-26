import React from 'react';
import { X, Lock, CheckCircle2, Sparkles, ArrowLeft, ShieldCheck } from 'lucide-react';
import { SUBSCRIPTION_PLANS, UserAccount } from '../config/subscriptionConfig';
import { useAuth } from '../context/AuthContext';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewPlans: () => void;
  onSubscribeDirectly: (planId?: string) => void;
  user: UserAccount;
  featureTitle?: string;
  isTrialExpired?: boolean;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  onViewPlans,
  onSubscribeDirectly,
  user,
  featureTitle,
  isTrialExpired = false
}) => {
  const { firebaseUser, signInWithGoogle } = useAuth();
  if (!isOpen) return null;

  const popularPlan = SUBSCRIPTION_PLANS.find(p => p.popular) || SUBSCRIPTION_PLANS[1];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 text-right animate-fade-in">
      <div className="bg-[#1A1A1A] text-white border border-[#333333] w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
        
        {/* Top Header */}
        <div className="p-4 border-b border-[#333333] flex items-center justify-between bg-[#222222]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/10 flex items-center justify-center text-white border border-white/20">
              <Lock className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                محتوى مخصص للمشتركين
              </span>
              <h3 className="text-sm sm:text-base font-bold font-serif-arabic text-white">
                {isTrialExpired ? 'انتهت تجربتك المجانية' : 'هذا المحتوى متاح للمشتركين'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#A19D97] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 bg-[#171717]">
          
          {/* Main notification */}
          <div className="space-y-2">
            <h4 className="text-base font-bold font-serif-arabic text-white">
              {featureTitle ? `للوصول إلى: ${featureTitle}` : 'احصل على وصول كامل لمنصة إتقان - أول ثانوي'}
            </h4>
            <p className="text-xs text-[#C0BCB6] leading-relaxed">
              {isTrialExpired
                ? 'لقد استنفدت المحتوى التجريبي المجاني المتاح. للاستمرار في التفوق وحل كافة بنك الأسئلة والاختبارات والملخصات بالذكاء الاصطناعي، يرجى تفعيل اشتراكك.'
                : 'المنصة تقدم تجربة تعليمية متكاملة لطلاب الصف الأول الثانوي (مسارات - السعودية) تشمل كل ما تحتاجه للدرجة الكاملة:'}
            </p>
          </div>

          {/* Value Checklist */}
          <div className="bg-[#222222] border border-[#333333] p-4 space-y-2.5">
            <span className="text-[10px] font-bold text-[#A19D97] uppercase tracking-wider block">
              مميزات الاشتراك الكامل:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                'جميع أسئلة أول ثانوي المعتمدة',
                'جميع الاختبارات والتقييمات',
                'الملخصات الذكية (3 مستويات)',
                'بنك الأسئلة التفاعلي الشامل',
                'مراجعة الأخطاء وحفظ التقدم',
                'البطاقات التعليمية (Flashcards)',
                'المعلم الذكي المتحدث 24/7',
                'شرح الإجابات بطريقة أبسط'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-[#E0DCD6] text-[11px]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Offer highlight */}
          <div className="p-4 bg-gradient-to-r from-[#292218] to-[#1f1f1f] border border-amber-500/30 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white">{popularPlan.name}</span>
                <span className="text-[9px] bg-amber-400 text-black px-1.5 py-0.5 font-bold uppercase tracking-wider">
                  الأكثر طلباً
                </span>
              </div>
              <span className="text-[11px] text-[#A19D97] block mt-0.5">
                وصول كامل طوال الفصل الدراسي الأول
              </span>
            </div>

            <div className="text-left dir-ltr">
              <span className="text-lg font-bold font-mono text-white">{popularPlan.price} {popularPlan.currency}</span>
              <span className="text-[10px] text-[#A19D97] block">/ {popularPlan.durationLabel}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-2 pt-1">
            <button
              onClick={() => {
                onClose();
                onSubscribeDirectly(popularPlan.id);
              }}
              className="w-full py-3 bg-white text-[#1A1A1A] font-bold text-xs uppercase tracking-wider hover:bg-[#E5E2DE] transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <span>اشترك الآن ({popularPlan.price} {popularPlan.currency})</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onClose();
                onViewPlans();
              }}
              className="w-full py-2.5 bg-transparent border border-[#3A3A3A] text-[#C0BCB6] hover:text-white hover:border-white font-bold text-xs transition-colors"
            >
              عرض جميع الباقات (الشهرية • الفصلية • السنوية)
            </button>

            {!firebaseUser && (
              <button
                onClick={async () => {
                  await signInWithGoogle();
                  onClose();
                }}
                className="w-full py-2.5 bg-[#262626] hover:bg-[#333333] border border-[#444444] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 mt-2"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>أو سجّل الدخول بحساب Google لحفظ التقدم</span>
              </button>
            )}
          </div>

        </div>

        {/* Footer Guarantee */}
        <div className="p-3 bg-[#111111] border-t border-[#262626] flex items-center justify-center gap-2 text-[10px] text-[#A19D97]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>دفع آمن 100% يدعم مدى وApple Pay والبطاقات الائتمانية</span>
        </div>

      </div>
    </div>
  );
};
