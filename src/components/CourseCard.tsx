import React from 'react';
import { Course } from '../types';
import { 
  Star, 
  Users, 
  Clock, 
  BookOpen, 
  FileText, 
  Bookmark, 
  BookmarkCheck, 
  Play, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';

interface CourseCardProps {
  course: Course;
  isBookmarked: boolean;
  onToggleBookmark: (courseId: string) => void;
  onOpenCourse: (course: Course) => void;
  onViewSummary: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isBookmarked,
  onToggleBookmark,
  onOpenCourse,
  onViewSummary,
}) => {
  return (
    <div className="group bg-white border border-[#E5E2DE] hover:border-[#1A1A1A] transition-colors flex flex-col overflow-hidden relative">
      
      {/* Cover Image & Top Badges */}
      <div className="relative h-48 w-full overflow-hidden bg-[#F0EEEC] border-b border-[#E5E2DE]">
        <img
          src={course.coverImage}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20" />

        {/* Top Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span className="px-2.5 py-1 bg-[#1A1A1A] text-white text-[9px] font-bold uppercase tracking-wider">
            {course.badge}
          </span>
          <span className="px-2.5 py-1 bg-white text-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider border border-[#E5E2DE]">
            {course.level}
          </span>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(course.id);
          }}
          className={`absolute top-3 left-3 p-2 border transition-all ${
            isBookmarked
              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
              : 'bg-white/90 text-[#1A1A1A] border-[#E5E2DE] hover:bg-white'
          }`}
          title={isBookmarked ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
        >
          {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
        </button>

        {/* Category & Student Count */}
        <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-white text-xs font-medium">
          <span className="px-2 py-0.5 bg-white text-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider border border-[#E5E2DE]">
            {course.categoryName}
          </span>
          <div className="flex items-center gap-1 bg-[#1A1A1A]/90 text-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
            <Users className="w-3 h-3 text-[#A19D97]" />
            <span>{course.studentsCount.toLocaleString('ar-SA')} طالب</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Lessons Info */}
          <div className="flex items-center justify-between text-[11px] text-[#A19D97] uppercase tracking-wider font-bold mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
              <span className="font-extrabold text-[#1A1A1A]">{course.rating}</span>
              <span>({course.reviewsCount})</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#A19D97]" />
                {course.durationHours}س
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-[#A19D97]" />
                {course.lessonsCount} دروس
              </span>
            </div>
          </div>

          {/* Course Title */}
          <h3 className="text-base font-bold font-serif-arabic text-[#1A1A1A] group-hover:underline decoration-1 underline-offset-4 line-clamp-1 mb-2">
            {course.title}
          </h3>

          {/* Subtitle / Description */}
          <p className="text-xs text-[#6A6764] line-clamp-2 leading-relaxed mb-4 font-normal">
            {course.subtitle}
          </p>

          {/* Perks Tags */}
          <div className="flex flex-wrap items-center gap-1.5 mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#F8F6F3] text-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider border border-[#E5E2DE]">
              <FileText className="w-3 h-3" />
              ملخص شامل مرفق
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#F8F6F3] text-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider border border-[#E5E2DE]">
              <Sparkles className="w-3 h-3" />
              بطاقات استذكار
            </span>
          </div>

          {/* Instructor Row */}
          <div className="flex items-center gap-2.5 pt-3 border-t border-[#E5E2DE] mb-4">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="w-7 h-7 object-cover border border-[#E5E2DE]"
            />
            <div className="text-[10px]">
              <p className="font-bold text-[#1A1A1A]">{course.instructor.name}</p>
              <p className="text-[#A19D97] line-clamp-1">{course.instructor.title}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={() => onViewSummary(course)}
            className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[#F8F6F3] hover:bg-[#E5E2DE] text-[#1A1A1A] font-bold text-[11px] uppercase tracking-wider transition-colors border border-[#E5E2DE]"
          >
            <FileText className="w-3.5 h-3.5 text-[#4A4744]" />
            الملخص
          </button>

          <button
            onClick={() => onOpenCourse(course)}
            className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[#1A1A1A] hover:bg-[#333333] text-white font-bold text-[11px] uppercase tracking-wider transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            الدروس
          </button>
        </div>

      </div>

    </div>
  );
};
