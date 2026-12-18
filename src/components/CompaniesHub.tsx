import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  GraduationCap,
  Layers,
  Lightbulb,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CompanyProcess, NavTab, PrepCategory } from '../types';

interface CompaniesHubProps {
  companies: CompanyProcess[];
  initialCompanyId?: string | null;
  onJumpToPrep: (category: PrepCategory) => void;
  onNavigateTab: (tab: NavTab) => void;
}

export const CompaniesHub: React.FC<CompaniesHubProps> = ({
  companies,
  initialCompanyId,
  onJumpToPrep,
  onNavigateTab,
}) => {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('All');
  const [selectedCompany, setSelectedCompany] = useState<CompanyProcess | null>(() =>
    initialCompanyId ? companies.find((c) => c.id === initialCompanyId) ?? null : null
  );
  const [modalTab, setModalTab] = useState<'pattern' | 'eligibility' | 'syllabus' | 'tips'>('pattern');

  const filteredCompanies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return companies.filter((c) => {
      if (tierFilter !== 'All' && c.tier !== tierFilter) return false;
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.tagline.toLowerCase().includes(q) &&
        !c.rolesOffered.some((r) => r.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [companies, search, tierFilter]);

  const openCompany = (c: CompanyProcess) => {
    setSelectedCompany(c);
    setModalTab('pattern');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Companies Hiring Process</h1>
          <p className="page-subtitle">
            Complete exam patterns, section-wise marks & timing, eligibility cutoffs, syllabus, and round breakdowns.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 22, alignItems: 'center' }}>
        <div className="search-box" style={{ maxWidth: 380 }}>
          <Search size={16} />
          <input
            className="input"
            placeholder="Search company (Google, TCS, Infosys, Goldman)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="pill-tabs">
          {['All', 'Product / FAANG+', 'Fintech', 'Service & Consulting'].map((tier) => (
            <button
              key={tier}
              className={`pill-tab ${tierFilter === tier ? 'active' : ''}`}
              onClick={() => setTierFilter(tier)}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-3">
        {filteredCompanies.map((company) => (
          <div
            key={company.id}
            className="card card-hover"
            style={{ padding: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14 }}
            onClick={() => openCompany(company)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: company.accentColor,
                    color: '#fff',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '1.05rem',
                    flexShrink: 0,
                  }}
                >
                  {company.logoText}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{company.name}</h3>
                  <span className="badge badge-neutral" style={{ marginTop: 4 }}>
                    {company.tier}
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} style={{ color: 'var(--text-muted)' }} />
            </div>

            <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--text-secondary)' }}>{company.tagline}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>CTC Band:</span>
                <strong style={{ color: 'var(--emerald)' }}>{company.ctcRange}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Hiring Rounds:</span>
                <strong>{company.rounds.length} Stages</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Cutoff:</span>
                <strong style={{ maxWidth: 185, textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {company.eligibility.cgpa}
                </strong>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
              {company.hiringTracks.slice(0, 3).map((t) => (
                <span key={t} className="badge badge-primary">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Company Modal */}
      {selectedCompany && (
        <div className="modal-backdrop" onClick={() => setSelectedCompany(null)}>
          <div className="modal-panel modal-panel-wide" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: selectedCompany.accentColor,
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '1.25rem',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {selectedCompany.logoText}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <h2 style={{ margin: 0 }}>{selectedCompany.name}</h2>
                    <span className="badge badge-primary">{selectedCompany.tier}</span>
                    <span className="badge badge-emerald">{selectedCompany.ctcRange}</span>
                  </div>
                  <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {selectedCompany.tagline}
                  </p>
                </div>
              </div>
              <button className="icon-btn" onClick={() => setSelectedCompany(null)}>
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '16px 0' }}>
              {selectedCompany.rolesOffered.map((role) => (
                <span key={role} className="badge badge-neutral">
                  <Award size={12} /> {role}
                </span>
              ))}
            </div>

            <div className="pill-tabs" style={{ marginBottom: 20 }}>
              <button className={`pill-tab ${modalTab === 'pattern' ? 'active' : ''}`} onClick={() => setModalTab('pattern')}>
                <Layers size={15} /> Rounds & Exam Pattern
              </button>
              <button className={`pill-tab ${modalTab === 'eligibility' ? 'active' : ''}`} onClick={() => setModalTab('eligibility')}>
                <ShieldCheck size={15} /> Eligibility Criteria
              </button>
              <button className={`pill-tab ${modalTab === 'syllabus' ? 'active' : ''}`} onClick={() => setModalTab('syllabus')}>
                <BookOpen size={15} /> Detailed Syllabus
              </button>
              <button className={`pill-tab ${modalTab === 'tips' ? 'active' : ''}`} onClick={() => setModalTab('tips')}>
                <Lightbulb size={15} /> Tips & PYQs
              </button>
            </div>

            {modalTab === 'pattern' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div>
                  <h4 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Building2 size={16} /> Selection Pipeline ({selectedCompany.rounds.length} Rounds)
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {selectedCompany.rounds.map((r) => (
                      <div
                        key={r.roundNumber}
                        style={{
                          padding: 14,
                          borderRadius: 12,
                          border: '1px solid var(--border)',
                          background: 'var(--bg-subtle)',
                          display: 'flex',
                          gap: 14,
                          alignItems: 'flex-start',
                        }}
                      >
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 999,
                            background: 'var(--primary)',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {r.roundNumber}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                            <strong>{r.title}</strong>
                            <span className="badge badge-neutral">
                              <Clock size={12} /> {r.mode} • {r.duration}
                            </span>
                          </div>
                          <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                            {r.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 style={{ margin: '0 0 10px' }}>Online Test & Interview Pattern Breakdown</h4>
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Section</th>
                          <th>Questions</th>
                          <th>Duration</th>
                          <th>Difficulty</th>
                          <th>Key Focus</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedCompany.examPattern.map((row, idx) => (
                          <tr key={idx}>
                            <td style={{ fontWeight: 600 }}>{row.section}</td>
                            <td>{row.questions}</td>
                            <td>{row.duration}</td>
                            <td>
                              <span
                                className={`badge ${
                                  row.difficulty.includes('Hard')
                                    ? 'badge-hard'
                                    : row.difficulty.includes('Medium')
                                    ? 'badge-medium'
                                    : 'badge-easy'
                                }`}
                              >
                                {row.difficulty}
                              </span>
                            </td>
                            <td style={{ color: 'var(--text-secondary)' }}>{row.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {modalTab === 'eligibility' && (
              <div className="grid-2">
                {[
                  { label: 'CGPA / Percentage Cutoff', value: selectedCompany.eligibility.cgpa },
                  { label: 'Backlogs Policy', value: selectedCompany.eligibility.backlogs },
                  { label: 'Eligible Branches', value: selectedCompany.eligibility.branches },
                  { label: 'Degree & Batches', value: selectedCompany.eligibility.degree },
                  { label: 'Education Gap Policy', value: selectedCompany.eligibility.gapYear },
                  { label: 'Hiring Tracks', value: selectedCompany.hiringTracks.join(', ') },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      border: '1px solid var(--border)',
                      background: 'var(--bg-subtle)',
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {item.label}
                    </div>
                    <div style={{ marginTop: 6, fontWeight: 600, fontSize: '0.94rem' }}>{item.value}</div>
                  </div>
                ))}
              </div>
            )}

            {modalTab === 'syllabus' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="grid-2">
                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong>Aptitude & Reasoning</strong>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          setSelectedCompany(null);
                          onJumpToPrep('Aptitude');
                        }}
                      >
                        Practice Aptitude →
                      </button>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {selectedCompany.syllabus.aptitude.map((s, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong>DSA & Coding</strong>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          setSelectedCompany(null);
                          onNavigateTab('dsa');
                        }}
                      >
                        Open DSA Sheet →
                      </button>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {selectedCompany.syllabus.codingDsa.map((s, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong>Core CS & Technical</strong>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          setSelectedCompany(null);
                          onJumpToPrep('Technical');
                        }}
                      >
                        Study Tech Notes →
                      </button>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {selectedCompany.syllabus.coreCs.map((s, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong>HR & Behavioral</strong>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          setSelectedCompany(null);
                          onJumpToPrep('HR');
                        }}
                      >
                        Prep HR Guide →
                      </button>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {selectedCompany.syllabus.domainAndHr.map((s, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {modalTab === 'tips' && (
              <div className="grid-2">
                <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                  <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <GraduationCap size={16} /> Proven Selection Tips
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {selectedCompany.tips.map((tip, idx) => (
                      <li key={idx} style={{ marginBottom: 8 }}>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                  <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Code2 size={16} /> Frequently Asked Questions / Topics
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {selectedCompany.frequentlyAsked.map((q, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '9px 12px',
                          borderRadius: 8,
                          background: 'var(--bg-subtle)',
                          fontSize: '0.88rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <CheckCircle2 size={15} style={{ color: 'var(--emerald)', flexShrink: 0 }} />
                        <span>{q}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
