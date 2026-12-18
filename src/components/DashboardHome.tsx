import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Flame,
  Sparkles,
  Target,
} from 'lucide-react';
import { CompanyProcess, DsaProblem, Job, NavTab, PrepCategory, PrepTopic } from '../types';

interface DashboardHomeProps {
  jobs: Job[];
  savedJobCount: number;
  appliedCount: number;
  companies: CompanyProcess[];
  prepTopics: PrepTopic[];
  readTopicIds: string[];
  totalPracticeCount: number;
  solvedPracticeCount: number;
  dsaProblems: DsaProblem[];
  solvedDsaIds: string[];
  onNavigate: (tab: NavTab) => void;
  onJumpToJob: (jobId: string) => void;
  onJumpToCompany: (companyId: string) => void;
  onJumpToPrep: (cat: PrepCategory) => void;
  onJumpToDsaProblem: (problemId: string) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  jobs,
  savedJobCount,
  appliedCount,
  companies,
  prepTopics,
  readTopicIds,
  totalPracticeCount,
  solvedPracticeCount,
  dsaProblems,
  solvedDsaIds,
  onNavigate,
  onJumpToJob,
  onJumpToCompany,
  onJumpToPrep,
  onJumpToDsaProblem,
}) => {
  const featuredJobs = jobs.filter((j) => j.featured).slice(0, 3);
  const dailyDsa = dsaProblems.find((p) => !solvedDsaIds.includes(p.id)) ?? dsaProblems[0];
  const dsaPct = dsaProblems.length ? Math.round((solvedDsaIds.length / dsaProblems.length) * 100) : 0;

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-grid">
          <div>
            <span
              className="badge"
              style={{
                background: 'rgba(255,255,255,0.16)',
                color: '#fff',
                marginBottom: 12,
              }}
            >
              <Sparkles size={13} /> All-in-One Placement & Career OS
            </span>
            <h1 className="hero-title">Land your dream tech role with structured prep & live job tracking.</h1>
            <p className="hero-desc">
              Explore curated tech jobs, master Aptitude, DSA, Technical CS & HR interviews, decode exact company
              hiring patterns, and track your topic-wise DSA sheet — all in one workspace.
            </p>
            <div className="hero-actions">
              <button className="btn hero-btn-light" onClick={() => onNavigate('jobs')}>
                <Briefcase size={16} /> Explore Jobs
              </button>
              <button className="btn hero-btn-glass" onClick={() => onNavigate('dsa')}>
                <Code2 size={16} /> Open DSA Sheet
              </button>
              <button className="btn hero-btn-glass" onClick={() => onNavigate('companies')}>
                <Building2 size={16} /> Hiring Patterns
              </button>
            </div>
          </div>

          {/* Daily DSA Challenge Widget */}
          {dailyDsa && (
            <div className="hero-challenge-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.05em', opacity: 0.9 }}>
                  <Flame size={14} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  RECOMMENDED DSA PROBLEM
                </span>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>
                  {dailyDsa.difficulty}
                </span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>{dailyDsa.title}</h3>
              <p style={{ margin: '0 0 14px', fontSize: '0.84rem', opacity: 0.85 }}>{dailyDsa.intuition}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '0.78rem', opacity: 0.85 }}>Pattern: {dailyDsa.pattern}</span>
                <button className="btn btn-sm hero-btn-light" onClick={() => onJumpToDsaProblem(dailyDsa.id)}>
                  Solve Now <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4-Pillar Stats Row */}
      <section className="grid-4" style={{ marginBottom: 28 }}>
        <div className="card card-hover" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('jobs')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>JOB PORTAL</span>
            <Briefcase size={18} style={{ color: 'var(--primary)' }} />
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 800, margin: '8px 0 4px' }}>{jobs.length} Open Roles</div>
          <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
            {appliedCount} applied • {savedJobCount} saved
          </div>
        </div>

        <div className="card card-hover" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('prep')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>PREPARATION</span>
            <BookOpen size={18} style={{ color: 'var(--cyan)' }} />
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 800, margin: '8px 0 4px' }}>
            {readTopicIds.length}/{prepTopics.length} Notes
          </div>
          <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
            {solvedPracticeCount}/{totalPracticeCount} practice Qs solved
          </div>
        </div>

        <div className="card card-hover" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('companies')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>HIRING PATTERNS</span>
            <Building2 size={18} style={{ color: 'var(--amber)' }} />
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 800, margin: '8px 0 4px' }}>{companies.length} Companies</div>
          <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
            Syllabus, rounds & cutoffs
          </div>
        </div>

        <div className="card card-hover" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('dsa')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>DSA SHEET</span>
            <Code2 size={18} style={{ color: 'var(--emerald)' }} />
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 800, margin: '8px 0 8px' }}>
            {solvedDsaIds.length}/{dsaProblems.length} Solved
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${dsaPct}%` }} />
          </div>
        </div>
      </section>

      {/* Featured Jobs + Prep Tracks */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        <section className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Featured Openings</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('jobs')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {featuredJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => onJumpToJob(job.id)}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{job.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    {job.company} • {job.location} • {job.jobType}
                  </div>
                </div>
                <span className="badge badge-emerald">{job.salary}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>4-Track Preparation Hub</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('prep')}>
              Open Hub <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-2">
            {(['Aptitude', 'DSA', 'Technical', 'HR'] as PrepCategory[]).map((cat) => {
              const catTopics = prepTopics.filter((t) => t.category === cat);
              const done = catTopics.filter((t) => readTopicIds.includes(t.id)).length;
              return (
                <button
                  key={cat}
                  onClick={() => onJumpToPrep(cat)}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    background: 'var(--bg-subtle)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--text)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{cat}</strong>
                    <Target size={15} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    {done}/{catTopics.length} notes completed
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Company Hiring Process Quick Cards */}
      <section className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Top Companies Hiring Blueprints</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Click any company to inspect exact exam pattern, syllabus, eligibility & frequently asked questions.
            </p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('companies')}>
            All Companies <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid-4">
          {companies.slice(0, 4).map((c) => (
            <div
              key={c.id}
              onClick={() => onJumpToCompany(c.id)}
              style={{
                padding: 16,
                borderRadius: 12,
                border: '1px solid var(--border)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 9,
                    background: c.accentColor,
                    color: '#fff',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '0.88rem',
                  }}
                >
                  {c.logoText}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{c.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--emerald)', fontWeight: 600 }}>{c.ctcRange}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={13} style={{ color: 'var(--primary)' }} /> {c.rounds.length} Rounds •{' '}
                {c.examPattern.length} Test Sections
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
