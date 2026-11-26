import { Subject } from '../types';
import { MATH_SUBJECT } from './subjects/mathSubject';
import { CHEM_SUBJECT } from './subjects/chemSubject';
import { PHYS_SUBJECT } from './subjects/physSubject';
import { BIO_SUBJECT } from './subjects/bioSubject';
import { ENG_SUBJECT } from './subjects/engSubject';
import { TECH_SUBJECT } from './subjects/techSubject';
import { KAFAYAT_SUBJECT } from './subjects/kafayatSubject';
import { TAFSIR_SUBJECT } from './subjects/tafsirSubject';
import { CRITICAL_SUBJECT } from './subjects/criticalSubject';
import { PE_SUBJECT } from './subjects/peSubject';

// Compute dynamic counts accurately for every subject
function enrichSubject(sub: Subject): Subject {
  const unitsCount = sub.units.length;
  let lessonsCount = 0;
  let questionsCount = 0;

  const idCounts = new Map<string, number>();
  sub.units.forEach(u => u.lessons.forEach(l => l.questions.forEach(q => idCounts.set(q.id, (idCounts.get(q.id) || 0) + 1))));
  sub.units.forEach(u => {
    lessonsCount += u.lessons.length;
    u.lessons.forEach(l => {
      l.questions = (l.questions || []).map(q => ({ ...q, id: (idCounts.get(q.id) || 0) > 1 ? `${l.id}::${q.id}` : q.id, subjectId: sub.id, unitId: u.id, lessonId: l.id }));
      if (!l.questions.some(q => q.type === 'short-answer')) l.questions.push({
        id: `${l.id}-essay-review`, subjectId: sub.id, unitId: u.id, lessonId: l.id,
        type: 'short-answer', difficulty: 'medium', question: `اشرح الفكرة الأساسية لدرس «${l.title}» واذكر أهم النقاط المرتبطة بها.`,
        correctAnswer: [l.concept, ...(l.keyTakeaways || [])].join('\n'), explanation: l.summaryContent
      });
      questionsCount += l.questions.length;
    });
  });

  return {
    ...sub,
    unitsCount,
    lessonsCount,
    questionsCount
  };
}

// 9 Official Semester 1 Subjects (الفصل الدراسي الأول - مسارات 1448هـ)
export const GRADE_1_SUBJECTS: Subject[] = [
  enrichSubject(MATH_SUBJECT),
  enrichSubject(CHEM_SUBJECT),
  enrichSubject(BIO_SUBJECT),
  enrichSubject(ENG_SUBJECT),
  enrichSubject(TECH_SUBJECT),
  enrichSubject(KAFAYAT_SUBJECT),
  enrichSubject(TAFSIR_SUBJECT),
  enrichSubject(CRITICAL_SUBJECT),
  enrichSubject(PE_SUBJECT),
];

// Semester 2 Subjects (الفصل الدراسي الثاني - مسارات أول ثانوي)
export const TERM_2_SUBJECTS: Subject[] = [
  enrichSubject(PHYS_SUBJECT)
];

// All Grade 1 Subjects across terms
export const ALL_GRADE_1_SUBJECTS: Subject[] = [
  ...GRADE_1_SUBJECTS,
  ...TERM_2_SUBJECTS
];

export const INITIAL_STUDENT_PROGRESS = {completedLessonIds:[],inProgressLessonIds:[],wrongAnswersMap:{},bookmarkedQuestionIds:[],bookmarkedLessonIds:[],bookmarkedSummaryIds:[],masteredFlashcardIds:[],quizAttempts:[],streakDays:0,lastActiveDate:''};
