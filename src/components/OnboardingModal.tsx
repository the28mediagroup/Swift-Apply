import { useState } from 'react';
import { X } from 'lucide-react';
import { WorkStyle } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  initialWorkStyle: WorkStyle;
  initialApprovalMode: boolean;
  onComplete: (workStyle: WorkStyle, approvalMode: boolean) => void;
  onClose: () => void;
}

const WORK_STYLES: { value: WorkStyle; label: string; note: string }[] = [
  { value: 'any', label: 'Open to any', note: 'Remote, hybrid, or local' },
  { value: 'remote', label: 'Work from home', note: 'Fully remote roles' },
  { value: 'hybrid', label: 'Mix of both', note: 'Hybrid office schedule' },
  { value: 'onsite', label: 'In person', note: 'On-site local roles' },
];

export function OnboardingModal({
  isOpen,
  initialWorkStyle,
  initialApprovalMode,
  onComplete,
  onClose,
}: OnboardingModalProps) {
  const [workStyle, setWorkStyle] = useState<WorkStyle>(initialWorkStyle);
  const [approvalMode, setApprovalMode] = useState<boolean>(initialApprovalMode);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="w-full max-w-xl rounded-[20px] border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#1E40AF]">Welcome setup</p>
            <h2
              id="onboarding-title"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
            >
              Let’s tailor Swift Apply for you
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close welcome setup"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Choose two quick preferences. You can change either anytime in Settings.
        </p>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-slate-900">
            1. What kind of work schedule do you prefer?
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WORK_STYLES.map((option) => {
              const selected = workStyle === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setWorkStyle(option.value)}
                  aria-pressed={selected}
                  className={`min-h-[60px] rounded-[14px] border px-4 py-3 text-left transition-colors ${
                    selected
                      ? 'border-[#2563EB] bg-[#EFF6FF] text-slate-900'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-sm font-semibold">{option.label}</div>
                  <div className="mt-0.5 text-xs text-slate-600">{option.note}</div>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 rounded-[14px] border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                2. Approval Mode (Recommended)
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Always pause so you can read and approve your resume and cover letter before any application is sent.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={approvalMode}
              aria-label="Toggle Approval Mode"
              onClick={() => setApprovalMode((prev) => !prev)}
              className={`relative mt-0.5 inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                approvalMode ? 'bg-[#2563EB]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  approvalMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] rounded-[10px] border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Skip for now
          </button>
          <button
            type="button"
            onClick={() => onComplete(workStyle, approvalMode)}
            className="min-h-[48px] rounded-[10px] bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Save & continue
          </button>
        </div>
      </div>
    </div>
  );
}
