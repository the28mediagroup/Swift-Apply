import {
  ApplicationCounts,
  ApplicationRecord,
  ApplicationStatus,
  GuidedStepInfo,
  JobListing,
  StatusFilter,
  StatusMeta,
  SwiftApplyState,
  TourStepId,
  UserProfile,
} from '../types';

export const STATUS_ORDER: ApplicationStatus[] = [
  'queued',
  'awaiting_review',
  'sent',
  'viewed',
  'interview',
  'rejected',
];

export const STATUS_META: Record<ApplicationStatus, StatusMeta> = {
  queued: {
    value: 'queued',
    label: 'Queued',
    shortLabel: 'Queued',
    textClass: 'text-slate-700',
    bgClass: 'bg-slate-100',
    borderClass: 'border-slate-300',
  },
  awaiting_review: {
    value: 'awaiting_review',
    label: 'Awaiting Review',
    shortLabel: 'Awaiting Review',
    textClass: 'text-amber-800',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300',
  },
  sent: {
    value: 'sent',
    label: 'Sent',
    shortLabel: 'Sent',
    textClass: 'text-blue-800',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-300',
  },
  viewed: {
    value: 'viewed',
    label: 'Viewed',
    shortLabel: 'Viewed',
    textClass: 'text-indigo-800',
    bgClass: 'bg-indigo-50',
    borderClass: 'border-indigo-300',
  },
  interview: {
    value: 'interview',
    label: 'Interview',
    shortLabel: 'Interview',
    textClass: 'text-emerald-800',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300',
  },
  rejected: {
    value: 'rejected',
    label: 'Rejected',
    shortLabel: 'Rejected',
    textClass: 'text-red-800',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-300',
  },
};

export function computeApplicationCounts(
  applications: ApplicationRecord[]
): ApplicationCounts {
  const counts: ApplicationCounts = {
    all: applications.length,
    queued: 0,
    awaiting_review: 0,
    sent: 0,
    viewed: 0,
    interview: 0,
    rejected: 0,
  };

  for (const app of applications) {
    counts[app.status] += 1;
  }

  return counts;
}

export function filterApplications(
  applications: ApplicationRecord[],
  statusFilter: StatusFilter,
  searchQuery: string
): ApplicationRecord[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return applications.filter((app) => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;
    return (
      app.company.toLowerCase().includes(normalizedQuery) ||
      app.role.toLowerCase().includes(normalizedQuery) ||
      app.location.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function isProfileComplete(profile: UserProfile): boolean {
  return Boolean(
    profile.fullName.trim() &&
      profile.email.trim() &&
      profile.targetRole.trim() &&
      profile.summary.trim()
  );
}

export function getStepCompletionMap(
  state: SwiftApplyState
): Record<TourStepId, boolean> {
  const counts = computeApplicationCounts(state.applications);
  const onboardingDone = state.progress.onboardingComplete;
  const profileDone = isProfileComplete(state.profile);
  const findJobsDone =
    state.progress.jobsExplored ||
    state.savedJobIds.length > 0 ||
    state.applications.length > 0;
  const hasSentOrFurther =
    counts.sent > 0 ||
    counts.viewed > 0 ||
    counts.interview > 0 ||
    counts.rejected > 0;
  const hasPendingReview = counts.awaiting_review > 0 || counts.queued > 0;
  const reviewDone = hasSentOrFurther && !hasPendingReview;
  const trackDone = state.progress.trackVisited && hasSentOrFurther;

  return {
    onboarding: onboardingDone,
    profile: profileDone,
    find_jobs: findJobsDone,
    review: reviewDone,
    track: trackDone,
  };
}

export const TOUR_ORDER: TourStepId[] = [
  'onboarding',
  'profile',
  'find_jobs',
  'review',
  'track',
];

export function buildGuidedTourSteps(state: SwiftApplyState): GuidedStepInfo[] {
  const done = getStepCompletionMap(state);
  const counts = computeApplicationCounts(state.applications);
  const pendingCount = counts.awaiting_review + counts.queued;

  return [
    {
      id: 'onboarding',
      stepNumber: 1,
      totalSteps: 5,
      title: 'Step 1: Welcome setup',
      description:
        'Pick your preferred work schedule and whether you want to review every application before it goes out.',
      actionLabel: done.onboarding ? 'Review welcome setup' : 'Finish welcome setup',
      targetScreen: 'onboarding',
      targetElementId: 'tour-onboarding',
      isComplete: done.onboarding,
    },
    {
      id: 'profile',
      stepNumber: 2,
      totalSteps: 5,
      title: 'Step 2: Build your profile',
      description:
        'Add your contact info, target role, and a short summary so Swift Apply can prepare tailored drafts automatically.',
      actionLabel: done.profile ? 'Update your profile' : 'Complete your profile',
      targetScreen: 'profile',
      targetElementId: 'tour-card-profile',
      isComplete: done.profile,
    },
    {
      id: 'find_jobs',
      stepNumber: 3,
      totalSteps: 5,
      title: 'Step 3: Find fitting jobs',
      description:
        'Browse calm, plain-English job listings and queue any role you like into your personal review list.',
      actionLabel: 'Browse jobs',
      targetScreen: 'jobs',
      targetElementId: 'tour-card-jobs',
      isComplete: done.find_jobs,
    },
    {
      id: 'review',
      stepNumber: 4,
      totalSteps: 5,
      title: 'Step 4: Review & approve',
      description:
        pendingCount > 0
          ? `You have ${pendingCount} application${pendingCount === 1 ? '' : 's'} waiting for review. Check the resume and cover letter, then approve when ready.`
          : 'Open your review queue to double-check a tailored resume and cover letter before sending.',
      actionLabel: pendingCount > 0 ? `Review ${pendingCount} waiting` : 'Open review queue',
      targetScreen: 'review',
      targetElementId: 'tour-card-review',
      isComplete: done.review,
    },
    {
      id: 'track',
      stepNumber: 5,
      totalSteps: 5,
      title: 'Step 5: Track applications',
      description:
        'See every application by status, update progress after replies or interviews, and open the exact version you sent.',
      actionLabel: 'Open tracker',
      targetScreen: 'track',
      targetElementId: 'tour-card-track',
      isComplete: done.track,
    },
  ];
}

export function getNextGuidedStep(state: SwiftApplyState): GuidedStepInfo {
  const steps = buildGuidedTourSteps(state);
  const firstIncomplete = steps.find((step) => !step.isComplete);
  if (firstIncomplete) {
    return firstIncomplete;
  }

  const counts = computeApplicationCounts(state.applications);
  return {
    id: 'complete',
    stepNumber: 5,
    totalSteps: 5,
    title: 'All steps are complete',
    description: `You are tracking ${counts.all} application${counts.all === 1 ? '' : 's'}. You can keep updating statuses in Track Applications or browse new roles anytime.`,
    actionLabel: 'View Track Applications',
    targetScreen: 'track',
    targetElementId: 'tour-card-track',
    isComplete: true,
  };
}

export function generateResumeDraft(profile: UserProfile, job: JobListing): string {
  const name = profile.fullName.trim() || 'Your Name';
  const contactParts = [profile.email.trim(), profile.phone.trim(), profile.location.trim()].filter(
    Boolean
  );
  const skillsLine = profile.skills.trim()
    ? profile.skills.trim()
    : 'Clear communication, organization, customer care, scheduling';

  const experienceBlock =
    profile.experience.length > 0
      ? profile.experience
          .map((item) => `${item.role} — ${item.company} (${item.period})\n• ${item.highlights}`)
          .join('\n\n')
      : `${profile.targetRole.trim() || 'Professional Experience'}\n• Supported customers and coworkers with calm, dependable service.`;

  return [
    name.toUpperCase(),
    contactParts.join('  |  '),
    '',
    `TARGET ROLE: ${job.role} at ${job.company}`,
    '',
    'SUMMARY',
    profile.summary.trim() ||
      `Dependable candidate applying for the ${job.role} role at ${job.company}.`,
    '',
    'RELEVANT SKILLS',
    skillsLine,
    '',
    'EXPERIENCE',
    experienceBlock,
    '',
    profile.education.trim() ? `EDUCATION\n${profile.education.trim()}` : '',
  ]
    .filter((line, index, arr) => !(line === '' && arr[index - 1] === ''))
    .join('\n')
    .trim();
}

export function generateCoverLetterDraft(
  profile: UserProfile,
  job: JobListing,
  dateLabel: string
): string {
  const name = profile.fullName.trim() || 'Your Name';
  const contact = [profile.email.trim(), profile.phone.trim()].filter(Boolean).join(' · ');

  return [
    dateLabel,
    '',
    `Hiring Team`,
    `${job.company}`,
    `${job.location}`,
    '',
    `Dear Hiring Team,`,
    '',
    `I am writing to apply for the ${job.role} position at ${job.company}. ${job.fitNote}.`,
    '',
    `${profile.summary.trim() || 'I bring steady reliability, friendly communication, and genuine care for helping people every day.'}`,
    '',
    `I would welcome the opportunity to discuss how my background can support your team. Thank you for your time and consideration.`,
    '',
    `Warm regards,`,
    name,
    contact,
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .trim();
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(isoDate.includes('T') ? isoDate : `${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function createApplicationFromJob(
  job: JobListing,
  profile: UserProfile,
  approvalMode: boolean,
  nowIso: string = new Date().toISOString()
): ApplicationRecord {
  const dateOnly = nowIso.slice(0, 10);
  const formattedDate = formatShortDate(dateOnly);

  return {
    id: `app-${job.id}-${Date.now()}`,
    jobId: job.id,
    company: job.company,
    role: job.role,
    location: job.location,
    payRange: job.payRange,
    date: dateOnly,
    status: approvalMode ? 'awaiting_review' : 'queued',
    draftResume: generateResumeDraft(profile, job),
    draftCoverLetter: generateCoverLetterDraft(profile, job, formattedDate),
    sentSnapshot: null,
    notes: '',
    updatedAt: nowIso,
  };
}

export function approveAndSendApplication(
  application: ApplicationRecord,
  resumeText: string,
  coverLetterText: string,
  nowIso: string = new Date().toISOString()
): ApplicationRecord {
  const dateOnly = nowIso.slice(0, 10);
  return {
    ...application,
    status: 'sent',
    date: dateOnly,
    draftResume: resumeText,
    draftCoverLetter: coverLetterText,
    sentSnapshot: {
      resumeText,
      coverLetterText,
      capturedAt: nowIso,
      recipientCompany: application.company,
      recipientRole: application.role,
    },
    updatedAt: nowIso,
  };
}

export function buildExportPayload(state: SwiftApplyState, exportedAt: string = new Date().toISOString()) {
  return {
    application: 'Swift Apply',
    schemaVersion: state.version,
    exportedAt,
    profile: state.profile,
    settings: state.settings,
    progress: state.progress,
    savedJobIds: state.savedJobIds,
    applications: state.applications,
  };
}

export function buildEmptyState(): SwiftApplyState {
  return {
    version: 1,
    profile: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      targetRole: '',
      summary: '',
      skills: '',
      education: '',
      experience: [],
    },
    settings: {
      approvalMode: true,
      textSize: 'base',
      preferredWorkStyle: 'any',
    },
    progress: {
      onboardingComplete: false,
      jobsExplored: false,
      trackVisited: false,
    },
    applications: [],
    savedJobIds: [],
    hasBeenCleared: true,
  };
}
