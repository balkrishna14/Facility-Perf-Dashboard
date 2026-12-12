import { useEffect, useId, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DailyTrendPoint } from '../types/dashboard';

export interface WorkOrderTrendChartProps {
  readonly data: readonly DailyTrendPoint[];
  readonly reportingPeriod?: string;
}

interface CustomTooltipPayloadItem {
  readonly name?: string;
  readonly value?: number;
  readonly color?: string;
  readonly dataKey?: string;
}

interface CustomTooltipProps {
  readonly active?: boolean;
  readonly label?: string;
  readonly payload?: readonly CustomTooltipPayloadItem[];
}

function useIsCompactViewport(maxWidthPx = 639): boolean {
  const [isCompact, setIsCompact] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(`(max-width: ${maxWidthPx}px)`).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia(`(max-width: ${maxWidthPx}px)`);
    const handleChange = (event: MediaQueryListEvent) => {
      setIsCompact(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [maxWidthPx]);

  return isCompact;
}

function TrendTooltip({ active, label, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      <p className="mb-1.5 font-semibold text-slate-900">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div
            key={String(entry.dataKey ?? entry.name)}
            className="flex items-center justify-between gap-4"
          >
            <span className="flex items-center gap-1.5 text-slate-600">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color ?? '#2563eb' }}
              />
              {entry.name}
            </span>
            <span className="font-semibold tabular-nums text-slate-900">
              {entry.value ?? 0}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkOrderTrendChart({
  data,
  reportingPeriod,
}: WorkOrderTrendChartProps) {
  const headingId = useId();
  const summaryId = useId();
  const isCompact = useIsCompactViewport();
  const chartData = useMemo(() => [...data], [data]);

  const trendSummary = useMemo(() => {
    if (chartData.length === 0) {
      return 'No daily work order trend data is available for the selected state.';
    }

    const firstDate = chartData[0].date;
    const lastDate = chartData[chartData.length - 1].date;
    const totalCreated = chartData.reduce(
      (sum, point) => sum + point.createdWorkOrders,
      0,
    );
    const totalCompleted = chartData.reduce(
      (sum, point) => sum + point.completedWorkOrders,
      0,
    );

    return `Line chart showing daily Created Work Orders and Completed Work Orders from ${firstDate} to ${lastDate}. Across ${chartData.length} days, ${totalCreated} work orders were created and ${totalCompleted} were completed.`;
  }, [chartData]);

  return (
    <section
      aria-labelledby={headingId}
      aria-describedby={summaryId}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="mb-4 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id={headingId} className="text-base font-semibold text-slate-900">
            Work Order Trend
          </h2>
          <p className="text-xs text-slate-500">
            Daily created vs. completed work orders
          </p>
        </div>
        {reportingPeriod ? (
          <span className="inline-flex w-fit items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {reportingPeriod}
          </span>
        ) : null}
      </div>

      <p id={summaryId} className="sr-only">
        {trendSummary}
      </p>

      {chartData.length === 0 ? (
        <div
          role="status"
          className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 text-center sm:h-72"
        >
          <p className="text-sm font-medium text-slate-700">
            No work order trend data available
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Daily created and completed counts will appear here once telemetry is
            recorded.
          </p>
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="h-72 w-full sm:h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 8,
                  right: isCompact ? 10 : 20,
                  left: isCompact ? 2 : 10,
                  bottom: isCompact ? 10 : 14,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="date"
                  height={isCompact ? 48 : 52}
                  interval={isCompact ? 'preserveStartEnd' : 0}
                  minTickGap={isCompact ? 24 : 8}
                  padding={{
                    left: isCompact ? 12 : 16,
                    right: isCompact ? 12 : 16,
                  }}
                  tick={{
                    fill: '#64748b',
                    fontSize: isCompact ? 11 : 12,
                  }}
                  tickMargin={8}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                  label={{
                    value: 'Date',
                    position: 'insideBottom',
                    offset: 0,
                    fill: '#475569',
                    fontSize: isCompact ? 11 : 12,
                    fontWeight: 500,
                  }}
                />
                <YAxis
                  allowDecimals={false}
                  width={isCompact ? 50 : 60}
                  tick={{
                    fill: '#64748b',
                    fontSize: isCompact ? 11 : 12,
                  }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Number of Work Orders',
                    angle: -90,
                    position: 'insideLeft',
                    offset: isCompact ? 6 : 8,
                    style: {
                      textAnchor: 'middle',
                      fill: '#475569',
                      fontSize: isCompact ? 11 : 12,
                      fontWeight: 500,
                    },
                  }}
                />
                <Tooltip content={<TrendTooltip />} />
                <Legend
                  verticalAlign="top"
                  align={isCompact ? 'left' : 'right'}
                  iconType="circle"
                  iconSize={isCompact ? 8 : 10}
                  height={isCompact ? 42 : 34}
                  wrapperStyle={{
                    paddingBottom: isCompact ? 8 : 12,
                    fontSize: isCompact ? 11 : 12,
                    lineHeight: '18px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="createdWorkOrders"
                  name="Created Work Orders"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  dot={{
                    r: isCompact ? 3.5 : 4,
                    fill: '#2563eb',
                    strokeWidth: 2,
                    stroke: '#ffffff',
                  }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="completedWorkOrders"
                  name="Completed Work Orders"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{
                    r: isCompact ? 3.5 : 4,
                    fill: '#10b981',
                    strokeWidth: 2,
                    stroke: '#ffffff',
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <table className="sr-only">
            <caption>
              Daily Created Work Orders and Completed Work Orders
            </caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Created Work Orders</th>
                <th scope="col">Completed Work Orders</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((point) => (
                <tr key={point.date}>
                  <th scope="row">{point.date}</th>
                  <td>{point.createdWorkOrders}</td>
                  <td>{point.completedWorkOrders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}
