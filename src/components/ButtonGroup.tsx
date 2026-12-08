import * as React from 'react';
import { cx, useControllable, type IconComponent } from '../utils';

export interface ButtonGroupItem {
  value: string;
  label?: React.ReactNode;
  icon?: IconComponent;
  /** Shows a status dot before the label. */
  dot?: boolean;
  disabled?: boolean;
  /** Needed when the item has no label. */
  'aria-label'?: string;
}

export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  /** Selected value (controlled). Pass null for no selection. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** Accessible name of the group. */
  'aria-label'?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/** Joined segmented buttons, e.g. view switchers and date ranges (Figma "Button group"). */
export function ButtonGroup({ items, value, defaultValue = null, onChange, size = 'md', className, ...aria }: ButtonGroupProps) {
  const [current, setCurrent] = useControllable<string | null>(value, defaultValue, onChange as (v: string | null) => void);
  return (
    <div
      role="group" aria-label={aria['aria-label']}
      className={cx('inline-flex w-fit max-w-full overflow-hidden rounded-md border border-primary shadow-xs-skeuomorphic divide-x divide-primary', className)}
    >
      {items.map((it) => {
        const Icon = it.icon;
        const active = current === it.value;
        const iconOnly = !it.label;
        return (
          <button
            key={it.value} type="button" disabled={it.disabled}
            aria-pressed={active} aria-label={it['aria-label']}
            onClick={() => setCurrent(it.value)}
            className={cx(
              'group inline-flex items-center justify-center gap-1.5 text-sm font-semibold transition-colors duration-100 ease-out',
              'focus-visible:focus-ring focus-visible:z-10 focus-visible:-outline-offset-2 disabled:cursor-not-allowed disabled:text-fg-disabled',
              size === 'sm' ? (iconOnly ? 'size-9' : 'h-9 px-3.5') : iconOnly ? 'size-10' : 'h-10 px-4',
              active ? 'bg-active text-secondary_hover' : 'bg-primary text-secondary hover:bg-primary_hover hover:text-secondary_hover',
            )}
          >
            {it.dot && <span aria-hidden="true" className="size-2 rounded-full bg-fg-success-secondary" />}
            {Icon && <Icon aria-hidden="true" className="size-5 text-fg-quaternary group-hover:text-fg-quaternary_hover" />}
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
