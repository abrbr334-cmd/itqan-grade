import { AnswerInput } from './AnswerInput';
import { isCorrectAnswer } from '../utils/answers';
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, HelpCircle, Bookmark, BookmarkCheck, ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswerSubmit: (isCorrect: boolean, userAnswer: any) => void;
  onNextQuestion: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (questionId: string) => void;
  isLastQuestion?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswerSubmit,
  onNextQuestion,
  isBookmarked = false,
  onToggleBookmark,
  isLastQuestion = false
}) => {
  const [userAnswer, setUserAnswer] = useState<any>(null);
  const [fillBlankText, setFillBlankText] = useState('');
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, string>>({});
  const [orderedItems, setOrderedItems] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Reset state on question change
  useEffect(() => {
    setUserAnswer(null);
    setFillBlankText('');
    setMatchingAnswers({});
    setOrderedItems(question.orderingItems ? [...question.orderingItems].sort(() => Math.random() - 0.5) : []);
    setSubmitted(false);
    setIsCorrect(null);
    setAiExplanation(null);
    setAiLoading(false);
  }, [question.id]);

  const handleRequestAiExplanation = async (mode: 'standard' | 'simpler') => {
    if (aiLoading) return;
    setAiLoading(true);

    try {
      const correctVal = typeof question.correctAnswer === 'number' && question.options
        ? question.options[question.correctAnswer]
        : String(question.correctAnswer);

      const userVal = typeof userAnswer === 'number' && question.options
        ? question.options[userAnswer]
        : String(userAnswer);

      const res = await fetch('/api/gemini/explain-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: question.question,
          options: question.options,
          correctAnswer: correctVal,
          userAnswer: userVal,
          mode
        })
      });

      if (res.ok) {
        const data = await res.json();
        setAiExplanation(data.explanation || 'تم شرح المسألة بنجاح.');
      } else {
        setAiExplanation('تعذر الاتصال بالمعلم حالياً. الشرح الأصلي: ' + question.explanation);
      }
    } catch (e) {
      setAiExplanation('الشرح الأصلي للسؤال: ' + question.explanation);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = (chosenAnswer?: any) => {
    if (submitted) return;

    let ans = chosenAnswer !== undefined ? chosenAnswer : userAnswer;
    let correct = false;

    if (question.type === 'mcq') {
      correct = ans === question.correctAnswer;
    } else if (question.type === 'true-false') {
      correct = ans === question.correctAnswer;
    } else if (question.type === 'fill-blank' || question.type === 'short-answer') {
      ans = fillBlankText.trim();
      correct = String(ans).toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
    } else if (question.type === 'matching') {
      ans = matchingAnswers;
      // Check if all pair keys match question.correctAnswer record
      correct = Object.keys(question.correctAnswer || {}).every(
        k => matchingAnswers[k] === question.correctAnswer[k]
      );
    } else if (question.type === 'ordering') {
      ans = orderedItems;
      correct = JSON.stringify(orderedItems) === JSON.stringify(question.correctAnswer);
    }

    correct = isCorrectAnswer(question, ans);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswerSubmit(correct, ans);
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'easy':
        return <span className="text-[9px] px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold uppercase tracking-wider">سهل</span>;
      case 'medium':
        return <span className="text-[9px] px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 font-bold uppercase tracking-wider">متوسط</span>;
      case 'hard':
        return <span className="text-[9px] px-2 py-0.5 bg-red-50 text-red-800 border border-red-200 font-bold uppercase tracking-wider">صعب</span>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white border border-[#E5E2DE] p-6 space-y-6 text-right">
      
      {/* Question Header Meta */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E2DE]">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19D97] bg-[#F8F6F3] px-2.5 py-1 border border-[#E5E2DE]">
            السؤال {questionNumber} من {totalQuestions}
          </span>
          {getDifficultyBadge(question.difficulty)}
        </div>

        {onToggleBookmark && (
          <button
            onClick={() => onToggleBookmark(question.id)}
            className={`p-2 text-xs font-bold transition-colors border ${
              isBookmarked
                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                : 'bg-[#F8F6F3] text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
            }`}
            title="حفظ السؤال للمراجعة"
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-white" /> : <Bookmark className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Question Text */}
      <div className="space-y-2">
        <h3 className="text-base sm:text-lg font-bold font-serif-arabic text-[#1A1A1A] leading-relaxed">
          {question.question}
        </h3>
      </div>

      {/* Answer Options according to question type */}

      {/* 1. MCQ */}
      {question.type === 'mcq' && question.options && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {question.options.map((option, idx) => {
            const isSelected = userAnswer === idx;
            const isTargetCorrect = idx === question.correctAnswer;
            let style = 'bg-[#F8F6F3] border-[#E5E2DE] text-[#1A1A1A] hover:bg-[#E5E2DE]';

            if (submitted) {
              if (isTargetCorrect) {
                style = 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold';
              } else if (isSelected && !isCorrect) {
                style = 'bg-red-50 border-red-300 text-red-900 font-bold';
              }
            } else if (isSelected) {
              style = 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold';
            }

            return (
              <button
                key={idx}
                disabled={submitted}
                onClick={() => {
                  setUserAnswer(idx);
                  handleSubmit(idx);
                }}
                className={`p-4 text-xs font-medium text-right transition-colors border ${style} flex items-center justify-between`}
              >
                <span>{option}</span>
                <span className="text-[10px] opacity-70 font-mono mr-2">
                  ({['أ', 'ب', 'ج', 'د'][idx] || idx + 1})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. TRUE / FALSE */}
      {question.type === 'true-false' && (
        <div className="grid grid-cols-2 gap-4">
          {[true, false].map((val) => {
            const isSelected = userAnswer === val;
            const isTargetCorrect = val === question.correctAnswer;
            let style = 'bg-[#F8F6F3] border-[#E5E2DE] text-[#1A1A1A] hover:bg-[#E5E2DE]';

            if (submitted) {
              if (isTargetCorrect) {
                style = 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold';
              } else if (isSelected && !isCorrect) {
                style = 'bg-red-50 border-red-300 text-red-900 font-bold';
              }
            } else if (isSelected) {
              style = 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold';
            }

            return (
              <button
                key={String(val)}
                disabled={submitted}
                onClick={() => {
                  setUserAnswer(val);
                  handleSubmit(val);
                }}
                className={`p-4 text-xs font-bold text-center transition-colors border ${style}`}
              >
                {val ? 'صواب ' : 'خطأ '}
              </button>
            );
          })}
        </div>
      )}

      {/* 3. FILL IN BLANK */}
      {(question.type === 'fill-blank' || question.type === 'short-answer') && (
        <div className="space-y-3">
          <input
            type="text"
            disabled={submitted}
            value={fillBlankText}
            onChange={(e) => setFillBlankText(e.target.value)}
            placeholder="اكتب الإجابة هنا..."
            className="w-full p-3.5 bg-[#F8F6F3] border border-[#E5E2DE] text-xs font-bold text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
          />
          {!submitted && (
            <button
              onClick={() => handleSubmit()}
              disabled={!fillBlankText.trim()}
              className="px-6 py-2.5 bg-[#1A1A1A] text-white font-bold text-[10px] uppercase tracking-wider hover:bg-[#333333] transition-colors disabled:bg-[#E5E2DE] disabled:text-[#A19D97]"
            >
              تأكيد الإجابة
            </button>
          )}
        </div>
      )}

      {/* 4. MATCHING */}
      {question.type === 'matching' && question.matchingPairs && (
        <div className="space-y-3">
          {question.matchingPairs.map((pair) => (
            <div key={pair.id} className="p-3 bg-[#F8F6F3] border border-[#E5E2DE] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="font-bold text-[#1A1A1A]">{pair.left}</span>
              <select
                disabled={submitted}
                value={matchingAnswers[pair.id] || ''}
                onChange={(e) => setMatchingAnswers({ ...matchingAnswers, [pair.id]: e.target.value })}
                className="p-2 bg-white border border-[#E5E2DE] text-xs text-[#1A1A1A] focus:outline-none"
              >
                <option value="">-- اختر الإجابة المطابقة --</option>
                {question.matchingPairs?.map(p => (
                  <option key={p.id} value={p.right}>{p.right}</option>
                ))}
              </select>
            </div>
          ))}
          {!submitted && (
            <button
              onClick={() => handleSubmit()}
              disabled={Object.keys(matchingAnswers).length < (question.matchingPairs?.length || 0)}
              className="px-6 py-2.5 bg-[#1A1A1A] text-white font-bold text-[10px] uppercase tracking-wider hover:bg-[#333333] transition-colors disabled:bg-[#E5E2DE]"
            >
              تحقق من المطابقة
            </button>
          )}
        </div>
      )}

      {question.type === 'ordering' && <><AnswerInput question={question} value={orderedItems} disabled={submitted} onChange={setOrderedItems}/>{!submitted && <button onClick={() => handleSubmit()}>تحقق من الترتيب</button>}</>}
      {/* Instant Feedback Panel */}
      {submitted && (
        <div className="space-y-4 pt-4 border-t border-[#E5E2DE] animate-fade-in">
          <div className={`p-4 border flex items-center gap-3 ${
            isCorrect
              ? 'bg-[#F8F6F3] border-[#1A1A1A] text-[#1A1A1A]'
              : 'bg-red-50 border-red-200 text-red-950'
          }`}>
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-[#1A1A1A] shrink-0" />
                <div>
                  <span className="text-xs font-bold block"> إجابة صحيحة! أحسنت العمل.</span>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-red-700 shrink-0" />
                <div>
                  <span className="text-xs font-bold block"> إجابة غير صحيحة.</span>
                  <p className="text-xs mt-0.5">
                    <strong>الإجابة الصحيحة: </strong>
                    {typeof question.correctAnswer === 'boolean'
                      ? question.correctAnswer ? 'صواب' : 'خطأ'
                      : typeof question.correctAnswer === 'number' && question.options
                      ? question.options[question.correctAnswer]
                      : String(question.correctAnswer)}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Explanation Box */}
          <div className="p-4 bg-[#F8F6F3] border border-[#E5E2DE] space-y-2 text-xs text-[#4A4744]">
            <span className="font-bold text-[#1A1A1A] uppercase tracking-wider text-[10px] flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-[#1A1A1A]" />
              الشرح والتوضيح المنهجي:
            </span>
            <p className="leading-relaxed">{question.explanation}</p>

            {/* AI Explanation Actions */}
            <div className="pt-2 border-t border-[#E5E2DE] flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleRequestAiExplanation('standard')}
                disabled={aiLoading}
                className="px-3 py-1.5 bg-[#1A1A1A] text-white text-[11px] font-bold flex items-center gap-1.5 hover:bg-[#333333] transition-colors"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>اشرح لي بالمعلم الذكي</span>
              </button>

              <button
                onClick={() => handleRequestAiExplanation('simpler')}
                disabled={aiLoading}
                className="px-3 py-1.5 bg-white text-[#1A1A1A] border border-[#1A1A1A] text-[11px] font-bold flex items-center gap-1.5 hover:bg-[#F8F6F3] transition-colors"
              >
                <Sparkles className="w-3 h-3 text-blue-500" />
                <span>اشرح بطريقة أبسط</span>
              </button>
            </div>

            {/* AI Explanation Box */}
            {aiLoading && (
              <div className="p-3 bg-white border border-[#E5E2DE] text-[#1A1A1A] flex items-center gap-2 animate-pulse mt-2">
                <Sparkles className="w-4 h-4 animate-spin text-[#1A1A1A]" />
                <span className="text-[11px] font-bold">جاري صياغة الشرح الذكي المناسب لمنهج أول ثانوي...</span>
              </div>
            )}

            {aiExplanation && !aiLoading && (
              <div className="p-3.5 bg-white border-2 border-[#1A1A1A] space-y-1.5 mt-2 animate-fade-in text-right">
                <div className="flex items-center gap-1.5 text-[#1A1A1A] font-bold text-[11px]">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>توضيح المعلم الذكي:</span>
                </div>
                <p className="text-xs text-[#1A1A1A] leading-relaxed whitespace-pre-line font-medium">
                  {aiExplanation}
                </p>
              </div>
            )}
          </div>

          {/* Action Button: Next Question */}
          <div className="flex items-center justify-end pt-2">
            <button
              onClick={() => {
                setAiExplanation(null);
                onNextQuestion();
              }}
              className="px-6 py-3 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333] transition-colors flex items-center gap-2"
            >
              <span>{isLastQuestion ? 'إنهاء الأسئلة' : 'السؤال التالي'}</span>
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
