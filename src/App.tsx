import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { createSeedState, SEED_JOBS } from './data/seedData';
import {
  ApplicationRecord,
  ApplicationStatus,
  JobListing,
  ScreenId,
  SwiftApplyState,
  TextSize,
  UserProfile,
  WorkStyle,
} from './types';
import { clearStoredState, loadState, saveState } from './utils/storage';
import {
  approveAndSendApplication,
  buildEmptyState,
  buildExportPayload,
  buildGuidedTourSteps,
  computeApplicationCounts,
  createApplicationFromJob,
  getNextGuidedStep,
} from './utils/swiftApplyLogic';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ProfileView } from './components/ProfileView';
import { FindJobsView } from './components/FindJobsView';
import { ReviewView } from './components/ReviewView';
import { TrackApplicationsView } from './components/TrackApplicationsView';
import { SentSnapshotModal } from './components/SentSnapshotModal';
import { SettingsDrawer } from './components/SettingsDrawer';
import { OnboardingModal } from './components/OnboardingModal';
import { GuidedTourOverlay } from './components/GuidedTourOverlay';

export default function App() {
  const [state, setState] = useState<SwiftApplyState>(() => loadState());
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [snapshotApp, setSnapshotApp] = useState<ApplicationRecord | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  // Persist every state change locally
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Keep accessible reading text size synced to <html data-text-size="...">
  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', state.settings.textSize);
  }, [state.settings.textSize]);

  // Gentle auto-dismiss toast banner
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const counts = useMemo(
    () => computeApplicationCounts(state.applications),
    [state.applications]
  );

  const tourSteps = useMemo(() => buildGuidedTourSteps(state), [state]);
  const nextStep = useMemo(() => getNextGuidedStep(state), [state]);

  const highlightedTargetId = useMemo(() => {
    if (!tourOpen) return null;
    return tourSteps[tourStepIndex]?.targetElementId ?? null;
  }, [tourOpen, tourSteps, tourStepIndex]);

  const showNotice = (message: string) => setToast(message);

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
    if (screen === 'jobs' && !state.progress.jobsExplored) {
      setState((prev) => ({
        ...prev,
        progress: { ...prev.progress, jobsExplored: true },
      }));
    }
    if (screen === 'track' && !state.progress.trackVisited) {
      setState((prev) => ({
        ...prev,
        progress: { ...prev.progress, trackVisited: true },
      }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTour = () => {
    const firstIncompleteIndex = tourSteps.findIndex((s) => !s.isComplete);
    const startIndex = firstIncompleteIndex >= 0 ? firstIncompleteIndex : 0;
    setTourStepIndex(startIndex);
    setActiveScreen('home');
    setTourOpen(true);

    const targetId = tourSteps[startIndex]?.targetElementId;
    if (targetId && targetId !== 'tour-onboarding') {
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  };

  const handleTourSelectStep = (idx: number) => {
    setTourStepIndex(idx);
    const targetId = tourSteps[idx]?.targetElementId;
    if (targetId && targetId !== 'tour-onboarding' && activeScreen === 'home') {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleTourGoToStep = (target: ScreenId | 'onboarding') => {
    setTourOpen(false);
    if (target === 'onboarding') {
      setOnboardingOpen(true);
    } else {
      handleNavigate(target);
    }
  };

  const handleCompleteOnboarding = (
    preferredWorkStyle: WorkStyle,
    approvalMode: boolean
  ) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        preferredWorkStyle,
        approvalMode,
      },
      progress: {
        ...prev.progress,
        onboardingComplete: true,
      },
    }));
    setOnboardingOpen(false);
    showNotice('Welcome preferences saved.');
  };

  const handleSaveProfile = (profile: UserProfile) => {
    setState((prev) => ({
      ...prev,
      profile,
    }));
    showNotice('Profile saved.');
  };

  const handleQueueJob = (job: JobListing) => {
    setState((prev) => {
      if (prev.applications.some((app) => app.jobId === job.id)) return prev;
      const newApp = createApplicationFromJob(
        job,
        prev.profile,
        prev.settings.approvalMode
      );
      return {
        ...prev,
        savedJobIds: prev.savedJobIds.includes(job.id)
          ? prev.savedJobIds
          : [...prev.savedJobIds, job.id],
        progress: { ...prev.progress, jobsExplored: true },
        applications: [newApp, ...prev.applications],
      };
    });
    showNotice(
      state.settings.approvalMode
        ? `Added ${job.company} to Review & Approve.`
        : `Queued ${job.company} in Track Applications.`
    );
  };

  const handleSaveDraft = (
    appId: string,
    resumeText: string,
    coverLetterText: string
  ) => {
    const nowIso = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) =>
        app.id === appId
          ? {
              ...app,
              draftResume: resumeText,
              draftCoverLetter: coverLetterText,
              updatedAt: nowIso,
            }
          : app
      ),
    }));
  };

  const handleApproveAndSend = (
    appId: string,
    resumeText: string,
    coverLetterText: string
  ) => {
    const nowIso = new Date().toISOString();
    const target = state.applications.find((a) => a.id === appId);
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) =>
        app.id === appId
          ? approveAndSendApplication(app, resumeText, coverLetterText, nowIso)
          : app
      ),
    }));
    if (target) {
      showNotice(`Application sent to ${target.company}. Exact snapshot saved.`);
    }
  };

  const handleStatusChange = (appId: string, nextStatus: ApplicationStatus) => {
    const nowIso = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) => {
        if (app.id !== appId) return app;
        const movingToSubmitted =
          (nextStatus === 'sent' ||
            nextStatus === 'viewed' ||
            nextStatus === 'interview') &&
          !app.sentSnapshot;
        return {
          ...app,
          status: nextStatus,
          sentSnapshot: movingToSubmitted
            ? {
                resumeText: app.draftResume,
                coverLetterText: app.draftCoverLetter,
                capturedAt: nowIso,
                recipientCompany: app.company,
                recipientRole: app.role,
              }
            : app.sentSnapshot,
          updatedAt: nowIso,
        };
      }),
    }));
    showNotice('Application status updated.');
  };

  const handleToggleApprovalMode = (enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, approvalMode: enabled },
    }));
  };

  const handleChangeTextSize = (size: TextSize) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, textSize: size },
    }));
  };

  const handleExportData = () => {
    const payload = buildExportPayload(state);
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `swift-apply-data-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotice('Your Swift Apply data export is downloading.');
  };

  const handleDeleteAllData = () => {
    clearStoredState();
    const empty = buildEmptyState();
    setState(empty);
    setSnapshotApp(null);
    setTourOpen(false);
    setSettingsOpen(false);
    setActiveScreen('home');
    showNotice('All saved Swift Apply data has been deleted.');
  };

  const handleRestoreSampleData = () => {
    const seed = createSeedState();
    setState(seed);
    showNotice('Sample Swift Apply data restored.');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main
        className={`mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 ${
          tourOpen ? 'pb-56' : ''
        }`}
      >
        {activeScreen === 'home' && (
          <DashboardView
            state={state}
            counts={counts}
            nextStep={nextStep}
            highlightedTargetId={highlightedTargetId}
            onNavigate={handleNavigate}
            onStartTour={handleStartTour}
            onOpenOnboarding={() => setOnboardingOpen(true)}
          />
        )}

        {activeScreen === 'profile' && (
          <ProfileView
            profile={state.profile}
            onSaveProfile={handleSaveProfile}
          />
        )}

        {activeScreen === 'jobs' && (
          <FindJobsView
            jobs={SEED_JOBS}
            applications={state.applications}
            preferredWorkStyle={state.settings.preferredWorkStyle}
            onQueueJob={handleQueueJob}
            onOpenReview={() => handleNavigate('review')}
            onOpenTrack={() => handleNavigate('track')}
          />
        )}

        {activeScreen === 'review' && (
          <ReviewView
            applications={state.applications}
            approvalMode={state.settings.approvalMode}
            onApproveAndSend={handleApproveAndSend}
            onSaveDraft={handleSaveDraft}
            onNavigateJobs={() => handleNavigate('jobs')}
            onNavigateTrack={() => handleNavigate('track')}
          />
        )}

        {activeScreen === 'track' && (
          <TrackApplicationsView
            applications={state.applications}
            counts={counts}
            hasBeenCleared={state.hasBeenCleared}
            onStatusChange={handleStatusChange}
            onOpenSnapshot={(app) => setSnapshotApp(app)}
            onNavigateJobs={() => handleNavigate('jobs')}
            onRestoreSampleData={handleRestoreSampleData}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>Swift Apply · Saved privately on your device</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleStartTour}
              className="font-semibold text-slate-600 hover:text-slate-900 hover:underline"
            >
              Show me what to do
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="font-semibold text-slate-600 hover:text-slate-900 hover:underline"
            >
              Settings & Data
            </button>
          </div>
        </div>
      </footer>

      {/* Live polite toast feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-[12px] border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      <SentSnapshotModal
        application={snapshotApp}
        onClose={() => setSnapshotApp(null)}
      />

      <SettingsDrawer
        isOpen={settingsOpen}
        settings={state.settings}
        applicationCount={state.applications.length}
        onClose={() => setSettingsOpen(false)}
        onToggleApprovalMode={handleToggleApprovalMode}
        onChangeTextSize={handleChangeTextSize}
        onExportData={handleExportData}
        onDeleteAllData={handleDeleteAllData}
        onRestoreSampleData={handleRestoreSampleData}
      />

      <OnboardingModal
        isOpen={onboardingOpen}
        initialWorkStyle={state.settings.preferredWorkStyle}
        initialApprovalMode={state.settings.approvalMode}
        onComplete={handleCompleteOnboarding}
        onClose={() => setOnboardingOpen(false)}
      />

      <GuidedTourOverlay
        isOpen={tourOpen}
        steps={tourSteps}
        currentStepIndex={tourStepIndex}
        onSelectStep={handleTourSelectStep}
        onGoToStep={handleTourGoToStep}
        onClose={() => setTourOpen(false)}
      />
    </div>
  );
}
