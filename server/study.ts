import { ALL_GRADE_1_SUBJECTS, GRADE_1_SUBJECTS, TERM_2_SUBJECTS } from '../src/data/grade1Data';
import curriculumVideos from '../src/data/saudiCurriculumVideos.json';
import {
  currentStreak,
  recordStudy,
  EMPTY_STREAK,
  riyadhDay,
  validStudyAnswer,
} from '../src/utils/streak';
import { adminServices, adminConfigured, requestUser } from './admin';
import { accountEntitlement } from './entitlements';
import { hasStudyAccess } from '../src/config/subscriptionConfig';
const questions = new Map(
  ALL_GRADE_1_SUBJECTS.flatMap((s) =>
    s.units.flatMap((u) => u.lessons.flatMap((l) => l.questions)),
  ).map((q) => [q.id, q]),
);
export function installStudyRoutes(app: any) {
  app.get('/api/study/curriculum', async (req: any, res: any) => {
    res.set('Cache-Control', 'no-store');
    const user = await requestUser(req).catch(() => null);
    if (!user) return res.status(401).json({ error: 'سجّل الدخول للوصول إلى المواد.' });
    try {
      const entitlement = await accountEntitlement(user.uid);
      if (!hasStudyAccess(entitlement.status, entitlement.expiresAt))
        return res.status(403).json({ error: 'فعّل اشتراكًا أو تجربة مجانية للوصول إلى المواد.' });
      return res.json({ term1: GRADE_1_SUBJECTS, term2: TERM_2_SUBJECTS, videos: curriculumVideos });
    } catch {
      return res.status(503).json({ error: 'تعذّر تحميل المواد الآن. حاول مرة أخرى.' });
    }
  });
  app.get('/api/study/streak', async (req: any, res: any) => {
    if (!adminConfigured)
      return res
        .status(503)
        .json({
          error:
            'الحفظ السحابي يحتاج إعداد الخادم. يستمر حفظ نشاطك على هذا الجهاز.',
        });
    try {
      const user = await requestUser(req);
      const snap = await adminServices()
        .db.doc(`study_streaks/${user.uid}`)
        .get();
      res.json({
        streak: currentStreak(
          snap.exists ? (snap.data() as any) : EMPTY_STREAK,
        ),
        day: riyadhDay(),
        verified: true,
      });
    } catch {
      res.status(401).json({ error: 'أعد تسجيل الدخول للمزامنة.' });
    }
  });
  app.post('/api/study/answer', async (req: any, res: any) => {
    const q = questions.get(req.body?.questionId);
    if (!q || !validStudyAnswer(q, req.body?.answer))
      return res.status(400).json({ error: 'أرسل إجابة مكتملة لسؤال معروف.' });
    if (!adminConfigured)
      return res
        .status(503)
        .json({ error: 'الحفظ السحابي غير مهيأ؛ النشاط محفوظ محلياً.' });
    try {
      const user = await requestUser(req);
      const entitlement = await accountEntitlement(user.uid);
      if (!hasStudyAccess(entitlement.status, entitlement.expiresAt))
        return res.status(403).json({ error: 'فعّل اشتراكًا أو تجربة مجانية لمتابعة الدراسة.' });
      const ref = adminServices().db.doc(`study_streaks/${user.uid}`);
      const now = new Date();
      const result = await adminServices().db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        const old = snap.exists ? (snap.data() as any) : EMPTY_STREAK;
        const result = recordStudy(old, now);
        tx.set(ref, {
          ...result.streak,
          updatedAt: now.toISOString(),
          userId: user.uid,
        });
        return result;
      });
      res.json({ ...result, verified: true, day: riyadhDay(now) });
    } catch {
      res.status(401).json({ error: 'تعذرت مزامنة النشاط، أعد تسجيل الدخول.' });
    }
  });
}
