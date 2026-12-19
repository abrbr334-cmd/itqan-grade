import React from 'react';
import {
  ArrowUpLeft,
  Check,
} from 'lucide-react';
import { LearningSculpture } from './Brand';
export function HeroBanner({
  onOpenPricing,
}: {
  onOpenPricing: () => void;
}) {
  return (
    <section className="hero-stage">
      <div className="hero-noise" />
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
            <button className="btn-light" onClick={onOpenPricing}>
              انتقل إلى الاشتراكات <ArrowUpLeft size={18} />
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
    </section>
  );
}
