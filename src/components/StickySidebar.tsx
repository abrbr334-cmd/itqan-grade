import React, { useState } from 'react';
import { Subject } from '../types';
import { ChevronDown, ChevronLeft, CheckCircle2, Play, Circle, BookOpen } from 'lucide-react';

interface StickySidebarProps {
  subject: Subject;
  activeUnitId?: string;
  activeLessonId?: string;
  completedLessonIds: string[];
  onSelectLesson: (subjectId: string, unitId: string, lessonId: string) => void;
  onSelectUnit?: (unitId: string) => void;
}

export const StickySidebar: React.FC<StickySidebarProps> = ({
  subject,
  activeUnitId,
  activeLessonId,
  completedLessonIds,
  onSelectLesson,
  onSelectUnit
}) => {
  // Default open units: activeUnitId or all
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    subject.units.forEach(u => {
      map[u.id] = u.id === activeUnitId || true; // Keep expanded for easy navigation
    });
    return map;
  });

  const toggleUnit = (unitId: string) => {
    setOpenUnits(prev => ({ ...prev, [unitId]: !prev[unitId] }));
    if (onSelectUnit) onSelectUnit(unitId);
  };

  return (
    <aside className="w-full lg:w-72 bg-white border border-[#E5E2DE] p-4 shrink-0 lg:sticky lg:top-24 max-h-[calc(100vh-120px)] overflow-y-auto shadow-xs">
      {/* Subject Header */}
      <div className="pb-4 border-b border-[#E5E2DE] mb-4">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#A19D97] mb-1">
          <BookOpen className="w-3.5 h-3.5 text-[#1A1A1A]" />
          تنقل سريع
        </div>
        <h3 className="text-base font-bold font-serif-arabic text-[#1A1A1A]">
          {subject.title}
        </h3>
        <p className="text-[11px] text-[#6A6764] mt-0.5">
          {subject.unitsCount} وحدات • {subject.lessonsCount} درسًا
        </p>
      </div>

      {/* Units List */}
      <div className="space-y-3">
        {subject.units.map((unit) => {
          const isOpen = openUnits[unit.id] ?? true;
          const isUnitActive = unit.id === activeUnitId;

          return (
            <div key={unit.id} className="border border-[#E5E2DE] bg-[#F8F6F3]">
              {/* Unit Accordion Header */}
              <button
                onClick={() => toggleUnit(unit.id)}
                className={`w-full p-3 text-right flex items-center justify-between gap-2 transition-colors ${
                  isUnitActive ? 'bg-[#1A1A1A] text-white' : 'hover:bg-[#E5E2DE] text-[#1A1A1A]'
                }`}
              >
                <span className="text-xs font-bold line-clamp-1">{unit.title}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-[9px] opacity-80 uppercase tracking-wider">
                    {unit.lessons.length} دروس
                  </span>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronLeft className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>

              {/* Unit Lessons */}
              {isOpen && (
                <div className="p-2 space-y-1 bg-white border-t border-[#E5E2DE]">
                  {unit.lessons.map((lesson) => {
                    const isLessonActive = lesson.id === activeLessonId;
                    const isCompleted = completedLessonIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => onSelectLesson(subject.id, unit.id, lesson.id)}
                        className={`w-full text-right p-2.5 text-xs transition-colors flex items-start gap-2 border ${
                          isLessonActive
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold'
                            : 'bg-white text-[#4A4744] hover:bg-[#F8F6F3] border-transparent'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isCompleted ? (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${
                                isLessonActive ? 'text-white' : 'text-[#1A1A1A]'
                              }`}
                            />
                          ) : isLessonActive ? (
                            <Play className="w-3.5 h-3.5 fill-white text-white" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-[#A19D97]" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="line-clamp-2 leading-snug">{lesson.syllabusCode && <bdi dir="ltr">{lesson.syllabusCode} </bdi>}{lesson.title}</p>
                          <span
                            className={`text-[9px] block mt-0.5 uppercase tracking-wider ${
                              isLessonActive ? 'text-[#D0CCC7]' : 'text-[#A19D97]'
                            }`}
                          >
                            {lesson.questions.length} أسئلة • {lesson.duration}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
