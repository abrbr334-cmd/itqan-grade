import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_1_SUBJECTS } from '../src/data/grade1Data';
import { answerLabel, isCorrectAnswer } from '../src/utils/answers';
import { validStudyAnswer } from '../src/utils/streak';

const math = GRADE_1_SUBJECTS.find(s => s.id === 'math-1')!;
const chapter = math.units[0];
const core = chapter.lessons.filter(l => l.syllabusCode);
const reviews = core.map(l => l.questions.filter(q => q.id.startsWith(l.id + '-review-')));

test('first-semester reasoning lessons preserve old progress keys and split logic from conditionals', () => {
  assert.equal(math.semester, 'الفصل الأول');
  assert.deepEqual(chapter.lessons.map(l => l.syllabusCode ?? l.id), [
    'math-u1-prep', '1-1', '1-2', '1-3', 'math-u1-biconditional', '1-4', '1-5', '1-6', '1-7', '1-8',
  ]);
  assert.equal(chapter.id, 'math-u1');
  assert.deepEqual(core.map(l => l.id), ['l1', 'logic', 'l2', 'l4', 'l5', 'l3', 'l6', 'l7'].map(id => 'math-u1-' + id));
  assert.deepEqual(core.map(l => l.title), [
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

test('the four chapters follow the syllabus, including preparation, extensions and labs', () => {
  assert.deepEqual(math.units.map(u => u.lessons.length), [10, 9, 9, 9]);
  assert.deepEqual(math.units[1].lessons.map(l => l.syllabusCode ?? l.id), [
    'math-u2-prep', '2-1', 'math-u2-explore', '2-2', '2-3', '2-4', '2-5', 'math-u2-perpendicular-bisector', '2-6',
  ]);
  assert.deepEqual(math.units[2].lessons.map(l => l.id), [
    'classify', 'angles-lab', 'l0', 'correspondence', 'l1', 'asa', 'right-lab', 'l2', 'coordinates',
  ].map(id => 'math-u3-' + id));
  assert.deepEqual(math.units[3].lessons.map(l => l.id), [
    'bisect-lab', 'centers', 'median-lab', 'l1', 'compare', 'indirect', 'graph-lab', 'l2', 'hinge',
  ].map(id => 'math-u4-' + id));
  const all = math.units.flatMap(u => u.lessons);
  assert.equal(new Set(all.map(l => l.id)).size, 37);
  assert.equal(all.filter(l => l.summaryContent.includes('## خطوات النشاط')).length, 6);
  for (const u of math.units) u.lessons.forEach((l, i) => {
    assert.equal(l.unitId, u.id);
    assert.equal(l.order, i + 1);
    assert.match(l.summaryContent, /## التعاريف.+## (أهم النقاط|خطوات النشاط).+## مثال محلول.+## الخلاصة/s);
    assert(l.flashcards.length && l.flashcards.every(c => c.lessonId === l.id && c.answer));
    assert(l.questions.some(q => q.type === 'short-answer'));
    assert(l.questions.some(q => q.type === 'mcq'));
    for (const q of l.questions) {
      assert(q.explanation && answerLabel(q));
      if (q.type === 'mcq') assert(validStudyAnswer(q, q.correctAnswer));
    }
  });
});
