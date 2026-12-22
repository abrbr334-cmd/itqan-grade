import React, { useState } from 'react';
import { Subject, Lesson } from '../types';
import { HelpCircle, Search } from 'lucide-react';
import { GeometryDemo } from './GeometryDemo';
import { StudyText } from './StudyText';

interface SummariesViewProps {
  subjects: Subject[];
  onOpenLessonQuestions: (subjectId: string, unitId: string, lessonId: string) => void;
}

export const SummariesView: React.FC<SummariesViewProps> = ({
  subjects,
  onOpenLessonQuestions
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [selectedLesson, setSelectedLesson] = useState<{
    subjectId: string;
    unitId: string;
    lesson: Lesson;
  } | null>(() => {
    const s0 = subjects[0];
    const u0 = s0?.units[0];
    const l0 = u0?.lessons[0];
    return l0 ? { subjectId: s0.id, unitId: u0.id, lesson: l0 } : null;
  });

  const [query, setQuery] = useState('');
  const summary = React.useRef<HTMLDivElement>(null);
  const selectedSubject = subjects.find(s => s.id === selectedSubjectId) || subjects[0];

  const normalize = (s: string) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/[ً-ْ]/g, '')
    .replace(/[٠-٩]/g, n => String(n.charCodeAt(0) - '٠'.charCodeAt(0))).trim();
  const search = normalize(query);
  const units = selectedSubject?.units.map(u => ({
    ...u, lessons: u.lessons.filter(l => normalize([u.title, l.syllabusCode, l.title].join(' ')).includes(search)),
  })).filter(u => u.lessons.length) ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 text-right">
      
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 border border-[#333333] space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A19D97] block">
          الملخصات الشاملة
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic text-white">
          ملخصات دروس أول ثانوي
        </h1>
        <p className="text-xs text-[#A19D97] max-w-xl leading-relaxed">
          ملخصات مجهزة بطريقة سهلة وبصرية لتسهيل الحفظ والمراجعة السريعة قبل الاختبارات.
        </p>
      </div>

      {/* Subject Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-[#E5E2DE]">
        {subjects.map((s) => {
          const isActive = s.id === selectedSubjectId;

          return (
            <button
              key={s.id}
              onClick={() => {
                setSelectedSubjectId(s.id);
                setQuery('');
                const l0 = s.units[0]?.lessons[0];
                if (l0) {
                  setSelectedLesson({ subjectId: s.id, unitId: s.units[0].id, lesson: l0 });
                }
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors border ${
                isActive
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
              }`}
            >
              {s.title}
            </button>
          );
        })}
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Units & Lessons Directory */}
        <div className="bg-white border border-[#E5E2DE] p-4 space-y-4 self-start min-w-0 lg:sticky lg:top-40">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#A19D97] border-b border-[#E5E2DE] pb-2">
            فهرس الدروس ({selectedSubject?.title})
          </h3>

          <label className="flex items-center gap-2 border p-3 text-sm">
            <Search size={16} aria-hidden="true" />
            <input type="search" aria-label="ابحث عن درس أو فصل" placeholder="ابحث عن درس أو فصل" value={query}
              onChange={event => setQuery(event.target.value)} className="min-w-0 flex-1" />
          </label>
          <div key={selectedSubjectId + query} className="space-y-4 max-h-60 lg:max-h-[50vh] overflow-y-auto">
            {units.length === 0 && <p className="text-sm">لم نجد درسًا بهذا الاسم.</p>}
            {units.map((unit) => (
              <div key={unit.id} className="space-y-2">
                <span className="text-xs font-bold text-[#1A1A1A] block">{unit.title}</span>
                <div className="space-y-1">
                  {unit.lessons.map((lesson) => {
                    const isSelected = selectedLesson?.lesson.id === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        aria-current={isSelected ? 'page' : undefined}
                        onClick={() => {
                          setSelectedLesson({ subjectId: selectedSubject.id, unitId: unit.id, lesson });
                          summary.current?.scrollIntoView({ block: 'start' });
                        }}
                        className={`w-full text-right p-2.5 text-xs transition-colors border ${
                          isSelected
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold'
                            : 'bg-[#F8F6F3] text-[#4A4744] border-[#E5E2DE] hover:border-[#1A1A1A]'
                        }`}
                      >
                        {lesson.syllabusCode && <bdi dir="ltr">{lesson.syllabusCode} </bdi>}{lesson.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Lesson Summary Workspace */}
        <div ref={summary} className="lg:col-span-2 min-w-0 space-y-6 scroll-mt-40">
          {selectedLesson ? (
            <div className="bg-white border border-[#E5E2DE] p-6 space-y-6">
              
              {/* Summary Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E2DE] pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A19D97] block">
                    ملخص الدرس
                  </span>
                  <h2 className="text-xl font-bold font-serif-arabic text-[#1A1A1A]">
                    {selectedLesson.lesson.syllabusCode && <bdi dir="ltr">{selectedLesson.lesson.syllabusCode} </bdi>}{selectedLesson.lesson.title}
                  </h2>
                </div>

                <button
                  onClick={() => onOpenLessonQuestions(
                    selectedLesson.subjectId,
                    selectedLesson.unitId,
                    selectedLesson.lesson.id
                  )}
                  className="px-5 py-2.5 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333] transition-colors flex items-center gap-2 border border-[#1A1A1A]"
                >
                  <HelpCircle className="w-4 h-4 text-white" />
                  <span>أسئلة على هذا الدرس</span>
                </button>
              </div>

              {/* Concept Box */}
              <div className="bg-[#F8F6F3] border border-[#E5E2DE] p-5 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] block">
                   المفهوم الأساسي:
                </span>
                <p className="text-xs sm:text-sm font-bold font-serif-arabic text-[#1A1A1A] leading-relaxed">
                  {selectedLesson.lesson.concept}
                </p>
              </div>

              {/* Summary Content Body */}
              <div className="text-xs sm:text-sm text-[#1A1A1A] leading-loose whitespace-pre-line font-normal">
                <StudyText text={selectedLesson.lesson.summaryContent} />
              </div>

              <GeometryDemo demo={selectedLesson.lesson.demo} />
              {/* Key Takeaways */}
              <div className="space-y-2 pt-2 border-t border-[#E5E2DE]">
                <h4 className="text-xs font-bold text-[#1A1A1A]"> أهم النقاط:</h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#4A4744]">
                  {selectedLesson.lesson.keyTakeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            <div className="bg-white border border-[#E5E2DE] p-12 text-center text-xs text-[#A19D97]">
              اختر درساً من القائمة لعرض ملخصه
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
