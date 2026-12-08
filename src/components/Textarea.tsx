import * as React from 'react';
import { cx } from '../utils';
import { Field } from './Field';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  hideLabel?: boolean;
  tooltip?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  /** Let the user resize vertically. Default true. */
  resizable?: boolean;
  /** Class for the outer wrapper. */
  className?: string;
  textareaClassName?: string;
}

/** Multi-line text input (Figma "Textarea input field"). */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hideLabel, tooltip, hint, error, resizable = true, id, className, textareaClassName, disabled, required, rows = 5, ...rest },
  ref,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <Field id={inputId} label={label} hideLabel={hideLabel} required={required} tooltip={tooltip} hint={hint} error={error} disabled={disabled} className={className}>
      <textarea
        ref={ref} id={inputId} rows={rows} disabled={disabled} required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${inputId}-msg` : undefined}
        className={cx(
          'w-full min-h-32 rounded-md border bg-primary px-3.5 py-3 text-md text-primary shadow-xs outline-none placeholder:text-placeholder',
          'transition-[border-color,box-shadow] duration-100 ease-out focus:ring-1',
          error ? 'border-error_subtle focus:border-error focus:ring-error' : 'border-primary focus:border-brand focus:ring-brand',
          'disabled:cursor-not-allowed disabled:bg-disabled_subtle disabled:border-disabled disabled:text-disabled',
          resizable ? 'resize-y' : 'resize-none',
          textareaClassName,
        )}
        {...rest}
      />
    </Field>
  );
});
