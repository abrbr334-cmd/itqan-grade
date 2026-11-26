import React from 'react';
import { Flame, Check, ArrowUpLeft } from 'lucide-react';
import { StudyStreak, riyadhDay } from '../utils/streak';
export function StreakPanel({
  streak,
  verified,
  onPractice,
}: {
  streak: StudyStreak;
  verified: boolean;
  onPractice: () => void;
}) {
  const done = streak.lastStudyDay === riyadhDay();
  return (
    <section className="streak-panel">
      <div className="streak-heading">
        <span className="streak-icon">
          <Flame size={26} />
        </span>
        <div>
          <span className="eyebrow">الاستمرار يصنع الفرق</span>
          <h2>
            {streak.count
              ? `${streak.count} ${streak.count === 1 ? 'يوم' : 'أيام'}، وإنجازك مستمر.`
              : 'رحلتك تبدأ بسؤال واحد.'}
          </h2>
          <p>
            {done
              ? 'أنجزت حل اليوم. عد غداً للحفاظ على سلسلتك.'
              : 'حل سؤالاً اليوم، وامنح نفسك سبباً للعودة غداً.'}
          </p>
        </div>
      </div>
      <div className="streak-week">
        {Array.from({ length: 7 }, (_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (6 - i));
          const key = riyadhDay(d);
          const gap = streak.lastStudyDay
            ? Math.round(
                (Date.parse(streak.lastStudyDay) - Date.parse(key)) / 86400000,
              )
            : -1;
          const active = gap >= 0 && gap < streak.count;
          return (
            <div key={key} className={active ? 'done' : ''}>
              <span>
                {new Intl.DateTimeFormat('ar-SA', {
                  weekday: 'short',
                  timeZone: 'Asia/Riyadh',
                }).format(d)}
              </span>
              <i>{active ? <Check size={16} /> : <span />}</i>
            </div>
          );
        })}
      </div>
      <div className="streak-action">
        <button className="btn-dark" onClick={onPractice}>
          {done ? 'أكمل التدريب' : 'أنجز سؤال اليوم'}
          <ArrowUpLeft size={16} />
        </button>
        <small>
          يتجدد 12 ليلاً بتوقيت الرياض ·{' '}
          {verified ? 'محفوظ في حسابك' : 'محفوظ على هذا الجهاز'}
        </small>
      </div>
      <p className="streak-rule">
        يزيد مرة واحدة باليوم عند إرسال إجابة مكتملة. إذا مر يوم كامل دون حل،
        تبدأ السلسلة من جديد.
      </p>
    </section>
  );
}
