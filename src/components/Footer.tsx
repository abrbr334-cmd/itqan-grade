import React from 'react';
import { Brand } from './Brand';
import { ArrowUpLeft } from 'lucide-react';
export function Footer({
  onNavigateTab,
  onComplaint,
}: {
  onComplaint: () => void;
  onNavigateTab: (s: string) => void;
}) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Brand />
          <p>
            فهم يدوم، وعادة تكبر.
            <br />
            مساحتك لمذاكرة أول ثانوي.
          </p>
        </div>
        <div>
          <span>اكتشف إتقان</span>
          <button onClick={() => onNavigateTab('subjects')}>
            المواد الدراسية
          </button>
          <button onClick={() => onNavigateTab('question-bank')}>
            بنك الأسئلة
          </button>
          <button onClick={() => onNavigateTab('quizzes')}>الاختبارات</button>
        </div>
        <div>
          <span>رحلتك</span>
          <button onClick={onComplaint}>الشكاوى والإبلاغ عن مشكلة</button>
          <button onClick={() => onNavigateTab('progress')}>
            التقدم والنتائج
          </button>
          <button onClick={() => onNavigateTab('account')}>حسابك</button>
          <button onClick={() => onNavigateTab('pricing')}>
            الخطط والاشتراكات
            <ArrowUpLeft size={14} />
          </button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} إتقان. كل خطوة تصنع فرقاً.</span>
        <span>صُمم للتعلّم، بتأنٍ.</span>
      </div>
    </footer>
  );
}
