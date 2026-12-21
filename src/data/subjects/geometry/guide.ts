import type { Lesson, Unit } from '../../../types';
import catalog from '../../saudiCurriculumVideos.json';
import { chapterLesson, choice, truth } from '../reasoning/lesson';

export type Guide = {
  key: string;
  title: string;
  code?: string;
  demo?: Lesson['demo'];
  videoTitle?: string;
  concept: string;
  definitions: Record<string, string>;
  points: string[];
  example: string;
  summary: string;
  tip: string;
  quiz: [prompt: string, options: string[], answer: number, explanation: string];
  check: [statement: string, value: boolean, explanation: string];
};

export type Practice = Record<string, Pick<Lesson, 'questions' | 'flashcards'>>;

export function guideLesson(unitId: string, order: number, guide: Guide, practice: Practice = {}): Lesson {
  const id = unitId + '-' + guide.key;
  const { title, concept, definitions, points, example } = guide;
  const lab = /^(معمل|استكشاف)/.test(title);
  const video = catalog.find(v => v.subject === 'الرياضيات 1-1' && v.lesson === (guide.videoTitle || title)
    && v.verified && v.videoUrl?.startsWith('https://www.youtube.com/watch?v='));
  return chapterLesson({
    definitions, points, example, activity: lab, summary: [guide.summary],
    exercises: [choice(1, ...guide.quiz), truth(2, ...guide.check)],
  }, {
    id, unitId, subjectId: 'math-1', order, title, concept, syllabusCode: guide.code, demo: guide.demo,
    duration: video?.duration || (lab ? '15 دقيقة' : '10 دقائق'),
    videoStatus: video ? 'verified' : 'unavailable', verified: !!video,
    videoUrl: video?.videoUrl, teacherName: video?.teacher,
    keyTakeaways: [guide.tip],
    ...(practice[id] ?? { flashcards: [], questions: [] }),
  });
}

export function geometryUnit(order: number, title: string, description: string, guides: Guide[], practice: Practice): Unit {
  const id = 'math-u' + order;
  return { id, subjectId: 'math-1', order, title, description,
    lessons: guides.map((guide, i) => guideLesson(id, i + 1, guide, practice)) };
}
