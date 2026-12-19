import React, { useState } from 'react';
import { Subject, WrongAnswerItem, Question } from '../types';
import { AlertTriangle, RotateCcw, CheckCircle2, HelpCircle, ArrowLeft } from 'lucide-react';

interface MistakesViewProps {
  subjects: Subject[];
  wrongAnswersMap: Record<string, WrongAnswerItem>;
  onStartMistakesQuiz: (questions: Question[]) => void;
  onOpenLesson: (subjectId: string, unitId: string, lessonId: string) => void;
}

export const MistakesView: React.FC<MistakesViewProps> = ({
  subjects,
  wrongAnswersMap,
  onStartMistakesQuiz,
  onOpenLesson
}) => {
  const [subjectId, setSubjectId] = useState('all');
  const [unitId, setUnitId] = useState('all');
  // Collect all wrong questions
  const wrongQuestions: Question[] = [];
  const wrongRecords = Object.values(wrongAnswersMap || {});

  subjects.forEach(s => {
    s.units.forEach(u => {
      u.lessons.forEach(l => {
        l.questions.forEach(q => {
          if (wrongAnswersMap[q.id] && (subjectId === 'all' || s.id === subjectId) && (unitId === 'all' || u.id === unitId)) {
            wrongQuestions.push(q);
          }
        });
      });
    });
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6 text-right">
      
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 border border-[#333333] space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A19D97] block">
          سجل تصحيح المفاهيم
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic text-white flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-400" />
          بنك أخطائي الشخصية ({wrongQuestions.length})
        </h1>
        <p className="text-xs text-[#A19D97] max-w-xl leading-relaxed">
          هنا تظهر الأسئلة التي أجبت عنها بشكل خاطئ سابقاً. يمكنك إعادة حلها لتثبيت الإجابة الصحيحة.
        </p>
      </div>

      <div className="flex gap-4 bg-white border p-4"><select aria-label="فلتر مادة الأخطاء" className="p-3 border" value={subjectId} onChange={e => {setSubjectId(e.target.value);setUnitId('all');}}><option value="all">جميع المواد</option>{subjects.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}</select><select aria-label="فلتر وحدة الأخطاء" className="p-3 border" value={unitId} onChange={e => setUnitId(e.target.value)}><option value="all">جميع الوحدات</option>{subjects.filter(s => subjectId === 'all' || s.id === subjectId).flatMap(s => s.units).map(u => <option key={u.id} value={u.id}>{u.title}</option>)}</select></div>
      {wrongQuestions.length > 0 ? (
        <div className="space-y-6">
          
          {/* Top Test Button */}
          <div className="bg-white border border-[#E5E2DE] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold font-serif-arabic text-[#1A1A1A]">
                جاهز لإتقان أخطائك؟
              </h3>
              <p className="text-xs text-[#6A6764] mt-0.5">
                ابدأ اختباراً مخصصاً يتكون فقط من الأسئلة التي أخطأت فيها.
              </p>
            </div>

            <button
              onClick={() => onStartMistakesQuiz(wrongQuestions.filter(q => q.type !== 'short-answer'))}
              disabled={!wrongQuestions.some(q => q.type !== 'short-answer')}
              className="px-6 py-3 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333] transition-colors flex items-center gap-2 border border-[#1A1A1A]"
            >
              <RotateCcw className="w-4 h-4 text-white" />
              <span>اختبرني في أخطائي ({wrongQuestions.filter(q => q.type !== 'short-answer').length})</span>
            </button>
          </div>

          {/* List of wrong questions */}
          <div className="space-y-4">
            {wrongQuestions.map((q, index) => {
              const rec = wrongAnswersMap[q.id];

              return (
                <div key={q.id} className="bg-white border border-[#E5E2DE] p-5 space-y-3 text-right">
                  <div className="flex items-center justify-between border-b border-[#E5E2DE] pb-2">
                    <span className="text-[10px] font-bold text-[#A19D97] uppercase tracking-wider">
                      عدد المرات الخاطئة: {rec?.wrongCount || 1}
                    </span>

                    {rec?.subjectId && rec?.unitId && rec?.lessonId && (
                      <button
                        onClick={() => onOpenLesson(rec.subjectId, rec.unitId, rec.lessonId)}
                        className="text-[10px] font-bold text-[#1A1A1A] underline"
                      >
                        الانتقال إلى الدرس
                      </button>
                    )}
                  </div>

                  <h3 className="text-sm font-bold font-serif-arabic text-[#1A1A1A]">
                    س{index + 1}: {q.question}
                  </h3>

                  <div className="p-3 bg-[#F8F6F3] border border-[#E5E2DE] text-xs text-[#4A4744] space-y-1">
                    <span className="font-bold text-[#1A1A1A] block">الشرح الصحيح:</span>
                    <p>{q.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      ) : (
        <div className="bg-white border border-[#E5E2DE] p-12 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-800 mx-auto" />
          <h3 className="text-lg font-bold font-serif-arabic text-[#1A1A1A]">
            لا توجد أخطاء ضمن الفلاتر المحددة
          </h3>
          <p className="text-xs text-[#6A6764]">
            جرّب تغيير المادة أو الوحدة لعرض بقية الأخطاء.
          </p>
        </div>
      )}

    </div>
  );
};
