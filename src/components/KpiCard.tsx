import { useId, type ReactNode } from 'react';

export interface KpiCardProps {
  readonly label: string;
  readonly value: number;
  readonly helperText?: string;
  readonly variant?: 'default' | 'alert';
  readonly icon?: ReactNode;
  readonly className?: string;
}

export function KpiCard({
  label,
  value,
  helperText,
  variant = 'default',
  icon,
  className = '',
}: KpiCardProps) {
  const isAlert = variant === 'alert';
  const labelId = useId();
  const helperId = useId();

  return (
    <article
      aria-labelledby={labelId}
      aria-describedby={helperText ? helperId : undefined}
      className={[
        'relative flex flex-col justify-between rounded-xl border p-3.5 sm:p-5 transition-shadow hover:shadow-sm',
        isAlert
          ? 'border-rose-300 bg-rose-50/75 text-rose-950 shadow-xs'
          : 'border-slate-200 bg-white text-slate-900',
        className,
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          id={labelId}
          className={[
            'text-[11px] font-semibold uppercase tracking-wide leading-snug sm:text-xs',
            isAlert ? 'text-rose-700' : 'text-slate-500',
          ].join(' ')}
        >
          {label}
        </span>

        {icon ? (
          <span
            className={[
              'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-8 sm:w-8',
              isAlert
                ? 'bg-rose-100 text-rose-600'
                : 'bg-slate-100 text-slate-600',
            ].join(' ')}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
      </div>

      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 sm:mt-3">
        <p
          className={[
            'text-2xl font-bold tracking-tight tabular-nums sm:text-3xl',
            isAlert ? 'text-rose-700' : 'text-slate-900',
          ].join(' ')}
        >
          {value.toLocaleString()}
        </p>

        {isAlert && value > 0 ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            Action needed
          </span>
        ) : null}
      </div>

      {helperText ? (
        <p
          id={helperId}
          className={[
            'mt-1.5 text-[11px] leading-snug sm:text-xs',
            isAlert ? 'text-rose-700/80' : 'text-slate-500',
          ].join(' ')}
        >
          {helperText}
        </p>
      ) : null}
    </article>
  );
}
