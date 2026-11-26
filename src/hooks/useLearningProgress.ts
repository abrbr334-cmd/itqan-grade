import { useState, useEffect, useRef, useCallback } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { StudentProgress } from '../types';
export const emptyProgress = (): StudentProgress =>
  ({
    completedLessonIds: [],
    inProgressLessonIds: [],
    wrongAnswersMap: {},
    bookmarkedQuestionIds: [],
    bookmarkedLessonIds: [],
    bookmarkedSummaryIds: [],
    masteredFlashcardIds: [],
    quizAttempts: [],
    streakDays: 0,
    streak: undefined,
    lastActiveDate: '',
    totalQuestionsSolved: 0,
    totalCorrectAnswers: 0,
  }) as StudentProgress;
function read(uid: string): StudentProgress {
  try {
    const saved = JSON.parse(
      localStorage.getItem(`itqan_progress_v2:${uid}`) || 'null',
    );
    return saved
      ? { ...emptyProgress(), ...saved, streakDays: 0 }
      : emptyProgress();
  } catch {
    return emptyProgress();
  }
}
export function useLearningProgress(uid: string) {
  const [state, setState] = useState(() => ({ uid, progress: read(uid) }));
  const current = state.uid === uid ? state.progress : read(uid);
  const touched = useRef(false);
  useEffect(() => {
    touched.current = false;
    setState({ uid, progress: read(uid) });
    if (uid === 'guest') return;
    let live = true;
    getDoc(doc(db, 'user_progress', uid))
      .then((s) => {
        if (live && s.exists() && !touched.current) {
          const d = s.data();
          setState({
            uid,
            progress: {
              ...emptyProgress(),
              ...d,
              streakDays: 0,
            } as StudentProgress,
          });
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [uid]);
  const setProgress = useCallback(
    (update: StudentProgress | ((p: StudentProgress) => StudentProgress)) => {
      touched.current = true;
      setState((prev) => {
        const base = prev.uid === uid ? prev.progress : read(uid);
        return {
          uid,
          progress: typeof update === 'function' ? update(base) : update,
        };
      });
    },
    [uid],
  );
  useEffect(() => {
    if (state.uid !== uid) return;
    localStorage.setItem(
      `itqan_progress_v2:${uid}`,
      JSON.stringify(state.progress),
    );
    if (uid === 'guest' || !touched.current) return;
    const t = setTimeout(() => {
      const { streak, streakDays, ...data } = state.progress;
      setDoc(
        doc(db, 'user_progress', uid),
        JSON.parse(
          JSON.stringify({
            ...data,
            userId: uid,
            updatedAt: new Date().toISOString(),
          }),
        ),
        { merge: true },
      ).catch(() => {});
    }, 800);
    return () => clearTimeout(t);
  }, [state, uid]);
  return [current, setProgress] as const;
}
