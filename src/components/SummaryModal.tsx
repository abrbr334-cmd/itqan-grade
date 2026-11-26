import React, { useState } from 'react';
import { SummaryItem } from '../types';
import { 
  X, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  BookOpen, 
  Clock, 
  User, 
  Layers, 
  Sparkles, 
  HelpCircle, 
  BookmarkCheck, 
  Bookmark 
} from 'lucide-react';

interface SummaryModalProps {
  summary: SummaryItem | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (summaryId: string) => void;
  onOpenAiTutor?: (contextText: string) => void;
}

export const SummaryModal: React.FC<SummaryModalProps> = ({
  summary,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onOpenAiTutor,
}) => {
  if (!summary) return null;

  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'terms'>('content');

  const handleCopy = () => {
    navigator.clipboard.writeText(summary.summaryContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setDownloading(true);
    const element = document.createElement('a');
    const file = new Blob([`${summary.title}\nالمؤلف: ${summary.author}\n\n${summary.summaryContent}`], {
      type: 'text/plain;charset=utf-8',
    });
    element.href = URL.createObjectURL(file);
    element.download = `${summary.title}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setTimeout(() => setDownloading(false), 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-[#E5E2DE]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#1A1A1A] text-white flex items-center justify-between border-b border-[#333333]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#262626] border border-[#333333] text-white">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] px-2 py-0.5 bg-[#262626] text-white font-bold uppercase tracking-widest border border-[#333333]">
                  {summary.categoryName}
                </span>
                <span className="text-[9px] text-[#A19D97] uppercase tracking-wider">{summary.readTime} قراءة</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-serif-arabic italic text-white mt-1 line-clamp-1">
                {summary.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleBookmark(summary.id)}
              className={`p-2 transition-colors border ${
                isBookmarked ? 'bg-white text-[#1A1A1A] border-white' : 'bg-[#262626] text-white border-[#333333] hover:border-white'
              }`}
              title={isBookmarked ? 'محفوظ في المفضلة' : 'حفظ الملخص'}
            >
              {isBookmarked ? <BookmarkCheck className="w-5 h-5 text-[#1A1A1A]" /> : <Bookmark className="w-5 h-5 text-white" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-[#262626] text-[#A19D97] hover:text-white transition-colors border border-[#333333]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Info Meta Bar */}
        <div className="bg-[#F8F6F3] px-6 py-3 border-b border-[#E5E2DE] flex flex-wrap items-center justify-between gap-4 text-xs text-[#4A4744] font-medium">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#A19D97]" />
              إعداد: <strong className="text-[#1A1A1A]">{summary.author}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#A19D97]" />
              الصفحات: <strong className="text-[#1A1A1A]">{summary.pagesCount}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#A19D97]" />
              المستوى: <strong className="text-[#1A1A1A]">{summary.level}</strong>
            </span>
          </div>

          {/* Action Tabs */}
          <div className="flex items-center gap-1 bg-[#E5E2DE] p-1">
            <button
              onClick={() => setActiveTab('content')}
              className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider transition-colors ${
                activeTab === 'content' ? 'bg-[#1A1A1A] text-white' : 'text-[#4A4744]'
              }`}
            >
              النص والتلخيص
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider transition-colors ${
                activeTab === 'terms' ? 'bg-[#1A1A1A] text-white' : 'text-[#4A4744]'
              }`}
            >
              قاموس المفاهيم ({summary.keyTerms.length})
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-right">
          
          {activeTab === 'content' ? (
            <div className="prose max-w-none text-[#1A1A1A] text-xs sm:text-sm leading-relaxed space-y-4">
              <div className="whitespace-pre-line bg-[#F8F6F3] p-6 border border-[#E5E2DE] font-normal leading-loose">
                {summary.summaryContent}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2">أهم المصطلحات والمفاهيم الرئيسية:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {summary.keyTerms.map((item, idx) => (
                  <div key={idx} className="p-4 bg-[#F8F6F3] border border-[#E5E2DE]">
                    <span className="inline-block px-2.5 py-0.5 bg-[#1A1A1A] text-white text-[9px] font-bold uppercase tracking-wider mb-1">
                      {item.term}
                    </span>
                    <p className="text-xs text-[#4A4744] leading-relaxed">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-4 bg-[#F8F6F3] border-t border-[#E5E2DE] flex flex-wrap items-center justify-between gap-3">
          
          {onOpenAiTutor && (
            <button
              onClick={() => {
                onClose();
                onOpenAiTutor(summary.summaryContent);
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-white text-[#1A1A1A] hover:bg-[#E5E2DE] border border-[#E5E2DE] text-[10px] font-bold uppercase tracking-wider transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#1A1A1A]" />
              اسأل المعلم الذكي عن هذا الملخص
            </button>
          )}

          <div className="flex items-center gap-2 mr-auto">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#E5E2DE] text-[#1A1A1A] hover:bg-[#E5E2DE] text-[10px] font-bold uppercase tracking-wider transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-[#1A1A1A]" /> : <Copy className="w-4 h-4" />}
              {copied ? 'تم النسخ!' : 'نسخ الملخص'}
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4 text-white" />
              {downloading ? 'جاري التحميل...' : 'تحميل الملخص (TXT)'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
