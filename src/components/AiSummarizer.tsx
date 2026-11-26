import { SummaryScreen } from './SummaryScreen';
import React, { useState } from 'react';
import { 
  Sparkles, 
  BrainCircuit, 
  FileText, 
  Layers, 
  CheckCircle2, 
  HelpCircle, 
  Copy, 
  Check, 
  Download, 
  RefreshCw, 
  Upload, 
  Send, 
  BookOpen 
} from 'lucide-react';
import { AiSummaryResponse } from '../types';

interface AiSummarizerProps {
  initialText?: string;
  onOpenQuizModal?: (quiz: any[]) => void;
  onOpenFlashcardModal?: (flashcards: any[]) => void;
}

export const AiSummarizer: React.FC<AiSummarizerProps> = ({
  initialText = '',
  onOpenQuizModal,
  onOpenFlashcardModal,
}) => {
  const [screenOpen, setScreenOpen] = useState(false);
  const [text, setText] = useState(initialText);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiSummaryResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'summary' | 'terms' | 'flashcards' | 'quiz'>('summary');

  // Sample quick templates for testing
  const sampleTexts = [
    {
      title: 'محاضرة الذكاء الاصطناعي وهندسة الأوامر',
      content: `تعتبر هندسة الأوامر (Prompt Engineering) واحدة من أهم المهارات الحديثة للتعامل مع النماذج اللغوية الكبيرة (LLMs) مثل Gemini. تعتمد هذه المهارة على فهم كيفية معالجة النماذج اللغوية للنصوص المكتوبة واستغلال التنبؤ الاحتمالي بالكلمات لتحقيق نتائج عالية الدقة. لبناء أمر محكم، يجب اتباع هيكلية محددة تتضمن تحديد الدور (Role)، المهمة المباشرة (Task)، السياق والمعطيات (Context)، وشكل المخرجات النهائي (Output Format). من الأخطاء الشائعة كتابة تعليمات غامضة أو عدم تحديد قيود على الإجابة مما قد يؤدي لظاهرة الهلوسة الرقمية (Hallucination).`
    },
    {
      title: 'درس البرمجة للكائنية (OOP Fundamentals)',
      content: `البرمجة كائنية التوجه (Object-Oriented Programming) هي نمط برمجية يهدف لتقسيم الكود إلى كائنات (Objects) تحاكي العناصر الحقيقية. تعتمد OOP على أربعة أركان أساسية: التجريد (Abstraction)، التغليف (Encapsulation)، الوراثة (Inheritance)، وتعدد الأشكال (Polymorphism). يساعد التغليف في حماية البيانات الحساسة عبر جعل المتغيرات خاصة (Private)، بينما تسمح الوراثة بإعادة استخدام الشفرة وتقليل التكرار.`
    }
  ];

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError('يرجى كتابة أو لصق النص المطلوب تلخيصه قبل الضغط على الزر.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/gemini/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'فشلت عملية التلخيص بالذكاء الاصطناعي');
      }

      const data: AiSummaryResponse = await res.json();
      setResult(data);
      setScreenOpen(true);
      setActiveTab('summary');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'حدث خطأ أثناء معالجة النص.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {screenOpen && result && <SummaryScreen title="الملخص الذكي" text={result.summary} onClose={() => setScreenOpen(false)} />}
      {result && <button onClick={() => setScreenOpen(true)} className="border p-3">عرض الملخص / حفظ PDF</button>}
      {/* Header Info */}
      <div className="bg-[#F8F6F3] border border-[#E5E2DE] p-6 sm:p-8 text-[#1A1A1A]">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-white border border-[#E5E2DE] text-[#1A1A1A]">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <span className="px-2.5 py-1 bg-white text-[#1A1A1A] text-[9px] font-bold uppercase tracking-widest border border-[#E5E2DE]">
            مساعد الذكاء الاصطناعي للتلخيص (Gemini 3.6 Flash)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic mb-2 text-[#1A1A1A]">
          مولد الملخصات وبطاقات الاستذكار الفوري
        </h2>
        <p className="text-xs sm:text-sm text-[#6A6764] max-w-3xl leading-relaxed">
          الصق أي نص من محاضراتك، ملازمك، أو كتبك الدراسية ليقوم الذكاء الاصطناعي بتحليله فوراً وتوليد ملخص أكاديمي، مفاهيم رئيسية، بطاقات استذكار، واختبارات تقييمية.
        </p>
      </div>

      {/* Input Form Section */}
      <div className="bg-white p-6 border border-[#E5E2DE] space-y-4">
        
        {/* Sample Templates Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[#1A1A1A] text-[11px] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-[#1A1A1A]" />
            جرب نصوصاً جاهزة:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleTexts.map((tmpl, idx) => (
              <button
                key={idx}
                onClick={() => setText(tmpl.content)}
                className="px-3 py-1 bg-[#F8F6F3] hover:bg-[#E5E2DE] text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider transition-colors border border-[#E5E2DE]"
              >
                {tmpl.title}
              </button>
            ))}
          </div>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="ضع النص التعليمي أو تفريغ المحاضرة هنا (حتى 50,000 كلمة)..."
            className="w-full p-4 bg-[#F8F6F3] border border-[#E5E2DE] text-xs font-medium text-[#1A1A1A] placeholder-[#A19D97] focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all leading-relaxed"
          />
          {text && (
            <button
              onClick={() => setText('')}
              className="absolute left-3 top-3 text-[10px] uppercase tracking-wider text-[#A19D97] hover:text-[#1A1A1A] bg-white px-2 py-0.5 border border-[#E5E2DE]"
            >
              مسح النص
            </button>
          )}
        </div>

        {/* Error message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-900 text-xs font-bold">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-[10px] text-[#A19D97] uppercase tracking-wider font-bold">
            {text.length > 0 ? `${text.length} حرف` : 'يدعم كافة التخصصات والعلوم'}
          </span>

          <button
            onClick={handleSummarize}
            disabled={loading || !text.trim()}
            className={`flex items-center gap-2 px-8 py-3.5 font-bold text-xs uppercase tracking-widest transition-colors ${
              loading || !text.trim()
                ? 'bg-[#E5E2DE] text-[#A19D97] cursor-not-allowed'
                : 'bg-[#1A1A1A] hover:bg-[#333333] text-white'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                جاري التلخيص والتحليل بالذكاء الاصطناعي...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                مولد التلخيص الذكي
              </>
            )}
          </button>
        </div>

      </div>

      {/* Generated Results Area */}
      {result && (
        <div className="bg-white border border-[#E5E2DE] overflow-hidden">
          
          {/* Result Header Navigation */}
          <div className="bg-[#1A1A1A] text-white p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <h3 className="font-bold text-xs uppercase tracking-widest text-white">تم إنشاء الملخص بنجاح</h3>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-[#333333] p-1">
              <button
                onClick={() => setActiveTab('summary')}
                className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider transition-colors ${
                  activeTab === 'summary' ? 'bg-white text-[#1A1A1A]' : 'text-[#A19D97] hover:text-white'
                }`}
              >
                الملخص
              </button>
              <button
                onClick={() => setActiveTab('terms')}
                className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider transition-colors ${
                  activeTab === 'terms' ? 'bg-white text-[#1A1A1A]' : 'text-[#A19D97] hover:text-white'
                }`}
              >
                المفاهيم ({result.terms.length})
              </button>
              {result.generatedFlashcards && result.generatedFlashcards.length > 0 && (
                <button
                  onClick={() => setActiveTab('flashcards')}
                  className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider transition-colors ${
                    activeTab === 'flashcards' ? 'bg-white text-[#1A1A1A]' : 'text-[#A19D97] hover:text-white'
                  }`}
                >
                  بطاقات ذاكرة ({result.generatedFlashcards.length})
                </button>
              )}
              {result.generatedQuiz && result.generatedQuiz.length > 0 && (
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider transition-colors ${
                    activeTab === 'quiz' ? 'bg-white text-[#1A1A1A]' : 'text-[#A19D97] hover:text-white'
                  }`}
                >
                  اختبار تقييمي ({result.generatedQuiz.length})
                </button>
              )}
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-6 text-right">
            
            {/* 1. Summary View */}
            {activeTab === 'summary' && (
              <div className="space-y-6">
                
                {/* Key Points */}
                {result.keyPoints && result.keyPoints.length > 0 && (
                  <div className="bg-[#F8F6F3] p-5 border border-[#E5E2DE]">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#1A1A1A]" />
                      أهم النقاط والتوصيات الرئيسية:
                    </h4>
                    <ul className="space-y-2 text-xs text-[#1A1A1A] font-medium list-disc list-inside leading-relaxed">
                      {result.keyPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Markdown text body */}
                <div className="bg-white p-6 border border-[#E5E2DE] text-[#1A1A1A] text-xs sm:text-sm leading-loose whitespace-pre-line font-normal">
                  {result.summary}
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-4 py-2 bg-[#F8F6F3] hover:bg-[#E5E2DE] text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider transition-colors border border-[#E5E2DE]"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#1A1A1A]" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'تم النسخ!' : 'نسخ الملخص'}
                  </button>
                </div>

              </div>
            )}

            {/* 2. Key Terms */}
            {activeTab === 'terms' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.terms.map((item, idx) => (
                  <div key={idx} className="p-4 bg-[#F8F6F3] border border-[#E5E2DE]">
                    <span className="inline-block px-2.5 py-1 bg-[#1A1A1A] text-white text-[10px] font-bold uppercase tracking-wider mb-2">
                      {item.term}
                    </span>
                    <p className="text-xs text-[#4A4744] leading-relaxed">{item.definition}</p>
                  </div>
                ))}
              </div>
            )}

            {/* 3. Flashcards */}
            {activeTab === 'flashcards' && result.generatedFlashcards && (
              <div className="space-y-4">
                <p className="text-xs text-[#A19D97] font-bold uppercase tracking-wider">انقر على البطاقة لعرض الإجابة:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.generatedFlashcards.map((fc, idx) => (
                    <div
                      key={idx}
                      className="p-5 bg-white border border-[#E5E2DE] hover:border-[#1A1A1A] transition-colors cursor-pointer"
                    >
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#A19D97] mb-1 block">
                        بطاقة #{idx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-[#1A1A1A] mb-2">{fc.question}</h4>
                      <p className="text-xs text-[#4A4744] bg-[#F8F6F3] p-3 border border-[#E5E2DE] leading-relaxed">
                         {fc.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Quiz */}
            {activeTab === 'quiz' && result.generatedQuiz && (
              <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">اختبر فهمك للشرائح المنشأة:</h4>
                <div className="space-y-4">
                  {result.generatedQuiz.map((q, idx) => (
                    <div key={idx} className="p-5 bg-[#F8F6F3] border border-[#E5E2DE] space-y-3">
                      <h5 className="font-bold text-xs sm:text-sm text-[#1A1A1A]">
                        {idx + 1}. {q.question}
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => (
                          <div
                            key={optIdx}
                            className={`p-3 text-xs font-medium border ${
                              optIdx === q.correctAnswerIndex
                                ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold'
                                : 'bg-white border-[#E5E2DE] text-[#4A4744]'
                            }`}
                          >
                            {opt} {optIdx === q.correctAnswerIndex && ' (الإجابة الصحيحة )'}
                          </div>
                        ))}
                      </div>
                      <p className="text-[10px] text-[#6A6764] bg-white p-2.5 border border-[#E5E2DE]">
                        <strong>الشرح والتوضيح:</strong> {q.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
