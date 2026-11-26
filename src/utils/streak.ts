export interface StudyStreak {
  count: number;
  lastStudyDay: string | null;
  best: number;
}
export const EMPTY_STREAK: StudyStreak = {
  count: 0,
  lastStudyDay: null,
  best: 0,
};
export function riyadhDay(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Riyadh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}
export function dayGap(earlier: string, later: string): number {
  return Math.round(
    (Date.parse(later + 'T00:00:00Z') - Date.parse(earlier + 'T00:00:00Z')) /
      86400000,
  );
}
export function currentStreak(
  streak: StudyStreak,
  date = new Date(),
): StudyStreak {
  if (!streak?.lastStudyDay)
    return { ...EMPTY_STREAK, best: streak?.best || 0 };
  const gap = dayGap(streak.lastStudyDay, riyadhDay(date));
  return gap > 1 || gap < 0 ? { ...streak, count: 0 } : streak;
}
export function recordStudy(
  streak: StudyStreak = EMPTY_STREAK,
  date = new Date(),
): { streak: StudyStreak; increased: boolean } {
  const today = riyadhDay(date);
  if (streak.lastStudyDay === today) return { streak, increased: false };
  const count =
    streak.lastStudyDay && dayGap(streak.lastStudyDay, today) === 1
      ? streak.count + 1
      : 1;
  return {
    streak: {
      count,
      lastStudyDay: today,
      best: Math.max(count, streak.best || 0),
    },
    increased: true,
  };
}
export function validStudyAnswer(q: any, answer: any): boolean {
  if (q.type === 'mcq')
    return (
      Number.isInteger(answer) &&
      answer >= 0 &&
      answer < (q.options?.length || 0)
    );
  if (q.type === 'true-false') return typeof answer === 'boolean';
  if (q.type === 'fill-blank')
    return (
      typeof answer === 'string' &&
      answer.trim().length > 0 &&
      answer.length <= 2000
    );
  if (q.type === 'matching')
    return (
      answer &&
      q.matchingPairs?.every((p: any) =>
        q.matchingPairs.some((x: any) => x.right === answer[p.id]),
      )
    );
  if (q.type === 'ordering')
    return (
      Array.isArray(answer) &&
      answer.length === q.orderingItems?.length &&
      new Set(answer).size === answer.length &&
      answer.every((x: string) => q.orderingItems.includes(x))
    );
  return false;
}
