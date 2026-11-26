import { useState, useEffect, useRef, useCallback } from 'react';
import {
  currentStreak,
  recordStudy,
  EMPTY_STREAK,
  StudyStreak,
  validStudyAnswer,
} from '../utils/streak';
import { auth } from '../lib/firebase';
import { Question } from '../types';
const read = (key: string): StudyStreak => {
  try {
    return currentStreak(
      JSON.parse(localStorage.getItem(key) || 'null') || EMPTY_STREAK,
    );
  } catch {
    return EMPTY_STREAK;
  }
};
export function useStudyStreak(uid: string) {
  const key = `itqan_streak_v2:${uid}`;
  const [streak, setStreak] = useState<StudyStreak>(() => read(key));
  const ref = useRef(streak);
  const [notice, setNotice] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const owner = useRef(uid);
  owner.current = uid;
  const commit = useCallback(
    (value: StudyStreak) => {
      ref.current = value;
      setStreak(value);
      localStorage.setItem(key, JSON.stringify(value));
    },
    [key],
  );
  useEffect(() => {
    commit(read(key));
    setVerified(false);
    if (!auth.currentUser) return;
    let live = true;
    auth.currentUser
      .getIdToken()
      .then((token) =>
        fetch('/api/study/streak', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      )
      .then(async (r) => {
        if (r.ok && live) {
          const d = await r.json();
          commit(d.streak);
          setVerified(true);
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [uid, commit]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const check = () => {
      const current = currentStreak(ref.current);
      if (current.count !== ref.current.count) commit(current);
      const now = Date.now();
      const offset = 3 * 3600000;
      const remaining = 86400000 - ((now + offset) % 86400000);
      timer = setTimeout(check, remaining + 100);
    };
    check();
    const focus = () => {
      const current = currentStreak(ref.current);
      if (current.count !== ref.current.count) commit(current);
    };
    window.addEventListener('focus', focus);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('focus', focus);
    };
  }, [commit]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 7000);
    return () => clearTimeout(t);
  }, [notice]);
  const recordAttempt = useCallback(
    async (q: Question, answer: any) => {
      if (!validStudyAnswer(q, answer)) return;
      const result = recordStudy(ref.current);
      commit(result.streak);
      if (result.increased)
        setNotice(
          `ستريكك الآن ${result.streak.count} ${result.streak.count === 1 ? 'يوم' : 'أيام'}. أنجزت حل اليوم؛ نلتقي غداً!`,
        );
      const user = auth.currentUser;
      if (!user) return;
      const requestOwner = uid;
      try {
        const token = await user.getIdToken();
        const r = await fetch('/api/study/answer', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ questionId: q.id, answer }),
        });
        if (r.ok && owner.current === requestOwner) {
          const d = await r.json();
          commit(d.streak);
          setVerified(true);
        }
      } catch {
        setVerified(false);
      }
    },
    [uid, commit],
  );
  return {
    streak: currentStreak(streak),
    recordAttempt,
    notice,
    dismiss: () => setNotice(null),
    verified,
  };
}
