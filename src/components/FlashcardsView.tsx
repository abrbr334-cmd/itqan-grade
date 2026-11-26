import React, { useState } from 'react';
import { Flashcard } from '../types';
import { Sparkles, RotateCw, CheckCircle, RefreshCw, ArrowRight, ArrowLeft } from 'lucide-react';

interface FlashcardsViewProps {
  flashcards: Flashcard[];
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ flashcards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="p-8 text-center bg-[#F8F6F3] border border-[#E5E2DE]">
        <p className="text-xs text-[#A19D97] font-bold uppercase tracking-wider">لا توجد بطاقات ذاكرة متوفرة لهذا الدرس حالياً.</p>
      </div>
    );
  }

  const current = flashcards[currentIndex];
  const isMastered = masteredIds.includes(current.id);

  const handleNext = () => {
    setFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const toggleMastered = () => {
    if (isMastered) {
      setMasteredIds((prev) => prev.filter((id) => id !== current.id));
    } else {
      setMasteredIds((prev) => [...prev, current.id]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-center">
      
      {/* Header & Progress */}
      <div className="flex items-center justify-between text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
        <span className="flex items-center gap-1.5 text-[#1A1A1A] bg-white px-3 py-1 border border-[#E5E2DE] text-[10px]">
          <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
          البطاقة {currentIndex + 1} من {flashcards.length}
        </span>
        <span className="text-[#6A6764] text-[10px]">
          تم الإتقان: <strong className="text-[#1A1A1A]">{masteredIds.length}</strong> / {flashcards.length}
        </span>
      </div>

      {/* Flip Card Container */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="w-full min-h-[220px] bg-white border border-[#E5E2DE] hover:border-[#1A1A1A] p-8 transition-colors cursor-pointer flex flex-col justify-between items-center relative select-none"
      >
        {/* Card Tag */}
        {current.tag && (
          <span className="absolute top-4 right-4 px-2.5 py-0.5 bg-[#F8F6F3] text-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider border border-[#E5E2DE]">
            {current.tag}
          </span>
        )}

        <div className="my-auto w-full py-4">
          {!flipped ? (
            <div className="space-y-3">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#A19D97] block">
                السؤال (انقر لإظهار الإجابة)
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif-arabic text-[#1A1A1A] leading-snug">
                {current.question}
              </h3>
            </div>
          ) : (
            <div className="space-y-3 animate-fade-in">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A] block">
                 الإجابة والشرح
              </span>
              <p className="text-xs sm:text-sm font-medium text-[#1A1A1A] leading-relaxed bg-[#F8F6F3] p-4 border border-[#E5E2DE]">
                {current.answer}
              </p>
            </div>
          )}
        </div>

        {/* Bottom Hint */}
        <div className="text-[9px] font-bold uppercase tracking-widest text-[#A19D97] flex items-center gap-1 hover:text-[#1A1A1A] transition-colors">
          <RotateCw className="w-3 h-3" />
          <span>انقر لقلب البطاقة</span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#F8F6F3] hover:bg-[#E5E2DE] text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider transition-colors border border-[#E5E2DE]"
        >
          <ArrowRight className="w-4 h-4" />
          السابق
        </button>

        <button
          onClick={toggleMastered}
          className={`px-5 py-2 font-bold text-[10px] uppercase tracking-wider transition-colors flex items-center gap-2 border ${
            isMastered
              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
              : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          {isMastered ? 'تم إتقان البطاقة ' : 'تحديد كـ "مُتقَن"'}
        </button>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#1A1A1A] hover:bg-[#333333] text-white font-bold text-[10px] uppercase tracking-wider transition-colors"
        >
          التالي
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
