import React, { useState } from 'react';
import { Subject, SearchResultItem } from '../types';
import { UserAccount } from '../config/subscriptionConfig';
import { useAuth } from '../context/AuthContext';
import { Brand } from './Brand';
import { MessageSquareWarning, Search, Flame, ArrowUpLeft, LockKeyhole, User, X } from 'lucide-react';
interface NavbarProps {
  motionButton: React.ReactNode;
  onComplaint: () => void;
  activeTab: string;
  setActiveTab: (s: string) => void;
  subjects: Subject[];
  streakDays: number;
  user: UserAccount;
  onSelectSearchResult: (s: SearchResultItem) => void;
  canStudy: boolean;
  onOpenPricing: () => void;
  onOpenAccount: () => void;
  onOpenLogin: () => void;
}
export function Navbar(p: NavbarProps) {
  const { firebaseUser } = useAuth();
  const [search, setSearch] = useState('');
  const results = p.canStudy && search.trim()
    ? p.subjects
        .flatMap((s) =>
          s.units.flatMap((u) =>
            u.lessons
              .filter((l) =>
                [l.title, s.title].join(' ').includes(search.trim()),
              )
              .map((l) => ({
                id: l.id,
                type: 'lesson' as const,
                title: l.title,
                subtitle: s.title,
                subjectId: s.id,
                unitId: u.id,
                lessonId: l.id,
              })),
          ),
        )
        .slice(0, 7)
    : [];
  const links = [
    ['home', 'الرئيسية'],
    ['subjects', 'المواد'],
    ['question-bank', 'بنك الأسئلة'],
    ['quizzes', 'الاختبارات'],
    ['summaries', 'الملخصات'],
    ['mistakes', 'أخطائي'],
    ['progress', 'تقدمي'],
  ];
  return (
    <header className="site-header">
      <div className="nav-main">
        <button
          aria-label="إتقان الرئيسية"
          onClick={() => p.setActiveTab('home')}
        >
          <Brand />
        </button>
        <div className="nav-search">
          <Search size={17} />
          <input
            aria-label="البحث عن درس"
            value={p.canStudy ? search : ''}
            onClick={() => { if (!p.canStudy) p.onOpenPricing(); }}
            onChange={(e) => p.canStudy ? setSearch(e.target.value) : p.onOpenPricing()}
            placeholder="فكرة، درس، أو مادة..."
          />
          {p.canStudy && search && (
            <button aria-label="مسح البحث" onClick={() => setSearch('')}>
              <X size={15} />
            </button>
          )}
          {p.canStudy && search && (
            <div className="search-results">
              {results.length ? (
                results.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      p.onSelectSearchResult(r);
                      setSearch('');
                    }}
                  >
                    <strong>{r.title}</strong>
                    <small>{r.subtitle}</small>
                  </button>
                ))
              ) : (
                <p>لا توجد نتائج لهذا البحث.</p>
              )}
            </div>
          )}
        </div>
        <div className="nav-tools">
          {p.motionButton}
          <span
            className={`nav-streak ${p.streakDays ? 'is-active' : ''}`}
            title="يزيد بحل سؤال، مرة واحدة يومياً بتوقيت الرياض"
          >
            <Flame size={17} />
            {p.streakDays}
          </span>
          <button className="tutor-nav" type="button" aria-label="المعلم الذكي مقفل" disabled>
            <LockKeyhole size={16} />
            <span>المعلم الذكي مقفل</span>
          </button>
          <button
            className="nav-login"
            onClick={firebaseUser ? p.onOpenAccount : p.onOpenLogin}
          >
            <User size={15} />
            <span>
              {firebaseUser ? p.user.name.split(' ')[0] : 'تسجيل الدخول'}
            </span>
          </button>
        </div>
      </div>
      <div className="nav-bottom">
        <nav aria-label="التنقل الرئيسي">
          {links.map(([id, label]) => (
            <button
              aria-current={p.activeTab === id ? 'page' : undefined}
              className={p.activeTab === id ? 'active' : ''}
              key={id}
              onClick={() => p.setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        <button className="nav-complaint" onClick={p.onComplaint}>
          <MessageSquareWarning size={15} /> الشكاوى
        </button>
        <button className="nav-upgrade" onClick={p.onOpenPricing}>
          ارتقِ بتجربتك <ArrowUpLeft size={15} />
        </button>
      </div>
    </header>
  );
}
