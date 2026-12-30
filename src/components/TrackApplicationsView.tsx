import { useMemo, useState } from 'react';
import { ChevronDown, FileText, Search } from 'lucide-react';
import {
  ApplicationCounts,
  ApplicationRecord,
  ApplicationStatus,
  StatusFilter,
} from '../types';
import {
  filterApplications,
  formatShortDate,
  STATUS_META,
  STATUS_ORDER,
} from '../utils/swiftApplyLogic';

interface TrackApplicationsViewProps {
  applications: ApplicationRecord[];
  counts: ApplicationCounts;
  hasBeenCleared: boolean;
  onStatusChange: (appId: string, nextStatus: ApplicationStatus) => void;
  onOpenSnapshot: (app: ApplicationRecord) => void;
  onNavigateJobs: () => void;
  onRestoreSampleData: () => void;
}

const FILTER_TABS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'queued', label: 'Queued' },
  { value: 'awaiting_review', label: 'Awaiting Review' },
  { value: 'sent', label: 'Sent' },
  { value: 'viewed', label: 'Viewed' },
  { value: 'interview', label: 'Interview' },
  { value: 'rejected', label: 'Rejected' },
];

export function TrackApplicationsView({
  applications,
  counts,
  hasBeenCleared,
  onStatusChange,
  onOpenSnapshot,
  onNavigateJobs,
  onRestoreSampleData,
}: TrackApplicationsViewProps) {
  const [activeTab, setActiveTab] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleApps = useMemo(
    () => filterApplications(applications, activeTab, searchQuery),
    [applications, activeTab, searchQuery]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Track Applications
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Check where each application stands, update statuses as you hear back, and open the exact resume and cover letter snapshot you sent.
          </p>
        </div>

        <div className="text-sm font-medium text-slate-600 tabular-nums">
          {counts.all} total · {counts.interview} interview
          {counts.interview === 1 ? '' : 's'}
        </div>
      </div>

      {/* Filterable status tabs + search */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Filter applications by status"
          className="flex items-center gap-1 overflow-x-auto rounded-[12px] bg-slate-100 p-1"
        >
          {FILTER_TABS.map((tab) => {
            const selected = activeTab === tab.value;
            const count = counts[tab.value];
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.value)}
                className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] px-3.5 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`tabular-nums text-xs ${
                    selected ? 'text-[#1E40AF]' : 'text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="track-search" className="sr-only">
            Search applications by company or role
          </label>
          <input
            id="track-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company or role..."
            className="min-h-[46px] w-full rounded-[10px] border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
          />
        </div>
      </div>

      {/* Results list */}
      {applications.length === 0 ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            No applications tracked yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            {hasBeenCleared
              ? 'Your saved data was cleared. Start fresh by finding jobs, or load sample examples to explore how tracking works.'
              : 'Once you queue or send a job application, it will show up here with its status and saved version.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onNavigateJobs}
              className="min-h-[46px] rounded-[10px] bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Find Jobs
            </button>
            <button
              type="button"
              onClick={onRestoreSampleData}
              className="min-h-[46px] rounded-[10px] border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Load sample data
            </button>
          </div>
        </div>
      ) : visibleApps.length === 0 ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-900">
            No applications in “{FILTER_TABS.find((t) => t.value === activeTab)?.label}”
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Try switching to “All” or clearing your search box.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('all');
              setSearchQuery('');
            }}
            className="mt-5 min-h-[44px] rounded-[10px] border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Show all applications
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-white">
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Company</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Saved version</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visibleApps.map((app) => {
                  const meta = STATUS_META[app.status];
                  const hasSnapshot = Boolean(app.sentSnapshot);
                  return (
                    <tr
                      key={app.id}
                      data-testid="application-row"
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4 align-middle">
                        <div className="text-sm font-semibold text-slate-900">
                          {app.company}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {app.location}
                        </div>
                      </td>
                      <td className="px-5 py-4 align-middle">
                        <div className="text-sm font-medium text-slate-900">
                          {app.role}
                        </div>
                        {app.notes && (
                          <div className="mt-0.5 text-xs text-slate-500">
                            {app.notes}
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 align-middle text-sm text-slate-700 tabular-nums">
                        {formatShortDate(app.date)}
                      </td>
                      <td className="px-5 py-4 align-middle">
                        <label htmlFor={`status-${app.id}`} className="sr-only">
                          Status for {app.role} at {app.company}
                        </label>
                        <div className="relative inline-block min-w-[168px]">
                          <select
                            id={`status-${app.id}`}
                            value={app.status}
                            onChange={(e) =>
                              onStatusChange(
                                app.id,
                                e.target.value as ApplicationStatus
                              )
                            }
                            className={`min-h-[42px] w-full appearance-none rounded-[10px] border py-2 pl-3 pr-9 text-sm font-semibold transition-colors focus:border-[#2563EB] ${meta.bgClass} ${meta.borderClass} ${meta.textClass}`}
                          >
                            {STATUS_ORDER.map((statusOption) => (
                              <option
                                key={statusOption}
                                value={statusOption}
                                className="bg-white text-slate-900"
                              >
                                {STATUS_META[statusOption].label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className={`pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 ${meta.textClass}`}
                            aria-hidden="true"
                          />
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right align-middle">
                        <button
                          type="button"
                          onClick={() => onOpenSnapshot(app)}
                          className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                        >
                          <FileText
                            className="h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>
                            {hasSnapshot ? 'View Sent Version' : 'View Draft'}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile clean stacked rows */}
          <div className="divide-y divide-slate-200 md:hidden">
            {visibleApps.map((app) => {
              const meta = STATUS_META[app.status];
              const hasSnapshot = Boolean(app.sentSnapshot);
              return (
                <article
                  key={app.id}
                  data-testid="application-row-mobile"
                  className="space-y-3 p-4"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      {app.company} · {formatShortDate(app.date)}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-slate-900">
                      {app.role}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{app.location}</p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <label htmlFor={`status-mobile-${app.id}`} className="sr-only">
                      Status for {app.role} at {app.company}
                    </label>
                    <div className="relative w-full">
                      <select
                        id={`status-mobile-${app.id}`}
                        value={app.status}
                        onChange={(e) =>
                          onStatusChange(app.id, e.target.value as ApplicationStatus)
                        }
                        className={`min-h-[46px] w-full appearance-none rounded-[10px] border py-2 pl-3 pr-9 text-sm font-semibold ${meta.bgClass} ${meta.borderClass} ${meta.textClass}`}
                      >
                        {STATUS_ORDER.map((statusOption) => (
                          <option
                            key={statusOption}
                            value={statusOption}
                            className="bg-white text-slate-900"
                          >
                            {STATUS_META[statusOption].label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${meta.textClass}`}
                        aria-hidden="true"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenSnapshot(app)}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <FileText
                        className="h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{hasSnapshot ? 'View Sent Version' : 'View Draft'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
