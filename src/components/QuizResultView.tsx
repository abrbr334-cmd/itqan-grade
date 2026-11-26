import { answerLabel, isCorrectAnswer } from '../utils/answers';
import React from 'react';
import { Question, QuizAttempt } from '../types';
import { Award, CheckCircle2, XCircle, Clock, RotateCcw, AlertTriangle, ArrowLeft } from 'lucide-react';

interface QuizResultViewProps {
  attempt: QuizAttempt;
  questions: Question[];
  onReviewMistakes: () => void;
  onRetakeQuiz: () => void;
  onNewQuiz: () => void;
}

export const QuizResultView: React.FC<QuizResultViewProps> = ({
  attempt,
  questions,
  onReviewMistakes,
  onRetakeQuiz,
  onNewQuiz
}) => {
  const mins = Math.floor(attempt.timeTakenSeconds / 60);
  const secs = attempt.timeTakenSeconds % 60;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8 text-right">
      
      {/* Top Banner Card */}
      <div className="bg-[#1A1A1A] text-white p-8 border border-[#333333] text-center space-y-4">
        <Award className="w-12 h-12 text-white mx-auto" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A19D97] block">
          تقرير النتيجة النهائي
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic text-white">
          نتيجتك: {attempt.score} / {attempt.total}
        </h1>
        <div className="text-4xl font-mono font-bold text-white">
          {attempt.percentage}%
        </div>
      </div>

      {/* Stats Quick Cards */}
      <div className="grid grid-cols-3 gap-4 text-center text-xs">
        <div className="bg-white border border-[#E5E2DE] p-4 space-y-1">
          <span className="text-[10px] text-[#A19D97] uppercase tracking-wider block">الإجابات الصحيحة</span>
          <strong className="text-base font-bold text-[#1A1A1A]"> {attempt.score}</strong>
        </div>

        <div className="bg-white border border-[#E5E2DE] p-4 space-y-1">
          <span className="text-[10px] text-[#A19D97] uppercase tracking-wider block">الإجابات الخاطئة</span>
          <strong className="text-base font-bold text-[#1A1A1A]"> {attempt.total - attempt.score}</strong>
        </div>

        <div className="bg-white border border-[#E5E2DE] p-4 space-y-1">
          <span className="text-[10px] text-[#A19D97] uppercase tracking-wider block">الوقت المستغرق</span>
          <strong className="text-base font-bold text-[#1A1A1A] font-mono">⏱ {mins}د {secs}ث</strong>
        </div>
      </div>

      <section className="bg-white border p-6 space-y-4"><h2 className="font-bold text-lg">مراجعة إجابات الاختبار</h2>{questions.map((q,i) => <article className="border p-4 space-y-2" key={q.id}><h3 className="font-bold">السؤال {i+1}: {q.question}</h3><p>{isCorrectAnswer(q,attempt.userAnswers[q.id]) ? ' صحيح' : ' يحتاج مراجعة'}</p><p>إجابتك: {answerLabel(q,attempt.userAnswers[q.id] ?? null)}</p><p>الإجابة الصحيحة: {answerLabel(q)}</p><p>{q.explanation}</p></article>)}</section>
      {/* Lesson Breakdown Analysis if available */}
      {attempt.breakdownByLesson && Object.keys(attempt.breakdownByLesson).length > 0 && (
        <div className="bg-white border border-[#E5E2DE] p-6 space-y-4">
          <h3 className="text-sm font-bold font-serif-arabic text-[#1A1A1A] border-b border-[#E5E2DE] pb-2">
            التحليل حسب الدروس:
          </h3>
          <div className="space-y-3">
            {Object.entries(attempt.breakdownByLesson).map(([lessonId, b]: [string, any]) => (
              <div key={lessonId} className="p-3 bg-[#F8F6F3] border border-[#E5E2DE] space-y-1 text-xs">
                <div className="flex items-center justify-between font-bold text-[#1A1A1A]">
                  <span>{b.lessonTitle || 'درس دراسي'}</span>
                  <span className="font-mono">{b.percentage}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#E5E2DE] overflow-hidden">
                  <div className="h-full bg-[#1A1A1A]" style={{ width: `${b.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {attempt.total - attempt.score > 0 && (
          <button
            onClick={onReviewMistakes}
            className="w-full sm:flex-1 py-3 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
          >
            <AlertTriangle className="w-4 h-4 text-white" />
            <span>راجع أخطائي ({attempt.total - attempt.score})</span>
          </button>
        )}

        <button
          onClick={onRetakeQuiz}
          className="w-full sm:flex-1 py-3 bg-white text-[#1A1A1A] border border-[#E5E2DE] hover:bg-[#E5E2DE] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>أعد الاختبار</span>
        </button>

        <button
          onClick={onNewQuiz}
          className="w-full sm:flex-1 py-3 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE] hover:bg-[#E5E2DE] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
        >
          <span>اختبار جديد</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
