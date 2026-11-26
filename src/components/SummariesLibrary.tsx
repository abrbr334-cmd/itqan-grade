import React, { useState } from 'react';
import { SummaryItem, CategoryId } from '../types';
import { 
  FileText, 
  Download, 
  Eye, 
  Bookmark, 
  BookmarkCheck, 
  Clock, 
  User, 
  Search, 
  BookOpen, 
  Layers 
} from 'lucide-react';

interface SummariesLibraryProps {
  summaries: SummaryItem[];
  bookmarkedIds: string[];
  onToggleBookmark: (summaryId: string) => void;
  onSelectSummary: (summary: SummaryItem) => void;
}

export const SummariesLibrary: React.FC<SummariesLibraryProps> = ({
  summaries,
  bookmarkedIds,
  onToggleBookmark,
  onSelectSummary,
}) => {
  const [selectedCat, setSelectedCat] = useState<CategoryId>('all');
  const [search, setSearch] = useState('');

  const filtered = summaries.filter((item) => {
    const matchesCat = selectedCat === 'all' || item.category === selectedCat;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.author.toLowerCase().includes(search.toLowerCase()) ||
      item.summaryContent.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#F8F6F3] border border-[#E5E2DE] p-6 sm:p-8 text-[#1A1A1A] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="inline-block px-3 py-1 bg-white border border-[#E5E2DE] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
            مكتبة الملازم والملخصات
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif-arabic italic mb-2 text-[#1A1A1A]">
            ملازم وملخصات مجهزة للمراجعة الأكاديمية
          </h2>
          <p className="text-xs sm:text-sm text-[#6A6764] max-w-2xl leading-relaxed">
            استعرض مئات الملخصات القيمة المعدة من قبل خبراء وأكاديميين لقراءتها سريعاً أو حفظها وتحميلها للاستذكار.
          </p>
        </div>

        {/* Quick Search */}
        <div className="w-full md:w-72 relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A19D97]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="البحث في الملخصات والملازم..."
            className="w-full pr-10 pl-4 py-2 bg-white border border-[#E5E2DE] text-xs font-medium text-[#1A1A1A] placeholder-[#A19D97] focus:outline-none focus:border-[#1A1A1A]"
          />
        </div>
      </div>

      {/* Grid of Summaries Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const isBookmarked = bookmarkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="bg-white border border-[#E5E2DE] hover:border-[#1A1A1A] p-6 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 bg-[#F8F6F3] text-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider border border-[#E5E2DE]">
                    {item.categoryName}
                  </span>
                  <button
                    onClick={() => onToggleBookmark(item.id)}
                    className={`p-1.5 transition-colors ${
                      isBookmarked ? 'text-[#1A1A1A]' : 'text-[#A19D97] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                <h3 className="text-base font-bold font-serif-arabic text-[#1A1A1A] group-hover:underline decoration-1 underline-offset-4 line-clamp-2 mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-[#6A6764] line-clamp-3 leading-relaxed mb-4">
                  {item.summaryContent.substring(0, 150)}...
                </p>

                <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#A19D97] uppercase tracking-wider font-bold border-t border-[#E5E2DE] pt-3 mb-4">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#A19D97]" />
                    {item.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#A19D97]" />
                    {item.pagesCount} صفحة
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#A19D97]" />
                    {item.readTime}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5E2DE]">
                <button
                  onClick={() => onSelectSummary(item)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-[#1A1A1A] hover:bg-[#333333] text-white font-bold text-[11px] uppercase tracking-wider transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  قراءة سريعة
                </button>
                <button
                  onClick={() => onSelectSummary(item)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-[#F8F6F3] hover:bg-[#E5E2DE] text-[#1A1A1A] font-bold text-[11px] uppercase tracking-wider transition-colors border border-[#E5E2DE]"
                >
                  <Download className="w-3.5 h-3.5 text-[#4A4744]" />
                  تحميل
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white border border-[#E5E2DE]">
          <BookOpen className="w-12 h-12 text-[#A19D97] mx-auto mb-3" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">لا توجد ملخصات مطابقة للبحث</h3>
          <p className="text-xs text-[#A19D97] mt-1">جرب البحث بكلمات مختلفة أو تغيير التخصص.</p>
        </div>
      )}

    </div>
  );
};
