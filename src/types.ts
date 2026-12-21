export type QuestionType = 'mcq' | 'true-false' | 'fill-blank' | 'matching' | 'ordering' | 'short-answer';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Semester = 'الفصل الأول' | 'الفصل الثاني' | 'الفصل الثالث';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface Question {
  id: string;
  subjectId: string;
  unitId: string;
  lessonId: string;
  question: string;
  type: QuestionType;
  options?: string[]; // For MCQ
  correctAnswerIndex?: number;
  correctAnswer: any; // index (number), boolean, string, or ordered array / matching record
  matchingPairs?: MatchingPair[]; // For Matching
  orderingItems?: string[]; // For Ordering
  explanation: string;
  difficulty: Difficulty;
  tags?: string[];
}

export interface Flashcard {
  id: string;
  subjectId: string;
  unitId: string;
  lessonId: string;
  question: string;
  answer: string;
  tag?: string;
  mastered?: boolean;
}

export interface LessonFormula {
  name: string;
  formula: string;
  explanation: string;
}

export interface LessonExample {
  question: string;
  answer: string;
  explanation: string;
}

export interface Lesson {
  syllabusCode?: string;
  demo?: 'transversal' | 'triangle-range';
  id: string;
  subjectId: string;
  unitId: string;
  title: string;
  titleEn?: string;
  order: number;
  duration: string;
  status?: 'not-started' | 'in-progress' | 'completed';
  concept: string;
  summaryContent: string;
  learningObjectives?: string[];
  keyTakeaways: string[];
  formulas?: LessonFormula[];
  keyToMemorize?: string[];
  examNotes?: string[];
  examples?: LessonExample[];
  flashcards: Flashcard[];
  questions: Question[];
  videoUrl?: string;
  teacherName?: string;
  channelName?: string;
  videoStatus?: 'verified' | 'unavailable';
  verified?: boolean;
  summary?: string;
  quiz?: any;
}

export interface Unit {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  description?: string;
  lessons: Lesson[];
}

export interface Subject {
  id: string;
  title: string;
  iconName: string;
  semester: Semester;
  unitsCount: number;
  lessonsCount: number;
  questionsCount: number;
  description: string;
  color?: string;
  units: Unit[];
}

export interface WrongAnswerItem {
  questionId: string;
  subjectId: string;
  unitId: string;
  lessonId: string;
  wrongCount: number;
  masteredCount: number;
  lastAttemptDate: string;
  userLastAnswer?: any;
}

export interface QuizAttempt {
  id: string;
  title: string;
  subjectId?: string;
  unitId?: string;
  lessonId?: string;
  type: 'lesson' | 'unit' | 'subject' | 'comprehensive' | 'custom' | 'mistakes' | 'challenge';
  score: number;
  total: number;
  percentage: number;
  timeTakenSeconds: number;
  date: string;
  breakdownByLesson?: Record<string, { total: number; correct: number; percentage: number; lessonTitle: string }>;
  userAnswers: Record<string, any>;
}

export interface StudentProgress {
  streak?: import('./utils/streak').StudyStreak;
  totalQuestionsSolved?: number;
  totalCorrectAnswers?: number;
  completedLessonIds: string[];
  inProgressLessonIds: string[];
  wrongAnswersMap: Record<string, WrongAnswerItem>;
  bookmarkedQuestionIds: string[];
  bookmarkedLessonIds: string[];
  bookmarkedSummaryIds: string[];
  masteredFlashcardIds: string[];
  quizAttempts: QuizAttempt[];
  streakDays: number;
  lastActiveDate: string;
  lastOpenedLesson?: {
    subjectId: string;
    unitId: string;
    lessonId: string;
    timestamp: string;
  };
}

export interface SearchResultItem {
  id: string;
  type: 'subject' | 'unit' | 'lesson';
  title: string;
  subtitle: string;
  subjectId: string;
  unitId?: string;
  lessonId?: string;
}

export interface AiSummaryRequest {
  text: string;
  format?: 'bullet_points' | 'full_summary' | 'flashcards' | 'quiz';
  targetLength?: 'short' | 'medium' | 'detailed';
}

export interface AiSummaryResponse {
  summary: string;
  keyPoints: string[];
  terms: { term: string; definition: string }[];
  generatedFlashcards?: Flashcard[];
  generatedQuiz?: Question[];
}

// Compatibility types for legacy components
export type CategoryId = string;

export interface Category {
  id: string;
  name: string;
  icon?: string;
  iconName?: string;
  color?: string;
  count?: number;
  [key: string]: any;
}

export interface SummaryItem {
  id: string;
  courseId?: string;
  lessonId?: string;
  courseTitle?: string;
  lessonTitle?: string;
  content?: string;
  keyPoints?: string[];
  keyTerms?: any[];
  dateAdded?: string;
  title?: string;
  [key: string]: any;
}

export interface UserNote {
  id?: string;
  createdAt?: string;
  courseId: string;
  courseTitle: string;
  lessonId: string;
  lessonTitle: string;
  content: string;
}

export interface Course {
  id: string;
  title: string;
  categoryName?: string;
  subtitle?: string;
  lessons: Array<any>;
  [key: string]: any;
}

export interface WrongAnswerRecord {
  id: string;
  questionId: string;
  subjectId: string;
  lessonId: string;
  wrongCount: number;
}

export interface QuizQuestion extends Question {}
export interface UserProgress extends StudentProgress { notes?: UserNote[]; }

export interface CurriculumVideo {
  subject: string;
  lesson: string;
  videoUrl: string;
  teacher: string;
  duration: string;
  description: string;
}

