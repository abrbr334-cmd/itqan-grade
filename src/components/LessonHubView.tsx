import { SummaryScreen } from './SummaryScreen';
import { GeometryDemo } from './GeometryDemo';
import { StudyText } from './StudyText';
import { AnswerInput } from './AnswerInput';
import { isCorrectAnswer } from '../utils/answers';
import React, { useState } from 'react';
import { Subject, Unit, Lesson, Question, StudentProgress, CurriculumVideo } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { StickySidebar } from './StickySidebar';
import { QuestionCard } from './QuestionCard';
import {
  FileText,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Flame,
  Award,
  Play,
  ExternalLink,
  Video
} from 'lucide-react';

interface LessonHubViewProps {
  subject: Subject;
  unit: Unit;
  lesson: Lesson;
  videoCatalog?: CurriculumVideo[];
  progress: StudentProgress;
  onBackToSubject: () => void;
  onBackToMaterials: () => void;
  onOpenLesson: (subjectId: string, unitId: string, lessonId: string) => void;
  onAnswerQuestion: (question: Question, isCorrect: boolean, userAnswer: any) => void;
  onMarkLessonCompleted: (lessonId: string) => void;
  onToggleBookmarkLesson: (lessonId: string) => void;
  onToggleBookmarkQuestion: (questionId: string) => void;
  onOpenAiTutor?: (subjectTitle?: string, lessonTitle?: string) => void;
  getStudyToken?: () => Promise<string>;
  onSaveLessonResult?: (score: number, total: number, answers: Record<string, any>, seconds: number) => void;
  onStartQuiz?: (title: string, questions: Question[], type: any) => void;
}

export const LessonHubView: React.FC<LessonHubViewProps> = ({
  subject,
  unit,
  lesson,
  videoCatalog = [],
  progress,
  onBackToSubject,
  onBackToMaterials,
  onOpenLesson,
  onAnswerQuestion,
  onMarkLessonCompleted,
  onToggleBookmarkLesson,
  onToggleBookmarkQuestion,
  onOpenAiTutor,
  getStudyToken,
  onSaveLessonResult,
  onStartQuiz
}) => {
  const [activeTab, setActiveTab] = useState<'video' | 'summary' | 'questions' | 'quiz' | 'flashcards' | 'mistakes' | 'essay'>('summary');
  const [summaryLevel, setSummaryLevel] = useState<'short' | 'medium' | 'detailed'>('medium');
  const [isAiSummarizing, setIsAiSummarizing] = useState(false);
  const [aiCustomSummary, setAiCustomSummary] = useState<any | null>(null);

  const [summaryScreen, setSummaryScreen] = useState(false);
  const [summaryError, setSummaryError] = useState('');
  const [essayAnswers, setEssayAnswers] = useState<Record<string, string>>({});
  const [essayReveal, setEssayReveal] = useState<Record<string, boolean>>({});
  const [practiceFinished, setPracticeFinished] = useState(false);
  const [practiceScore, setPracticeScore] = useState(0);
  const [quizCount, setQuizCount] = useState(lesson.questions.filter(q => q.type !== 'short-answer').length);
  const quizQuestions = lesson.questions.filter(q => q.type !== 'short-answer').slice(0, quizCount);
  // Look up matched video from curriculum videos dataset strictly by lesson title or lesson URL

  const matchedVideo = (() => {
    if (lesson.videoUrl) {
      return {
        videoUrl: lesson.videoUrl,
        teacher: lesson.teacherName || 'عين دروس / المعلم المتخصص',
        duration: lesson.duration || '22 دقيقة',
        description: lesson.concept || `شرح منهجي لدرس ${lesson.title} لمادة ${subject.title}.`,
        isUnavailable: false
      };
    }

    const exactMatch = lesson.videoStatus === 'unavailable' ? undefined : videoCatalog.find(
      v =>
        v.lesson === lesson.title ||
        (v.subject.includes(subject.title) && (v.lesson.includes(lesson.title) || lesson.title.includes(v.lesson)))
    );

    if (exactMatch && exactMatch.videoUrl) {
      return {
        ...exactMatch,
        isUnavailable: false
      };
    }

    return {
      videoUrl: '',
      teacher: 'الفيديو غير متوفر حالياً',
      duration: lesson.duration || 'غير متوفر',
      description: 'فيديو الشرح المعتمد لهذا الدرس قيد الإعداد والمراجعة من عين دروس.',
      isUnavailable: true
    };
  })();

  const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return null;
    try {
      const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
      return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0&modestbranding=1&enablejsapi=1` : null;
    } catch {
      return null;
    }
  };
  
  const embedUrl = getYoutubeEmbedUrl(matchedVideo.videoUrl);
  
  // Question practice state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Flashcards state
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>({});

  // Quiz mode state
  const [quizStartedAt, setQuizStartedAt] = useState(Date.now());
  const [quizAnswers, setQuizAnswers] = useState<Record<string, any>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<{ score: number; total: number } | null>(null);

  const isCompleted = progress.completedLessonIds.includes(lesson.id);
  const isBookmarked = progress.bookmarkedLessonIds.includes(lesson.id);

  // Filter mistakes for this lesson
  const lessonMistakeQuestionIds = Object.keys(progress.wrongAnswersMap || {}).filter(qId => {
    return progress.wrongAnswersMap[qId]?.lessonId === lesson.id;
  });
  const mistakeQuestions = lesson.questions.filter(q => lessonMistakeQuestionIds.includes(q.id));

  // Current practice question
  const practiceQuestions = lesson.questions.filter(q => q.type !== 'short-answer');
  const currentQuestion = practiceQuestions[currentQuestionIdx];

  const handleNextPracticeQuestion = () => {
    if (currentQuestionIdx < practiceQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      // Loop or mark complete
      setPracticeFinished(true);
      onMarkLessonCompleted(lesson.id);
    }
  };

  const handleQuizSubmit = () => {
    let score = 0;
    quizQuestions.forEach(q => {
      const correct = isCorrectAnswer(q, quizAnswers[q.id]);
      onAnswerQuestion(q, correct, quizAnswers[q.id]);
      if (correct) {
        score++;
      }
    });
    setQuizScore({ score, total: quizQuestions.length });
    onSaveLessonResult?.(score, quizQuestions.length, quizAnswers, Math.round((Date.now() - quizStartedAt) / 1000));
    setQuizSubmitted(true);
    onMarkLessonCompleted(lesson.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 text-right">
      
      <button onClick={onBackToMaterials} className="px-5 py-3 border bg-white font-bold">← رجوع للمواد</button>
      {summaryScreen && aiCustomSummary && <SummaryScreen title={`${lesson.title} — ${aiCustomSummary.level === 'short' ? 'مختصر' : aiCustomSummary.level === 'detailed' ? 'مفصل' : 'متوسط'}`} text={aiCustomSummary.summary} source={aiCustomSummary.source} onClose={() => setSummaryScreen(false)} />}
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'الرئيسية', onClick: onBackToSubject },
          { label: subject.title, onClick: onBackToSubject },
          { label: unit.title },
          { label: lesson.title, active: true }
        ]}
      />

      {/* Top Header */}
      <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 border border-[#333333] space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#333333]">
          <div>
            <span className="text-[10px] font-bold text-[#A19D97] uppercase tracking-widest block">
              {subject.title} • {unit.title}
            </span>
            <h1 className="text-xl sm:text-2xl font-bold font-serif-arabic italic text-white mt-1">
              {lesson.syllabusCode && <bdi dir="ltr">{lesson.syllabusCode} </bdi>}{lesson.title}
            </h1>
            {lesson.titleEn && (
              <p className="text-xs font-mono text-[#D0CCC7] mt-0.5 dir-ltr text-right">
                {lesson.titleEn}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
              {onOpenAiTutor && <button
                onClick={() => onOpenAiTutor(subject.title, lesson.title)}
                className="px-3.5 py-2 text-xs font-bold transition-colors border bg-gradient-to-r from-amber-500 to-amber-600 text-black border-amber-400 hover:brightness-110 flex items-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>اسأل عن هذا الدرس</span>
              </button>}

              <button
                onClick={() => onToggleBookmarkLesson(lesson.id)}
                className={`px-3 py-2 text-xs font-bold transition-colors border ${
                  isBookmarked
                    ? 'bg-white text-[#1A1A1A] border-white'
                    : 'bg-[#262626] text-white border-[#333333] hover:border-white'
                }`}
              >
                {isBookmarked ? 'محفوظ في المفضلة' : 'حفظ الدرس'}
              </button>

              <button
                onClick={() => onMarkLessonCompleted(lesson.id)}
                className={`px-4 py-2 text-xs font-bold transition-colors border ${
                  isCompleted
                    ? 'bg-emerald-800 text-white border-emerald-700'
                    : 'bg-white text-[#1A1A1A] border-white hover:bg-[#E5E2DE]'
                }`}
              >
                {isCompleted ? ' مكتمل' : 'تحديد كمكتمل'}
              </button>
            </div>
          </div>

          {/* Tabs Navigation Header */}
          <div className="flex items-center gap-1 overflow-x-auto pt-2">
            {[
              { id: 'video', label: 'فيديو الشرح', icon: Video },
              { id: 'summary', label: 'الملخص الذكي', icon: FileText },
              { id: 'questions', label: `الأسئلة (${practiceQuestions.length})`, icon: HelpCircle },
              { id: 'essay', label: `المقالي (${lesson.questions.length - practiceQuestions.length})`, icon: FileText },
              { id: 'quiz', label: 'الاختبار', icon: CheckCircle2 },
              { id: 'flashcards', label: `البطاقات (${lesson.flashcards.length})`, icon: Sparkles },
              { id: 'mistakes', label: `أخطائي (${mistakeQuestions.length})`, icon: AlertTriangle }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {setActiveTab(tab.id as any); if(tab.id === 'quiz') setQuizStartedAt(Date.now());}}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors border ${
                    isActive
                      ? 'bg-white text-[#1A1A1A] border-white'
                      : 'bg-[#262626] text-[#A19D97] border-[#333333] hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#1A1A1A]' : 'text-[#A19D97]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Layout with Sticky Sidebar */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Active Tab Workspace */}
          <div className="flex-1 space-y-6">

            {/* TAB 0: VIDEO EXPLANATION */}
            {activeTab === 'video' && (
              <div className="space-y-6">
                {matchedVideo.isUnavailable ? (
                  <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 border border-[#333333] text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#262626] border border-[#3A3A3A] flex items-center justify-center mx-auto text-[#A19D97]">
                      <Video className="w-8 h-8 opacity-60" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] bg-amber-950 text-amber-400 border border-amber-800 px-2.5 py-1 font-bold uppercase tracking-wider inline-block">
                        حالة الفيديو: قيد الاعتماد
                      </span>
                      <h3 className="text-lg font-bold font-serif-arabic text-white">
                        الفيديو غير متوفر حالياً لهذا الدرس
                      </h3>
                      <p className="text-xs text-[#A19D97] max-w-lg mx-auto leading-relaxed">
                        شرح هذا الدرس قيد التدقيق والمطابقة مع بث عين دروس الرسمي لوزارة التعليم. لا نضع روابط غير موثوقة حرصاً على صحة المنهج. يمكنك الآن دراسة المفهوم والأهداف والملخص الذكي وحل بنك الأسئلة والبطاقات مباشرة.
                      </p>
                    </div>
                    <div className="pt-3">
                      <button
                        onClick={() => setActiveTab('summary')}
                        className="px-6 py-2.5 bg-white text-[#1A1A1A] font-bold text-xs uppercase tracking-wider hover:bg-[#E5E2DE] transition-colors"
                      >
                        الانتقال إلى الملخص الذكي
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#1A1A1A] text-white p-5 border border-[#333333] space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#333333] pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold font-serif-arabic text-white">
                            فيديو الشرح المعتمد: {lesson.title}
                          </h3>
                          <p className="text-[11px] text-[#A19D97]">
                            المعلم / القناة: <span className="text-white font-medium">{matchedVideo.teacher}</span> • المدة: {matchedVideo.duration}
                          </p>
                        </div>
                      </div>

                      {matchedVideo.videoUrl && (
                        <a
                          href={matchedVideo.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>فتح في YouTube</span>
                        </a>
                      )}
                    </div>

                    {/* Embedded Video Iframe */}
                    <div className="relative w-full aspect-video bg-black border border-[#333333] overflow-hidden flex items-center justify-center">
                      {embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={`شرح درس ${lesson.title}`}
                          className="absolute top-0 left-0 w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      ) : (
                        <div className="text-center p-6 space-y-4 max-w-md">
                          <div className="w-16 h-16 rounded-full bg-red-600/20 text-red-500 border border-red-500/40 flex items-center justify-center mx-auto">
                            <Play className="w-8 h-8 fill-red-500" />
                          </div>
                          <div>
                            <h4 className="text-white font-bold text-base mb-1">
                              شرح درس {lesson.title}
                            </h4>
                            <p className="text-xs text-[#A19D97] leading-relaxed">
                              متوفر عبر قنوات عين دروس وبث المعلمين المعتمدين لوزارة التعليم. انقر لفتح حلقة الشرح المباشرة:
                            </p>
                          </div>
                          <a
                            href={matchedVideo.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-colors shadow-lg"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>مشاهدة فيديو الدرس على YouTube</span>
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Video Details & Pedagogical Notes */}
                    <div className="p-4 bg-[#262626] border border-[#333333] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                          نظرة عامة على محتوى الدرس
                        </span>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800 px-2 py-0.5">
                           شرح منهجي معتمد (عين دروس)
                        </span>
                      </div>
                      <p className="text-xs text-[#E5E2DE] leading-relaxed">
                        {matchedVideo.description}
                      </p>
                      <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-[#A19D97]">
                        <span className="bg-[#1A1A1A] px-2.5 py-1 border border-[#333333]">
                           المادة: {subject.title}
                        </span>
                        <span className="bg-[#1A1A1A] px-2.5 py-1 border border-[#333333]">
                           الوحدة: {unit.title}
                        </span>
                        <span className="bg-[#1A1A1A] px-2.5 py-1 border border-[#333333]">
                          ⏱ الوقت المقدر: {matchedVideo.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 1: SUMMARY */}
            {activeTab === 'summary' && (
              <div className="space-y-6">

                {/* AI Summarizer Control Banner */}
                <div className="bg-[#1A1A1A] text-white p-5 border border-[#333333] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#333333] pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-400" />
                      <div>
                        <h3 className="text-sm font-bold font-serif-arabic text-white">
                          لخّص بالذكاء الاصطناعي (معلم إتقان)
                        </h3>
                        <p className="text-[11px] text-[#A19D97]">
                          اختر مستوى التلخيص لتوليد ملخص منظم مدعوم بأقسام المذاكرة الذكية.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {[
                        { id: 'short', label: 'مختصر جداً' },
                        { id: 'medium', label: 'متوسط' },
                        { id: 'detailed', label: 'مفصل' }
                      ].map(lvl => (
                        <button
                          key={lvl.id}
                          onClick={() => setSummaryLevel(lvl.id as any)}
                          className={`px-3 py-1 text-xs font-bold border transition-colors ${
                            summaryLevel === lvl.id
                              ? 'bg-white text-[#1A1A1A] border-white'
                              : 'bg-[#262626] text-[#A19D97] border-[#3A3A3A] hover:text-white'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={async () => {
                        setIsAiSummarizing(true);
                        setSummaryError('');
                        try {
                          const token = await getStudyToken?.();
                          if (!token) throw new Error('SUBSCRIPTION_REQUIRED');
                          const res = await fetch('/api/gemini/summarize', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                            body: JSON.stringify({
                              text: `${lesson.title}\n${lesson.concept}\n${lesson.summaryContent}\n${(lesson.keyTakeaways || []).join('\n')}`,
                              targetLength: summaryLevel,
                              subject: subject.title,
                              lesson: lesson.title
                            })
                          });
                          if (res.ok) {
                            const data = await res.json();
                            setAiCustomSummary({...data, level: summaryLevel});
                            setSummaryScreen(true);
                          } else { throw new Error('تعذر إنشاء الملخص، حاول مرة أخرى.'); }
                        } catch (e) {
                          setSummaryError('تعذر إنشاء الملخص. تأكد من تشغيل الخادم ثم حاول مجدداً.');
                        } finally {
                          setIsAiSummarizing(false);
                        }
                      }}
                      disabled={isAiSummarizing}
                      className="px-5 py-2.5 bg-white text-[#1A1A1A] font-bold text-xs uppercase tracking-wider hover:bg-[#E5E2DE] disabled:bg-[#333333] transition-colors flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      <span>{isAiSummarizing ? 'جاري إنشاء الملخص الذكي...' : 'إنشاء ملخص ذكي للدرس'}</span>
                    </button>

                    <div className="flex items-center gap-2 text-xs">
                      <button
                        onClick={() => {setQuizStartedAt(Date.now());setActiveTab('quiz');}}
                        className="px-3 py-2 bg-[#262626] text-[#D0CCC7] hover:text-white border border-[#3A3A3A] font-bold transition-colors"
                      >
                        اختبرني على هذا الملخص
                      </button>

                      <button
                        onClick={() => setActiveTab('flashcards')}
                        className="px-3 py-2 bg-[#262626] text-[#D0CCC7] hover:text-white border border-[#3A3A3A] font-bold transition-colors"
                      >
                        حوّل الدرس إلى بطاقات مراجعة
                      </button>
                    </div>
                  </div>
                </div>

                {summaryError && <p role="alert" className="p-4 bg-red-50 text-red-800">{summaryError}</p>}
                {aiCustomSummary && <button className="p-4 border bg-white" onClick={() => setSummaryScreen(true)}>فتح الملخص في شاشة مستقلة / حفظ PDF</button>}
                                {/* Concept Banner */}
                <div className="bg-[#F8F6F3] border border-[#E5E2DE] p-6 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] block">
                     الفكرة الأساسية للدرس:
                  </span>
                  <p className="text-sm font-bold font-serif-arabic text-[#1A1A1A] leading-relaxed">
                    {lesson.concept}
                  </p>
                </div>

                {/* Main Summary Body */}
                <div className="bg-white border border-[#E5E2DE] p-6 space-y-4">
                  <h3 className="text-base font-bold font-serif-arabic text-[#1A1A1A] border-b border-[#E5E2DE] pb-2">
                    شرح ملخص الدرس
                  </h3>
                  <div className="text-xs sm:text-sm text-[#1A1A1A] leading-loose whitespace-pre-line font-normal">
                    <StudyText text={summaryLevel === 'short' ? [lesson.concept, ...lesson.keyTakeaways].join('\n') : summaryLevel === 'medium' ? lesson.summaryContent : [lesson.summaryContent, ...(lesson.formulas || []).map(f => `${f.name}: ${f.formula}\n${f.explanation}`), ...(lesson.examples || []).map(e => `مثال: ${e.question}\n${e.answer}\n${e.explanation}`), ...(lesson.examNotes || [])].join('\n\n')} />
                  </div>
                </div>

                <GeometryDemo demo={lesson.demo} />
                {/* Key Takeaways */}
                <div className="bg-white border border-[#E5E2DE] p-6 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                     أهم النقاط المستفادة:
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-xs text-[#4A4744] leading-relaxed">
                    {lesson.keyTakeaways.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Formulas / Rules if available */}
                {lesson.formulas && lesson.formulas.length > 0 && (
                  <div className="bg-white border border-[#E5E2DE] p-6 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                       القوانين والقواعد الرياضية/العلمية:
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {lesson.formulas.map((form, idx) => (
                        <div key={idx} className="p-4 bg-[#F8F6F3] border border-[#E5E2DE] space-y-1">
                          <span className="text-xs font-bold text-[#1A1A1A] block">{form.name}</span>
                          <code className="text-sm font-mono font-bold text-[#1A1A1A] bg-white px-3 py-1 border border-[#E5E2DE] inline-block dir-ltr">
                            {form.formula}
                          </code>
                          <p className="text-xs text-[#6A6764] pt-1">{form.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Exam Notes & Things to Memorize */}
                {lesson.examNotes && (
                  <div className="bg-[#1A1A1A] text-white p-6 border border-[#333333] space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block">
                       ملاحظات هامة للاختبار:
                    </span>
                    <ul className="list-disc list-inside space-y-1.5 text-xs text-[#D0CCC7] leading-relaxed">
                      {lesson.examNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            )}

          {/* TAB 2: QUESTIONS */}
          {activeTab === 'questions' && practiceFinished && <div className="p-8 bg-white border">انتهى التدريب — الإجابات الصحيحة: {practiceScore} / {practiceQuestions.length}<button className="p-3 border mx-4" onClick={() => {setPracticeFinished(false);setPracticeScore(0);setCurrentQuestionIdx(0);}}>إعادة التدريب</button></div>}
          {activeTab === 'questions' && !practiceFinished && currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentQuestionIdx + 1}
              totalQuestions={practiceQuestions.length}
              onAnswerSubmit={(isCorrect, ans) => {onAnswerQuestion(currentQuestion, isCorrect, ans);if(isCorrect) setPracticeScore(n => n + 1);}}
              onNextQuestion={handleNextPracticeQuestion}
              isBookmarked={progress.bookmarkedQuestionIds.includes(currentQuestion.id)}
              onToggleBookmark={onToggleBookmarkQuestion}
              isLastQuestion={currentQuestionIdx === practiceQuestions.length - 1}
            />
          )}

          {/* TAB 3: QUIZ */}
          {activeTab === 'quiz' && (
            <div className="bg-white border border-[#E5E2DE] p-6 space-y-6">
              {!quizSubmitted ? (
                <div className="space-y-6">
                  <div className="border-b border-[#E5E2DE] pb-4">
                    <h3 className="text-lg font-bold font-serif-arabic text-[#1A1A1A]">
                      اختبار تقييمي قصير - {lesson.title}
                    </h3>
                    <p className="text-xs text-[#6A6764] mt-1">
                      أجب عن جميع الأسئلة التالية لتحديد مدى إتقانك للدرس.
                    </p>
                  </div>

                  <label>عدد الأسئلة: <input type="number" min={1} max={lesson.questions.filter(q => q.type !== 'short-answer').length} value={quizCount} onChange={e => {setQuizCount(Math.max(1, Math.min(+e.target.value || 1, lesson.questions.filter(q => q.type !== 'short-answer').length)));setQuizAnswers({});}} className="border p-2 mx-2" /></label>
                  <div className="space-y-6">
                    {quizQuestions.map((q, idx) => (
                      <div key={q.id} className="p-4 bg-[#F8F6F3] border border-[#E5E2DE] space-y-3">
                        <p className="text-xs font-bold text-[#1A1A1A]">
                          س{idx + 1}: {q.question}
                        </p>
                        <AnswerInput question={q} value={quizAnswers[q.id]} onChange={v => setQuizAnswers(prev => ({...prev, [q.id]: v}))} />
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleQuizSubmit}
                    disabled={!quizQuestions.length || quizQuestions.some(q => quizAnswers[q.id] === undefined || quizAnswers[q.id] === '')}
                    className="w-full py-3 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#333333] transition-colors disabled:bg-[#E5E2DE] disabled:text-[#A19D97]"
                  >
                    تسليم الاختبار
                  </button>
                </div>
              ) : (
                <div className="p-8 text-center space-y-4 bg-[#F8F6F3] border border-[#E5E2DE]">
                  <Award className="w-12 h-12 text-[#1A1A1A] mx-auto" />
                  <h3 className="text-xl font-bold font-serif-arabic text-[#1A1A1A]">
                    نتيجة اختبار الدرس
                  </h3>
                  <p className="text-2xl font-mono font-bold text-[#1A1A1A]">
                    {quizScore?.score} / {quizScore?.total} ({Math.round(((quizScore?.score || 0) / (quizScore?.total || 1)) * 100)}%)
                  </p>
                  <div className="space-y-3 text-right">{quizQuestions.map((q,i) => <div className="border p-3" key={q.id}><p>السؤال {i+1}: {q.question}</p><p>{isCorrectAnswer(q,quizAnswers[q.id]) ? ' إجابة صحيحة' : ' إجابة غير صحيحة'}</p><p>{q.explanation}</p></div>)}</div>
                  <button
                    onClick={() => {
                      setQuizStartedAt(Date.now());
                      setQuizSubmitted(false);
                      setQuizAnswers({});
                    }}
                    className="px-6 py-2.5 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider"
                  >
                    إعادة الاختبار
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'essay' && <section className="bg-white border p-6 space-y-5"><h2 className="font-bold text-xl">الأسئلة المقالية للدرس</h2><p>اكتب إجابتك ثم قارنها بالنموذج وقيّمها ذاتياً.</p>{lesson.questions.filter(q => q.type === 'short-answer').map((q,i) => <article key={q.id} className="border p-4 space-y-4"><h3>السؤال {i+1}: {q.question}</h3><AnswerInput question={q} value={essayAnswers[q.id]} onChange={v => setEssayAnswers(prev => ({...prev,[q.id]:v}))}/><button onClick={() => setEssayReveal(prev => ({...prev,[q.id]:true}))}>عرض الإجابة النموذجية</button>{essayReveal[q.id] && <div><StudyText text={String(q.correctAnswer)}/><p>هل إجابتك تشمل الأفكار الأساسية؟</p><button className="p-3 border" onClick={() => onAnswerQuestion(q,true,essayAnswers[q.id])}>أتقنت الإجابة</button><button className="p-3 border" onClick={() => onAnswerQuestion(q,false,essayAnswers[q.id])}>تحتاج مراجعة — أضف لأخطائي</button></div>}</article>)}</section>}

          {/* TAB 4: FLASHCARDS */}
          {activeTab === 'flashcards' && lesson.flashcards.length > 0 && (
            <div className="bg-white border border-[#E5E2DE] p-6 space-y-6 text-center">
              <div className="flex items-center justify-between text-xs text-[#A19D97] border-b border-[#E5E2DE] pb-3">
                <span>البطاقة {currentCardIdx + 1} من {lesson.flashcards.length}</span>
                <span className="font-bold text-[#1A1A1A]">اضغط لقلب البطاقة</span>
              </div>

              {/* Flip Card */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="min-h-48 bg-[#F8F6F3] border border-[#E5E2DE] p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#1A1A1A] transition-all space-y-3"
              >
                <span className="text-[10px] font-bold text-[#A19D97] uppercase tracking-widest">
                  {isFlipped ? 'الإجابة والتعريف' : 'السؤال / المفهوم'}
                </span>
                <p className="text-base sm:text-lg font-bold font-serif-arabic text-[#1A1A1A]">
                  {isFlipped
                    ? lesson.flashcards[currentCardIdx].answer
                    : lesson.flashcards[currentCardIdx].question}
                </p>
              </div>

              {/* Mastered / Not Mastered controls */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={() => {
                    setMasteredCards({ ...masteredCards, [lesson.flashcards[currentCardIdx].id]: false });
                    if (currentCardIdx < lesson.flashcards.length - 1) setCurrentCardIdx(prev => prev + 1);
                    setIsFlipped(false);
                  }}
                  className="px-5 py-2.5 bg-red-50 text-red-800 border border-red-200 font-bold text-xs uppercase tracking-wider"
                >
                   لم أتقنها
                </button>

                <button
                  onClick={() => {
                    setMasteredCards({ ...masteredCards, [lesson.flashcards[currentCardIdx].id]: true });
                    if (currentCardIdx < lesson.flashcards.length - 1) setCurrentCardIdx(prev => prev + 1);
                    setIsFlipped(false);
                  }}
                  className="px-5 py-2.5 bg-[#1A1A1A] text-white border border-[#1A1A1A] font-bold text-xs uppercase tracking-wider"
                >
                   أتقنتها
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: MISTAKES */}
          {activeTab === 'mistakes' && (
            <div className="bg-white border border-[#E5E2DE] p-6 space-y-4">
              <h3 className="text-base font-bold font-serif-arabic text-[#1A1A1A] border-b border-[#E5E2DE] pb-2">
                أخطائي السابقة في هذا الدرس ({mistakeQuestions.length})
              </h3>

              {mistakeQuestions.length > 0 ? (
                <div className="space-y-4">
                  {mistakeQuestions.map((q, idx) => (
                    <div key={q.id} className="p-4 bg-[#F8F6F3] border border-[#E5E2DE] space-y-2">
                      <p className="text-xs font-bold text-[#1A1A1A]">س: {q.question}</p>
                      <p className="text-xs text-[#6A6764]"><strong>الشرح:</strong> {q.explanation}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-[#A19D97] bg-[#F8F6F3] border border-[#E5E2DE]">
                  لا توجد أخطاء مسجلة في هذا الدرس، إتقان ممتاز!
                </div>
              )}
            </div>
          )}

        </div>

        {/* Sticky Sidebar */}
        <StickySidebar
          subject={subject}
          activeUnitId={unit.id}
          activeLessonId={lesson.id}
          completedLessonIds={progress.completedLessonIds}
          onSelectLesson={onOpenLesson}
        />

      </div>

    </div>
  );
};
