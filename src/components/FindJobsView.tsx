import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ApplicationRecord, JobListing, WorkStyle } from '../types';

interface FindJobsViewProps {
  jobs: JobListing[];
  applications: ApplicationRecord[];
  preferredWorkStyle: WorkStyle;
  onQueueJob: (job: JobListing) => void;
  onOpenTrack: () => void;
  onOpenReview: () => void;
}

const STYLE_FILTERS: { value: WorkStyle; label: string }[] = [
  { value: 'any', label: 'All schedules' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'onsite', label: 'On-site' },
];

export function FindJobsView({
  jobs,
  applications,
  preferredWorkStyle,
  onQueueJob,
  onOpenTrack,
  onOpenReview,
}: FindJobsViewProps) {
  const [query, setQuery] = useState('');
  const [styleFilter, setStyleFilter] = useState<WorkStyle>(preferredWorkStyle);

  const appByJobId = useMemo(() => {
    const map = new Map<string, ApplicationRecord>();
    for (const app of applications) {
      map.set(app.jobId, app);
    }
    return map;
  }, [applications]);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const styleMatch = styleFilter === 'any' || job.workStyle === styleFilter;
      if (!styleMatch) return false;
      if (!q) return true;
      return (
        job.role.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q)
      );
    });
  }, [jobs, query, styleFilter]);

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Find Jobs</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Plain-English openings selected for steady hours and supportive teams. Queue any role you like to review the draft resume and cover letter before sending.
        </p>
      </div>

      {/* Search & schedule segmented filter */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="job-search" className="sr-only">
            Search jobs by title, company, or city
          </label>
          <input
            id="job-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company, or location..."
            className="min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter jobs by work schedule"
          className="inline-flex flex-wrap items-center gap-1 rounded-[12px] bg-slate-100 p-1"
        >
          {STYLE_FILTERS.map((item) => {
            const active = styleFilter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStyleFilter(item.value)}
                className={`min-h-[38px] whitespace-nowrap rounded-[8px] px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="rounded-[14px] border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-900">No jobs match that filter</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search or choosing “All schedules” to view all open listings.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStyleFilter('any');
            }}
            className="mt-5 min-h-[44px] rounded-[10px] border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredJobs.map((job) => {
            const existing = appByJobId.get(job.id);
            const isPending =
              existing?.status === 'queued' || existing?.status === 'awaiting_review';

            return (
              <article
                key={job.id}
                className="flex flex-col justify-between rounded-[14px] border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {job.company} · {job.postedLabel}
                  </p>
                  <h2 className="mt-1.5 text-xl font-semibold text-slate-900">
                    {job.role}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 tabular-nums">
                    {job.location} · {job.payRange}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {job.summary}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">
                    <span className="font-semibold text-slate-800">Why it fits:</span>{' '}
                    {job.fitNote}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">{job.schedule}</span>
                  {existing ? (
                    <button
                      type="button"
                      onClick={isPending ? onOpenReview : onOpenTrack}
                      className="min-h-[42px] whitespace-nowrap rounded-[10px] border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                    >
                      {isPending ? 'Open in Review' : 'View in Track'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQueueJob(job)}
                      className="min-h-[42px] whitespace-nowrap rounded-[10px] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Add to Review Queue
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
