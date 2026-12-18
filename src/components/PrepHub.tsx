import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { PracticeQuestion, PrepCategory, PrepTopic } from '../types';

interface PrepHubProps {
  topics: PrepTopic[];
  questions: PracticeQuestion[];
  activeCategory: PrepCategory;
  onSelectCategory: (cat: PrepCategory) => void;
  readTopicIds: string[];
  onToggleReadTopic: (topicId: string) => void;
  answeredQuestions: Record<string, number>;
  onAnswerQuestion: (questionId: string, optionIndex: number) => void;
  onResetCategoryAnswers: (questionIds: string[]) => void;
  initialTopicId?: string | null;
}

const CATEGORIES: { id: PrepCategory; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'Aptitude', label: 'Aptitude', icon: <Brain size={16} />, desc: 'Quant, Logical & Verbal' },
  { id: 'DSA', label: 'DSA', icon: <Code2 size={16} />, desc: 'Patterns, Graphs & DP' },
  { id: 'Technical', label: 'Technical', icon: <Cpu size={16} />, desc: 'OS, DBMS, CN & OOP' },
  { id: 'HR', label: 'HR', icon: <MessageSquare size={16} />, desc: 'STAR & Behavioral' },
];

export const PrepHub: React.FC<PrepHubProps> = ({
  topics,
  questions,
  activeCategory,
  onSelectCategory,
  readTopicIds,
  onToggleReadTopic,
  answeredQuestions,
  onAnswerQuestion,
  onResetCategoryAnswers,
  initialTopicId,
}) => {
  const [mode, setMode] = useState<'notes' | 'practice'>('notes');
  const [search, setSearch] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [practiceDifficulty, setPracticeDifficulty] = useState<string>('All');

  const categoryTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topics.filter((t) => {
      if (t.category !== activeCategory) return false;
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !t.subtitle.toLowerCase().includes(q) &&
        !t.tags.some((tag) => tag.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [topics, activeCategory, search]);

  useEffect(() => {
    if (initialTopicId) {
      const found = topics.find((t) => t.id === initialTopicId);
      if (found) {
        onSelectCategory(found.category);
        setSelectedTopicId(found.id);
        setMode('notes');
        return;
      }
    }
    if (categoryTopics.length > 0 && !categoryTopics.some((t) => t.id === selectedTopicId)) {
      setSelectedTopicId(categoryTopics[0].id);
    }
  }, [activeCategory, categoryTopics, initialTopicId, topics, selectedTopicId, onSelectCategory]);

  const activeTopic = categoryTopics.find((t) => t.id === selectedTopicId) ?? categoryTopics[0] ?? null;

  const categoryQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (q.category !== activeCategory) return false;
      if (practiceDifficulty !== 'All' && q.difficulty !== practiceDifficulty) return false;
      return true;
    });
  }, [questions, activeCategory, practiceDifficulty]);

  const stats = useMemo(() => {
    const catTopics = topics.filter((t) => t.category === activeCategory);
    const readCount = catTopics.filter((t) => readTopicIds.includes(t.id)).length;
    const catQs = questions.filter((q) => q.category === activeCategory);
    const attempted = catQs.filter((q) => answeredQuestions[q.id] !== undefined).length;
    const correct = catQs.filter((q) => answeredQuestions[q.id] === q.correctIndex).length;
    return { totalTopics: catTopics.length, readCount, totalQs: catQs.length, attempted, correct };
  }, [topics, questions, activeCategory, readTopicIds, answeredQuestions]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Preparation Hub</h1>
          <p className="page-subtitle">
            Structured notes, cheat-sheets, and interactive practice problems across Aptitude, DSA, Technical & HR.
          </p>
        </div>

        <div className="pill-tabs">
          <button className={`pill-tab ${mode === 'notes' ? 'active' : ''}`} onClick={() => setMode('notes')}>
            <BookOpen size={15} /> Study Notes
          </button>
          <button className={`pill-tab ${mode === 'practice' ? 'active' : ''}`} onClick={() => setMode('practice')}>
            <Target size={15} /> Practice Problems ({stats.totalQs})
          </button>
        </div>
      </div>

      {/* Category Switcher Cards */}
      <div className="grid-4" style={{ marginBottom: 22 }}>
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const catTopics = topics.filter((t) => t.category === cat.id);
          const catDone = catTopics.filter((t) => readTopicIds.includes(t.id)).length;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="card card-hover"
              style={{
                padding: 16,
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: isActive ? 'var(--primary)' : undefined,
                background: isActive ? 'var(--primary-soft)' : 'var(--bg-elevated)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: isActive ? 'var(--primary-text)' : 'var(--text)',
                  }}
                >
                  {cat.icon} {cat.label}
                </span>
                <span className="badge badge-neutral">
                  {catDone}/{catTopics.length} read
                </span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 6 }}>{cat.desc}</div>
            </button>
          );
        })}
      </div>

      {mode === 'notes' ? (
        <div className="prep-layout">
          {/* Topics Sidebar */}
          <aside className="card prep-sidebar">
            <div className="search-box" style={{ marginBottom: 12 }}>
              <Search size={15} />
              <input
                className="input"
                placeholder={`Filter ${activeCategory} notes...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {categoryTopics.length === 0 ? (
              <div style={{ padding: 16, color: 'var(--text-muted)', fontSize: '0.86rem' }}>No matching topics.</div>
            ) : (
              categoryTopics.map((topic) => {
                const isRead = readTopicIds.includes(topic.id);
                const isSelected = activeTopic?.id === topic.id;
                return (
                  <button
                    key={topic.id}
                    className={`topic-item ${isSelected ? 'active' : ''}`}
                    onClick={() => setSelectedTopicId(topic.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{topic.title}</span>
                      {isRead && <CheckCircle2 size={15} style={{ color: 'var(--emerald)', flexShrink: 0 }} />}
                    </div>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {topic.readTime} • {topic.difficulty}
                    </span>
                  </button>
                );
              })
            )}
          </aside>

          {/* Note Reader */}
          {activeTopic ? (
            <article className="card" style={{ padding: 26 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span className="badge badge-primary">{activeTopic.category}</span>
                    <span className="badge badge-neutral">{activeTopic.readTime}</span>
                    <span className="badge badge-cyan">{activeTopic.difficulty}</span>
                  </div>
                  <h2 style={{ margin: 0, fontSize: '1.45rem' }}>{activeTopic.title}</h2>
                  <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    {activeTopic.subtitle}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className={`btn btn-sm ${readTopicIds.includes(activeTopic.id) ? 'btn-success' : 'btn-secondary'}`}
                    onClick={() => onToggleReadTopic(activeTopic.id)}
                  >
                    <CheckCircle2 size={15} />
                    {readTopicIds.includes(activeTopic.id) ? 'Completed' : 'Mark as Read'}
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={() => setMode('practice')}>
                    <Target size={15} /> Practice Quiz
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                {activeTopic.tags.map((tag) => (
                  <span key={tag} className="badge badge-neutral">
                    #{tag}
                  </span>
                ))}
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '20px 0' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {activeTopic.sections.map((sec, idx) => (
                  <section key={idx}>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.08rem' }}>{sec.heading}</h3>
                    <p style={{ margin: '0 0 10px', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                      {sec.content}
                    </p>
                    {sec.bullets && (
                      <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', fontSize: '0.91rem' }}>
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx} style={{ marginBottom: 6 }}>
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {sec.formulaOrKey && (
                      <div
                        style={{
                          marginTop: 12,
                          padding: '12px 14px',
                          borderRadius: 10,
                          background: 'var(--primary-soft)',
                          borderLeft: '4px solid var(--primary)',
                          fontSize: '0.89rem',
                          fontWeight: 600,
                          color: 'var(--primary-text)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <Sparkles size={16} style={{ flexShrink: 0 }} />
                        <span>{sec.formulaOrKey}</span>
                      </div>
                    )}
                    {sec.codeSnippet && (
                      <pre className="code-block">
                        <code>{sec.codeSnippet.code}</code>
                      </pre>
                    )}
                  </section>
                ))}
              </div>
            </article>
          ) : (
            <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-muted)' }}>
              Select a topic from the sidebar to start studying.
            </div>
          )}
        </div>
      ) : (
        /* Practice Problems Mode */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            className="card"
            style={{
              padding: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {activeCategory.toUpperCase()} SCORE
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                  {stats.correct} / {stats.totalQs}{' '}
                  <span style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                    ({stats.attempted} attempted)
                  </span>
                </div>
              </div>
              <div style={{ width: 160 }}>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${stats.totalQs ? Math.round((stats.correct / stats.totalQs) * 100) : 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="pill-tabs">
                {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                  <button
                    key={diff}
                    className={`pill-tab ${practiceDifficulty === diff ? 'active' : ''}`}
                    onClick={() => setPracticeDifficulty(diff)}
                  >
                    {diff}
                  </button>
                ))}
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  onResetCategoryAnswers(questions.filter((q) => q.category === activeCategory).map((q) => q.id))
                }
              >
                <RotateCcw size={14} /> Reset {activeCategory} Quiz
              </button>
            </div>
          </div>

          {categoryQuestions.length === 0 ? (
            <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-muted)' }}>
              No practice problems match this difficulty filter in {activeCategory}.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {categoryQuestions.map((q, idx) => {
                const chosen = answeredQuestions[q.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div key={q.id} className="card" style={{ padding: 22 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                        PROBLEM {idx + 1} • {q.category.toUpperCase()}
                      </span>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        {q.hint && !isAnswered && (
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => setRevealedHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                          >
                            <HelpCircle size={14} /> {revealedHints[q.id] ? 'Hide Hint' : 'Hint'}
                          </button>
                        )}
                        <span
                          className={`badge ${
                            q.difficulty === 'Easy' ? 'badge-easy' : q.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
                          }`}
                        >
                          {q.difficulty}
                        </span>
                      </div>
                    </div>

                    <h3 style={{ margin: '0 0 12px', fontSize: '1.02rem', fontWeight: 600 }}>{q.question}</h3>

                    {revealedHints[q.id] && !isAnswered && q.hint && (
                      <div
                        style={{
                          marginBottom: 12,
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'var(--amber-soft)',
                          color: 'var(--amber)',
                          fontSize: '0.86rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <Lightbulb size={15} /> {q.hint}
                      </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {q.options.map((opt, optIdx) => {
                        let cls = 'quiz-option';
                        if (isAnswered) {
                          if (optIdx === q.correctIndex) cls += ' correct';
                          else if (optIdx === chosen) cls += ' wrong';
                        }
                        return (
                          <button
                            key={optIdx}
                            disabled={isAnswered}
                            className={cls}
                            onClick={() => onAnswerQuestion(q.id, optIdx)}
                          >
                            <span style={{ fontWeight: 700, minWidth: 20 }}>{String.fromCharCode(65 + optIdx)}.</span>
                            <span style={{ flex: 1 }}>{opt}</span>
                            {isAnswered && optIdx === q.correctIndex && (
                              <CheckCircle2 size={17} style={{ color: 'var(--emerald)', flexShrink: 0 }} />
                            )}
                            {isAnswered && optIdx === chosen && optIdx !== q.correctIndex && (
                              <XCircle size={17} style={{ color: 'var(--rose)', flexShrink: 0 }} />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        style={{
                          marginTop: 14,
                          padding: '12px 14px',
                          borderRadius: 10,
                          background: isCorrect ? 'var(--emerald-soft)' : 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          fontSize: '0.88rem',
                        }}
                      >
                        <strong style={{ color: isCorrect ? 'var(--emerald)' : 'var(--text)' }}>
                          {isCorrect ? '✓ Correct! ' : 'Explanation: '}
                        </strong>
                        <span style={{ color: 'var(--text-secondary)' }}>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
