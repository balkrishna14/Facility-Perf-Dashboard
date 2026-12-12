import { useEffect, useId, useRef, useState } from 'react';
import { fetchDashboardData } from './api/mockDashboardApi';
import { DashboardSkeleton } from './components/DashboardSkeleton';
import { ErrorState } from './components/ErrorState';
import { KpiCard } from './components/KpiCard';
import { RecentActivitiesList } from './components/RecentActivitiesList';
import { WorkOrderTrendChart } from './components/WorkOrderTrendChart';
import type { ApiMode, DashboardData } from './types/dashboard';

const DEV_MODES: readonly { readonly value: ApiMode; readonly label: string }[] =
  [
    { value: 'normal', label: 'Normal' },
    { value: 'error', label: 'Error' },
    { value: 'empty', label: 'Empty' },
  ];

export function App() {
  const kpiHeadingId = useId();
  const [mode, setMode] = useState<ApiMode>('normal');
  const [refreshTick, setRefreshTick] = useState(0);
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const latestRequestId = useRef(0);

  useEffect(() => {
    let active = true;
    const requestId = ++latestRequestId.current;

    fetchDashboardData(mode)
      .then((response) => {
        if (!active || requestId !== latestRequestId.current) {
          return;
        }
        setData(response);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        if (!active || requestId !== latestRequestId.current) {
          return;
        }
        setData(null);
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred while loading dashboard data.',
        );
      })
      .finally(() => {
        if (active && requestId === latestRequestId.current) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [mode, refreshTick]);

  const handleModeChange = (nextMode: ApiMode) => {
    setIsLoading(true);
    setErrorMessage(null);
    if (nextMode === mode) {
      setRefreshTick((tick) => tick + 1);
      return;
    }
    setMode(nextMode);
  };

  const handleRetry = () => {
    setIsLoading(true);
    setErrorMessage(null);
    setRefreshTick((tick) => tick + 1);
  };

  const statusAnnouncement = isLoading
    ? `Loading ${mode} dashboard state.`
    : errorMessage
      ? `Error loading dashboard: ${errorMessage}`
      : data
        ? `Loaded ${data.facilityName} dashboard in ${mode} mode. Total Assets: ${data.kpis.totalAssets}, Active Work Orders: ${data.kpis.activeWorkOrders}, Completed Work Orders: ${data.kpis.completedWorkOrders}, Pending Work Orders: ${data.kpis.pendingWorkOrders}, Critical Alerts: ${data.kpis.criticalAlerts}.`
        : '';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-slate-900 focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {statusAnnouncement}
      </div>

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white shadow-xs"
              aria-hidden="true"
            >
              XC
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Facility Performance Dashboard
              </p>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {data?.facilityName ?? 'Xempla Corporate Office'}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Dev State
            </span>
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
              role="group"
              aria-label="Developer data state switcher"
            >
              {DEV_MODES.map((item) => {
                const isSelected = mode === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleModeChange(item.value)}
                    className={[
                      'rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/80'
                        : 'text-slate-500 hover:text-slate-800',
                    ].join(' ')}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8"
      >
        {isLoading ? (
          <DashboardSkeleton />
        ) : errorMessage ? (
          <ErrorState message={errorMessage} onRetry={handleRetry} />
        ) : data ? (
          <div className="space-y-5 sm:space-y-6">
            <section aria-labelledby={kpiHeadingId}>
              <h2 id={kpiHeadingId} className="sr-only">
                Key Performance Indicators
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
                <KpiCard
                  label="Total Assets"
                  value={data.kpis.totalAssets}
                  helperText="Registered facility equipment"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                      />
                    </svg>
                  }
                />

                <KpiCard
                  label="Active Work Orders"
                  value={data.kpis.activeWorkOrders}
                  helperText="Currently in progress"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
                      />
                    </svg>
                  }
                />

                <KpiCard
                  label="Completed Work Orders"
                  value={data.kpis.completedWorkOrders}
                  helperText="Closed in current cycle"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  }
                />

                <KpiCard
                  label="Pending Work Orders"
                  value={data.kpis.pendingWorkOrders}
                  helperText="Awaiting parts or dispatch"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  }
                />

                <KpiCard
                  label="Critical Alerts"
                  value={data.kpis.criticalAlerts}
                  helperText="High-priority equipment faults"
                  variant="alert"
                  className="col-span-2 lg:col-span-1"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                      />
                    </svg>
                  }
                />
              </div>
            </section>

            <WorkOrderTrendChart
              data={data.workOrderTrend}
              reportingPeriod={data.reportingPeriod}
            />

            <RecentActivitiesList activities={data.recentActivities} />
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default App;
