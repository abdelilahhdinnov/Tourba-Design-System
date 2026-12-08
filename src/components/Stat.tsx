import * as React from 'react';
import { ArrowDown, ArrowUp } from '@untitledui/icons';
import { cx, type IconComponent } from '../utils';
import { FeaturedIcon } from './FeaturedIcon';

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Change vs. the previous period, e.g. "12%". */
  delta?: React.ReactNode;
  /** Direction of the change. "up" is good unless invert is set. */
  trend?: 'up' | 'down' | 'flat';
  /** Set when a rise is bad (costs, incidents, alerts). */
  invert?: boolean;
  /** Context after the delta, e.g. "vs last month". */
  caption?: React.ReactNode;
  /** Featured icon above the label (modern, gray). */
  icon?: IconComponent;
}

/** One headline number with its label and trend (Figma "Metric item"). */
export function Stat({ label, value, delta, trend = 'flat', invert, caption, icon, className, ...rest }: StatProps) {
  const good = trend === 'flat' ? null : (trend === 'up') !== !!invert;
  const Arrow = trend === 'up' ? ArrowUp : trend === 'down' ? ArrowDown : null;
  return (
    <div className={cx('flex flex-col gap-4', className)} {...rest}>
      {icon && <FeaturedIcon icon={icon} type="modern" color="gray" size="md" />}
      <div className="flex flex-col gap-2">
        <div className="text-sm font-medium text-tertiary">{label}</div>
        <div className="text-display-sm font-semibold text-primary tabular-nums">{value}</div>
        {(delta || caption) && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {delta && (
              <span className={cx('inline-flex items-center gap-1 font-medium', good === null ? 'text-tertiary' : good ? 'text-success-primary' : 'text-error-primary')}>
                {Arrow && <Arrow aria-hidden="true" className="size-4" />}
                {delta}
              </span>
            )}
            {caption && <span className="text-tertiary">{caption}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
