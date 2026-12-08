import * as React from 'react';
import { AlertCircle } from '@untitledui/icons';
import { cx, type IconComponent } from '../utils';
import { Field, controlBox } from './Field';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label. Required for accessibility (use hideLabel to hide it visually). */
  label?: React.ReactNode;
  hideLabel?: boolean;
  /** Tooltip shown by a help icon next to the label. */
  tooltip?: React.ReactNode;
  /** Helper text below the field. */
  hint?: React.ReactNode;
  /** Error message. Turns the field red and sets aria-invalid. */
  error?: React.ReactNode;
  /** sm 40px · md 44px. Default md. */
  size?: 'sm' | 'md';
  /** Icon inside the field, before the text. */
  icon?: IconComponent;
  /** Fixed text before the field, e.g. "https://" or "+212". */
  leadingText?: React.ReactNode;
  /** Element at the end of the field (a unit like "ha", a ButtonUtility). */
  trailing?: React.ReactNode;
  /** Class for the outer wrapper (label + field + hint). */
  className?: string;
  /** Class for the <input> itself. */
  inputClassName?: string;
}

/** Text input with label, hint and error (Figma "Input field"). */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label, hideLabel, tooltip, hint, error, size = 'md', icon: Icon, leadingText, trailing,
    id, className, inputClassName, disabled, required, ...rest
  },
  ref,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const hasMsg = !!(error || hint);
  return (
    <Field id={inputId} label={label} hideLabel={hideLabel} required={required} tooltip={tooltip} hint={hint} error={error} disabled={disabled} className={className}>
      <div className={cx(controlBox.base, error ? controlBox.error : controlBox.ok, leadingText ? 'h-11 overflow-hidden' : controlBox.size[size], leadingText && size === 'sm' && 'h-10')}>
        {leadingText && (
          <span className={cx('flex h-full items-center border-r border-primary text-md text-tertiary', size === 'sm' ? 'px-3' : 'px-3.5')}>{leadingText}</span>
        )}
        <div className={cx('flex min-w-0 flex-1 items-center gap-2', leadingText && (size === 'sm' ? 'px-3' : 'px-3.5'))}>
          {Icon && <Icon aria-hidden="true" className="size-5 shrink-0 text-fg-quaternary" />}
          <input
            ref={ref} id={inputId} disabled={disabled} required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={hasMsg ? `${inputId}-msg` : undefined}
            className={cx(
              'min-w-0 flex-1 bg-transparent text-md text-primary outline-none placeholder:text-placeholder',
              'disabled:cursor-not-allowed disabled:text-disabled', inputClassName,
            )}
            {...rest}
          />
          {error && <AlertCircle aria-hidden="true" className="size-4 shrink-0 text-fg-error-secondary" />}
          {trailing}
        </div>
      </div>
    </Field>
  );
});
