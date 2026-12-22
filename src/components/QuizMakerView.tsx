import React, { useState } from 'react';
import { Subject, Question } from '../types';
import { CheckCircle2, Sliders, ArrowLeft, Play, Sparkles } from 'lucide-react';

interface QuizMakerViewProps {
  subjects: Subject[];
  onStartQuiz: (
    title: string,
    questions: Question[],
    type: 'lesson' | 'unit' | 'subject' | 'comprehensive' | 'custom'
  ) => void;
}

export const QuizMakerView: React.FC<QuizMakerViewProps> = ({
  subjects,
  onStartQuiz
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState('all');
  const [error, setError] = useState('');
  const [quizType, setQuizType] = useState<'comprehensive' | 'subject' | 'unit' | 'custom'>('comprehensive');

  const selectedSubject = subjects.find(s => s.id === selectedSubjectId) || subjects[0];
  const selectedUnit = selectedSubject?.units.find(u => u.id === selectedUnitId);

  const handleLaunchQuiz = () => {
    let pool: Question[] = [];

    if (quizType === 'comprehensive') {
      subjects.forEach(s => s.units.forEach(u => u.lessons.forEach(l => pool.push(...l.questions))));
    } else if (quizType === 'subject' && selectedSubject) {
      selectedSubject.units.forEach(u => u.lessons.forEach(l => pool.push(...l.questions)));
    } else if (quizType === 'unit' && selectedSubject) {
      (selectedUnit ? [selectedUnit] : selectedSubject.units).forEach(u => u.lessons.forEach(l => pool.push(...l.questions)));
    } else if (quizType === 'custom') {
      if (selectedLessonId) {
        const lesson = selectedUnit?.lessons.find(l => l.id === selectedLessonId);
        if (lesson) pool.push(...lesson.questions);
      } else if (selectedUnit) {
        selectedUnit.lessons.forEach(l => pool.push(...l.questions));
      } else if (selectedSubject) {
        selectedSubject.units.forEach(u => u.lessons.forEach(l => pool.push(...l.questions)));
      } else {
        subjects.forEach(s => s.units.forEach(u => u.lessons.forEach(l => pool.push(...l.questions))));
      }
    }

    pool = pool.filter(q => q.type !== 'short-answer' && (difficulty === 'all' || q.difficulty === difficulty));
    if (!pool.length) { setError('لا توجد أسئلة متاحة لهذا الاختيار. اختر وحدة أو مادة أخرى.'); return; }
    setError('');
    // Shuffle and pick requested number
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
    const finalQuestions = shuffled.slice(0, Math.min(questionCount, pool.length || 10));

    let title = 'اختبار شامل أول ثانوي';
    if (quizType === 'subject') title = `اختبار مادة ${selectedSubject?.title}`;
    if (quizType === 'unit') title = `اختبار ${selectedUnit?.title}`;
    if (quizType === 'custom') title = `اختبار مخصص (${finalQuestions.length} سؤالاً)`;

    onStartQuiz(title, finalQuestions, quizType);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 text-right">
      
      {/* Page Header */}
      <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 border border-[#333333] space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A19D97] block">
          نظام الاختبارات والتقييم
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic text-white">
          منصة الاختبارات التفاعلية لأول ثانوي
        </h1>
        <p className="text-xs text-[#A19D97] max-w-xl leading-relaxed">
          اختر نوع الاختبار المناسب لربط المفاهيم وقياس مستوى تحصيلك الدراسي.
        </p>
      </div>

      {/* Quiz Type Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { id: 'comprehensive', title: 'اختبار شامل', desc: 'أسئلة تغطي كافة مواد المنهج' },
          { id: 'subject', title: 'اختبار مادة', desc: 'اختبار على مادة محددة بالكامل' },
          { id: 'unit', title: 'اختبار وحدة', desc: 'اختبار مخصص لوحدة دراسية' },
          { id: 'custom', title: 'اختبار مخصص', desc: 'تحديد الأسئلة والعدد بدقة' }
        ].map((type) => {
          const isSelected = quizType === type.id;

          return (
            <button
              key={type.id}
              onClick={() => setQuizType(type.id as any)}
              className={`p-5 text-right border transition-colors flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
              }`}
            >
              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif-arabic">{type.title}</h3>
                <p className={`text-[11px] leading-relaxed ${isSelected ? 'text-[#D0CCC7]' : 'text-[#6A6764]'}`}>
                  {type.desc}
                </p>
              </div>

              <span className={`text-[9px] font-bold uppercase tracking-wider block ${
                isSelected ? 'text-white' : 'text-[#A19D97]'
              }`}>
                {isSelected ? ' محدد' : 'اختر'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Options Selection Panel */}
      <div className="bg-white border border-[#E5E2DE] p-6 space-y-6">
        
        {/* Subject Select */}
        {(quizType === 'subject' || quizType === 'unit' || quizType === 'custom') && (
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1A1A1A] block">اختر المادة:</label>
            <select
              value={selectedSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                setSelectedUnitId('');
                setSelectedLessonId('');
              }}
              className="w-full p-3 bg-[#F8F6F3] border border-[#E5E2DE] text-xs font-bold text-[#1A1A1A] focus:outline-none"
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
          </div>
        )}

        {/* Unit Select */}
        {(quizType === 'unit' || quizType === 'custom') && selectedSubject && (
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1A1A1A] block">اختر الوحدة:</label>
            <select
              value={selectedUnitId}
              onChange={(e) => {
                setSelectedUnitId(e.target.value);
                setSelectedLessonId('');
              }}
              className="w-full p-3 bg-[#F8F6F3] border border-[#E5E2DE] text-xs font-bold text-[#1A1A1A] focus:outline-none"
            >
              <option value="">-- جميع الوحدات --</option>
              {selectedSubject.units.map(u => (
                <option key={u.id} value={u.id}>{u.title}</option>
              ))}
            </select>
          </div>
        )}

        {quizType === 'custom' && selectedUnit && <label className="block">الدرس<select aria-label="درس الاختبار" value={selectedLessonId} onChange={e => setSelectedLessonId(e.target.value)} className="w-full p-3 border"><option value="">جميع الدروس</option>{selectedUnit.lessons.map(l => <option key={l.id} value={l.id}>{l.title}</option>)}</select></label>}
        <label className="block">درجة الصعوبة<select aria-label="صعوبة الاختبار" value={difficulty} onChange={e => setDifficulty(e.target.value)} className="w-full p-3 border"><option value="all">جميع المستويات</option><option value="easy">سهل</option><option value="medium">متوسط</option><option value="hard">صعب</option></select></label>
        {error && <p role="alert" className="text-red-800">{error}</p>}
        {/* Question Count Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#1A1A1A] block">عدد الأسئلة:</label>
          <input aria-label="عدد أسئلة الاختبار" type="number" min={1} max={200} value={questionCount} onChange={e => setQuestionCount(Math.max(1,Math.min(200,+e.target.value || 1)))} className="p-3 border w-full" />
          <p className="text-sm text-stone-500">إذا كان العدد المتاح أقل من المطلوب، سيشمل الاختبار كل الأسئلة المتاحة دون تكرار. الأسئلة المقالية لها تدريب مستقل في الدرس.</p>
          <div className="grid grid-cols-4 gap-3">
            {[10, 20, 30, 50].map(count => (
              <button
                key={count}
                onClick={() => setQuestionCount(count)}
                className={`py-3 text-xs font-bold transition-colors border ${
                  questionCount === count
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-[#F8F6F3] text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
                }`}
              >
                {count} أسئلة
              </button>
            ))}
          </div>
        </div>

        {/* Launch Button */}
        <button
          onClick={handleLaunchQuiz}
          className="w-full py-4 bg-[#1A1A1A] text-white hover:bg-[#333333] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>ابدأ الاختبار الآن</span>
        </button>

      </div>

    </div>
  );
};
