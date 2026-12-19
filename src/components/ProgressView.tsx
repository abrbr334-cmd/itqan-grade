import React from 'react';
import { StudentProgress, Subject } from '../types';
import { BarChart3, Flame, Award, CheckCircle2, AlertTriangle, BookOpen } from 'lucide-react';

interface ProgressViewProps {
  progress: StudentProgress;
  subjects: Subject[];
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  subjects
}) => {
  const totalQuestionsInPlatform = subjects.reduce((acc, s) => acc + s.questionsCount, 0);
  const totalLessonsInPlatform = subjects.reduce((acc, s) => acc + s.lessonsCount, 0);

  const completedCount = progress.completedLessonIds.length;
  const overallPercentage = Math.round((completedCount / (totalLessonsInPlatform || 1)) * 100);

  const wrongCount = Object.keys(progress.wrongAnswersMap || {}).length;
  const accuracy = progress.totalQuestionsSolved ? Math.round(((progress.totalCorrectAnswers || 0) / progress.totalQuestionsSolved) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6 text-right">
      
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 border border-[#333333] space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A19D97] block">
          لوحة التحصيل العلمي
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-white" />
          تقرير تقدم الطالب - أول ثانوي
        </h1>
        <p className="text-xs text-[#A19D97] max-w-xl leading-relaxed">
          نظرة شاملة على إنجازك الدراسي، نسبة إتقانك للمواد، والدقة في حل الأسئلة.
        </p>
      </div>

      {/* Primary Key Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs">
        
        <div className="bg-white border border-[#E5E2DE] p-5 space-y-1">
          <span className="text-[9px] text-[#A19D97] uppercase tracking-wider block">نسبة إنجاز المنهج</span>
          <strong className="text-xl font-bold font-mono text-[#1A1A1A]">{overallPercentage}%</strong>
          <span className="text-[10px] text-[#6A6764] block">({completedCount} من {totalLessonsInPlatform} درسًا)</span>
        </div>

        <div className="bg-white border border-[#E5E2DE] p-5 space-y-1">
          <span className="text-[9px] text-[#A19D97] uppercase tracking-wider block">الأسئلة المجابة</span>
          <strong className="text-xl font-bold font-mono text-[#1A1A1A]">{progress.totalQuestionsSolved}</strong>
          <span className="text-[10px] text-[#6A6764] block">سؤالاً محلولاً</span>
        </div>

        <div className="bg-white border border-[#E5E2DE] p-5 space-y-1">
          <span className="text-[9px] text-[#A19D97] uppercase tracking-wider block">نسبة الدقة</span>
          <strong className="text-xl font-bold font-mono text-[#1A1A1A]">{accuracy}%</strong>
          <span className="text-[10px] text-[#6A6764] block">إجابات صحيحة</span>
        </div>

        <div className="bg-white border border-[#E5E2DE] p-5 space-y-1">
          <span className="text-[9px] text-[#A19D97] uppercase tracking-wider block">سلسلة المذاكرة</span>
          <strong className="text-xl font-bold font-mono text-[#1A1A1A]"> {progress.streakDays}</strong>
          <span className="text-[10px] text-[#6A6764] block">أيام متتالية</span>
        </div>

      </div>

      <section className="bg-white border p-6 space-y-4"><h2 className="font-bold text-lg">نتائج الاختبارات السابقة</h2>{progress.quizAttempts.length ? progress.quizAttempts.map(a => <article key={a.id} className="border p-4 flex flex-wrap justify-between gap-3"><span>{a.title}</span><strong>{a.score} / {a.total} — {a.percentage}%</strong><time>{new Date(a.date).toLocaleDateString('ar-SA')}</time></article>) : <p>لم تُنهِ أي اختبار بعد.</p>}</section>
      {/* Per Subject Detailed Breakdown */}
      <div className="bg-white border border-[#E5E2DE] p-6 space-y-5">
        <h3 className="text-base font-bold font-serif-arabic text-[#1A1A1A] border-b border-[#E5E2DE] pb-3">
          التقدم الدراسي حسب المواد
        </h3>

        <div className="space-y-4">
          {subjects.map((subj) => {
            const subjTotalLessons = subj.lessonsCount || 1;
            const subjCompletedLessons = subj.units.reduce((acc, u) => {
              return acc + u.lessons.filter(l => progress.completedLessonIds.includes(l.id)).length;
            }, 0);
            const subjPercent = Math.round((subjCompletedLessons / subjTotalLessons) * 100);

            return (
              <div key={subj.id} className="p-4 bg-[#F8F6F3] border border-[#E5E2DE] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#1A1A1A]">
                  <span>{subj.title}</span>
                  <span className="font-mono">{subjPercent}%</span>
                </div>

                <div className="w-full h-2 bg-[#E5E2DE] overflow-hidden">
                  <div className="h-full bg-[#1A1A1A]" style={{ width: `${subjPercent}%` }} />
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#6A6764] pt-1">
                  <span>{subjCompletedLessons} من {subjTotalLessons} درس مكتمل</span>
                  <span>{subj.questionsCount} سؤال متوفر</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
