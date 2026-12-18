export type NavTab = 'home' | 'jobs' | 'prep' | 'companies' | 'dsa';

export type JobType = 'Full-time' | 'Internship' | 'Contract';
export type ExperienceLevel = 'Fresher (0-1 yr)' | 'Early Career (1-3 yrs)' | 'Mid-Senior (3+ yrs)';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type RoleCategory = 'Software Engineering' | 'Frontend' | 'Backend' | 'Data & AI' | 'DevOps & Cloud' | 'Product & Analyst';

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogoColor: string;
  location: string;
  workMode: WorkMode;
  jobType: JobType;
  experience: ExperienceLevel;
  category: RoleCategory;
  salary: string;
  salaryNumericLpa: number;
  postedAgo: string;
  applicants: number;
  skills: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
  featured?: boolean;
}

export type ApplicationStatus = 'Applied' | 'Shortlisted' | 'Interviewing' | 'Offer';

export interface JobApplication {
  jobId: string;
  appliedAt: string;
  status: ApplicationStatus;
  applicantName: string;
  email: string;
  portfolioUrl: string;
  coverNote: string;
}

export type PrepCategory = 'Aptitude' | 'DSA' | 'Technical' | 'HR';

export interface PrepNoteSection {
  heading: string;
  content: string;
  bullets?: string[];
  formulaOrKey?: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface PrepTopic {
  id: string;
  category: PrepCategory;
  title: string;
  subtitle: string;
  readTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  sections: PrepNoteSection[];
}

export interface PracticeQuestion {
  id: string;
  category: PrepCategory;
  topicId: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  codeBlock?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

export type CompanyTier = 'Product / FAANG+' | 'Fintech' | 'Service & Consulting' | 'Startup / Unicorn';

export interface ExamPatternSection {
  section: string;
  questions: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Easy-Medium' | 'Medium-Hard';
  notes: string;
}

export interface HiringRound {
  roundNumber: number;
  title: string;
  mode: string;
  duration: string;
  description: string;
}

export interface CompanyProcess {
  id: string;
  name: string;
  tagline: string;
  tier: CompanyTier;
  logoText: string;
  accentColor: string;
  hiringTracks: string[];
  rolesOffered: string[];
  ctcRange: string;
  eligibility: {
    cgpa: string;
    backlogs: string;
    branches: string;
    degree: string;
    gapYear: string;
  };
  rounds: HiringRound[];
  examPattern: ExamPatternSection[];
  syllabus: {
    aptitude: string[];
    codingDsa: string[];
    coreCs: string[];
    domainAndHr: string[];
  };
  tips: string[];
  frequentlyAsked: string[];
}

export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface DsaProblem {
  id: string;
  topicId: string;
  title: string;
  difficulty: DsaDifficulty;
  pattern: string;
  companies: string[];
  timeComplexity: string;
  spaceComplexity: string;
  statement: string;
  intuition: string;
  approachSteps: string[];
  code: {
    python: string;
    cpp: string;
    javascript: string;
  };
}

export interface DsaTopicGroup {
  id: string;
  title: string;
  description: string;
  order: number;
  problems: DsaProblem[];
}
