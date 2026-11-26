import React, { useState } from 'react';
import { Subject, SearchResultItem } from '../types';
import { UserAccount } from '../config/subscriptionConfig';
import { useAuth } from '../context/AuthContext';
import { Brand } from './Brand';
import { Search, Flame, ArrowUpLeft, Sparkles, User, X } from 'lucide-react';
interface NavbarProps {
  activeTab: string;
  setActiveTab: (s: string) => void;
  subjects: Subject[];
  streakDays: number;
  user: UserAccount;
  onSelectSearchResult: (s: SearchResultItem) => void;
  onOpenAiTutor?: () => void;
  onOpenPricing: () => void;
  onOpenAccount: () => void;
  onOpenLogin: () => void;
}
export function Navbar(p: NavbarProps) {
  const { firebaseUser } = useAuth();
  const [search, setSearch] = useState('');
  const results = search.trim()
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
  const openSearchResult = (result: SearchResultItem) => {
    p.onSelectSearchResult(result);
    setSearch('');
  };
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setSearch('');
              if (event.key === 'Enter' && results[0]) {
                openSearchResult(results[0]);
              }
            }}
            placeholder="فكرة، درس، أو مادة..."
          />
          {search.trim() && (
            <button aria-label="مسح البحث" onClick={() => setSearch('')}>
              <X size={15} />
            </button>
          )}
          {search.trim() && (
            <div className="search-results">
              {results.length ? (
                results.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => openSearchResult(r)}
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
          <span
            className={`nav-streak ${p.streakDays ? 'is-active' : ''}`}
            title="يزيد بحل سؤال، مرة واحدة يومياً بتوقيت الرياض"
          >
            <Flame size={17} />
            {p.streakDays}
          </span>
          <button className="tutor-nav" aria-label="المعلم الذكي" onClick={p.onOpenAiTutor}>
            <Sparkles size={16} />
            <span>المعلم الذكي</span>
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
        <button className="nav-upgrade" onClick={p.onOpenPricing}>
          ارتقِ بتجربتك <ArrowUpLeft size={15} />
        </button>
      </div>
    </header>
  );
}
