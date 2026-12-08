import * as React from 'react';
import { Check, XClose } from '@untitledui/icons';
import { cx } from '../utils';

export interface TagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'onChange'> {
  /** sm 24px (12px text) · md 24px (14px text) · lg 28px. Default md. */
  size?: 'sm' | 'md' | 'lg';
  /** Green status dot before the label. */
  dot?: boolean;
  /** Small round image (avatar, flag) before the label. */
  image?: string;
  /** Number shown after the label in a grey box. */
  count?: number;
  /** Shows an X that calls this. */
  onRemove?: () => void;
  removeLabel?: string;
  /** Makes the tag selectable with a small checkbox. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}

const sizes = {
  sm: 'h-6 px-2 gap-1 text-xs',
  md: 'h-6 px-2 gap-1.5 text-sm',
  lg: 'h-7 px-2.5 gap-1.5 text-sm',
};

/** Neutral, removable or selectable label for filters and multi-selects (Figma "Tag"). */
export function Tag({
  size = 'md', dot, image, count, onRemove, removeLabel, checked, onCheckedChange, disabled, className, children, ...rest
}: TagProps) {
  const selectable = checked !== undefined || onCheckedChange !== undefined;
  const label = typeof children === 'string' ? children : undefined;
  return (
    <span
      className={cx(
        'inline-flex items-center whitespace-nowrap rounded-sm border border-primary bg-primary font-medium text-secondary',
        sizes[size], onRemove && 'pr-1', disabled && 'opacity-50',
        className,
      )}
      {...rest}
    >
      {selectable && (
        <button
          type="button" role="checkbox" aria-checked={!!checked} disabled={disabled}
          aria-label={label ? `Select ${label}` : 'Select'}
          onClick={() => onCheckedChange?.(!checked)}
          className={cx(
            'inline-flex shrink-0 items-center justify-center rounded-xs border transition-colors focus-visible:focus-ring',
            size === 'sm' ? 'size-3.5' : 'size-4',
            checked ? 'bg-brand-solid border-transparent text-fg-white' : 'bg-primary border-primary hover:border-brand',
          )}
        >
          {checked && <Check aria-hidden="true" className="size-3" strokeWidth={3} />}
        </button>
      )}
      {dot && <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-fg-success-secondary" />}
      {image && <img src={image} alt="" className="size-4 shrink-0 rounded-full object-cover" />}
      {children}
      {count !== undefined && (
        <span className="rounded-xs bg-tertiary px-1.25 text-xs font-medium text-secondary">{count}</span>
      )}
      {onRemove && (
        <button
          type="button" disabled={disabled} onClick={onRemove}
          aria-label={removeLabel ?? (label ? `Remove ${label}` : 'Remove')}
          className="inline-flex size-4 shrink-0 items-center justify-center rounded-xs text-fg-quaternary transition-colors hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:focus-ring"
        >
          <XClose aria-hidden="true" className="size-3" />
        </button>
      )}
    </span>
  );
}
