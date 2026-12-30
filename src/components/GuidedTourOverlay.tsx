import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { GuidedStepInfo, ScreenId } from '../types';

interface GuidedTourOverlayProps {
  isOpen: boolean;
  steps: GuidedStepInfo[];
  currentStepIndex: number;
  onSelectStep: (index: number) => void;
  onGoToStep: (targetScreen: ScreenId | 'onboarding') => void;
  onClose: () => void;
}

export function GuidedTourOverlay({
  isOpen,
  steps,
  currentStepIndex,
  onSelectStep,
  onGoToStep,
  onClose,
}: GuidedTourOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || steps.length === 0) return null;

  const safeIndex = Math.max(0, Math.min(currentStepIndex, steps.length - 1));
  const step = steps[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === steps.length - 1;
  const allComplete = steps.every((s) => s.isComplete);

  return (
    <aside
      role="dialog"
      aria-label="Guided tour"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 rounded-[18px] border border-blue-200 bg-white px-5 py-4 shadow-2xl sm:bottom-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#1E40AF] tabular-nums">
            {allComplete
              ? 'All 5 steps complete'
              : `Step ${step.stepNumber} of ${step.totalSteps} · ${
                  step.isComplete ? 'Done' : 'Next incomplete'
                }`}
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">{step.title}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guided tour"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
        {step.description}
      </p>

      {/* Calm 5-step clickable progress strip */}
      <div className="mt-4 flex items-center gap-1.5" aria-label="Tour progress">
        {steps.map((item, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-label={`Go to ${item.title}`}
              className={`h-2 flex-1 rounded-full transition-colors ${
                isCurrent
                  ? 'bg-[#2563EB]'
                  : item.isComplete
                  ? 'bg-emerald-500'
                  : 'bg-slate-200 hover:bg-slate-300'
              }`}
            />
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          {step.isComplete ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              Completed
            </>
          ) : (
            'Suggested right now'
          )}
        </span>
        <div className="flex items-center gap-1.5">
          {!isFirst && (
            <button
              type="button"
              onClick={() => onSelectStep(safeIndex - 1)}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back
            </button>
          )}
          {!isLast && (
            <button
              type="button"
              onClick={() => onSelectStep(safeIndex + 1)}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Next step
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onGoToStep(step.targetScreen)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <span>{step.actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] rounded-[10px] border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Got it
        </button>
      </div>
    </aside>
  );
}
