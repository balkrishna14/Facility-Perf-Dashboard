import { useId, useMemo, useState } from 'react';
import type {
  ActivityFilter,
  ActivityStatus,
  RecentActivity,
} from '../types/dashboard';

export interface RecentActivitiesListProps {
  readonly activities: readonly RecentActivity[];
}

const FILTER_OPTIONS: readonly ActivityFilter[] = [
  'All',
  'Open',
  'Pending',
  'Completed',
];

const STATUS_BADGE_STYLES: Record<ActivityStatus, string> = {
  Open: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20',
  Pending: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
  Completed:
    'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
};

const PRIORITY_STYLES: Record<
  NonNullable<RecentActivity['priority']>,
  string
> = {
  Critical: 'text-rose-700 bg-rose-50 ring-1 ring-inset ring-rose-600/20',
  High: 'text-orange-700 bg-orange-50 ring-1 ring-inset ring-orange-600/20',
  Medium: 'text-slate-700 bg-slate-100 ring-1 ring-inset ring-slate-600/15',
  Low: 'text-slate-500 bg-slate-50 ring-1 ring-inset ring-slate-500/15',
};

export function RecentActivitiesList({
  activities,
}: RecentActivitiesListProps) {
  const headingId = useId();
  const [selectedFilter, setSelectedFilter] = useState<ActivityFilter>('All');

  const statusCounts = useMemo<Record<ActivityFilter, number>>(() => {
    const counts: Record<ActivityFilter, number> = {
      All: activities.length,
      Open: 0,
      Pending: 0,
      Completed: 0,
    };

    for (const activity of activities) {
      counts[activity.status] += 1;
    }

    return counts;
  }, [activities]);

  const filteredActivities = useMemo(() => {
    if (selectedFilter === 'All') {
      return activities;
    }
    return activities.filter((activity) => activity.status === selectedFilter);
  }, [activities, selectedFilter]);

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id={headingId} className="text-base font-semibold text-slate-900">
            Recent Activities
          </h2>
          <p className="text-xs text-slate-500">
            Latest maintenance actions and work order updates
          </p>
        </div>

        <div
          className="grid w-full grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1 sm:inline-flex sm:w-auto sm:items-center"
          role="group"
          aria-label="Filter recent activities by status"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = selectedFilter === filter;
            const count = statusCounts[filter];
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                aria-label={`${filter} (${count} ${count === 1 ? 'activity' : 'activities'})`}
                onClick={() => setSelectedFilter(filter)}
                className={[
                  'inline-flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer sm:px-2.5 sm:py-1 sm:text-xs',
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900',
                ].join(' ')}
              >
                <span className="truncate">{filter}</span>
                <span
                  aria-hidden="true"
                  className={[
                    'rounded-full px-1.5 py-0.2 text-[10px] tabular-nums',
                    isActive
                      ? 'bg-slate-100 text-slate-700'
                      : 'bg-slate-200/70 text-slate-600',
                  ].join(' ')}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredActivities.length}{' '}
        {selectedFilter === 'All' ? '' : `${selectedFilter} `}
        {filteredActivities.length === 1 ? 'activity' : 'activities'}.
      </p>

      {filteredActivities.length === 0 ? (
        <div
          role="status"
          className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-10 text-center"
        >
          <p className="text-sm font-medium text-slate-700">
            {activities.length === 0
              ? 'No recent activities recorded'
              : `No ${selectedFilter.toLowerCase()} activities found`}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {activities.length === 0
              ? 'Work order updates and asset events will appear here once available.'
              : 'Try switching to another status filter to view matching work orders.'}
          </p>
          {activities.length > 0 && selectedFilter !== 'All' ? (
            <button
              type="button"
              onClick={() => setSelectedFilter('All')}
              className="mt-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              Show all activities
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {filteredActivities.map((activity) => {
            const subtitleParts = [activity.asset, activity.location].filter(
              (part): part is string => Boolean(part),
            );

            return (
              <li
                key={activity.id}
                className="flex flex-col gap-2.5 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  {activity.workOrderCode || activity.priority ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {activity.workOrderCode ? (
                        <span className="font-mono text-xs font-semibold text-slate-500">
                          {activity.workOrderCode}
                        </span>
                      ) : null}
                      {activity.priority ? (
                        <span
                          className={[
                            'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium',
                            PRIORITY_STYLES[activity.priority],
                          ].join(' ')}
                        >
                          {activity.priority} priority
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <p className="text-sm font-medium leading-snug text-slate-900">
                    {activity.title}
                  </p>
                  {subtitleParts.length > 0 ? (
                    <p className="text-xs text-slate-500">
                      {subtitleParts.join(' · ')}
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                  <time className="text-xs text-slate-500">
                    {activity.timestamp}
                  </time>
                  <span
                    className={[
                      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                      STATUS_BADGE_STYLES[activity.status],
                    ].join(' ')}
                  >
                    {activity.status}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
