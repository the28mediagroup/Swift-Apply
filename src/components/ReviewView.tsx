import { useEffect, useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { ApplicationRecord } from '../types';
import { formatShortDate, STATUS_META } from '../utils/swiftApplyLogic';

interface ReviewViewProps {
  applications: ApplicationRecord[];
  approvalMode: boolean;
  onApproveAndSend: (
    appId: string,
    resumeText: string,
    coverLetterText: string
  ) => void;
  onSaveDraft: (
    appId: string,
    resumeText: string,
    coverLetterText: string
  ) => void;
  onNavigateJobs: () => void;
  onNavigateTrack: () => void;
}

export function ReviewView({
  applications,
  approvalMode,
  onApproveAndSend,
  onSaveDraft,
  onNavigateJobs,
  onNavigateTrack,
}: ReviewViewProps) {
  const pendingApps = applications.filter(
    (app) => app.status === 'awaiting_review' || app.status === 'queued'
  );
  const [selectedId, setSelectedId] = useState<string>(pendingApps[0]?.id ?? '');
  const activeApp =
    pendingApps.find((app) => app.id === selectedId) ?? pendingApps[0] ?? null;

  const [resumeDraft, setResumeDraft] = useState(activeApp?.draftResume ?? '');
  const [coverDraft, setCoverDraft] = useState(activeApp?.draftCoverLetter ?? '');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (activeApp) {
      setSelectedId(activeApp.id);
      setResumeDraft(activeApp.draftResume);
      setCoverDraft(activeApp.draftCoverLetter);
      setStatusMessage('');
    }
  }, [activeApp?.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Review & Approve
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Read your resume and cover letter before sending. When you approve an application, Swift Apply stores an exact copy in Track Applications.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-600">
          Approval Mode: {approvalMode ? 'On (manual check)' : 'Off'}
        </p>
      </div>

      {!activeApp ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            Your review queue is clear
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Every waiting application has been handled. You can check past snapshots in Track Applications or add another opening from Find Jobs.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onNavigateTrack}
              className="min-h-[46px] rounded-[10px] border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Open Track Applications
            </button>
            <button
              type="button"
              onClick={onNavigateJobs}
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[10px] bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <span>Browse more jobs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left queue list */}
          <aside
            aria-label="Applications waiting for review"
            className="space-y-2 lg:col-span-4"
          >
            <h2 className="px-1 text-sm font-semibold text-slate-700 tabular-nums">
              Waiting list ({pendingApps.length})
            </h2>
            <div className="divide-y divide-slate-200 overflow-hidden rounded-[14px] border border-slate-200 bg-white">
              {pendingApps.map((app) => {
                const selected = app.id === activeApp.id;
                const meta = STATUS_META[app.status];
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedId(app.id)}
                    aria-current={selected ? 'true' : undefined}
                    className={`w-full px-4 py-4 text-left transition-colors ${
                      selected
                        ? 'bg-[#EFF6FF]'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{app.role}</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {app.company} · {formatShortDate(app.date)}
                    </p>
                    <p className={`mt-1.5 text-xs font-semibold ${meta.textClass}`}>
                      {meta.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right editor panel */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 lg:col-span-8">
            <div className="border-b border-slate-100 pb-4">
              <p className="text-xs font-medium text-slate-500">
                {activeApp.company} · {activeApp.location} · {activeApp.payRange}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                {activeApp.role}
              </h2>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <label
                  htmlFor="review-resume"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Resume draft
                </label>
                <textarea
                  id="review-resume"
                  rows={10}
                  value={resumeDraft}
                  onChange={(e) => {
                    setResumeDraft(e.target.value);
                    setStatusMessage('');
                  }}
                  className="mt-2 w-full rounded-[10px] border border-slate-300 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="review-cover"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Cover letter draft
                </label>
                <textarea
                  id="review-cover"
                  rows={8}
                  value={coverDraft}
                  onChange={(e) => {
                    setCoverDraft(e.target.value);
                    setStatusMessage('');
                  }}
                  className="mt-2 w-full rounded-[10px] border border-slate-300 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-[#2563EB] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div aria-live="polite" className="text-sm font-medium text-emerald-700">
                {statusMessage && (
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {statusMessage}
                  </span>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onSaveDraft(activeApp.id, resumeDraft, coverDraft);
                    setStatusMessage('Draft saved.');
                  }}
                  className="min-h-[48px] rounded-[10px] border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Save draft
                </button>
                <button
                  type="button"
                  onClick={() => onApproveAndSend(activeApp.id, resumeDraft, coverDraft)}
                  className="min-h-[48px] rounded-[10px] bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Approve & Send Application
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
