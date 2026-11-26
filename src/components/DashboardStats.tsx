import React from 'react';
import { Course, SummaryItem, UserProgress } from '../types';
import { 
  Flame, 
  CheckCircle2, 
  Bookmark, 
  PenTool, 
  Trophy, 
  BookOpen, 
  FileText, 
  Trash2, 
  Clock, 
  Play 
} from 'lucide-react';

interface DashboardStatsProps {
  progress: UserProgress;
  courses: Course[];
  summaries: SummaryItem[];
  onOpenCourse: (course: Course) => void;
  onOpenSummary: (summary: SummaryItem) => void;
  onClearNotes: () => void;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  progress,
  courses,
  summaries,
  onOpenCourse,
  onOpenSummary,
  onClearNotes,
}) => {
  const savedCourses = courses.filter((c) => progress.bookmarkedLessonIds.includes(c.id));
  const savedSummaries = summaries.filter((s) => progress.bookmarkedSummaryIds.includes(s.id));

  return (
    <div className="space-y-8 text-right">
      
      {/* Top Banner */}
      <div className="bg-[#F8F6F3] border border-[#E5E2DE] p-6 sm:p-8 text-[#1A1A1A]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 bg-white border border-[#E5E2DE] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
              لوحة التحكم والإنجازات الشخصية
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic mb-2 text-[#1A1A1A]">
              مساري التعليمي ومستودعي الخاص
            </h2>
            <p className="text-xs sm:text-sm text-[#6A6764] max-w-2xl leading-relaxed">
              تابع إكمال الدروس، استعرض ملخصاتك المحفوظة، راجع ملاحظاتك المكتوبة، واكتشف إنجازاتك في الاختبارات.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-4 border border-[#E5E2DE]">
            <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[#A19D97] uppercase tracking-wider block font-bold">استمرارية المذاكرة</span>
              <span className="text-base font-bold text-[#1A1A1A]">{progress.streakDays} أيام متتالية </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Quick Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 border border-[#E5E2DE] flex items-center gap-3">
          <div className="p-2.5 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE]">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-[#1A1A1A] block">{progress.completedLessonIds.length}</span>
            <span className="text-[10px] text-[#A19D97] uppercase tracking-wider font-bold">دروس مكتملة</span>
          </div>
        </div>

        <div className="bg-white p-5 border border-[#E5E2DE] flex items-center gap-3">
          <div className="p-2.5 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE]">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-[#1A1A1A] block">
              {progress.bookmarkedLessonIds.length + progress.bookmarkedSummaryIds.length}
            </span>
            <span className="text-[10px] text-[#A19D97] uppercase tracking-wider font-bold">عناصر محفوظة</span>
          </div>
        </div>

        <div className="bg-white p-5 border border-[#E5E2DE] flex items-center gap-3">
          <div className="p-2.5 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE]">
            <PenTool className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-[#1A1A1A] block">{(progress.notes || []).length}</span>
            <span className="text-[10px] text-[#A19D97] uppercase tracking-wider font-bold">ملاحظة دراسية</span>
          </div>
        </div>

        <div className="bg-white p-5 border border-[#E5E2DE] flex items-center gap-3">
          <div className="p-2.5 bg-[#F8F6F3] text-[#1A1A1A] border border-[#E5E2DE]">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-[#1A1A1A] block">
              {Object.keys(progress.quizAttempts).length}
            </span>
            <span className="text-[10px] text-[#A19D97] uppercase tracking-wider font-bold">اختبارات مجتازة</span>
          </div>
        </div>

      </div>

      {/* Bookmarked Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold font-serif-arabic text-[#1A1A1A] flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-[#1A1A1A]" />
          الدورات والملخصات المحفوظة
        </h3>

        {savedCourses.length === 0 && savedSummaries.length === 0 ? (
          <div className="p-8 bg-white border border-[#E5E2DE] text-center text-[#A19D97] text-xs font-bold uppercase tracking-wider">
            لم تقم بحفظ أي دورات أو ملخصات بعد. اضغط على أيقونة الإشارة المرجعية أثناء التصفح لحفظها هنا!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedCourses.map((course) => (
              <div key={course.id} className="p-4 bg-white border border-[#E5E2DE] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={course.coverImage} alt="" className="w-12 h-12 object-cover border border-[#E5E2DE]" />
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#A19D97]">{course.categoryName}</span>
                    <h4 className="text-xs font-bold text-[#1A1A1A] line-clamp-1">{course.title}</h4>
                  </div>
                </div>
                <button
                  onClick={() => onOpenCourse(course)}
                  className="px-3 py-1.5 bg-[#1A1A1A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-[#333333] transition-colors shrink-0"
                >
                  تصفح
                </button>
              </div>
            ))}

            {savedSummaries.map((summary) => (
              <div key={summary.id} className="p-4 bg-white border border-[#E5E2DE] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#F8F6F3] border border-[#E5E2DE] text-[#1A1A1A]">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#A19D97]">{summary.categoryName}</span>
                    <h4 className="text-xs font-bold text-[#1A1A1A] line-clamp-1">{summary.title}</h4>
                  </div>
                </div>
                <button
                  onClick={() => onOpenSummary(summary)}
                  className="px-3 py-1.5 bg-[#F8F6F3] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider hover:bg-[#E5E2DE] transition-colors shrink-0 border border-[#E5E2DE]"
                >
                  قراءة
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Saved Notes Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold font-serif-arabic text-[#1A1A1A] flex items-center gap-2">
            <PenTool className="w-5 h-5 text-[#1A1A1A]" />
            ملاحظاتي الدراسية المكتوبة
          </h3>
          {(progress.notes || []).length > 0 && (
            <button
              onClick={onClearNotes}
              className="text-xs font-bold uppercase tracking-wider text-red-700 hover:text-red-900 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              مسح الملاحظات
            </button>
          )}
        </div>

        {(progress.notes || []).length === 0 ? (
          <div className="p-8 bg-white border border-[#E5E2DE] text-center text-[#A19D97] text-xs font-bold uppercase tracking-wider">
            لا توجد ملاحظات دراسية مدونة حتى الآن. يمكنك تدوين ملاحظاتك داخل أي درس وسوف تظهر هنا تلقائياً!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(progress.notes || []).map((note) => (
              <div key={note.id} className="p-5 bg-white border border-[#E5E2DE] space-y-2">
                <div className="flex items-center justify-between text-[10px] text-[#A19D97] uppercase tracking-wider font-bold border-b border-[#E5E2DE] pb-2">
                  <span className="text-[#1A1A1A]">{note.courseTitle}</span>
                  <span>{new Date(note.createdAt).toLocaleDateString('ar-SA')}</span>
                </div>
                {note.lessonTitle && (
                  <h5 className="text-xs font-bold text-[#1A1A1A]">الدرس: {note.lessonTitle}</h5>
                )}
                <p className="text-xs text-[#4A4744] leading-relaxed bg-[#F8F6F3] p-3 border border-[#E5E2DE]">
                  {note.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
