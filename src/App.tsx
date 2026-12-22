import { CheckoutPage } from './components/CheckoutPage';
import { useStudyStreak } from './hooks/useStudyStreak';
import { useLearningProgress } from './hooks/useLearningProgress';
import { StreakPanel } from './components/StreakPanel';
import { ComplaintDialog } from './components/ComplaintDialog';
import { LakeScene } from './components/LakeScene';
import { Flame, Pause, Play, X } from 'lucide-react';
import { isCorrectAnswer } from './utils/answers';
import React, { useState, useEffect } from 'react';
import {
  Subject,
  CurriculumVideo,
  Unit,
  Lesson,
  Question,
  SearchResultItem,
  QuizAttempt,
} from './types';
import { hasStudyAccess } from './config/subscriptionConfig';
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
import { PricingView } from './components/PricingView';
import { AccountView } from './components/AccountView';
import { LoginView } from './components/LoginView';
import { Footer } from './components/Footer';

const PUBLIC_TABS = new Set(['home', 'pricing', 'checkout', 'login', 'account']);
type Curriculum = { term1: Subject[]; term2: Subject[]; videos: CurriculumVideo[] };

export default function App() {
  const complaintRef = React.useRef<HTMLDialogElement>(null);
  const openComplaint = () => complaintRef.current?.showModal();
  const [scenePaused, setScenePaused] = useState(() => {
    try { return localStorage.getItem('itqan:pause-scenery') === 'true'; }
    catch { return false; }
  });
  const motionLabel = scenePaused ? 'تشغيل حركة الخلفية' : 'إيقاف حركة الخلفية';
  const motionButton = (
    <button
      type="button"
      className="scene-toggle"
      title={motionLabel}
      aria-label={motionLabel}
      onClick={() => {
        setScenePaused(!scenePaused);
        try { localStorage.setItem('itqan:pause-scenery', String(!scenePaused)); }
        catch { /* The in-memory preference still works without storage. */ }
      }}
    >
      {scenePaused ? <Play size={15} /> : <Pause size={15} />}
    </button>
  );
  const [requestedTab, setRequestedTab] = useState<string>(() => {
    if (window.location.pathname === '/checkout') return 'checkout';
    return new URLSearchParams(window.location.search).get('login') === 'trial' ? 'login' : 'home';
  });
  const [checkoutPlan, setCheckoutPlan] = useState(() => { const id = new URLSearchParams(window.location.search).get('plan'); return ['monthly','term','annual'].includes(id || '') ? id! : 'monthly'; });
  const [selectedSemester, setSelectedSemester] = useState<'term1' | 'term2'>(
    'term1',
  );
  const {
    userAccount: user,
    updateUserAccount: setUser,
    firebaseUser,
  } = useAuth();
  const canStudy = firebaseUser?.uid === user.id && hasStudyAccess(user.subscription.status, user.subscription.expiresAt);
  const [studyData, setStudyData] = useState<{ uid: string; curriculum: Curriculum } | null>(null);
  const [studyError, setStudyError] = useState(false);
  const [studyAttempt, setStudyAttempt] = useState(0);
  const curriculum = canStudy && studyData?.uid === user.id ? studyData.curriculum : null;
  const term1 = curriculum?.term1 ?? [];
  const term2 = curriculum?.term2 ?? [];
  const subjects = [...term1, ...term2];
  const activeTab = PUBLIC_TABS.has(requestedTab)
    ? requestedTab
    : !canStudy ? 'pricing' : curriculum ? requestedTab : 'study-loading';
  const isTrialLogin = activeTab === 'login' && new URLSearchParams(window.location.search).get('login') === 'trial';
  const setActiveTab = (tab: string) => {
    const hasAccess = firebaseUser?.uid === user.id && hasStudyAccess(user.subscription.status, user.subscription.expiresAt);
    setRequestedTab(hasAccess || PUBLIC_TABS.has(tab) ? tab : 'pricing');
  };
  const uid = firebaseUser?.uid || 'guest';
  const [progressBase, setProgress] = useLearningProgress(uid);
  const { streak, recordAttempt, notice, dismiss, verified } =
    useStudyStreak(uid);
  const progress = { ...progressBase, streakDays: streak.count, streak };

  useEffect(() => {
    if (!canStudy || !firebaseUser) {
      setStudyData(null);
      return;
    }
    const controller = new AbortController();
    setStudyError(false);
    firebaseUser.getIdToken().then(token => fetch('/api/study/curriculum', {
      signal: controller.signal,
      headers: { Authorization: `Bearer ${token}` },
    })).then(async response => {
      if (!response.ok) throw new Error('CURRICULUM_UNAVAILABLE');
      const data: Curriculum = await response.json();
      if (!controller.signal.aborted) setStudyData({ uid: firebaseUser.uid, curriculum: data });
    }).catch(() => {
      if (!controller.signal.aborted) setStudyError(true);
    });
    return () => controller.abort();
  }, [canStudy, firebaseUser, studyAttempt]);

  useEffect(() => {
    if (!canStudy && !PUBLIC_TABS.has(requestedTab)) setRequestedTab('pricing');
    if (!canStudy || PUBLIC_TABS.has(requestedTab)) return;
    const delay = Date.parse(user.subscription.expiresAt) - Date.now();
    if (delay > 2_147_483_647) return;
    const timeout = window.setTimeout(() => setRequestedTab('pricing'), Math.max(0, delay));
    return () => window.clearTimeout(timeout);
  }, [canStudy, requestedTab, user.subscription.expiresAt]);

  useEffect(() => {
    if (activeTab !== 'checkout' && window.location.pathname === '/checkout') window.history.replaceState({},'', '/');
    if (activeTab !== 'login' && new URLSearchParams(window.location.search).get('login') === 'trial') {
      const url = new URL(window.location.href);
      url.searchParams.delete('login');
      window.history.replaceState({}, '', url);
    }
  }, [activeTab]);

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

  // Selected Data Lookup
  const selectedSubject = subjects.find(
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

  const openStudy = (action: () => void) => {
    if (firebaseUser?.uid === user.id && hasStudyAccess(user.subscription.status, user.subscription.expiresAt)) action();
    else setRequestedTab('pricing');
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
    openStudy(() => {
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
    });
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
    openStudy(() => {
      const graded = questions.filter((q) => q.type !== 'short-answer');
      if (!graded.length) {
        setActiveTab('mistakes');
        return;
      }
      setActiveQuiz({ title, questions: graded, type });
      setQuizAttemptResult(null);
      setActiveTab('active-quiz');
    });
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
    <div className="itqan min-h-screen flex flex-col antialiased" data-paused={scenePaused} data-page={activeTab}>
      <div className="study-backdrop">
        <LakeScene />
      </div>
      <ComplaintDialog key={uid} dialogRef={complaintRef} page={activeTab} />
      {activeTab === 'login' && motionButton}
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
          onComplaint={openComplaint}
          motionButton={motionButton}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          subjects={subjects}
          streakDays={progress.streakDays}
          user={user}
          canStudy={canStudy}
          onSelectSearchResult={handleSelectSearchResult}
          onOpenPricing={() => setActiveTab('pricing')}
          onOpenAccount={() => setActiveTab('account')}
          onOpenLogin={() => setActiveTab('login')}
        />
      )}

      {/* Main Container */}
      <main className="flex-1 w-full mx-auto">
        {activeTab === 'study-loading' && (
          <div className="max-w-7xl mx-auto px-4 py-10 text-right" role="status">
            <p>{studyError ? 'تعذّر تحميل المواد.' : 'جارٍ تحميل المواد…'}</p>
            {studyError && <button className="btn-dark mt-4" onClick={() => setStudyAttempt(attempt => attempt + 1)}>أعد المحاولة</button>}
          </div>
        )}
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fade-in pb-12">
            {/* Hero Section */}
            <HeroBanner onOpenPricing={() => setActiveTab('pricing')} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
              <StreakPanel
                streak={streak}
                verified={verified}
                onPractice={() => setActiveTab('question-bank')}
              />
              {/* Continue Learning Banner */}
              <ContinueLearning
                progress={progress}
                subjects={subjects}
                onOpenLesson={handleOpenLesson}
                canStudy={canStudy}
                onOpenMistakes={() => setActiveTab('mistakes')}
                onBrowseSubjects={() => setActiveTab('subjects')}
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
                  if (!curriculum) return setActiveTab('quizzes');
                  let pool: Question[] = [];
                  term1.forEach((s) =>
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
                ? term1
                : term2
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
                videoCatalog={curriculum?.videos}
                progress={progress}
                onBackToSubject={() => handleOpenSubject(selectedSubject.id)}
                onOpenLesson={handleOpenLesson}
                onAnswerQuestion={handleAnswerQuestion}
                onMarkLessonCompleted={handleMarkLessonCompleted}
                onToggleBookmarkLesson={handleToggleBookmarkLesson}
                onToggleBookmarkQuestion={handleToggleBookmarkQuestion}
                getStudyToken={firebaseUser ? () => firebaseUser.getIdToken() : undefined}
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
              subjects={subjects}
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
              subjects={subjects}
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
              subjects={subjects}
              onOpenLessonQuestions={handleOpenLesson}
            />
          </div>
        )}

        {/* TAB: MISTAKES */}
        {activeTab === 'mistakes' && (
          <div className="animate-fade-in">
            <MistakesView
              subjects={subjects}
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
            <ProgressView progress={progress} subjects={subjects} />
          </div>
        )}

        {/* TAB: PRICING (الاشتراك) */}
        {activeTab === 'pricing' && (
          <PricingView
            user={user}
            onOpenSubjects={() => setActiveTab('subjects')}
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
            canStudy={canStudy}
            onUpdateUser={setUser}
            onNavigatePricing={() => setActiveTab('pricing')}
            progress={progress}
            subjects={subjects}
            onOpenLesson={handleOpenLesson}
            onOpenSubject={handleOpenSubject}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* TAB: LOGIN (صفحة تسجيل الدخول) */}
        {activeTab === 'login' && (
          <LoginView
            onComplaint={openComplaint}
            user={user}
            onNavigateHome={() => setActiveTab('home')}
            onNavigateAccount={() => setActiveTab(isTrialLogin ? 'pricing' : 'account')}
            onNavigatePricing={() => setActiveTab('pricing')}
          />
        )}
      </main>

      {activeTab !== 'login' && <Footer onNavigateTab={setActiveTab} onComplaint={openComplaint} />}
    </div>
  );
}
