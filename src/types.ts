export type ScreenId = 'home' | 'profile' | 'jobs' | 'review' | 'track';

export type ApplicationStatus =
  | 'queued'
  | 'awaiting_review'
  | 'sent'
  | 'viewed'
  | 'interview'
  | 'rejected';

export type StatusFilter = 'all' | ApplicationStatus;

export type TourStepId = 'onboarding' | 'profile' | 'find_jobs' | 'review' | 'track';

export type WorkStyle = 'remote' | 'hybrid' | 'onsite' | 'any';

export type TextSize = 'base' | 'lg';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  targetRole: string;
  summary: string;
  skills: string;
  education: string;
  experience: ExperienceItem[];
}

export interface JobListing {
  id: string;
  company: string;
  role: string;
  location: string;
  workStyle: Exclude<WorkStyle, 'any'>;
  schedule: string;
  payRange: string;
  summary: string;
  fitNote: string;
  requirements: string[];
  postedLabel: string;
}

export interface DocumentSnapshot {
  resumeText: string;
  coverLetterText: string;
  capturedAt: string;
  recipientCompany: string;
  recipientRole: string;
}

export interface ApplicationRecord {
  id: string;
  jobId: string;
  company: string;
  role: string;
  location: string;
  payRange: string;
  date: string; // ISO date string YYYY-MM-DD or timestamp
  status: ApplicationStatus;
  draftResume: string;
  draftCoverLetter: string;
  sentSnapshot: DocumentSnapshot | null;
  notes: string;
  updatedAt: string;
}

export interface AppSettings {
  approvalMode: boolean;
  textSize: TextSize;
  preferredWorkStyle: WorkStyle;
}

export interface AppProgress {
  onboardingComplete: boolean;
  jobsExplored: boolean;
  trackVisited: boolean;
}

export interface SwiftApplyState {
  version: number;
  profile: UserProfile;
  settings: AppSettings;
  progress: AppProgress;
  applications: ApplicationRecord[];
  savedJobIds: string[];
  hasBeenCleared: boolean;
}

export interface ApplicationCounts {
  all: number;
  queued: number;
  awaiting_review: number;
  sent: number;
  viewed: number;
  interview: number;
  rejected: number;
}

export interface GuidedStepInfo {
  id: TourStepId | 'complete';
  stepNumber: number; // 1..5, or 5 when complete
  totalSteps: number;
  title: string;
  description: string;
  actionLabel: string;
  targetScreen: ScreenId | 'onboarding';
  targetElementId: string;
  isComplete: boolean;
}

export interface StatusMeta {
  value: ApplicationStatus;
  label: string;
  shortLabel: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
}
