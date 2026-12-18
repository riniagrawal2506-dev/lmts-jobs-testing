import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { DashboardHome } from './components/DashboardHome';
import { JobPortal } from './components/JobPortal';
import { PrepHub } from './components/PrepHub';
import { CompaniesHub } from './components/CompaniesHub';
import { DsaSheet } from './components/DsaSheet';
import { INITIAL_JOBS } from './data/jobsData';
import { PRACTICE_QUESTIONS, PREP_TOPICS } from './data/prepData';
import { COMPANIES_DATA } from './data/companiesData';
import { DSA_SHEET_DATA } from './data/dsaSheetData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ApplicationStatus, Job, JobApplication, NavTab, PrepCategory } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('cf_theme', 'light');

  // Job Portal state
  const [customJobs, setCustomJobs] = useLocalStorage<Job[]>('cf_custom_jobs', []);
  const [savedJobIds, setSavedJobIds] = useLocalStorage<string[]>('cf_saved_jobs', ['job-1', 'job-4']);
  const [applications, setApplications] = useLocalStorage<JobApplication[]>('cf_applications', []);

  // Prep Hub state
  const [prepCategory, setPrepCategory] = useState<PrepCategory>('Aptitude');
  const [readTopicIds, setReadTopicIds] = useLocalStorage<string[]>('cf_read_topics', []);
  const [answeredQuestions, setAnsweredQuestions] = useLocalStorage<Record<string, number>>('cf_quiz_answers', {});

  // DSA Sheet state
  const [solvedDsaIds, setSolvedDsaIds] = useLocalStorage<string[]>('cf_dsa_solved', ['dsa-two-sum']);
  const [starredDsaIds, setStarredDsaIds] = useLocalStorage<string[]>('cf_dsa_starred', ['dsa-trapping-rain-water']);
  const [dsaNotes, setDsaNotes] = useLocalStorage<Record<string, string>>('cf_dsa_notes', {});

  // Deep-link targets
  const [targetJobId, setTargetJobId] = useState<string | null>(null);
  const [targetCompanyId, setTargetCompanyId] = useState<string | null>(null);
  const [targetPrepTopicId, setTargetPrepTopicId] = useState<string | null>(null);
  const [targetDsaProblemId, setTargetDsaProblemId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const allJobs = useMemo(() => [...customJobs, ...INITIAL_JOBS], [customJobs]);
  const allDsaProblems = useMemo(() => DSA_SHEET_DATA.flatMap((g) => g.problems), []);

  const handleToggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) => (prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]));
  };

  const handleApplyJob = (application: JobApplication) => {
    setApplications((prev) => [...prev.filter((a) => a.jobId !== application.jobId), application]);
  };

  const handleUpdateAppStatus = (jobId: string, status: ApplicationStatus) => {
    setApplications((prev) => prev.map((a) => (a.jobId === jobId ? { ...a, status } : a)));
  };

  const handleToggleReadTopic = (topicId: string) => {
    setReadTopicIds((prev) => (prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]));
  };

  const handleAnswerQuestion = (questionId: string, optionIndex: number) => {
    setAnsweredQuestions((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetCategoryAnswers = (questionIds: string[]) => {
    setAnsweredQuestions((prev) => {
      const next = { ...prev };
      questionIds.forEach((id) => delete next[id]);
      return next;
    });
  };

  const handleToggleDsaSolved = (problemId: string) => {
    setSolvedDsaIds((prev) => (prev.includes(problemId) ? prev.filter((id) => id !== problemId) : [...prev, problemId]));
  };

  const handleToggleDsaStarred = (problemId: string) => {
    setStarredDsaIds((prev) => (prev.includes(problemId) ? prev.filter((id) => id !== problemId) : [...prev, problemId]));
  };

  const handleSaveDsaNote = (problemId: string, note: string) => {
    setDsaNotes((prev) => ({ ...prev, [problemId]: note }));
  };

  const handleQuickJump = (tab: NavTab, itemId?: string) => {
    setTargetJobId(null);
    setTargetCompanyId(null);
    setTargetPrepTopicId(null);
    setTargetDsaProblemId(null);

    if (tab === 'jobs' && itemId) setTargetJobId(itemId);
    if (tab === 'companies' && itemId) setTargetCompanyId(itemId);
    if (tab === 'prep' && itemId) setTargetPrepTopicId(itemId);
    if (tab === 'dsa' && itemId) setTargetDsaProblemId(itemId);

    setActiveTab(tab);
  };

  const solvedPracticeCount = useMemo(
    () => PRACTICE_QUESTIONS.filter((q) => answeredQuestions[q.id] === q.correctIndex).length,
    [answeredQuestions]
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => handleQuickJump(tab)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        jobs={allJobs}
        companies={COMPANIES_DATA}
        prepTopics={PREP_TOPICS}
        dsaProblems={allDsaProblems}
        onQuickJump={handleQuickJump}
      />

      <main className="container main-content" style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <DashboardHome
            jobs={allJobs}
            savedJobCount={savedJobIds.length}
            appliedCount={applications.length}
            companies={COMPANIES_DATA}
            prepTopics={PREP_TOPICS}
            readTopicIds={readTopicIds}
            totalPracticeCount={PRACTICE_QUESTIONS.length}
            solvedPracticeCount={solvedPracticeCount}
            dsaProblems={allDsaProblems}
            solvedDsaIds={solvedDsaIds}
            onNavigate={(tab) => handleQuickJump(tab)}
            onJumpToJob={(id) => handleQuickJump('jobs', id)}
            onJumpToCompany={(id) => handleQuickJump('companies', id)}
            onJumpToPrep={(cat) => {
              setPrepCategory(cat);
              handleQuickJump('prep');
            }}
            onJumpToDsaProblem={(id) => handleQuickJump('dsa', id)}
          />
        )}

        {activeTab === 'jobs' && (
          <JobPortal
            jobs={allJobs}
            onAddJob={(job) => setCustomJobs((prev) => [job, ...prev])}
            savedJobIds={savedJobIds}
            onToggleSaveJob={handleToggleSaveJob}
            applications={applications}
            onApplyJob={handleApplyJob}
            onUpdateAppStatus={handleUpdateAppStatus}
            initialSelectedJobId={targetJobId}
          />
        )}

        {activeTab === 'prep' && (
          <PrepHub
            topics={PREP_TOPICS}
            questions={PRACTICE_QUESTIONS}
            activeCategory={prepCategory}
            onSelectCategory={setPrepCategory}
            readTopicIds={readTopicIds}
            onToggleReadTopic={handleToggleReadTopic}
            answeredQuestions={answeredQuestions}
            onAnswerQuestion={handleAnswerQuestion}
            onResetCategoryAnswers={handleResetCategoryAnswers}
            initialTopicId={targetPrepTopicId}
          />
        )}

        {activeTab === 'companies' && (
          <CompaniesHub
            companies={COMPANIES_DATA}
            initialCompanyId={targetCompanyId}
            onJumpToPrep={(cat) => {
              setPrepCategory(cat);
              handleQuickJump('prep');
            }}
            onNavigateTab={(tab) => handleQuickJump(tab)}
          />
        )}

        {activeTab === 'dsa' && (
          <DsaSheet
            topics={DSA_SHEET_DATA}
            solvedIds={solvedDsaIds}
            onToggleSolved={handleToggleDsaSolved}
            starredIds={starredDsaIds}
            onToggleStarred={handleToggleDsaStarred}
            personalNotes={dsaNotes}
            onSaveNote={handleSaveDsaNote}
            initialProblemId={targetDsaProblemId}
          />
        )}
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--border)',
          padding: '18px 0',
          color: 'var(--text-muted)',
          fontSize: '0.84rem',
        }}
      >
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}
        >
          <span>CareerForge — Job Portal, Interview Preparation, Hiring Patterns & Topic-wise DSA Sheet</span>
          <span>Progress & applications saved automatically in your browser</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
