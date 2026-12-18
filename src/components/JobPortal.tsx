import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Filter,
  MapPin,
  Plus,
  Search,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  ApplicationStatus,
  ExperienceLevel,
  Job,
  JobApplication,
  JobType,
  RoleCategory,
  WorkMode,
} from '../types';

interface JobPortalProps {
  jobs: Job[];
  onAddJob: (job: Job) => void;
  savedJobIds: string[];
  onToggleSaveJob: (jobId: string) => void;
  applications: JobApplication[];
  onApplyJob: (application: JobApplication) => void;
  onUpdateAppStatus: (jobId: string, status: ApplicationStatus) => void;
  initialSelectedJobId?: string | null;
}

export const JobPortal: React.FC<JobPortalProps> = ({
  jobs,
  onAddJob,
  savedJobIds,
  onToggleSaveJob,
  applications,
  onApplyJob,
  onUpdateAppStatus,
  initialSelectedJobId,
}) => {
  const [subTab, setSubTab] = useState<'browse' | 'saved' | 'applied'>('browse');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [jobType, setJobType] = useState<string>('All');
  const [workMode, setWorkMode] = useState<string>('All');
  const [experience, setExperience] = useState<string>('All');
  const [minLpa, setMinLpa] = useState<number>(0);

  const [selectedJob, setSelectedJob] = useState<Job | null>(() =>
    initialSelectedJobId ? jobs.find((j) => j.id === initialSelectedJobId) ?? null : null
  );
  const [applyModalJob, setApplyModalJob] = useState<Job | null>(null);
  const [postModalOpen, setPostModalOpen] = useState(false);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');

  // Post job form state
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newLocation, setNewLocation] = useState('Bengaluru / Remote');
  const [newWorkMode, setNewWorkMode] = useState<WorkMode>('Hybrid');
  const [newJobType, setNewJobType] = useState<JobType>('Full-time');
  const [newExp, setNewExp] = useState<ExperienceLevel>('Fresher (0-1 yr)');
  const [newCat, setNewCat] = useState<RoleCategory>('Software Engineering');
  const [newSalary, setNewSalary] = useState('₹14 - 20 LPA');
  const [newSkills, setNewSkills] = useState('React, TypeScript, DSA, SQL');
  const [newSummary, setNewSummary] = useState('');

  const appliedMap = useMemo(() => {
    const map = new Map<string, JobApplication>();
    applications.forEach((a) => map.set(a.jobId, a));
    return map;
  }, [applications]);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((job) => {
      if (subTab === 'saved' && !savedJobIds.includes(job.id)) return false;
      if (subTab === 'applied' && !appliedMap.has(job.id)) return false;
      if (category !== 'All' && job.category !== category) return false;
      if (jobType !== 'All' && job.jobType !== jobType) return false;
      if (workMode !== 'All' && job.workMode !== workMode) return false;
      if (experience !== 'All' && job.experience !== experience) return false;
      if (job.salaryNumericLpa < minLpa) return false;
      if (
        q &&
        !job.title.toLowerCase().includes(q) &&
        !job.company.toLowerCase().includes(q) &&
        !job.location.toLowerCase().includes(q) &&
        !job.skills.some((s) => s.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [jobs, subTab, savedJobIds, appliedMap, category, jobType, workMode, experience, minLpa, search]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setJobType('All');
    setWorkMode('All');
    setExperience('All');
    setMinLpa(0);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyModalJob || !applicantName.trim() || !email.trim()) return;
    onApplyJob({
      jobId: applyModalJob.id,
      appliedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Applied',
      applicantName: applicantName.trim(),
      email: email.trim(),
      portfolioUrl: portfolioUrl.trim(),
      coverNote: coverNote.trim(),
    });
    setApplyModalJob(null);
    setApplicantName('');
    setEmail('');
    setPortfolioUrl('');
    setCoverNote('');
  };

  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCompany.trim()) return;
    const created: Job = {
      id: `job-${Date.now()}`,
      title: newTitle.trim(),
      company: newCompany.trim(),
      companyLogoColor: '#4F46E5',
      location: newLocation.trim() || 'Remote',
      workMode: newWorkMode,
      jobType: newJobType,
      experience: newExp,
      category: newCat,
      salary: newSalary.trim() || 'Competitive',
      salaryNumericLpa: 15,
      postedAgo: 'Just now',
      applicants: 1,
      skills: newSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      summary:
        newSummary.trim() ||
        'Exciting engineering opportunity building high-impact customer-facing systems with modern tools.',
      responsibilities: [
        'Build, test, and ship scalable features with cross-functional teams.',
        'Maintain high code quality and participate in design & code reviews.',
      ],
      requirements: [
        'Strong problem solving and computer science fundamentals.',
        'Hands-on project or production experience in listed skills.',
      ],
      perks: ['Flexible schedule', 'Learning budget', 'Health insurance'],
    };
    onAddJob(created);
    setPostModalOpen(false);
    setNewTitle('');
    setNewCompany('');
    setNewSummary('');
    setSelectedJob(created);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Tech Job Portal</h1>
          <p className="page-subtitle">
            Curated full-time roles & internships with transparent CTC bands, instant apply & status tracking.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div className="pill-tabs">
            <button className={`pill-tab ${subTab === 'browse' ? 'active' : ''}`} onClick={() => setSubTab('browse')}>
              <Briefcase size={15} /> All Roles ({jobs.length})
            </button>
            <button className={`pill-tab ${subTab === 'saved' ? 'active' : ''}`} onClick={() => setSubTab('saved')}>
              <Bookmark size={15} /> Saved ({savedJobIds.length})
            </button>
            <button className={`pill-tab ${subTab === 'applied' ? 'active' : ''}`} onClick={() => setSubTab('applied')}>
              <CheckCircle2 size={15} /> Applied ({applications.length})
            </button>
          </div>
          <button className="btn btn-primary" onClick={() => setPostModalOpen(true)}>
            <Plus size={16} /> Post a Job
          </button>
        </div>
      </div>

      <div className="jobs-layout">
        {/* Filter Sidebar */}
        <aside className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Filter size={15} /> Filters
            </span>
            <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Reset
            </button>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>Role Category</label>
            <select className="select" style={{ marginTop: 5 }} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Data & AI">Data & AI</option>
              <option value="DevOps & Cloud">DevOps & Cloud</option>
              <option value="Product & Analyst">Product & Analyst</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>Job Type</label>
            <select className="select" style={{ marginTop: 5 }} value={jobType} onChange={(e) => setJobType(e.target.value)}>
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>Work Mode</label>
            <select className="select" style={{ marginTop: 5 }} value={workMode} onChange={(e) => setWorkMode(e.target.value)}>
              <option value="All">Any Mode</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>Experience</label>
            <select
              className="select"
              style={{ marginTop: 5 }}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="All">All Levels</option>
              <option value="Fresher (0-1 yr)">Fresher (0-1 yr)</option>
              <option value="Early Career (1-3 yrs)">Early Career (1-3 yrs)</option>
              <option value="Mid-Senior (3+ yrs)">Mid-Senior (3+ yrs)</option>
            </select>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              <span>Min Compensation</span>
              <span style={{ color: 'var(--primary-text)' }}>{minLpa === 0 ? 'Any' : `${minLpa}+ LPA`}</span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              step={5}
              value={minLpa}
              onChange={(e) => setMinLpa(Number(e.target.value))}
              style={{ width: '100%', marginTop: 8 }}
            />
          </div>
        </aside>

        {/* Main Jobs List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="search-box">
              <Search size={16} />
              <input
                className="input"
                placeholder="Search by job title, company, skill (React, Java, SQL) or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="badge badge-neutral">{filteredJobs.length} roles shown</span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center' }}>
              <Briefcase size={32} style={{ color: 'var(--text-muted)', marginBottom: 8 }} />
              <h3 style={{ margin: '0 0 6px' }}>No matching jobs found</h3>
              <p style={{ margin: '0 0 16px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {subTab === 'saved'
                  ? 'Bookmark roles you like to compare them here.'
                  : subTab === 'applied'
                  ? 'Apply to roles from All Roles to track your interview pipeline.'
                  : 'Try broadening your filters or clearing the search query.'}
              </p>
              <button className="btn btn-secondary" onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {filteredJobs.map((job) => {
                const isSaved = savedJobIds.includes(job.id);
                const app = appliedMap.get(job.id);

                return (
                  <div
                    key={job.id}
                    className="card card-hover"
                    style={{ padding: 20, cursor: 'pointer' }}
                    onClick={() => setSelectedJob(job)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 12,
                            background: job.companyLogoColor,
                            color: '#fff',
                            fontWeight: 800,
                            fontSize: '1.05rem',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {job.company.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>{job.title}</h3>
                            {job.featured && (
                              <span className="badge badge-primary">
                                <Sparkles size={11} /> Featured
                              </span>
                            )}
                            {app && <span className="badge badge-emerald">✓ {app.status}</span>}
                          </div>
                          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 3, fontWeight: 500 }}>
                            {job.company} • {job.category}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} onClick={(e) => e.stopPropagation()}>
                        <button
                          className="icon-btn"
                          onClick={() => onToggleSaveJob(job.id)}
                          title={isSaved ? 'Remove from saved' : 'Save job'}
                          style={{
                            color: isSaved ? 'var(--primary)' : undefined,
                            borderColor: isSaved ? 'var(--primary)' : undefined,
                          }}
                        >
                          <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                        {app ? (
                          <select
                            className="select"
                            style={{ width: 'auto', padding: '7px 10px', fontSize: '0.82rem' }}
                            value={app.status}
                            onChange={(e) => onUpdateAppStatus(job.id, e.target.value as ApplicationStatus)}
                          >
                            <option value="Applied">Applied</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Interviewing">Interviewing</option>
                            <option value="Offer">Offer</option>
                          </select>
                        ) : (
                          <button className="btn btn-primary btn-sm" onClick={() => setApplyModalJob(job)}>
                            <Send size={14} /> Apply
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 14,
                        marginTop: 14,
                        fontSize: '0.84rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <MapPin size={14} /> {job.location} ({job.workMode})
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600, color: 'var(--emerald)' }}>
                        <DollarSign size={14} /> {job.salary}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Briefcase size={14} /> {job.jobType} • {job.experience}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Clock size={14} /> {job.postedAgo}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Users size={14} /> {job.applicants} applicants
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                      {job.skills.map((skill) => (
                        <span key={skill} className="badge badge-neutral">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Job Details Drawer */}
      {selectedJob && (
        <div className="drawer-backdrop" onClick={() => setSelectedJob(null)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: selectedJob.companyLogoColor,
                    color: '#fff',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '1.1rem',
                  }}
                >
                  {selectedJob.company.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{selectedJob.title}</h2>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {selectedJob.company} • {selectedJob.location} ({selectedJob.workMode})
                  </div>
                </div>
              </div>
              <button className="icon-btn" onClick={() => setSelectedJob(null)}>
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '18px 0' }}>
              <span className="badge badge-emerald">{selectedJob.salary}</span>
              <span className="badge badge-primary">{selectedJob.jobType}</span>
              <span className="badge badge-neutral">{selectedJob.experience}</span>
              <span className="badge badge-cyan">{selectedJob.category}</span>
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
              {appliedMap.has(selectedJob.id) ? (
                <div className="badge badge-emerald" style={{ padding: '9px 14px', fontSize: '0.86rem' }}>
                  <CheckCircle2 size={16} /> Applied ({appliedMap.get(selectedJob.id)?.status}) on{' '}
                  {appliedMap.get(selectedJob.id)?.appliedAt}
                </div>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setApplyModalJob(selectedJob);
                    setSelectedJob(null);
                  }}
                >
                  <Send size={15} /> Apply for this Role
                </button>
              )}
              <button className="btn btn-secondary" onClick={() => onToggleSaveJob(selectedJob.id)}>
                <Bookmark size={15} fill={savedJobIds.includes(selectedJob.id) ? 'currentColor' : 'none'} />
                {savedJobIds.includes(selectedJob.id) ? 'Saved' : 'Save Role'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <section>
                <h4 style={{ margin: '0 0 6px' }}>About the Role</h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{selectedJob.summary}</p>
              </section>

              <section>
                <h4 style={{ margin: '0 0 6px' }}>Key Responsibilities</h4>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {selectedJob.responsibilities.map((r, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>
                      {r}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 style={{ margin: '0 0 6px' }}>Requirements</h4>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {selectedJob.requirements.map((r, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>
                      {r}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 style={{ margin: '0 0 8px' }}>Required Skills</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selectedJob.skills.map((s) => (
                    <span key={s} className="badge badge-primary">
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h4 style={{ margin: '0 0 8px' }}>Perks & Benefits</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selectedJob.perks.map((p) => (
                    <span key={p} className="badge badge-neutral">
                      {p}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {applyModalJob && (
        <div className="modal-backdrop" onClick={() => setApplyModalJob(null)}>
          <div className="modal-panel" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <h3 style={{ margin: 0 }}>Apply to {applyModalJob.company}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{applyModalJob.title}</div>
              </div>
              <button className="icon-btn" onClick={() => setApplyModalJob(null)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Full Name *</label>
                <input
                  required
                  className="input"
                  style={{ marginTop: 4 }}
                  placeholder="e.g., Aarav Sharma"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Email Address *</label>
                <input
                  required
                  type="email"
                  className="input"
                  style={{ marginTop: 4 }}
                  placeholder="aarav@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Resume / GitHub / Portfolio URL</label>
                <input
                  className="input"
                  style={{ marginTop: 4 }}
                  placeholder="https://github.com/username"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Short Pitch / Cover Note</label>
                <textarea
                  rows={3}
                  className="textarea"
                  style={{ marginTop: 4 }}
                  placeholder="Highlight your top project or relevant tech stack..."
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 6 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setApplyModalJob(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <Send size={15} /> Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Post a Job Modal */}
      {postModalOpen && (
        <div className="modal-backdrop" onClick={() => setPostModalOpen(false)}>
          <div className="modal-panel" style={{ maxWidth: 600 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0 }}>Post a New Opening</h3>
              <button className="icon-btn" onClick={() => setPostModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handlePostJobSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Role Title *</label>
                  <input
                    required
                    className="input"
                    style={{ marginTop: 4 }}
                    placeholder="e.g., Backend Engineer"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Company *</label>
                  <input
                    required
                    className="input"
                    style={{ marginTop: 4 }}
                    placeholder="e.g., Razorpay"
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Location</label>
                  <input
                    className="input"
                    style={{ marginTop: 4 }}
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Compensation</label>
                  <input
                    className="input"
                    style={{ marginTop: 4 }}
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Work Mode</label>
                  <select className="select" style={{ marginTop: 4 }} value={newWorkMode} onChange={(e) => setNewWorkMode(e.target.value as WorkMode)}>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Job Type</label>
                  <select className="select" style={{ marginTop: 4 }} value={newJobType} onChange={(e) => setNewJobType(e.target.value as JobType)}>
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Category</label>
                  <select className="select" style={{ marginTop: 4 }} value={newCat} onChange={(e) => setNewCat(e.target.value as RoleCategory)}>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Data & AI">Data & AI</option>
                    <option value="DevOps & Cloud">DevOps & Cloud</option>
                    <option value="Product & Analyst">Product & Analyst</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Experience Level</label>
                  <select className="select" style={{ marginTop: 4 }} value={newExp} onChange={(e) => setNewExp(e.target.value as ExperienceLevel)}>
                    <option value="Fresher (0-1 yr)">Fresher (0-1 yr)</option>
                    <option value="Early Career (1-3 yrs)">Early Career (1-3 yrs)</option>
                    <option value="Mid-Senior (3+ yrs)">Mid-Senior (3+ yrs)</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Skills (comma-separated)</label>
                <input
                  className="input"
                  style={{ marginTop: 4 }}
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Role Summary</label>
                <textarea
                  rows={3}
                  className="textarea"
                  style={{ marginTop: 4 }}
                  placeholder="Describe what the engineer will build..."
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setPostModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
