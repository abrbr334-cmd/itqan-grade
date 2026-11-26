import assert from 'node:assert/strict';
import {
  recordStudy,
  currentStreak,
  EMPTY_STREAK,
  riyadhDay,
  validStudyAnswer,
} from './src/utils/streak';
import { ALL_GRADE_1_SUBJECTS } from './src/data/grade1Data';
const d = (s: string) => new Date(s);
assert.equal(riyadhDay(d('2026-11-03T20:59:59Z')), '2026-11-03');
assert.equal(riyadhDay(d('2026-11-03T21:00:00Z')), '2026-11-04');
const first = recordStudy(EMPTY_STREAK, d('2026-11-03T20:50:00Z'));
assert.equal(first.streak.count, 1);
assert(first.increased);
const same = recordStudy(first.streak, d('2026-11-03T20:59:59Z'));
assert.equal(same.streak.count, 1);
assert(!same.increased);
const next = recordStudy(same.streak, d('2026-11-03T21:00:00Z'));
assert.equal(next.streak.count, 2);
assert(next.increased);
assert.equal(currentStreak(next.streak, d('2026-11-04T21:00:00Z')).count, 2);
assert.equal(currentStreak(next.streak, d('2026-11-05T21:00:00Z')).count, 0);
assert.equal(
  recordStudy(next.streak, d('2026-11-05T21:00:00Z')).streak.count,
  1,
);
let state = EMPTY_STREAK;
for (let i = 0; i < 100; i++)
  state = recordStudy(state, d('2026-11-03T08:00:00Z')).streak;
assert.equal(state.count, 1);
const q = ALL_GRADE_1_SUBJECTS[0].units[0].lessons[0].questions.find(
  (q) => q.type === 'mcq',
)!;
assert(validStudyAnswer(q, 0));
assert(!validStudyAnswer(q, -1));
assert(!validStudyAnswer(q, 999));
assert(!validStudyAnswer(q, undefined));
assert(!validStudyAnswer({ ...q, type: 'short-answer' }, 'صحيح'));
console.log(
  'PASS Riyadh midnight, daily deduplication, missed day reset, restart, 100 submissions, valid answer checks',
);
