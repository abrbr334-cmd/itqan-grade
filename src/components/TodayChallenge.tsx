import React from 'react';
import { ArrowUpLeft, Target } from 'lucide-react';
export function TodayChallenge({
  onStartChallenge,
  bestScoreThisWeek = 0,
}: {
  onStartChallenge: () => void;
  bestScoreThisWeek?: number;
}) {
  return (
    <section className="challenge-card">
      <div>
        <span className="eyebrow light">
          <Target size={15} /> مساحة صغيرة للتحدي
        </span>
        <h2>عشر أسئلة. اكتشف ما أتقنته.</h2>
        <p>تدريب متنوع من موادك، مع نتيجة وشرح بعد كل اختبار.</p>
      </div>
      <div className="challenge-score">
        <span>أفضل نتيجة خلال 7 أيام</span>
        <strong>{bestScoreThisWeek ? `${bestScoreThisWeek}%` : '—'}</strong>
      </div>
      <button className="btn-light" onClick={onStartChallenge}>
        ابدأ التحدي
        <ArrowUpLeft size={18} />
      </button>
    </section>
  );
}
