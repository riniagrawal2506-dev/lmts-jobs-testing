import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  FileText,
  Search,
  Star,
  X,
} from 'lucide-react';
import { DsaProblem, DsaTopicGroup } from '../types';

interface DsaSheetProps {
  topics: DsaTopicGroup[];
  solvedIds: string[];
  onToggleSolved: (problemId: string) => void;
  starredIds: string[];
  onToggleStarred: (problemId: string) => void;
  personalNotes: Record<string, string>;
  onSaveNote: (problemId: string, note: string) => void;
  initialProblemId?: string | null;
}

export const DsaSheet: React.FC<DsaSheetProps> = ({
  topics,
  solvedIds,
  onToggleSolved,
  starredIds,
  onToggleStarred,
  personalNotes,
  onSaveNote,
  initialProblemId,
}) => {
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    topics.forEach((t, idx) => {
      init[t.id] = idx < 2;
    });
    return init;
  });

  const [activeProblem, setActiveProblem] = useState<DsaProblem | null>(null);
  const [codeLang, setCodeLang] = useState<'python' | 'cpp' | 'javascript'>('python');
  const [copied, setCopied] = useState(false);

  const allProblems = useMemo(() => topics.flatMap((t) => t.problems), [topics]);

  useEffect(() => {
    if (initialProblemId) {
      const found = allProblems.find((p) => p.id === initialProblemId);
      if (found) {
        setActiveProblem(found);
        setExpandedTopics((prev) => ({ ...prev, [found.topicId]: true }));
      }
    }
  }, [initialProblemId, allProblems]);

  const progress = useMemo(() => {
    const countBy = (diff?: 'Easy' | 'Medium' | 'Hard') => {
      const subset = diff ? allProblems.filter((p) => p.difficulty === diff) : allProblems;
      const done = subset.filter((p) => solvedIds.includes(p.id)).length;
      return { total: subset.length, done };
    };
    return {
      overall: countBy(),
      easy: countBy('Easy'),
      medium: countBy('Medium'),
      hard: countBy('Hard'),
    };
  }, [allProblems, solvedIds]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topics
      .map((topic) => {
        const filteredProblems = topic.problems.filter((p) => {
          if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
          if (statusFilter === 'Solved' && !solvedIds.includes(p.id)) return false;
          if (statusFilter === 'Unsolved' && solvedIds.includes(p.id)) return false;
          if (statusFilter === 'Revision' && !starredIds.includes(p.id)) return false;
          if (
            q &&
            !p.title.toLowerCase().includes(q) &&
            !p.pattern.toLowerCase().includes(q) &&
            !p.companies.some((c) => c.toLowerCase().includes(q))
          ) {
            return false;
          }
          return true;
        });
        return { ...topic, problems: filteredProblems };
      })
      .filter((t) => t.problems.length > 0);
  }, [topics, search, diffFilter, statusFilter, solvedIds, starredIds]);

  const toggleTopic = (id: string) => {
    setExpandedTopics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllExpanded = (val: boolean) => {
    const next: Record<string, boolean> = {};
    topics.forEach((t) => {
      next[t.id] = val;
    });
    setExpandedTopics(next);
  };

  const handleCopyCode = () => {
    if (!activeProblem) return;
    navigator.clipboard?.writeText(activeProblem.code[codeLang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const overallPct = progress.overall.total
    ? Math.round((progress.overall.done / progress.overall.total) * 100)
    : 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dedicated DSA Mastery Sheet</h1>
          <p className="page-subtitle">
            Topic-wise curated coding sheet with pattern tags, intuition walkthroughs, Python/C++/JS solutions & personal notes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setAllExpanded(true)}>
            Expand All
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setAllExpanded(false)}>
            Collapse All
          </button>
        </div>
      </div>

      {/* Progress Dashboard */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            <span>OVERALL PROGRESS</span>
            <span style={{ color: 'var(--primary-text)' }}>{overallPct}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, margin: '6px 0 10px' }}>
            {progress.overall.done} / {progress.overall.total} Solved
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>

        {[
          { label: 'EASY', stat: progress.easy, color: 'var(--emerald)' },
          { label: 'MEDIUM', stat: progress.medium, color: 'var(--amber)' },
          { label: 'HARD', stat: progress.hard, color: 'var(--rose)' },
        ].map((item) => {
          const pct = item.stat.total ? Math.round((item.stat.done / item.stat.total) * 100) : 0;
          return (
            <div key={item.label} className="card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                <span>{item.label}</span>
                <span style={{ color: item.color }}>{pct}%</span>
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, margin: '6px 0 10px' }}>
                {item.stat.done} / {item.stat.total}
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%`, background: item.color }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters Toolbar */}
      <div
        className="card"
        style={{
          padding: 14,
          marginBottom: 20,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div className="search-box" style={{ maxWidth: 360 }}>
          <Search size={16} />
          <input
            className="input"
            placeholder="Search problem, pattern (Kadane, BFS), or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div className="pill-tabs">
            {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
              <button
                key={d}
                className={`pill-tab ${diffFilter === d ? 'active' : ''}`}
                onClick={() => setDiffFilter(d)}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="pill-tabs">
            {['All', 'Unsolved', 'Solved', 'Revision'].map((s) => (
              <button
                key={s}
                className={`pill-tab ${statusFilter === s ? 'active' : ''}`}
                onClick={() => setStatusFilter(s)}
              >
                {s === 'Revision' ? `★ Revision (${starredIds.length})` : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topic-wise Accordions */}
      {filteredTopics.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
          No DSA problems match your active filters.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredTopics.map((topic) => {
            const isOpen = !!expandedTopics[topic.id] || search.trim().length > 0;
            const originalTopic = topics.find((t) => t.id === topic.id)!;
            const topicDone = originalTopic.problems.filter((p) => solvedIds.includes(p.id)).length;
            const topicTotal = originalTopic.problems.length;
            const topicPct = Math.round((topicDone / topicTotal) * 100);

            return (
              <div key={topic.id} className="card" style={{ overflow: 'hidden' }}>
                <button
                  onClick={() => toggleTopic(topic.id)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 14,
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{topic.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {topic.description}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span className="badge badge-neutral">
                      {topicDone} / {topicTotal}
                    </span>
                    <div style={{ width: 90 }}>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${topicPct}%` }} />
                      </div>
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="table-wrap" style={{ border: 'none', borderTop: '1px solid var(--border)', borderRadius: 0 }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th style={{ width: 52 }}>Done</th>
                          <th>Problem</th>
                          <th>Pattern</th>
                          <th>Difficulty</th>
                          <th>Companies</th>
                          <th>Complexity</th>
                          <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topic.problems.map((prob) => {
                          const isSolved = solvedIds.includes(prob.id);
                          const isStarred = starredIds.includes(prob.id);
                          const hasNote = Boolean(personalNotes[prob.id]?.trim());

                          return (
                            <tr key={prob.id}>
                              <td>
                                <button
                                  className={`dsa-check ${isSolved ? 'checked' : ''}`}
                                  onClick={() => onToggleSolved(prob.id)}
                                  aria-label={`Mark ${prob.title} solved`}
                                >
                                  {isSolved && <Check size={13} strokeWidth={3} />}
                                </button>
                              </td>
                              <td>
                                <button
                                  onClick={() => setActiveProblem(prob)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: 0,
                                    color: 'var(--text)',
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    textDecoration: isSolved ? 'line-through' : 'none',
                                    opacity: isSolved ? 0.75 : 1,
                                  }}
                                >
                                  {prob.title}
                                </button>
                              </td>
                              <td>
                                <span className="badge badge-primary">{prob.pattern}</span>
                              </td>
                              <td>
                                <span
                                  className={`badge ${
                                    prob.difficulty === 'Easy'
                                      ? 'badge-easy'
                                      : prob.difficulty === 'Medium'
                                      ? 'badge-medium'
                                      : 'badge-hard'
                                  }`}
                                >
                                  {prob.difficulty}
                                </span>
                              </td>
                              <td>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                  {prob.companies.slice(0, 2).map((c) => (
                                    <span key={c} className="badge badge-neutral">
                                      {c}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                {prob.timeComplexity} / {prob.spaceComplexity}
                              </td>
                              <td style={{ textAlign: 'right' }}>
                                <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                                  <button
                                    className="icon-btn"
                                    style={{
                                      height: 32,
                                      padding: '0 8px',
                                      color: isStarred ? 'var(--amber)' : undefined,
                                      borderColor: isStarred ? 'var(--amber)' : undefined,
                                    }}
                                    onClick={() => onToggleStarred(prob.id)}
                                    title="Mark for revision"
                                  >
                                    <Star size={14} fill={isStarred ? 'currentColor' : 'none'} />
                                  </button>
                                  <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setActiveProblem(prob)}
                                    title="View approach, code & personal notes"
                                  >
                                    <Code2 size={14} /> Solve / Notes {hasNote ? '•' : ''}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Problem Solution & Notes Drawer */}
      {activeProblem && (
        <div className="drawer-backdrop" onClick={() => setActiveProblem(null)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span
                    className={`badge ${
                      activeProblem.difficulty === 'Easy'
                        ? 'badge-easy'
                        : activeProblem.difficulty === 'Medium'
                        ? 'badge-medium'
                        : 'badge-hard'
                    }`}
                  >
                    {activeProblem.difficulty}
                  </span>
                  <span className="badge badge-primary">{activeProblem.pattern}</span>
                  <span className="badge badge-neutral mono">
                    {activeProblem.timeComplexity} | {activeProblem.spaceComplexity}
                  </span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.3rem' }}>{activeProblem.title}</h2>
              </div>
              <button className="icon-btn" onClick={() => setActiveProblem(null)}>
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, margin: '14px 0 18px', flexWrap: 'wrap' }}>
              <button
                className={`btn btn-sm ${solvedIds.includes(activeProblem.id) ? 'btn-success' : 'btn-primary'}`}
                onClick={() => onToggleSolved(activeProblem.id)}
              >
                <Check size={15} /> {solvedIds.includes(activeProblem.id) ? 'Solved' : 'Mark as Solved'}
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => onToggleStarred(activeProblem.id)}>
                <Star
                  size={15}
                  fill={starredIds.includes(activeProblem.id) ? 'currentColor' : 'none'}
                  style={{ color: starredIds.includes(activeProblem.id) ? 'var(--amber)' : undefined }}
                />
                {starredIds.includes(activeProblem.id) ? 'Starred for Revision' : 'Star for Revision'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <section>
                <h4 style={{ margin: '0 0 6px' }}>Problem Statement</h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{activeProblem.statement}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {activeProblem.companies.map((c) => (
                    <span key={c} className="badge badge-neutral">
                      Asked at {c}
                    </span>
                  ))}
                </div>
              </section>

              <section
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: 'var(--primary-soft)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ margin: '0 0 4px', color: 'var(--primary-text)' }}>Key Intuition</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}>{activeProblem.intuition}</p>
              </section>

              <section>
                <h4 style={{ margin: '0 0 6px' }}>Optimal Step-by-Step Approach</h4>
                <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {activeProblem.approachSteps.map((step, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div className="pill-tabs">
                    {(['python', 'cpp', 'javascript'] as const).map((lang) => (
                      <button
                        key={lang}
                        className={`pill-tab ${codeLang === lang ? 'active' : ''}`}
                        onClick={() => setCodeLang(lang)}
                      >
                        {lang === 'cpp' ? 'C++' : lang === 'python' ? 'Python' : 'JavaScript'}
                      </button>
                    ))}
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={handleCopyCode}>
                    <Copy size={14} /> {copied ? 'Copied!' : 'Copy Code'}
                  </button>
                </div>
                <pre className="code-block" style={{ marginTop: 0 }}>
                  <code>{activeProblem.code[codeLang]}</code>
                </pre>
              </section>

              <section>
                <h4 style={{ margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FileText size={15} /> Personal Revision Notes
                </h4>
                <textarea
                  rows={4}
                  className="textarea"
                  placeholder="Write your edge cases, mistakes made, or dry-run notes (auto-saved)..."
                  value={personalNotes[activeProblem.id] ?? ''}
                  onChange={(e) => onSaveNote(activeProblem.id, e.target.value)}
                />
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
