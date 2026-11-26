import React from 'react';
import {
  ArrowUpLeft,
  ArrowLeft,
  Check,
  BookOpen,
  Layers,
  Target,
} from 'lucide-react';
import { LearningSculpture } from './Brand';
import { GRADE_1_SUBJECTS } from '../data/grade1Data';
export function HeroBanner({
  onStartPractice,
  onBrowseSubjects,
}: {
  onStartPractice: () => void;
  onBrowseSubjects: () => void;
}) {
  const lessons = GRADE_1_SUBJECTS.reduce((n, s) => n + s.lessonsCount, 0);
  return (
    <section className="hero-stage">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow light">
            <span className="live-dot" /> مساحة تعلّمك، بطريقتك
          </span>
          <h1>
            أول ثانوي.
            <br />
            بداية كبيرة،
            <br />
            <span>وخطوة أوضح.</span>
          </h1>
          <p>
            من أول فكرة إلى آخر سؤال. افهم دروسك، اختبر نفسك، وشاهد تقدّمك
            يتحوّل إلى عادة تستحق أن تستمر.
          </p>
          <div className="hero-actions">
            <button className="btn-light" onClick={onBrowseSubjects}>
              اكتشف موادك <ArrowUpLeft size={18} />
            </button>
            <button className="btn-ghost" onClick={onStartPractice}>
              ابدأ بتدريب قصير <ArrowLeft size={17} />
            </button>
          </div>
          <div className="hero-proof">
            <span>
              <Check size={14} /> تعلّم على وتيرتك
            </span>
            <span>
              <Check size={14} /> تقدّم مبني على إنجازك
            </span>
          </div>
        </div>
        <LearningSculpture />
      </div>
      <div className="hero-bottom">
        <span>رحلة واحدة. أدوات تكمل بعضها.</span>
        <div>
          <span>
            <BookOpen size={16} />
            {GRADE_1_SUBJECTS.length} مواد
          </span>
          <span>
            <Layers size={16} />
            {lessons} درساً متاحاً
          </span>
          <span>
            <Target size={16} />
            الفهم قبل الحفظ
          </span>
        </div>
      </div>
    </section>
  );
}
