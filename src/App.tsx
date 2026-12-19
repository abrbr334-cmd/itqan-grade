import { CheckoutPage } from './components/CheckoutPage';
import { useStudyStreak } from './hooks/useStudyStreak';
import { useLearningProgress } from './hooks/useLearningProgress';
import { StreakPanel } from './components/StreakPanel';
import { Flame, X } from 'lucide-react';
import { isCorrectAnswer } from './utils/answers';
import React, { useState, useEffect } from 'react';
import {
  GRADE_1_SUBJECTS,
  TERM_2_SUBJECTS,
  ALL_GRADE_1_SUBJECTS,
} from './data/grade1Data';
import {
  Subject,
  Unit,
  Lesson,
  Question,
  StudentProgress,
  SearchResultItem,
  QuizAttempt,
} from './types';
import {
  UserAccount,
  DEFAULT_USER_ACCOUNT,
  hasActiveSubscription,
  hasActiveTrial,
  hasTrialRemaining,
} from './config/subscriptionConfig';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ContinueLearning } from './components/ContinueLearning';
import { TodayChallenge } from './components/TodayChallenge';
import { SubjectCard } from './components/SubjectCard';
import { SubjectDetailView } from './components/SubjectDetailView';
import { LessonHubView } from './components/LessonHubView';
import { QuizMakerView } from './components/QuizMakerView';
import { QuizActiveView } from './components/QuizActiveView';
import { QuizResultView } from './components/QuizResultView';
import { QuestionBankView } from './components/QuestionBankView';
import { SummariesView } from './components/SummariesView';
import { MistakesView } from './components/MistakesView';
import { ProgressView } from './components/ProgressView';
import { AiTutorModal } from './components/AiTutorModal';
import { PricingView } from './components/PricingView';
import { AccountView } from './components/AccountView';
import { LoginView } from './components/LoginView';
import { SubscriptionModal } from './components/SubscriptionModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (window.location.pathname === '/checkout') return 'checkout';
    return new URLSearchParams(window.location.search).get('login') === 'trial' ? 'login' : 'home';
  });
  const isTrialLogin = activeTab === 'login' && new URLSearchParams(window.location.search).get('login') === 'trial';
  const [checkoutPlan, setCheckoutPlan] = useState(() => { const id = new URLSearchParams(window.location.search).get('plan'); return ['monthly','term','annual'].includes(id || '') ? id! : 'monthly'; });
  const [selectedSemester, setSelectedSemester] = useState<'term1' | 'term2'>(
    'term1',
  );
  const {
    userAccount: user,
    updateUserAccount: setUser,
    firebaseUser,
  } = useAuth();
  const uid = firebaseUser?.uid || 'guest';
  const [progressBase, setProgress] = useLearningProgress(uid);
  const { streak, recordAttempt, notice, dismiss, verified } =
    useStudyStreak(uid);
  const progress = { ...progressBase, streakDays: streak.count, streak };

  useEffect(() => {
    if (activeTab !== 'checkout' && window.location.pathname === '/checkout') window.history.replaceState({},'', '/');
    if (activeTab !== 'login' && new URLSearchParams(window.location.search).get('login') === 'trial') {
      const url = new URL(window.location.href);
      url.searchParams.delete('login');
      window.history.replaceState({}, '', url);
    }
  }, [activeTab]);

  // Subscription Modal State
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [modalFeatureTitle, setModalFeatureTitle] = useState<string>('');
  const [isTrialExpired, setIsTrialExpired] = useState(false);

  // Navigation State
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(
    null,
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  // Quiz Execution State
  const [activeQuiz, setActiveQuiz] = useState<{
    title: string;
    questions: Question[];
    type: string;
  } | null>(null);

  const [resultQuestions, setResultQuestions] = useState<Question[]>([]);
  const [quizAttemptResult, setQuizAttemptResult] =
    useState<QuizAttempt | null>(null);

  // AI Tutor Modal
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [aiTutorContext, setAiTutorContext] = useState<{
    subject?: string;
    lesson?: string;
  }>({});

  // Selected Data Lookup
  const selectedSubject = ALL_GRADE_1_SUBJECTS.find(
    (s) => s.id === selectedSubjectId,
  );
  let selectedUnit: Unit | undefined;
  let selectedLesson: Lesson | undefined;

  if (selectedSubject && selectedUnitId) {
    selectedUnit = selectedSubject.units.find((u) => u.id === selectedUnitId);
    if (selectedUnit && selectedLessonId) {
      selectedLesson = selectedUnit.lessons.find(
        (l) => l.id === selectedLessonId,
      );
    }
  }

  // Access Guard Helper
  const requireSubscription = (
    featureName: string,
    onAllowed: () => void,
    isTrialItem = false,
  ): boolean => {
    if (hasActiveSubscription(user)) {
      onAllowed();
      return true;
    }

    if (
      user.subscription.status === 'trial' &&
      hasTrialRemaining(user, 'question')
    ) {
      if (isTrialItem && hasTrialRemaining(user, 'question')) {
        // Increment trial usage
        setUser((prev) => ({
          ...prev,
          subscription: {
            ...prev.subscription,
            trialQuestionsUsed: (prev.subscription.trialQuestionsUsed || 0) + 1,
          },
        }));
        onAllowed();
        return true;
      }
      setIsTrialExpired(false);
      setModalFeatureTitle(featureName);
      setIsSubscriptionModalOpen(true);
      return false;
    }

    // Expired or non-subscriber
    setIsTrialExpired(user.subscription.status === 'expired' || (user.subscription.status === 'trial' && !hasActiveTrial(user)));
    setModalFeatureTitle(featureName);
    setIsSubscriptionModalOpen(true);
    return false;
  };

  // Handlers
  const handleOpenSubject = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedUnitId(null);
    setSelectedLessonId(null);
    setActiveTab('subject-detail');
  };

  const handleOpenLesson = (
    subjectId: string,
    unitId: string,
    lessonId: string,
  ) => {
    requireSubscription(
      'محتوى الدرس والأسئلة والملخص',
      () => {
        setSelectedSubjectId(subjectId);
        setSelectedUnitId(unitId);
        setSelectedLessonId(lessonId);

        // Update last opened lesson in progress
        setProgress((prev) => ({
          ...prev,
          lastOpenedLesson: {
            subjectId,
            unitId,
            lessonId,
            timestamp: new Date().toISOString(),
          },
        }));

        setActiveTab('lesson-hub');
      },
      true,
    );
  };

  const handleMarkLessonCompleted = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleToggleBookmarkLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  };

  const handleToggleBookmarkQuestion = (questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestionIds, questionId],
      };
    });
  };

  const handleAnswerQuestion = (
    question: Question,
    isCorrect: boolean,
    userAnswer: any,
  ) => {
    void recordAttempt(question, userAnswer);
    setProgress((prev) => {
      const newMap = { ...prev.wrongAnswersMap };

      if (isCorrect) {
        // If answered correctly, remove from mistakes if present
        delete newMap[question.id];
      } else {
        // Add to wrong answers
        newMap[question.id] = {
          questionId: question.id,
          subjectId: question.subjectId,
          unitId: question.unitId,
          lessonId: question.lessonId,
          wrongCount: (newMap[question.id]?.wrongCount || 0) + 1,
          masteredCount: 0,
          lastAttemptDate: new Date().toISOString(),
          userLastAnswer: userAnswer,
        };
      }

      return {
        ...prev,
        totalQuestionsSolved: (prev.totalQuestionsSolved || 0) + 1,
        totalCorrectAnswers:
          (prev.totalCorrectAnswers || 0) + (isCorrect ? 1 : 0),
        wrongAnswersMap: newMap,
      };
    });
  };

  // Search item handler
  const handleSelectSearchResult = (item: SearchResultItem) => {
    if (item.type === 'subject') {
      handleOpenSubject(item.subjectId);
    } else if (item.type === 'unit' && item.unitId) {
      setSelectedSubjectId(item.subjectId);
      setSelectedUnitId(item.unitId);
      setActiveTab('subject-detail');
    } else if (item.type === 'lesson' && item.unitId && item.lessonId) {
      handleOpenLesson(item.subjectId, item.unitId, item.lessonId);
    }
  };

  // Launch Quiz
  const handleStartQuiz = (
    title: string,
    questions: Question[],
    type: 'lesson' | 'unit' | 'subject' | 'comprehensive' | 'custom',
  ) => {
    requireSubscription(
      `اختبار: ${title}`,
      () => {
        const graded = questions.filter((q) => q.type !== 'short-answer');
        if (!graded.length) {
          setActiveTab('mistakes');
          return;
        }
        setActiveQuiz({ title, questions: graded, type });
        setQuizAttemptResult(null);
        setActiveTab('active-quiz');
      },
      true,
    );
  };

  const handleFinishQuiz = (
    userAnswers: Record<string, any>,
    timeTakenSeconds: number,
  ) => {
    if (!activeQuiz) return;

    let score = 0;
    const newWrongMap = { ...progress.wrongAnswersMap };

    activeQuiz.questions.forEach((q) => {
      if (userAnswers[q.id] !== undefined)
        void recordAttempt(q, userAnswers[q.id]);
      const isCorrect = isCorrectAnswer(q, userAnswers[q.id]);
      if (isCorrect) {
        score++;
        delete newWrongMap[q.id];
      } else if (userAnswers[q.id] !== undefined) {
        newWrongMap[q.id] = {
          questionId: q.id,
          subjectId: q.subjectId,
          unitId: q.unitId,
          lessonId: q.lessonId,
          wrongCount: (newWrongMap[q.id]?.wrongCount || 0) + 1,
          masteredCount: 0,
          lastAttemptDate: new Date().toISOString(),
          userLastAnswer: userAnswers[q.id],
        };
      }
    });

    const total = activeQuiz.questions.length;
    const percentage = Math.round((score / (total || 1)) * 100);

    const attempt: QuizAttempt = {
      id: Date.now().toString(),
      title: activeQuiz.title,
      type: (activeQuiz.type as any) || 'custom',
      score,
      total,
      percentage,
      date: new Date().toISOString(),
      timeTakenSeconds,
      userAnswers,
    };

    setProgress((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts],
      totalQuestionsSolved:
        (prev.totalQuestionsSolved || 0) + Object.keys(userAnswers).length,
      totalCorrectAnswers: (prev.totalCorrectAnswers || 0) + score,
      wrongAnswersMap: newWrongMap,
    }));

    setResultQuestions(activeQuiz.questions);
    setQuizAttemptResult(attempt);
    setActiveQuiz(null);
    setActiveTab('quiz-result');
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#1A1A1A] font-sans antialiased">
      {notice && (
        <div className="streak-toast" role="status">
          <span className="streak-toast-icon">
            <Flame size={24} />
          </span>
          <div>
            <strong>خطوة جديدة في رحلتك</strong>
            <p>{notice}</p>
          </div>
          <button aria-label="إغلاق التنبيه" onClick={dismiss}>
            <X size={18} />
          </button>
        </div>
      )}
      {/* Navbar */}
      {activeTab !== 'login' && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          subjects={ALL_GRADE_1_SUBJECTS}
          streakDays={progress.streakDays}
          user={user}
          onSelectSearchResult={handleSelectSearchResult}
          onOpenAiTutor={() => {
            setAiTutorContext({
              subject: selectedSubject?.title,
              lesson: selectedLesson?.title,
            });
            setIsAiTutorOpen(true);
          }}
          onOpenPricing={() => setActiveTab('pricing')}
          onOpenAccount={() => setActiveTab('account')}
          onOpenLogin={() => setActiveTab('login')}
        />
      )}

      {/* Main Container */}
      <main className="flex-1 w-full mx-auto">
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fade-in pb-12">
            {/* Hero Section */}
            <HeroBanner
              onStartPractice={() => {
                requireSubscription(
                  'بدء الاختبارات التفاعلية',
                  () => setActiveTab('quizzes'),
                  true,
                );
              }}
              onBrowseSubjects={() => {
                const el = document.getElementById('subjects-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
              <StreakPanel
                streak={streak}
                verified={verified}
                onPractice={() => setActiveTab('question-bank')}
              />
              {/* Continue Learning Banner */}
              <ContinueLearning
                progress={progress}
                subjects={ALL_GRADE_1_SUBJECTS}
                onOpenLesson={handleOpenLesson}
                onOpenMistakes={() => {
                  requireSubscription(
                    'مراجعة الأخطاء',
                    () => setActiveTab('mistakes'),
                    true,
                  );
                }}
                onStartQuickReview={() => {
                  let pool: Question[] = [];
                  GRADE_1_SUBJECTS.forEach((s) =>
                    s.units.forEach((u) =>
                      u.lessons.forEach((l) => pool.push(...l.questions)),
                    ),
                  );
                  const random5 = pool
                    .sort(() => Math.random() - 0.5)
                    .slice(0, 5);
                  handleStartQuiz('مراجعة سريعة (5 أسئلة)', random5, 'custom');
                }}
              />

              {/* Today Challenge Banner */}
              <TodayChallenge
                bestScoreThisWeek={progress.quizAttempts
                  .filter(
                    (a) =>
                      Date.now() - new Date(a.date).getTime() < 7 * 86400000,
                  )
                  .reduce((best, a) => Math.max(best, a.percentage), 0)}
                onStartChallenge={() => {
                  let pool: Question[] = [];
                  GRADE_1_SUBJECTS.forEach((s) =>
                    s.units.forEach((u) =>
                      u.lessons.forEach((l) => pool.push(...l.questions)),
                    ),
                  );
                  const random10 = pool
                    .sort(() => Math.random() - 0.5)
                    .slice(0, 10);
                  handleStartQuiz('تحدي اليوم التفاعلي', random10, 'custom');
                }}
              />

              {/* Subjects Grid Section */}
              <div
                id="subjects-grid"
                className="scroll-mt-24 space-y-5 text-right"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E2DE] pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#A19D97] uppercase tracking-widest block">
                      المقررات الدراسية • المنهج السعودي 1448هـ
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-arabic text-[#1A1A1A]">
                      {selectedSemester === 'term1'
                        ? 'مواد الصف الأول الثانوي (الفصل الأول - 9 مواد)'
                        : 'مواد الصف الأول الثانوي (الفصل الثاني - مجدولة)'}
                    </h2>
                  </div>

                  {/* Semester Switcher Tabs */}
                  <div className="flex items-center gap-1.5 p-1 bg-[#F5F2EB] border border-[#E5E2DE]">
                    <button
                      onClick={() => setSelectedSemester('term1')}
                      className={`px-3.5 py-1.5 text-xs font-bold transition-all flex items-center gap-2 ${
                        selectedSemester === 'term1'
                          ? 'bg-[#1A1A1A] text-white shadow-xs'
                          : 'text-[#6A6764] hover:text-[#1A1A1A]'
                      }`}
                    >
                      <span>الفصل الدراسي الأول</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 font-mono ${
                          selectedSemester === 'term1'
                            ? 'bg-[#333333] text-white'
                            : 'bg-[#E5E2DE] text-[#6A6764]'
                        }`}
                      >
                        9 مواد
                      </span>
                    </button>

                    <button
                      onClick={() => setSelectedSemester('term2')}
                      className={`px-3.5 py-1.5 text-xs font-bold transition-all flex items-center gap-2 ${
                        selectedSemester === 'term2'
                          ? 'bg-[#1A1A1A] text-white shadow-xs'
                          : 'text-[#6A6764] hover:text-[#1A1A1A]'
                      }`}
                    >
                      <span>الفصل الثاني</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 font-bold ${
                          selectedSemester === 'term2'
                            ? 'bg-amber-400 text-black'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        الفيزياء 1
                      </span>
                    </button>
                  </div>
                </div>

                {/* Term 2 Notice when selected */}
                {selectedSemester === 'term2' && (
                  <div className="p-4 bg-amber-50 border border-amber-200 text-right space-y-1 animate-fade-in">
                    <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                      <span>
                        {' '}
                        مادة الفيزياء 1 مقررة رسميًا في الفصل الدراسي الثاني
                        (نظام المسارات)
                      </span>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      بناءً على تنظيم الخطة الدراسية المعتمدة لطلاب أول ثانوي،
                      تم نقل مقرر الفيزياء 1 إلى الترم الثاني، بينما يضم الترم
                      الأول المقررات الـ 9 المقررة حاليًا.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(selectedSemester === 'term1'
                    ? GRADE_1_SUBJECTS
                    : TERM_2_SUBJECTS
                  ).map((subject) => {
                    const totalLessons = subject.lessonsCount || 1;
                    const completedLessons = subject.units.reduce((acc, u) => {
                      return (
                        acc +
                        u.lessons.filter((l) =>
                          progress.completedLessonIds.includes(l.id),
                        ).length
                      );
                    }, 0);
                    const percent = Math.round(
                      (completedLessons / totalLessons) * 100,
                    );

                    return (
                      <SubjectCard
                        key={subject.id}
                        subject={subject}
                        progressPercent={percent}
                        onOpenSubject={handleOpenSubject}
                      />
                    );
                  })}
                </div>

                {selectedSemester === 'term1' && (
                  <div className="p-3 bg-[#FAF9F7] border border-[#E5E2DE] text-xs text-[#7A7774] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>
                        مكتبتك الدراسية في مكان واحد. اختر المادة ثم الدرس الذي
                        تريد مراجعته.
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedSemester('term2')}
                      className="text-[#1A1A1A] hover:text-amber-700 font-bold underline text-xs cursor-pointer"
                    >
                      عرض مادة الفيزياء 1 في مقررات الترم الثاني ←
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SUBJECTS LIST */}
        {activeTab === 'subjects' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 text-right animate-fade-in">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E2DE] pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#A19D97] uppercase tracking-widest block">
                  فهرس المناهج • مسارات أول ثانوي
                </span>
                <h1 className="text-2xl font-bold font-serif-arabic text-[#1A1A1A]">
                  {selectedSemester === 'term1'
                    ? 'مواد الفصل الدراسي الأول (9 مواد)'
                    : 'مواد الفصل الدراسي الثاني (الترم الثاني)'}
                </h1>
              </div>

              {/* Semester Switcher Tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-[#F5F2EB] border border-[#E5E2DE]">
                <button
                  onClick={() => setSelectedSemester('term1')}
                  className={`px-3.5 py-1.5 text-xs font-bold transition-all flex items-center gap-2 ${
                    selectedSemester === 'term1'
                      ? 'bg-[#1A1A1A] text-white shadow-xs'
                      : 'text-[#6A6764] hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>الفصل الدراسي الأول</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 font-mono ${
                      selectedSemester === 'term1'
                        ? 'bg-[#333333] text-white'
                        : 'bg-[#E5E2DE] text-[#6A6764]'
                    }`}
                  >
                    9 مواد
                  </span>
                </button>

                <button
                  onClick={() => setSelectedSemester('term2')}
                  className={`px-3.5 py-1.5 text-xs font-bold transition-all flex items-center gap-2 ${
                    selectedSemester === 'term2'
                      ? 'bg-[#1A1A1A] text-white shadow-xs'
                      : 'text-[#6A6764] hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>الفصل الثاني</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 font-bold ${
                      selectedSemester === 'term2'
                        ? 'bg-amber-400 text-black'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    الفيزياء 1
                  </span>
                </button>
              </div>
            </div>

            {selectedSemester === 'term2' && (
              <div className="p-4 bg-amber-50 border border-amber-200 text-right space-y-1 animate-fade-in">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                  <span>
                    {' '}
                    مادة الفيزياء 1 مقررة رسميًا في الفصل الدراسي الثاني (نظام
                    المسارات)
                  </span>
                </div>
                <p className="text-xs text-amber-800 leading-relaxed">
                  تُدرّس الفيزياء 1 في الترم الثاني، وتم تخصيص صفحة مستقلة لها
                  مع كامل وحداتها ودروسها وبنك أسئلتها.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(selectedSemester === 'term1'
                ? GRADE_1_SUBJECTS
                : TERM_2_SUBJECTS
              ).map((subject) => {
                const totalLessons = subject.lessonsCount || 1;
                const completedLessons = subject.units.reduce((acc, u) => {
                  return (
                    acc +
                    u.lessons.filter((l) =>
                      progress.completedLessonIds.includes(l.id),
                    ).length
                  );
                }, 0);
                const percent = Math.round(
                  (completedLessons / totalLessons) * 100,
                );

                return (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    progressPercent={percent}
                    onOpenSubject={handleOpenSubject}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: SUBJECT DETAIL VIEW */}
        {activeTab === 'subject-detail' && selectedSubject && (
          <div className="animate-fade-in">
            <SubjectDetailView
              subject={selectedSubject}
              completedLessonIds={progress.completedLessonIds}
              quizScores={Object.fromEntries(
                progress.quizAttempts
                  .filter((a) => a.lessonId)
                  .map((a) => [
                    a.lessonId!,
                    { score: a.score, total: a.total, date: a.date },
                  ]),
              )}
              onBackToSubjects={() => setActiveTab('subjects')}
              onOpenLesson={handleOpenLesson}
              onStartUnitQuiz={(subjectId, unitId) => {
                const unit = selectedSubject.units.find((u) => u.id === unitId);
                let pool: Question[] = [];
                unit?.lessons.forEach((l) => pool.push(...l.questions));
                handleStartQuiz(`اختبار ${unit?.title}`, pool, 'unit');
              }}
            />
          </div>
        )}

        {/* TAB: LESSON HUB VIEW */}
        {activeTab === 'lesson-hub' &&
          selectedSubject &&
          selectedUnit &&
          selectedLesson && (
            <div className="animate-fade-in">
              <LessonHubView
                key={selectedLesson.id}
                onBackToMaterials={() => setActiveTab('subjects')}
                subject={selectedSubject}
                unit={selectedUnit}
                lesson={selectedLesson}
                progress={progress}
                onBackToSubject={() => handleOpenSubject(selectedSubject.id)}
                onOpenLesson={handleOpenLesson}
                onAnswerQuestion={handleAnswerQuestion}
                onMarkLessonCompleted={handleMarkLessonCompleted}
                onToggleBookmarkLesson={handleToggleBookmarkLesson}
                onToggleBookmarkQuestion={handleToggleBookmarkQuestion}
                onOpenAiTutor={(sTitle, lTitle) => {
                  setAiTutorContext({ subject: sTitle, lesson: lTitle });
                  setIsAiTutorOpen(true);
                }}
                onStartQuiz={handleStartQuiz}
                onSaveLessonResult={(
                  score,
                  total,
                  userAnswers,
                  timeTakenSeconds,
                ) =>
                  setProgress((prev) => ({
                    ...prev,
                    quizAttempts: [
                      {
                        id: String(Date.now()),
                        title: `اختبار الدرس: ${selectedLesson.title}`,
                        type: 'lesson',
                        subjectId: selectedSubject.id,
                        unitId: selectedUnit.id,
                        lessonId: selectedLesson.id,
                        score,
                        total,
                        percentage: Math.round((score / (total || 1)) * 100),
                        userAnswers,
                        timeTakenSeconds,
                        date: new Date().toISOString(),
                      },
                      ...prev.quizAttempts,
                    ],
                  }))
                }
              />
            </div>
          )}

        {/* TAB: QUESTION BANK */}
        {activeTab === 'question-bank' && (
          <div className="animate-fade-in">
            <QuestionBankView
              onAnswerQuestion={handleAnswerQuestion}
              subjects={ALL_GRADE_1_SUBJECTS}
              bookmarkedQuestionIds={progress.bookmarkedQuestionIds}
              onToggleBookmark={handleToggleBookmarkQuestion}
              onOpenLesson={handleOpenLesson}
            />
          </div>
        )}

        {/* TAB: QUIZZES MAKER */}
        {activeTab === 'quizzes' && (
          <div className="animate-fade-in">
            <QuizMakerView
              subjects={ALL_GRADE_1_SUBJECTS}
              onStartQuiz={handleStartQuiz}
            />
          </div>
        )}

        {/* TAB: ACTIVE QUIZ WORKSPACE */}
        {activeTab === 'active-quiz' && activeQuiz && (
          <QuizActiveView
            quizTitle={activeQuiz.title}
            questions={activeQuiz.questions}
            onFinishQuiz={handleFinishQuiz}
            onExitQuiz={() => setActiveTab('quizzes')}
          />
        )}

        {/* TAB: QUIZ RESULT */}
        {activeTab === 'quiz-result' && quizAttemptResult && (
          <div className="animate-fade-in">
            <QuizResultView
              attempt={quizAttemptResult}
              questions={resultQuestions}
              onReviewMistakes={() => setActiveTab('mistakes')}
              onRetakeQuiz={() => setActiveTab('quizzes')}
              onNewQuiz={() => setActiveTab('quizzes')}
            />
          </div>
        )}

        {/* TAB: SUMMARIES */}
        {activeTab === 'summaries' && (
          <div className="animate-fade-in">
            <SummariesView
              subjects={ALL_GRADE_1_SUBJECTS}
              onOpenLessonQuestions={handleOpenLesson}
            />
          </div>
        )}

        {/* TAB: MISTAKES */}
        {activeTab === 'mistakes' && (
          <div className="animate-fade-in">
            <MistakesView
              subjects={ALL_GRADE_1_SUBJECTS}
              wrongAnswersMap={progress.wrongAnswersMap}
              onStartMistakesQuiz={(questions) => {
                handleStartQuiz('اختبار أخطائي الشخصية', questions, 'custom');
              }}
              onOpenLesson={handleOpenLesson}
            />
          </div>
        )}

        {/* TAB: PROGRESS */}
        {activeTab === 'progress' && (
          <div className="animate-fade-in">
            <ProgressView progress={progress} subjects={ALL_GRADE_1_SUBJECTS} />
          </div>
        )}

        {/* TAB: PRICING (الاشتراك) */}
        {activeTab === 'pricing' && (
          <PricingView
            user={user}
            onSignInForTrial={() => {
              const url = new URL(window.location.href);
              url.searchParams.set('login', 'trial');
              window.history.replaceState({}, '', url);
              setActiveTab('login');
            }}
            onOpenCheckout={(id) => { setCheckoutPlan(id); window.history.replaceState({},'', '/checkout?plan='+id); setActiveTab('checkout'); }}
            onNavigateHome={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'checkout' && <CheckoutPage planId={checkoutPlan} onBack={() => setActiveTab('pricing')} />}

        {/* TAB: ACCOUNT (حسابي) */}
        {activeTab === 'account' && (
          <AccountView
            user={user}
            onUpdateUser={setUser}
            onNavigatePricing={() => setActiveTab('pricing')}
            progress={progress}
            subjects={ALL_GRADE_1_SUBJECTS}
            onOpenLesson={handleOpenLesson}
            onOpenSubject={handleOpenSubject}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* TAB: LOGIN (صفحة تسجيل الدخول) */}
        {activeTab === 'login' && (
          <LoginView
            user={user}
            onNavigateHome={() => setActiveTab('home')}
            onNavigateAccount={() => setActiveTab(isTrialLogin ? 'pricing' : 'account')}
            onNavigatePricing={() => setActiveTab('pricing')}
          />
        )}
      </main>

      {/* Subscription Paywall Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        onViewPlans={() => {
          setIsSubscriptionModalOpen(false);
          setActiveTab('pricing');
        }}
        onSubscribeDirectly={(planId) => {
          setIsSubscriptionModalOpen(false);
          setActiveTab('pricing');
        }}
        user={user}
        featureTitle={modalFeatureTitle}
        isTrialExpired={isTrialExpired}
      />

      {/* AI Tutor Modal */}
      <AiTutorModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        contextSubject={aiTutorContext.subject || selectedSubject?.title}
        contextLesson={aiTutorContext.lesson || selectedLesson?.title}
      />

      {/* Footer */}
      {activeTab !== 'login' && <Footer onNavigateTab={setActiveTab} />}
    </div>
  );
}
