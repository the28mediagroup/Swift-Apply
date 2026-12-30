import { ArrowRight, Compass } from 'lucide-react';
import {
  ApplicationCounts,
  GuidedStepInfo,
  ScreenId,
  SwiftApplyState,
  TourStepId,
} from '../types';
import { getStepCompletionMap, isProfileComplete } from '../utils/swiftApplyLogic';

interface DashboardViewProps {
  state: SwiftApplyState;
  counts: ApplicationCounts;
  nextStep: GuidedStepInfo;
  highlightedTargetId: string | null;
  onNavigate: (screen: ScreenId) => void;
  onStartTour: () => void;
  onOpenOnboarding: () => void;
}

export function DashboardView({
  state,
  counts,
  nextStep,
  highlightedTargetId,
  onNavigate,
  onStartTour,
  onOpenOnboarding,
}: DashboardViewProps) {
  const completion = getStepCompletionMap(state);
  const profileReady = isProfileComplete(state.profile);
  const waitingCount = counts.awaiting_review + counts.queued;
  const activeCount = counts.sent + counts.viewed + counts.interview;
  const completedStepsCount = (Object.keys(completion) as TourStepId[]).filter(
    (k) => completion[k]
  ).length;

  const firstName = state.profile.fullName.trim().split(/\s+/)[0] || '';

  return (
    <div className="space-y-6">
      {/* Calm hero & primary guidance trigger */}
      <section className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-slate-600 tabular-nums">
            {completedStepsCount} of 5 steps ready
            {state.settings.approvalMode ? ' · Approval Mode is on' : ' · Approval Mode is off'}
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {firstName ? `Welcome back, ${firstName}` : 'Your calm job search workspace'}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            Take one comfortable step at a time. Nothing is ever sent without your say-so when Approval Mode is turned on, and your records stay saved privately on this device.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onStartTour}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
          >
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Show me what to do</span>
          </button>
          {!state.progress.onboardingComplete && (
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[10px] border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              Finish welcome setup
            </button>
          )}
        </div>
      </section>

      {/* Recommended next step summary bar */}
      <section
        aria-label="Recommended next step"
        className="flex flex-col justify-between gap-4 rounded-[14px] border border-blue-200 bg-[#EFF6FF] p-5 sm:flex-row sm:items-center"
      >
        <div>
          <p className="text-xs font-semibold text-[#1E40AF]">
            {nextStep.id === 'complete'
              ? 'Everything is up to date'
              : `Suggested next step · ${nextStep.stepNumber} of ${nextStep.totalSteps}`}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">{nextStep.title}</h2>
          <p className="mt-1 text-sm text-slate-700">{nextStep.description}</p>
        </div>
        <button
          type="button"
          onClick={() =>
            nextStep.targetScreen === 'onboarding'
              ? onOpenOnboarding()
              : onNavigate(nextStep.targetScreen)
          }
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-blue-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#1E40AF] transition-colors hover:bg-blue-50"
        >
          <span>{nextStep.actionLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Four core step cards — numbered to match 5-step guided tour (Step 1 is Welcome setup) */}
      <section aria-label="Your steps" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Card: Profile (Tour Step 2) */}
        <article
          id="tour-card-profile"
          className={`flex flex-col justify-between rounded-[14px] border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm ${
            highlightedTargetId === 'tour-card-profile' ? 'tour-spotlight' : ''
          }`}
        >
          <div>
            <p className="text-xs font-semibold text-slate-600">
              Step 2 · {profileReady ? 'Ready' : 'Needs details'}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-slate-900">Build Your Profile</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {profileReady
                ? `${state.profile.fullName} · ${state.profile.targetRole}. Keep your summary and past roles current so new drafts stay accurate.`
                : 'Add your contact details, the kind of role you want, and a short summary about your strengths.'}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {state.profile.experience.length} experience{' '}
              {state.profile.experience.length === 1 ? 'entry' : 'entries'}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              <span>{profileReady ? 'Edit profile' : 'Start profile'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Card: Find Jobs (Tour Step 3) */}
        <article
          id="tour-card-jobs"
          className={`flex flex-col justify-between rounded-[14px] border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm ${
            highlightedTargetId === 'tour-card-jobs' ? 'tour-spotlight' : ''
          }`}
        >
          <div>
            <p className="text-xs font-semibold text-slate-600">
              Step 3 · {completion.find_jobs ? 'Explored' : 'Up next'}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-slate-900">Find Jobs</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Browse calm, clearly written openings matched to your schedule preference and add good fits to your review list with one click.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {state.savedJobIds.length} saved · Preference:{' '}
              {state.settings.preferredWorkStyle === 'any'
                ? 'Any schedule'
                : state.settings.preferredWorkStyle}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              <span>Browse jobs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Card: Review & Approve (Tour Step 4) */}
        <article
          id="tour-card-review"
          className={`flex flex-col justify-between rounded-[14px] border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm ${
            highlightedTargetId === 'tour-card-review' ? 'tour-spotlight' : ''
          }`}
        >
          <div>
            <p className="text-xs font-semibold text-slate-600 tabular-nums">
              Step 4 · {waitingCount > 0 ? `${waitingCount} waiting` : 'All caught up'}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-slate-900">Review & Approve</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Read and gently edit each tailored resume and cover letter before sending. When you send, Swift Apply saves an exact snapshot.
            </p>

            {/* Balanced pending breakdown matching Track Applications rhythm */}
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-slate-100 pt-3.5 tabular-nums">
              <div>
                <dt className="text-xs text-amber-800">Awaiting review</dt>
                <dd className="mt-0.5 text-lg font-bold text-amber-800">
                  {counts.awaiting_review}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Queued</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-800">
                  {counts.queued}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-slate-500">Approval mode</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-800">
                  {state.settings.approvalMode ? 'On · pause before sending' : 'Off · direct queue'}
                </dd>
              </div>
            </dl>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {waitingCount} ready for final look
            </span>
            <button
              type="button"
              onClick={() => onNavigate('review')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              <span>Open review queue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Card: Track Applications (Tour Step 5 · Live Counts) */}
        <article
          id="tour-card-track"
          className={`flex flex-col justify-between rounded-[14px] border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm ${
            highlightedTargetId === 'tour-card-track' ? 'tour-spotlight' : ''
          }`}
          data-testid="dashboard-track-card"
        >
          <div>
            <p className="text-xs font-semibold text-slate-600 tabular-nums">
              Step 5 · {counts.all} total tracked
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-slate-900">Track Applications</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Follow every application from queued to interview and reopen the exact resume and cover letter snapshot you sent.
            </p>

            {/* Clean live status breakdown — tabular figures, no pill clutter */}
            <dl className="mt-4 grid grid-cols-3 gap-x-4 gap-y-2.5 border-t border-slate-100 pt-3.5 tabular-nums">
              <div>
                <dt className="text-xs text-slate-500">Queued</dt>
                <dd
                  className="mt-0.5 text-lg font-bold text-slate-800"
                  data-testid="count-queued"
                >
                  {counts.queued}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-amber-800">Awaiting</dt>
                <dd
                  className="mt-0.5 text-lg font-bold text-amber-800"
                  data-testid="count-awaiting_review"
                >
                  {counts.awaiting_review}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-blue-800">Sent</dt>
                <dd
                  className="mt-0.5 text-lg font-bold text-blue-800"
                  data-testid="count-sent"
                >
                  {counts.sent}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-indigo-800">Viewed</dt>
                <dd
                  className="mt-0.5 text-lg font-bold text-indigo-800"
                  data-testid="count-viewed"
                >
                  {counts.viewed}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-emerald-800">Interview</dt>
                <dd
                  className="mt-0.5 text-lg font-bold text-emerald-800"
                  data-testid="count-interview"
                >
                  {counts.interview}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-red-800">Rejected</dt>
                <dd
                  className="mt-0.5 text-lg font-bold text-red-800"
                  data-testid="count-rejected"
                >
                  {counts.rejected}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {activeCount} active in progress
            </span>
            <button
              type="button"
              onClick={() => onNavigate('track')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              <span>Open tracker</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}
