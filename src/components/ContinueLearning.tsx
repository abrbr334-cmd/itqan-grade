import React from 'react';
import { StudentProgress, Subject } from '../types';
import { Play, BookOpen, ArrowUpLeft, Target } from 'lucide-react';
interface Props {
  progress: StudentProgress;
  subjects: Subject[];
  onOpenLesson: (s: string, u: string, l: string) => void;
  onOpenMistakes: () => void;
  onBrowseSubjects: () => void;
  canStudy: boolean;
}
export function ContinueLearning(p: Props) {
  const last = p.progress.lastOpenedLesson;
  const subject =
    p.subjects.find((s) => s.id === last?.subjectId) || p.subjects[0];
  const unit =
    subject?.units.find((u) => u.id === last?.unitId) || subject?.units[0];
  const lesson =
    unit?.lessons.find((l) => l.id === last?.lessonId) || unit?.lessons[0];
  return (
    <section className="learning-steps">
      <div className="section-heading">
        <div>
          <span className="eyebrow">مكانك محفوظ</span>
          <h2>خطوتك القادمة، أقرب مما تتوقع.</h2>
        </div>
        <span>اختر ما يناسب وقتك اليوم</span>
      </div>
      <div className="steps-grid">
        <button
          onClick={() => lesson
            ? p.onOpenLesson(subject.id, unit.id, lesson.id)
            : p.onBrowseSubjects()}
        >
          <span className="step-no">01</span>
          <Play size={22} />
          <h3>{last ? 'أكمل من حيث توقفت' : 'ابدأ أول درس'}</h3>
          {p.canStudy && <><p>{lesson?.title}</p><small>{subject?.title}</small></>}
          <ArrowUpLeft className="step-arrow" size={20} />
        </button>
        <button onClick={p.onBrowseSubjects}>
          <span className="step-no">02</span>
          <BookOpen size={22} />
          <h3>انتقل إلى المواد</h3>
          <p>اختر المادة التي تبي تذاكرها.</p>
          <ArrowUpLeft className="step-arrow" size={20} />
        </button>
        <button onClick={p.onOpenMistakes}>
          <span className="step-no">03</span>
          <Target size={22} />
          <h3>حوّل أخطاءك إلى تقدّم.</h3>
          <p>
            {Object.keys(p.progress.wrongAnswersMap || {}).length} أسئلة تحتاج
            مراجعتك.
          </p>
          <small>كل محاولة تقرّبك من الفهم</small>
          <ArrowUpLeft className="step-arrow" size={20} />
        </button>
      </div>
    </section>
  );
}
