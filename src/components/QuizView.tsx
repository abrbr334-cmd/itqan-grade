import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, HelpCircle, Trophy, RefreshCw, Award } from 'lucide-react';

interface QuizViewProps {
  quiz: QuizQuestion[];
  onCompleteQuiz?: (score: number, total: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ quiz, onCompleteQuiz }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!quiz || quiz.length === 0) {
    return (
      <div className="p-8 text-center bg-[#F8F6F3] border border-[#E5E2DE]">
        <p className="text-xs text-[#A19D97] font-bold uppercase tracking-wider">لا يوجد اختبار تقييمي لهذا الدرس حالياً.</p>
      </div>
    );
  }

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) {
        score++;
      }
    });
    return score;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = calculateScore();
    if (onCompleteQuiz) {
      onCompleteQuiz(score, quiz.length);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const score = calculateScore();
  const percentage = Math.round((score / quiz.length) * 100);

  return (
    <div className="space-y-6 text-right">
      
      {/* Quiz Banner */}
      <div className="flex items-center justify-between p-5 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE]">
        <div>
          <h3 className="text-base font-bold font-serif-arabic italic text-[#1A1A1A]">اختبر فهمك للدرس</h3>
          <p className="text-[10px] text-[#6A6764] uppercase tracking-wider">أجب عن الأسئلة واكتشف نقاط القوة وتحسين المذاكرة</p>
        </div>
        <div className="text-[10px] font-bold px-3 py-1 bg-white text-[#1A1A1A] border border-[#E5E2DE] uppercase tracking-wider">
          {quiz.length} أسئلة
        </div>
      </div>

      {/* Submitted Result Summary Card */}
      {submitted && (
        <div className="p-6 bg-[#1A1A1A] text-white border border-[#1A1A1A] flex flex-col sm:flex-row items-center justify-between gap-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white text-[#1A1A1A] flex items-center justify-center font-bold shrink-0">
              <Trophy className="w-6 h-6 text-[#1A1A1A]" />
            </div>
            <div>
              <span className="text-[9px] font-bold text-[#A19D97] uppercase tracking-widest block">
                نتيجة التقييم النهائي
              </span>
              <h4 className="text-xl font-bold font-serif-arabic text-white">
                حصلت على {score} من {quiz.length} ({percentage}%)
              </h4>
              <p className="text-xs text-[#A19D97] mt-1">
                {percentage >= 80
                  ? 'أداء ممتاز جداً! استوعبت مفاهيم الدرس كلياً '
                  : percentage >= 50
                  ? 'أداء جيد! يمكنك مراجعة الإجابات الخاطئة لترسيخ الفهم '
                  : 'يحتاج إلى مراجعة إضافية. أعد قراءة الملخص وحاول مجدداً '}
              </p>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="px-5 py-2.5 bg-white text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider hover:bg-[#E5E2DE] transition-colors shrink-0 flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4 text-[#1A1A1A]" />
            إعادة الاختبار
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-6">
        {quiz.map((q, qIdx) => {
          const selectedOption = selectedAnswers[qIdx];
          const isCorrect = selectedOption === q.correctAnswerIndex;

          return (
            <div
              key={q.id || qIdx}
              className="p-6 bg-white border border-[#E5E2DE] space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-bold text-[#1A1A1A] leading-snug">
                  <span className="text-[#A19D97] ml-1.5">{qIdx + 1}.</span> {q.question}
                </h4>

                {submitted && (
                  <span className="shrink-0">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1A1A1A] bg-[#F8F6F3] px-2.5 py-1 border border-[#E5E2DE] uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1A1A1A]" /> صحيحة
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-800 bg-red-50 px-2.5 py-1 border border-red-200 uppercase tracking-wider">
                        <XCircle className="w-3.5 h-3.5" /> خاطئة
                      </span>
                    )}
                  </span>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  let btnStyle = 'bg-[#F8F6F3] border-[#E5E2DE] text-[#1A1A1A] hover:bg-[#E5E2DE]';

                  if (submitted) {
                    if (optIdx === q.correctAnswerIndex) {
                      btnStyle = 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-red-100 border-red-300 text-red-950 font-bold';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold';
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`w-full p-3.5 text-xs text-right transition-colors border font-medium ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Explanation on submit */}
              {submitted && (
                <div className="p-3.5 bg-[#F8F6F3] border border-[#E5E2DE] text-xs text-[#4A4744] leading-relaxed space-y-1">
                  <span className="font-bold text-[#1A1A1A] uppercase tracking-wider text-[10px] block flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-[#1A1A1A]" />
                    الشرح التوضيحي:
                  </span>
                  <p className="text-[#4A4744] text-xs">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!submitted && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < quiz.length}
            className={`px-8 py-3.5 font-bold text-xs uppercase tracking-widest transition-colors ${
              Object.keys(selectedAnswers).length < quiz.length
                ? 'bg-[#E5E2DE] text-[#A19D97] cursor-not-allowed'
                : 'bg-[#1A1A1A] hover:bg-[#333333] text-white'
            }`}
          >
            تسليم الاختبار وتقييم الإجابات ({Object.keys(selectedAnswers).length}/{quiz.length})
          </button>
        </div>
      )}

    </div>
  );
};
