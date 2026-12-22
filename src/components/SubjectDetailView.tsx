import React, { useState } from 'react';
import { Subject } from '../types';
import {
  ArrowRight,
  ArrowUpLeft,
  CheckCircle2,
  Play,
  ChevronDown,
  BookOpen,
  Target,
} from 'lucide-react';
interface Props {
  subject: Subject;
  completedLessonIds: string[];
  quizScores: Record<string, { score: number; total: number; date: string }>;
  onBackToSubjects: () => void;
  onOpenLesson: (s: string, u: string, l: string) => void;
  onStartUnitQuiz: (s: string, u: string) => void;
}
export function SubjectDetailView(p: Props) {
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const s = p.subject;
  const done = s.units
    .flatMap((u) => u.lessons)
    .filter((l) => p.completedLessonIds.includes(l.id)).length;
  return (
    <div className="subject-detail">
      <button className="back-link" onClick={p.onBackToSubjects}>
        <ArrowRight size={16} />
        رجوع للمواد
      </button>
      <header className="subject-detail-hero">
        <span className="eyebrow light">أول ثانوي / {s.semester}</span>
        <h1>
          {s.title}
          <span>.</span>
        </h1>
        <p>{s.description}</p>
        <div>
          <span>{s.unitsCount} وحدات</span>
          <span>{s.lessonsCount} درساً</span>
          <span>{s.questionsCount} سؤالاً</span>
          <span>{done} دروس مكتملة</span>
        </div>
      </header>
      <div className="section-heading">
        <div>
          <span className="eyebrow">رحلتك في هذه المادة</span>
          <h2>وحدة، درس، ثم فكرة تتضح.</h2>
        </div>
        <span>تقدّمك {Math.round((done / (s.lessonsCount || 1)) * 100)}%</span>
      </div>
      <div className="unit-list">
        {s.units.map((u, i) => (
          <section key={u.id} className="unit-card">
            <header>
              <button
                className="unit-toggle"
                aria-expanded={!closed[u.id]}
                onClick={() =>
                  setClosed((prev) => ({ ...prev, [u.id]: !prev[u.id] }))
                }
              >
                <span className="unit-index">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <span>{u.lessons.length} دروس</span>
                  <h2>{u.title}</h2>
                </div>
                <ChevronDown size={18} />
              </button>
              <button
                className="unit-quiz"
                onClick={() => p.onStartUnitQuiz(s.id, u.id)}
              >
                <Target size={15} />
                اختبار الوحدة
              </button>
            </header>
            {!closed[u.id] && (
              <div>
                {u.lessons.map((l, j) => (
                  <button
                    className="lesson-row"
                    key={l.id}
                    onClick={() => p.onOpenLesson(s.id, u.id, l.id)}
                  >
                    <span
                      className={`lesson-status ${p.completedLessonIds.includes(l.id) ? 'done' : ''}`}
                    >
                      {p.completedLessonIds.includes(l.id) ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <Play size={15} />
                      )}
                    </span>
                    {s.id !== 'math-1' && <span className="lesson-index">{String(j + 1).padStart(2, '0')}</span>}
                    <div>
                      <h3>{l.syllabusCode && <bdi dir="ltr" className="me-1 font-mono text-slate-600">{l.syllabusCode} </bdi>}{l.title}</h3>
                      <p>
                        {l.duration} · {l.questions.length} أسئلة
                      </p>
                    </div>
                    {p.quizScores[l.id] && (
                      <span className="lesson-score">
                        {p.quizScores[l.id].score}/{p.quizScores[l.id].total}
                      </span>
                    )}
                    <ArrowUpLeft size={17} />
                  </button>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
