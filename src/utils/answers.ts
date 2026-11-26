import { Question } from '../types';
export const normalize = (value: unknown) => String(value ?? '').trim().toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/[\u064B-\u065F]/g, '').replace(/\s+/g, ' ');
export function isCorrectAnswer(q: Question, answer: any): boolean {
  if (answer === undefined || answer === null || answer === '') return false;
  if (q.type === 'matching') return Object.keys(q.correctAnswer).every(k => answer[k] === q.correctAnswer[k]);
  if (q.type === 'ordering') return JSON.stringify(answer) === JSON.stringify(q.correctAnswer);
  if (q.type === 'fill-blank' || q.type === 'short-answer') return normalize(answer) === normalize(q.correctAnswer);
  return answer === q.correctAnswer;
}
export function answerLabel(q: Question, answer = q.correctAnswer): string {
  if (answer === undefined || answer === null) return 'لم تُجب';
  if (typeof answer === 'boolean') return answer ? 'صواب' : 'خطأ';
  if (q.options && typeof answer === 'number') return q.options[answer];
  if (Array.isArray(answer)) return answer.join(' ← ');
  if (typeof answer === 'object') return Object.values(answer).join('، ');
  return String(answer);
}
