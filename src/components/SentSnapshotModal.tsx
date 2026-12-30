import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { ApplicationRecord } from '../types';
import { formatShortDate, STATUS_META } from '../utils/swiftApplyLogic';

interface SentSnapshotModalProps {
  application: ApplicationRecord | null;
  onClose: () => void;
}

export function SentSnapshotModal({
  application,
  onClose,
}: SentSnapshotModalProps) {
  const [activeDoc, setActiveDoc] = useState<'resume' | 'cover'>('resume');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveDoc('resume');
    setCopied(false);
  }, [application?.id]);

  useEffect(() => {
    if (!application) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [application, onClose]);

  if (!application) return null;

  const isSentSnapshot = Boolean(application.sentSnapshot);
  const resumeText = isSentSnapshot
    ? application.sentSnapshot!.resumeText
    : application.draftResume;
  const coverLetterText = isSentSnapshot
    ? application.sentSnapshot!.coverLetterText
    : application.draftCoverLetter;
  const displayedText = activeDoc === 'resume' ? resumeText : coverLetterText;
  const meta = STATUS_META[application.status];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const content = [
      `${application.company} — ${application.role}`,
      isSentSnapshot
        ? `Sent snapshot captured: ${formatShortDate(application.sentSnapshot!.capturedAt)}`
        : 'Current unsent draft',
      '',
      '=== RESUME ===',
      resumeText,
      '',
      '=== COVER LETTER ===',
      coverLetterText,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeCompany = application.company.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `swift-apply-${safeCompany}-snapshot.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="snapshot-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              {isSentSnapshot
                ? `Exact sent snapshot · ${formatShortDate(application.sentSnapshot!.capturedAt)}`
                : 'Current draft (not sent yet)'}
              {' · '}
              <span className={meta.textClass}>{meta.label}</span>
            </p>
            <h2
              id="snapshot-modal-title"
              className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl"
            >
              {application.role}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              {application.company} · {application.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved version"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Document switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-6 py-3">
          <div
            role="tablist"
            aria-label="Snapshot document"
            className="inline-flex items-center gap-1 rounded-[10px] bg-slate-200/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDoc === 'resume'}
              onClick={() => {
                setActiveDoc('resume');
                setCopied(false);
              }}
              className={`min-h-[38px] rounded-[7px] px-4 py-1.5 text-sm font-semibold transition-colors ${
                activeDoc === 'resume'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Resume
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDoc === 'cover'}
              onClick={() => {
                setActiveDoc('cover');
                setCopied(false);
              }}
              className={`min-h-[38px] rounded-[7px] px-4 py-1.5 text-sm font-semibold transition-colors ${
                activeDoc === 'cover'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cover Letter
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              <span>Download .txt</span>
            </button>
          </div>
        </div>

        {/* Read-only document content */}
        <div className="flex-1 overflow-y-auto bg-white px-6 py-5">
          <pre className="whitespace-pre-wrap break-words font-['Public_Sans'] text-sm leading-7 text-slate-800">
            {displayedText}
          </pre>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">
          <p className="text-xs text-slate-500">
            {isSentSnapshot
              ? 'Read-only copy preserved exactly as submitted.'
              : 'Open Review & Approve to edit or send this application.'}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-[10px] bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
