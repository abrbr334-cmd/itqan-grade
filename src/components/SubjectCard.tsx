import React from 'react';
import { Subject } from '../types';
import {
  Calculator,
  FlaskConical,
  Zap,
  Dna,
  Languages,
  Monitor,
  BookOpen,
  ArrowUpLeft,
} from 'lucide-react';
const icons: Record<string, any> = {
  Calculator,
  FlaskConical,
  Zap,
  Dna,
  Languages,
  Monitor,
};
export function SubjectCard({
  subject: s,
  progressPercent,
  onOpenSubject,
}: {
  subject: Subject;
  progressPercent: number;
  onOpenSubject: (s: string) => void;
}) {
  const Icon = icons[s.iconName] || BookOpen;
  return (
    <button className="subject-card" onClick={() => onOpenSubject(s.id)}>
      <img className="subject-art" src={`/subjects/${s.id}.svg`} alt={`رسم تعليمي لمادة ${s.title}`} loading="lazy" />
      <div className="subject-top">
        <span className="subject-icon">
          <Icon size={23} />
        </span>
        <span className="subject-tag">{s.semester}</span>
      </div>
      <h3>{s.title}</h3>
      <p>{s.description}</p>
      <div className="subject-meta">
        <span>{s.unitsCount} وحدات</span>
        <span>{s.lessonsCount} درساً</span>
        <span>{s.questionsCount} سؤالاً</span>
      </div>
      <div className="subject-progress">
        <span style={{ width: `${progressPercent}%` }} />
      </div>
      <div className="subject-bottom">
        <span>
          {progressPercent
            ? `${progressPercent}% من الدروس مكتملة`
            : 'جاهز لخطوتك الأولى'}
        </span>
        <ArrowUpLeft size={20} />
      </div>
    </button>
  );
}
