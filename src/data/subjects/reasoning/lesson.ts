import type { Lesson, Question } from '../../../types';

// Keep a formula in reading order even in plain-text RTL quiz, review and print views.
export const math = (expression: string) => `\u2066${expression}\u2069`;

type Exercise = Pick<Question, 'question' | 'type' | 'options' | 'correctAnswer' | 'explanation' | 'difficulty'> & { number: number };
export type Notes = {
  definitions: Record<string, string>;
  points: string[];
  example?: string;
  activity?: boolean;
  summary: string[];
  exercises: Exercise[];
};

export function choice(number: number, question: string, options: string[], correctAnswer: number, explanation: string): Exercise {
  return { number, question, type: 'mcq', options, correctAnswer, explanation, difficulty: 'medium' };
}
export function truth(number: number, question: string, correctAnswer: boolean, explanation: string): Exercise {
  return { number, question, type: 'true-false', correctAnswer, explanation, difficulty: 'easy' };
}
export function written(number: number, question: string, correctAnswer: string, explanation: string): Exercise {
  return { number, question, type: 'short-answer', correctAnswer, explanation, difficulty: 'hard' };
}

export function chapterLesson(notes: Notes, lesson: Omit<Lesson, 'summaryContent'>): Lesson {
  const { id: lessonId, subjectId, unitId } = lesson;
  const location = { lessonId, subjectId, unitId };
  const terms = Object.entries(notes.definitions);
  const summaryContent = [
    '## التعاريف',
    ...terms.map(([name, definition]) => `**${name}** — ${definition}`),
    notes.activity ? '## خطوات النشاط' : '## أهم النقاط',
    ...notes.points.map((point, i) => (notes.activity ? (i + 1) + '. ' : '• ') + point),
    ...(notes.example ? ['## مثال محلول', notes.example] : []),
    '## الخلاصة',
    ...notes.summary,
  ].join('\n');
  const questions: Question[] = notes.exercises.map(({ number, ...exercise }) => ({
    ...location, ...exercise, id: `${lessonId}-review-${number}`,
    question: `تمرين ${number} · ${exercise.question}`,
  }));
  questions.push(...lesson.questions);
  // Preserve the previous review's id even when new written exercises are present.
  questions.push({
    ...location, id: `${lessonId}-essay-review`, type: 'short-answer', difficulty: 'medium',
    question: `اشرح الفكرة الأساسية لدرس «${lesson.title}» واذكر أهم النقاط المرتبطة بها.`,
    correctAnswer: [lesson.concept, ...notes.summary].join('\n'), explanation: summaryContent,
  });
  return {
    ...lesson, summaryContent, questions,
    flashcards: [...lesson.flashcards, ...terms
      .filter(([term]) => !lesson.flashcards.some(card => card.question.includes(term)))
      .map(([term, answer]) => ({
        ...location, id: `${lessonId}-term-${term}`, question: `ما المقصود بمصطلح «${term}»؟`, answer, tag: 'التعاريف',
      }))],
  };
}
