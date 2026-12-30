import { useEffect, useState } from 'react';
import { Check, Download, Trash2, X } from 'lucide-react';
import { AppSettings, TextSize } from '../types';

interface SettingsDrawerProps {
  isOpen: boolean;
  settings: AppSettings;
  applicationCount: number;
  onClose: () => void;
  onToggleApprovalMode: (enabled: boolean) => void;
  onChangeTextSize: (size: TextSize) => void;
  onExportData: () => void;
  onDeleteAllData: () => void;
  onRestoreSampleData: () => void;
}

export function SettingsDrawer({
  isOpen,
  settings,
  applicationCount,
  onClose,
  onToggleApprovalMode,
  onChangeTextSize,
  onExportData,
  onDeleteAllData,
  onRestoreSampleData,
}: SettingsDrawerProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [exportNotice, setExportNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmingDelete(false);
      setExportNotice(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2
              id="settings-drawer-title"
              className="text-xl font-bold text-slate-900"
            >
              Settings & Data
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Preferences and full control over your records.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
          {/* Approval mode */}
          <section aria-labelledby="setting-approval-heading">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="setting-approval-heading"
                  className="text-base font-semibold text-slate-900"
                >
                  Approval Mode
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  When turned on, every new job waits in Review & Approve so you check it before anything is sent.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.approvalMode}
                aria-label="Approval Mode"
                onClick={() => onToggleApprovalMode(!settings.approvalMode)}
                className={`relative mt-1 inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  settings.approvalMode ? 'bg-[#2563EB]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    settings.approvalMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <p className="mt-2 text-xs font-medium text-slate-500">
              Currently: {settings.approvalMode ? 'On — ask before sending' : 'Off — new jobs queue directly'}
            </p>
          </section>

          <hr className="border-slate-200" />

          {/* Text size accessibility control */}
          <section aria-labelledby="setting-text-size-heading">
            <h3
              id="setting-text-size-heading"
              className="text-base font-semibold text-slate-900"
            >
              Reading text size
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Choose whichever size feels easiest on your eyes.
            </p>
            <div
              role="group"
              aria-label="Text size"
              className="mt-3 grid grid-cols-2 gap-2.5"
            >
              <button
                type="button"
                onClick={() => onChangeTextSize('base')}
                aria-pressed={settings.textSize === 'base'}
                className={`min-h-[46px] rounded-[10px] border px-4 py-2 text-sm font-semibold transition-colors ${
                  settings.textSize === 'base'
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1E40AF]'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Standard (16px)
              </button>
              <button
                type="button"
                onClick={() => onChangeTextSize('lg')}
                aria-pressed={settings.textSize === 'lg'}
                className={`min-h-[46px] rounded-[10px] border px-4 py-2 text-sm font-semibold transition-colors ${
                  settings.textSize === 'lg'
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1E40AF]'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Larger (18px)
              </button>
            </div>
          </section>

          <hr className="border-slate-200" />

          {/* Data ownership controls */}
          <section aria-labelledby="setting-data-heading" className="space-y-4">
            <div>
              <h3
                id="setting-data-heading"
                className="text-base font-semibold text-slate-900"
              >
                Your data stays yours
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 tabular-nums">
                Swift Apply stores your profile and {applicationCount} tracked application
                {applicationCount === 1 ? '' : 's'} right inside this browser. Export a backup or erase everything anytime.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  onExportData();
                  setExportNotice(true);
                  setTimeout(() => setExportNotice(false), 3000);
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                <Download className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Export My Data (JSON)</span>
              </button>

              {exportNotice && (
                <p
                  aria-live="polite"
                  className="flex items-center gap-1.5 text-xs font-medium text-emerald-700"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  JSON backup downloaded to your device.
                </p>
              )}

              {!confirmingDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>Delete My Data</span>
                </button>
              ) : (
                <div
                  role="alertdialog"
                  aria-labelledby="confirm-delete-title"
                  aria-describedby="confirm-delete-desc"
                  className="rounded-[12px] border border-red-300 bg-red-50 p-4"
                >
                  <h4
                    id="confirm-delete-title"
                    className="text-sm font-bold text-red-900"
                  >
                    Erase all saved data?
                  </h4>
                  <p
                    id="confirm-delete-desc"
                    className="mt-1 text-xs leading-relaxed text-red-800"
                  >
                    This permanently removes your profile, preferences, tracked applications, and saved snapshots from this browser.
                  </p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteAllData();
                        setConfirmingDelete(false);
                      }}
                      className="min-h-[44px] flex-1 rounded-[10px] bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
                    >
                      Yes, delete everything
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingDelete(false)}
                      className="min-h-[44px] rounded-[10px] border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {applicationCount === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onRestoreSampleData();
                    onClose();
                  }}
                  className="min-h-[44px] w-full rounded-[10px] border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Restore sample data
                </button>
              )}
            </div>
          </section>
        </div>

        {/* Drawer footer */}
        <div className="border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] w-full rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
