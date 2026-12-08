import * as React from 'react';
import { cx } from '../utils';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0–100. */
  value: number;
  /** Where the percentage is shown. none · right · bottom · top-floating · bottom-floating. Default right. */
  label?: 'none' | 'right' | 'bottom' | 'top-floating' | 'bottom-floating';
  /** Accessible name, e.g. "Upload progress". Required when there is no visible text nearby. */
  'aria-label'?: string;
  /** Custom text instead of "40%". */
  formatValue?: (value: number) => string;
}

/** Horizontal progress bar (Figma "Progress bar"). */
export function ProgressBar({ value, label = 'right', formatValue, className, ...rest }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  const text = formatValue ? formatValue(v) : `${Math.round(v)}%`;
  const floating = label === 'top-floating' || label === 'bottom-floating';
  return (
    <div className={cx('flex w-full', label === 'right' ? 'items-center gap-3' : 'flex-col gap-2', floating && (label === 'top-floating' ? 'pt-10' : 'pb-10'), className)}>
      <div
        role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-valuetext={text}
        className={cx('relative h-2 rounded-full bg-quaternary', label === 'right' ? 'min-w-0 flex-1' : 'w-full')} {...rest}
      >
        <div className="h-full rounded-full bg-fg-success-secondary transition-[width] duration-300 ease-out" style={{ width: `${v}%` }} />
        {floating && (
          <span
            aria-hidden="true"
            className={cx('absolute -translate-x-1/2 whitespace-nowrap rounded-md border border-secondary_alt bg-primary px-3 py-2 text-xs font-semibold text-secondary shadow-lg', label === 'top-floating' ? 'bottom-full mb-2' : 'top-full mt-2')}
            style={{ left: `${v}%` }}
          >
            {text}
          </span>
        )}
      </div>
      {label === 'right' && <span className="text-sm font-medium text-secondary tabular-nums">{text}</span>}
      {label === 'bottom' && <span className="self-end text-sm font-medium text-secondary tabular-nums">{text}</span>}
    </div>
  );
}

export interface ProgressCircleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0–100. */
  value: number;
  /** xxs 64 · xs 160 · sm 200 · md 240 · lg 280px. Default sm. */
  size?: 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
  /** circle or half-circle gauge. Default circle. */
  shape?: 'circle' | 'half';
  /** Small text above the number, e.g. "Active farmers". */
  label?: React.ReactNode;
  formatValue?: (value: number) => string;
}

const circle = {
  xxs: { px: 64, stroke: 6, num: 'text-sm font-semibold', lab: 'hidden' },
  xs: { px: 160, stroke: 16, num: 'text-display-xs font-semibold', lab: 'text-xs' },
  sm: { px: 200, stroke: 20, num: 'text-display-sm font-semibold', lab: 'text-xs' },
  md: { px: 240, stroke: 24, num: 'text-display-md font-semibold', lab: 'text-sm' },
  lg: { px: 280, stroke: 28, num: 'text-display-lg font-semibold', lab: 'text-sm' },
};

/** Circular or half-circle progress gauge (Figma "Progress circle"). */
export function ProgressCircle({ value, size = 'sm', shape = 'circle', label, formatValue, className, ...rest }: ProgressCircleProps) {
  const v = Math.max(0, Math.min(100, value));
  const s = circle[size];
  const r = (s.px - s.stroke) / 2;
  const full = 2 * Math.PI * r;
  const len = shape === 'half' ? full / 2 : full;
  const text = formatValue ? formatValue(v) : `${Math.round(v)}%`;
  const h = shape === 'half' ? s.px / 2 + s.stroke / 2 : s.px;
  return (
    <div
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-valuetext={text}
      className={cx('relative inline-flex shrink-0 justify-center', shape === 'half' ? 'items-end' : 'items-center', className)}
      style={{ width: s.px, height: h }} {...rest}
    >
      <svg width={s.px} height={h} viewBox={`0 0 ${s.px} ${h}`} className="absolute inset-0" aria-hidden="true">
        <g transform={shape === 'half' ? `rotate(180 ${s.px / 2} ${s.px / 2})` : `rotate(-90 ${s.px / 2} ${s.px / 2})`}>
          <circle cx={s.px / 2} cy={s.px / 2} r={r} fill="none" strokeWidth={s.stroke} strokeLinecap="round"
            className="stroke-(--tb-bg-quaternary)" strokeDasharray={`${len} ${full}`} />
          <circle cx={s.px / 2} cy={s.px / 2} r={r} fill="none" strokeWidth={s.stroke} strokeLinecap="round"
            className="stroke-fg-success-secondary transition-[stroke-dasharray] duration-500 ease-out"
            strokeDasharray={`${(len * v) / 100} ${full}`} />
        </g>
      </svg>
      <span className={cx('relative flex flex-col items-center', shape === 'half' && 'pb-1')}>
        {label && size !== 'xxs' && <span className={cx('font-medium text-tertiary', s.lab)}>{label}</span>}
        <span className={cx('text-primary tabular-nums', s.num)}>{text}</span>
      </span>
    </div>
  );
}
