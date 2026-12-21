import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_1_SUBJECTS } from '../src/data/grade1Data';
import { answerLabel, isCorrectAnswer } from '../src/utils/answers';
import { validStudyAnswer } from '../src/utils/streak';

const math = GRADE_1_SUBJECTS.find(s => s.id === 'math-1')!;
const chapter = math.units[0];
const reviews = chapter.lessons.map(l => l.questions.filter(q => q.id.startsWith(l.id + '-review-')));

test('first-semester reasoning lessons preserve old progress keys and split logic from conditionals', () => {
  assert.equal(math.semester, 'الفصل الأول');
  assert.equal(chapter.id, 'math-u1');
  assert.deepEqual(chapter.lessons.map(l => l.id), ['l1', 'logic', 'l2', 'l4', 'l5', 'l3', 'l6', 'l7'].map(id => 'math-u1-' + id));
  assert.deepEqual(chapter.lessons.map(l => l.title), [
    'التبرير الاستقرائي والتخمين', 'المنطق', 'العبارات الشرطية', 'التبرير الاستنتاجي',
    'المسلمات والبراهين الحرة', 'البرهان الجبري', 'إثبات علاقات بين القطع المستقيمة', 'إثبات علاقات بين الزوايا',
  ]);
  chapter.lessons.forEach((l, i) => {
    assert.equal(l.order, i + 1);
    assert.match(l.summaryContent, /## التعاريف.+## أهم النقاط.+## الخلاصة/s);
    assert(l.flashcards.length && l.flashcards.every(c => c.lessonId === l.id && c.answer));
    assert(l.questions.some(q => q.id === l.id + '-essay-review'));
  });
  assert.equal(math.questionsCount, math.units.flatMap(u => u.lessons.flatMap(l => l.questions)).length);
});

test('all 124 exercises have model answers, complete choices, and unique numbers within each lesson', () => {
  assert.deepEqual(reviews.map(group => group.length), [17, 17, 15, 15, 15, 15, 15, 15]);
  for (const group of reviews) {
    assert.equal(new Set(group.map(q => q.id)).size, group.length);
    for (const q of group) {
      assert(q.explanation.trim() && answerLabel(q).trim());
      if (q.type === 'short-answer') continue;
      assert(validStudyAnswer(q, q.correctAnswer));
      if (q.type === 'mcq') {
        assert.equal(q.options!.length, new Set(q.options).size);
        assert.equal(q.options!.filter((_, i) => isCorrectAnswer(q, i)).length, 1);
      }
    }
  }
});

test('pattern solutions, logic truth values, and the two separate conditional exercises', () => {
  assert.deepEqual(reviews[0].slice(0, 8).map(q => answerLabel(q).replace(/[\u2066\u2069]/g, '')),
    ['24', '126', '10', '18', '24', '22222', '25', '1/16']);
  assert.deepEqual(reviews[0].slice(-4).map(q => q.correctAnswer), [false, false, true, false]);
  assert.deepEqual(reviews[1].slice(0, 12).map(q => q.correctAnswer),
    [true, false, true, false, true, false, true, false, false, true, false, true]);
  assert.match(answerLabel(reviews[2][6]), /3x − 4 = 11.+x = 5/);
  assert.match(answerLabel(reviews[2][7]), /متقابلتان بالرأس.+متطابقتان/);
  assert.equal(reviews[7][11].correctAnswer.split('\n').length, 5);
  assert.deepEqual(reviews[7].slice(-3).map(q => q.correctAnswer), [true, false, true]);
});
