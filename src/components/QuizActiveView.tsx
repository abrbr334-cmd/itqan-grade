import { AnswerInput } from './AnswerInput';
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { Bookmark, BookmarkCheck, ArrowRight, ArrowLeft, Clock, CheckCircle2 } from 'lucide-react';

interface QuizActiveViewProps {
  quizTitle: string;
  questions: Question[];
  onFinishQuiz: (userAnswers: Record<string, any>, timeTakenSeconds: number) => void;
  onExitQuiz: () => void;
}

export const QuizActiveView: React.FC<QuizActiveViewProps> = ({
  quizTitle,
  questions,
  onFinishQuiz,
  onExitQuiz
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  // Timer interval
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Keyboard shortcuts (1, 2, 3, 4 for MCQ options, Enter for Next)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, select, button')) return;
      const q = questions[currentIndex];
      if (!q) return;

      if (['1', '2', '3', '4'].includes(e.key) && q.options) {
        const optionIdx = parseInt(e.key) - 1;
        if (optionIdx < q.options.length) {
          setUserAnswers(prev => ({ ...prev, [q.id]: optionIdx }));
        }
      } else if (e.key === 'Enter') {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(prev => prev + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, questions]);

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const toggleFlag = (qId: string) => {
    setFlaggedQuestions(prev => ({ ...prev, [qId]: !prev[qId] }));
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins}:${remSecs < 10 ? '0' : ''}${remSecs}`;
  };

  const isFlagged = flaggedQuestions[currentQ.id];
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] flex flex-col justify-between text-right">
      
      {/* Top Header Bar */}
      <header className="bg-[#1A1A1A] text-white p-4 border-b border-[#333333]">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div>
            <span className="text-[9px] font-bold text-[#A19D97] uppercase tracking-widest block">
              شاشة الاختبارات
            </span>
            <h2 className="text-sm sm:text-base font-bold font-serif-arabic text-white">
              {quizTitle}
            </h2>
          </div>

          {/* Time & Counter */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold bg-[#262626] px-3 py-1.5 border border-[#333333]">
              <Clock className="w-3.5 h-3.5 text-white" />
              <span>{formatTime(secondsElapsed)}</span>
            </div>

            <button
              onClick={() => onFinishQuiz(userAnswers, secondsElapsed)}
              className="px-4 py-1.5 bg-white text-[#1A1A1A] hover:bg-[#E5E2DE] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              إنهاء الاختبار وعرض النتيجة
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-5xl mx-auto mt-3">
          <div className="w-full h-1 bg-[#333333] overflow-hidden">
            <div className="h-full bg-white transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </header>

      {/* Main Question Body */}
      <main className="max-w-3xl mx-auto w-full p-6 sm:p-10 flex-1 space-y-6">
        
        {/* Meta Row */}
        <div className="flex items-center justify-between border-b border-[#E5E2DE] pb-4">
          <span className="text-xs font-bold text-[#A19D97] uppercase tracking-wider">
            السؤال {currentIndex + 1} من {questions.length}
          </span>

          <button
            onClick={() => toggleFlag(currentQ.id)}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 border transition-colors ${
              isFlagged
                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
            }`}
          >
            {isFlagged ? <BookmarkCheck className="w-4 h-4 text-white" /> : <Bookmark className="w-4 h-4" />}
            <span>{isFlagged ? 'مُعلم للمراجعة' : 'مراجعة لاحقاً'}</span>
          </button>
        </div>

        {/* Question Title */}
        <h3 className="text-lg sm:text-xl font-bold font-serif-arabic text-[#1A1A1A] leading-relaxed">
          {currentQ.question}
        </h3>

        <AnswerInput question={currentQ} value={userAnswers[currentQ.id]} onChange={v => setUserAnswers(prev => ({...prev,[currentQ.id]:v}))} />
        <p>أجبت عن {Object.keys(userAnswers).length} من {questions.length} سؤال</p>

      </main>

      {/* Footer Navigation Controls */}
      <footer className="bg-white border-t border-[#E5E2DE] p-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(prev => prev - 1)}
            className="px-5 py-2.5 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE] font-bold text-xs uppercase tracking-wider hover:bg-[#E5E2DE] disabled:opacity-40"
          >
            السابق
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto max-w-xs sm:max-w-md px-2">
            {questions.map((q, idx) => {
              const answered = userAnswers[q.id] !== undefined;
              const flagged = flaggedQuestions[q.id];
              const isCurrent = idx === currentIndex;

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-7 h-7 text-[10px] font-bold border shrink-0 ${
                    isCurrent
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                      : flagged
                      ? 'bg-amber-100 text-amber-900 border-amber-400'
                      : answered
                      ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
                      : 'bg-[#F8F6F3] text-[#A19D97] border-[#E5E2DE]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {currentIndex < questions.length - 1 ? (
            <button
              onClick={() => setCurrentIndex(prev => prev + 1)}
              className="px-5 py-2.5 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333]"
            >
              التالي
            </button>
          ) : (
            <button
              onClick={() => onFinishQuiz(userAnswers, secondsElapsed)}
              className="px-5 py-2.5 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333]"
            >
              إنهاء الاختبار وعرض النتيجة
            </button>
          )}
        </div>
      </footer>

    </div>
  );
};
