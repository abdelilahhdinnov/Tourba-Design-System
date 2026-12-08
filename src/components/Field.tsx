import * as React from 'react';
import { cx } from '../utils';
import { HelpIcon } from './Tooltip';

export interface FieldProps {
  id: string;
  label?: React.ReactNode;
  /** Keeps the label for screen readers but hides it (search boxes in toolbars). */
  hideLabel?: boolean;
  required?: boolean;
  /** Tooltip text next to the label. */
  tooltip?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** Label + control + hint/error stack shared by Input, Textarea and Select (Figma "Input with label"). */
export function Field({ id, label, hideLabel, required, tooltip, hint, error, disabled, className, children }: FieldProps) {
  const msg = error ?? hint;
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      {label && (
        <div className={cx('flex items-center gap-0.5', hideLabel && 'sr-only')}>
          <label htmlFor={id} className={cx('text-sm font-medium text-secondary', disabled && 'text-disabled')}>
            {label}
            {required && <span aria-hidden="true" className="ml-0.5 text-brand-tertiary">*</span>}
          </label>
          {tooltip && <HelpIcon title={tooltip} className="ml-0.5" />}
        </div>
      )}
      {children}
      {msg && (
        <p id={`${id}-msg`} className={cx('text-sm animate-tb-slide-down', error ? 'text-error-primary' : 'text-tertiary')}>
          {msg}
        </p>
      )}
    </div>
  );
}

/** Shared box styles for text-like controls. */
export const controlBox = {
  base:
    'flex w-full items-center rounded-md border bg-primary shadow-xs transition-[border-color,box-shadow] duration-100 ease-out ' +
    'focus-within:ring-1 has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-disabled_subtle has-[:disabled]:border-disabled',
  ok: 'border-primary focus-within:border-brand focus-within:ring-brand',
  error: 'border-error_subtle focus-within:border-error focus-within:ring-error',
  size: { sm: 'h-10 px-3 gap-2', md: 'h-11 px-3.5 gap-2' },
};
