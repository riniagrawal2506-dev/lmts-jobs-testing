import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  BookOpen,
  Building2,
  Code2,
  Home,
  Moon,
  Search,
  Sun,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { CompanyProcess, DsaProblem, Job, NavTab, PrepTopic } from '../types';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  jobs: Job[];
  companies: CompanyProcess[];
  prepTopics: PrepTopic[];
  dsaProblems: DsaProblem[];
  onQuickJump: (tab: NavTab, itemId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
  jobs,
  companies,
  prepTopics,
  dsaProblems,
  onQuickJump,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { jobs: [], companies: [], prep: [], dsa: [] };
    return {
      jobs: jobs
        .filter(
          (j) =>
            j.title.toLowerCase().includes(q) ||
            j.company.toLowerCase().includes(q) ||
            j.skills.some((s) => s.toLowerCase().includes(q))
        )
        .slice(0, 4),
      companies: companies
        .filter((c) => c.name.toLowerCase().includes(q) || c.tier.toLowerCase().includes(q))
        .slice(0, 4),
      prep: prepTopics
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        )
        .slice(0, 4),
      dsa: dsaProblems
        .filter(
          (d) =>
            d.title.toLowerCase().includes(q) ||
            d.pattern.toLowerCase().includes(q) ||
            d.companies.some((c) => c.toLowerCase().includes(q))
        )
        .slice(0, 4),
    };
  }, [query, jobs, companies, prepTopics, dsaProblems]);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Overview', icon: <Home size={16} /> },
    { id: 'jobs', label: 'Job Portal', icon: <Briefcase size={16} /> },
    { id: 'prep', label: 'Preparation', icon: <BookOpen size={16} /> },
    { id: 'companies', label: 'Companies', icon: <Building2 size={16} /> },
    { id: 'dsa', label: 'DSA Sheet', icon: <Code2 size={16} /> },
  ];

  const handlePick = (tab: NavTab, id?: string) => {
    setSearchOpen(false);
    setQuery('');
    onQuickJump(tab, id);
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <button className="brand" onClick={() => onSelectTab('home')}>
            <span className="brand-icon">
              <Sparkles size={18} />
            </span>
            <span>CareerForge</span>
          </button>

          <nav className="nav-links" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              title="Search across jobs, prep notes, companies & DSA"
            >
              <Search size={15} />
              <span style={{ display: 'inline-block' }}>Search</span>
              <span className="kbd mono">Ctrl+K</span>
            </button>
            <button
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
          <div className="modal-panel" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div className="search-box" style={{ flex: 1 }}>
                <Search size={16} />
                <input
                  autoFocus
                  className="input"
                  placeholder="Search jobs, Google/TCS pattern, OS notes, Kadane, DP..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X size={16} />
              </button>
            </div>

            {!query.trim() ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem', padding: '12px 4px' }}>
                Try searching for <strong>"Atlassian"</strong>, <strong>"TCS NQT"</strong>,{' '}
                <strong>"Deadlock"</strong>, <strong>"Sliding Window"</strong>, or <strong>"Remote"</strong>.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {searchResults.jobs.length > 0 && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                      JOBS
                    </div>
                    {searchResults.jobs.map((j) => (
                      <button
                        key={j.id}
                        className="topic-item"
                        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => handlePick('jobs', j.id)}
                      >
                        <div>
                          <div style={{ fontWeight: 600 }}>{j.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {j.company} • {j.salary} • {j.workMode}
                          </div>
                        </div>
                        <ArrowRight size={15} />
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.companies.length > 0 && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                      COMPANIES HIRING PROCESS
                    </div>
                    {searchResults.companies.map((c) => (
                      <button
                        key={c.id}
                        className="topic-item"
                        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => handlePick('companies', c.id)}
                      >
                        <div>
                          <div style={{ fontWeight: 600 }}>{c.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {c.tier} • {c.ctcRange}
                          </div>
                        </div>
                        <ArrowRight size={15} />
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.prep.length > 0 && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                      PREPARATION NOTES
                    </div>
                    {searchResults.prep.map((p) => (
                      <button
                        key={p.id}
                        className="topic-item"
                        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => handlePick('prep', p.id)}
                      >
                        <div>
                          <div style={{ fontWeight: 600 }}>{p.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {p.category} • {p.readTime}
                          </div>
                        </div>
                        <ArrowRight size={15} />
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.dsa.length > 0 && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                      DSA SHEET PROBLEMS
                    </div>
                    {searchResults.dsa.map((d) => (
                      <button
                        key={d.id}
                        className="topic-item"
                        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => handlePick('dsa', d.id)}
                      >
                        <div>
                          <div style={{ fontWeight: 600 }}>{d.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {d.difficulty} • {d.pattern}
                          </div>
                        </div>
                        <ArrowRight size={15} />
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.jobs.length +
                  searchResults.companies.length +
                  searchResults.prep.length +
                  searchResults.dsa.length ===
                  0 && (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>
                    No matches found for "{query}".
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
