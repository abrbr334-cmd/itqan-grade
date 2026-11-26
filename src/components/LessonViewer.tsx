import React, { useState } from 'react';
import { Course, Lesson, UserNote } from '../types';
import { FlashcardsView } from './FlashcardsView';
import { QuizView } from './QuizView';
import { 
  X, 
  Play, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  PenTool, 
  Save, 
  BookmarkCheck, 
  Bookmark, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  Send, 
  MessageSquare, 
  Bot 
} from 'lucide-react';

interface LessonViewerProps {
  course: Course;
  completedLessonIds: string[];
  onToggleLessonComplete: (lessonId: string) => void;
  onSaveNote: (note: Omit<UserNote, 'id' | 'createdAt'>) => void;
  onClose: () => void;
  isCourseBookmarked: boolean;
  onToggleBookmark: (courseId: string) => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({
  course,
  completedLessonIds,
  onToggleLessonComplete,
  onSaveNote,
  onClose,
  isCourseBookmarked,
  onToggleBookmark,
}) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'summary' | 'flashcards' | 'quiz' | 'notes' | 'ai-tutor'>('summary');
  const [noteContent, setNoteContent] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  // AI Tutor State
  const [tutorQuestion, setTutorQuestion] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorChat, setTutorChat] = useState<{ sender: 'user' | 'tutor'; text: string }[]>([
    {
      sender: 'tutor',
      text: `مرحباً بك! أنا معلم إتقان الذكي. يمكنك طريحة أي سؤال حول درس "${course.lessons[activeLessonIndex]?.title}" وسأشرحه لك بأسلوب مبسط.`,
    },
  ]);

  const currentLesson: Lesson = course.lessons[activeLessonIndex] || course.lessons[0];
  const isLessonCompleted = completedLessonIds.includes(currentLesson.id);

  const handleSaveNote = () => {
    if (!noteContent.trim()) return;
    onSaveNote({
      courseId: course.id,
      courseTitle: course.title,
      lessonId: currentLesson.id,
      lessonTitle: currentLesson.title,
      content: noteContent,
    });
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const handleAskTutor = async () => {
    if (!tutorQuestion.trim() || tutorLoading) return;
    const q = tutorQuestion;
    setTutorQuestion('');
    setTutorChat((prev) => [...prev, { sender: 'user', text: q }]);
    setTutorLoading(true);

    try {
      const res = await fetch('/api/gemini/ask-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          contextText: currentLesson.summary,
        }),
      });

      const data = await res.json();
      setTutorChat((prev) => [
        ...prev,
        { sender: 'tutor', text: data.answer || 'عذراً، لم أتمكن من الإجابة حالياً.' },
      ]);
    } catch (err) {
      console.error(err);
      setTutorChat((prev) => [
        ...prev,
        { sender: 'tutor', text: 'حدث خطأ في الاتصال بالمعلم الذكي. يرجى المحاولة لاحقاً.' },
      ]);
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-6xl h-[94vh] flex flex-col overflow-hidden border border-[#E5E2DE]">
        
        {/* Top Header */}
        <div className="px-6 py-4 bg-[#1A1A1A] text-white flex items-center justify-between border-b border-[#333333] shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2 bg-[#262626] text-[#A19D97] hover:text-white transition-colors border border-[#333333]"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[9px] font-bold text-[#A19D97] uppercase tracking-widest block">{course.categoryName}</span>
              <h2 className="text-base sm:text-lg font-bold font-serif-arabic italic text-white line-clamp-1">{course.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleBookmark(course.id)}
              className={`p-2 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 border ${
                isCourseBookmarked ? 'bg-white text-[#1A1A1A] border-white' : 'bg-[#262626] text-white border-[#333333] hover:border-white'
              }`}
            >
              {isCourseBookmarked ? <BookmarkCheck className="w-4 h-4 text-[#1A1A1A]" /> : <Bookmark className="w-4 h-4 text-white" />}
              <span className="hidden sm:inline">{isCourseBookmarked ? 'محفوظ' : 'حفظ'}</span>
            </button>
          </div>
        </div>

        {/* Main Split Layout: Sidebar Lessons + Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          
          {/* Lessons Side Navigation (Desktop Right) */}
          <div className="w-full lg:w-80 bg-[#F8F6F3] border-b lg:border-b-0 lg:border-l border-[#E5E2DE] p-4 overflow-y-auto shrink-0 flex flex-col justify-between">
            <div>
              <h3 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-3 px-2">
                فصول الدروس ({course.lessons.length})
              </h3>
              <div className="space-y-2">
                {course.lessons.map((lesson, idx) => {
                  const active = idx === activeLessonIndex;
                  const isDone = completedLessonIds.includes(lesson.id);

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        setActiveLessonIndex(idx);
                        setActiveTab('summary');
                      }}
                      className={`w-full text-right p-3 transition-colors border flex items-start gap-3 ${
                        active
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className={`w-4 h-4 ${active ? 'text-white' : 'text-[#1A1A1A]'}`} />
                        ) : (
                          <Play className={`w-4 h-4 ${active ? 'fill-white text-white' : 'text-[#A19D97]'}`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold line-clamp-2 leading-snug">{lesson.title}</p>
                        <span className={`text-[9px] mt-1 block uppercase tracking-wider ${active ? 'text-[#A19D97]' : 'text-[#A19D97]'}`}>
                          {lesson.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Complete Toggle Widget */}
            <div className="pt-4 border-t border-[#E5E2DE] mt-4">
              <button
                onClick={() => onToggleLessonComplete(currentLesson.id)}
                className={`w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border ${
                  isLessonCompleted
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isLessonCompleted ? 'تم إكمال هذا الدرس ' : 'تحديد الدرس كـ "مكتمل"'}
              </button>
            </div>
          </div>

          {/* Main Workspace (Video + Summary/Quiz Tabs) */}
          <div className="flex-1 flex flex-col overflow-y-auto bg-white p-4 sm:p-6 text-right">
            
            {/* Simulated Video Player Banner */}
            <div className="relative overflow-hidden bg-[#1A1A1A] aspect-video max-h-64 sm:max-h-72 w-full mb-6 border border-[#E5E2DE] flex items-center justify-center text-white">
              <div className="relative text-center p-6 max-w-lg">
                <div className="w-12 h-12 bg-white text-[#1A1A1A] flex items-center justify-center mx-auto mb-3 cursor-pointer hover:scale-105 transition-transform border border-white">
                  <Play className="w-5 h-5 fill-[#1A1A1A] ml-0.5" />
                </div>
                <h4 className="text-base sm:text-lg font-bold font-serif-arabic italic text-white">{currentLesson.title}</h4>
                <p className="text-[10px] text-[#A19D97] uppercase tracking-wider mt-1">عرض توضيحي مرئي مدته {currentLesson.duration}</p>
              </div>
            </div>

            {/* Navigation Tabs Bar */}
            <div className="flex items-center gap-1 bg-[#F8F6F3] p-1 overflow-x-auto no-scrollbar mb-6 border border-[#E5E2DE]">
              <button
                onClick={() => setActiveTab('summary')}
                className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  activeTab === 'summary' ? 'bg-[#1A1A1A] text-white' : 'text-[#6A6764] hover:text-[#1A1A1A]'
                }`}
              >
                <FileText className="w-4 h-4" />
                ملخص الدرس
              </button>

              <button
                onClick={() => setActiveTab('flashcards')}
                className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  activeTab === 'flashcards' ? 'bg-[#1A1A1A] text-white' : 'text-[#6A6764] hover:text-[#1A1A1A]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                بطاقات استذكار ({currentLesson.flashcards.length})
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  activeTab === 'quiz' ? 'bg-[#1A1A1A] text-white' : 'text-[#6A6764] hover:text-[#1A1A1A]'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                اختبار سريع ({currentLesson.quiz.length})
              </button>

              <button
                onClick={() => setActiveTab('notes')}
                className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  activeTab === 'notes' ? 'bg-[#1A1A1A] text-white' : 'text-[#6A6764] hover:text-[#1A1A1A]'
                }`}
              >
                <PenTool className="w-4 h-4" />
                ملاحظاتي
              </button>

              <button
                onClick={() => setActiveTab('ai-tutor')}
                className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors border ${
                  activeTab === 'ai-tutor' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-[#1A1A1A] border-[#E5E2DE] hover:border-[#1A1A1A]'
                }`}
              >
                <Bot className="w-4 h-4" />
                اسأل المعلم الذكي
              </button>
            </div>

            {/* Dynamic Tab Body */}
            <div className="flex-1">
              
              {/* 1. Summary */}
              {activeTab === 'summary' && (
                <div className="space-y-6">
                  {/* Takeaways */}
                  <div className="bg-[#F8F6F3] p-5 border border-[#E5E2DE]">
                    <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-2">
                       النقاط الرئيسية المستفادة:
                    </h4>
                    <ul className="list-disc list-inside space-y-1.5 text-xs text-[#1A1A1A] font-medium leading-relaxed">
                      {currentLesson.keyTakeaways.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Summary Body */}
                  <div className="bg-white p-6 border border-[#E5E2DE] text-[#1A1A1A] text-xs sm:text-sm leading-loose whitespace-pre-line font-normal">
                    {currentLesson.summary}
                  </div>
                </div>
              )}

              {/* 2. Flashcards */}
              {activeTab === 'flashcards' && (
                <FlashcardsView flashcards={currentLesson.flashcards} />
              )}

              {/* 3. Quiz */}
              {activeTab === 'quiz' && (
                <QuizView quiz={currentLesson.quiz} />
              )}

              {/* 4. Personal Notes */}
              {activeTab === 'notes' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                    سجل ملاحظاتك الخاصة بهذا الدرس:
                  </h4>
                  <textarea
                    rows={6}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="اكتب أفكارك وملاحظاتك الدراسية ليتم حفظها في لوحتك الشخصية..."
                    className="w-full p-4 bg-[#F8F6F3] border border-[#E5E2DE] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-colors leading-relaxed"
                  />
                  <div className="flex items-center justify-between">
                    {noteSaved && (
                      <span className="text-[10px] font-bold text-[#1A1A1A] bg-[#F8F6F3] px-3 py-1 border border-[#E5E2DE] uppercase tracking-wider">
                        تم حفظ الملاحظة بنجاح 
                      </span>
                    )}
                    <button
                      onClick={handleSaveNote}
                      disabled={!noteContent.trim()}
                      className="mr-auto flex items-center gap-2 px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-white font-bold text-[10px] uppercase tracking-wider transition-colors disabled:bg-[#E5E2DE] disabled:text-[#A19D97]"
                    >
                      <Save className="w-4 h-4 text-white" />
                      حفظ الملاحظة
                    </button>
                  </div>
                </div>
              )}

              {/* 5. AI Tutor Chat */}
              {activeTab === 'ai-tutor' && (
                <div className="space-y-4 flex flex-col h-full">
                  <div className="p-4 bg-[#F8F6F3] border border-[#E5E2DE] space-y-3 max-h-80 overflow-y-auto">
                    {tutorChat.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 text-xs leading-relaxed max-w-xl border ${
                          msg.sender === 'user'
                            ? 'mr-auto bg-[#1A1A1A] text-white border-[#1A1A1A]'
                            : 'ml-auto bg-white border-[#E5E2DE] text-[#1A1A1A]'
                        }`}
                      >
                        <span className="text-[9px] font-bold uppercase tracking-wider block mb-1 opacity-80">
                          {msg.sender === 'user' ? 'أنت' : 'المعلم الذكي'}
                        </span>
                        {msg.text}
                      </div>
                    ))}
                    {tutorLoading && (
                      <div className="p-3.5 bg-white border border-[#E5E2DE] text-[#A19D97] text-xs font-bold uppercase tracking-wider ml-auto animate-pulse">
                        المعلم الذكي يفكر في الإجابة...
                      </div>
                    )}
                  </div>

                  {/* Input Chat Box */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={tutorQuestion}
                      onChange={(e) => setTutorQuestion(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAskTutor()}
                      placeholder="اطرح أي سؤال حول مفاهيم هذا الدرس..."
                      className="flex-1 px-4 py-3 bg-[#F8F6F3] border border-[#E5E2DE] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-colors"
                    />
                    <button
                      onClick={handleAskTutor}
                      disabled={tutorLoading || !tutorQuestion.trim()}
                      className="px-5 py-3 bg-[#1A1A1A] hover:bg-[#333333] text-white font-bold text-[10px] uppercase tracking-wider transition-colors disabled:bg-[#E5E2DE] disabled:text-[#A19D97] flex items-center gap-1.5"
                    >
                      <Send className="w-4 h-4 text-white" />
                      إرسال
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
