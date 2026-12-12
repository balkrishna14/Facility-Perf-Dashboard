export function DashboardSkeleton() {
  return (
    <div
      className="space-y-6 animate-pulse"
      role="status"
      aria-live="polite"
      aria-label="Loading facility performance dashboard"
    >
      <span className="sr-only">
        Loading facility performance dashboard data...
      </span>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={[
              'rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5',
              index === 4 ? 'col-span-2 lg:col-span-1' : '',
            ].join(' ')}
          >
            <div className="flex items-center justify-between">
              <div className="h-3 w-20 rounded bg-slate-200 sm:w-24" />
              <div className="h-7 w-7 rounded-lg bg-slate-100 sm:h-8 sm:w-8" />
            </div>
            <div className="mt-3.5 h-8 w-16 rounded bg-slate-200 sm:mt-4" />
            <div className="mt-2.5 h-3 w-24 rounded bg-slate-100 sm:w-28" />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-4 w-36 rounded bg-slate-200" />
            <div className="h-3 w-48 rounded bg-slate-100 sm:w-52" />
          </div>
          <div className="h-6 w-32 rounded bg-slate-100" />
        </div>
        <div className="h-64 w-full rounded-lg bg-slate-100 sm:h-72" />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="h-3 w-48 rounded bg-slate-100 sm:w-56" />
          </div>
          <div className="h-8 w-full rounded-lg bg-slate-100 sm:w-64" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
            >
              <div className="space-y-2">
                <div className="h-3.5 w-48 rounded bg-slate-200 sm:w-64" />
                <div className="h-3 w-36 rounded bg-slate-100 sm:w-44" />
              </div>
              <div className="h-6 w-16 rounded-full bg-slate-100 sm:w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
