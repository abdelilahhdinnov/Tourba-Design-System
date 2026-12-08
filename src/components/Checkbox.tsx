import * as React from 'react';
import { cx, mergeRefs } from '../utils';

interface ChoiceProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Visible label. Without it, pass aria-label. */
  label?: React.ReactNode;
  /** Supporting text under the label. */
  hint?: React.ReactNode;
  /** sm 16px box, 14px text · md 20px box, 16px text. Default sm. */
  size?: 'sm' | 'md';
}

export interface CheckboxProps extends ChoiceProps {
  /** Shows a dash: some, not all, children are checked. */
  indeterminate?: boolean;
}

function ChoiceLabel({ label, hint, size, disabled }: { label?: React.ReactNode; hint?: React.ReactNode; size: 'sm' | 'md'; disabled?: boolean }) {
  if (!label && !hint) return null;
  return (
    <span className="flex flex-col">
      {label && <span className={cx('font-medium', size === 'sm' ? 'text-sm' : 'text-md', disabled ? 'text-disabled' : 'text-secondary')}>{label}</span>}
      {hint && <span className={cx(size === 'sm' ? 'text-sm' : 'text-md', 'text-tertiary')}>{hint}</span>}
    </span>
  );
}

// The native input is visually hidden and drives the box through sibling selectors, so forms,
// labels, keyboard and screen readers all work as with a plain checkbox.
const boxBase =
  'relative inline-flex shrink-0 items-center justify-center border border-primary bg-primary transition-colors duration-100 ' +
  'peer-hover:border-brand peer-checked:border-transparent peer-checked:bg-brand-solid peer-indeterminate:border-transparent peer-indeterminate:bg-brand-solid ' +
  'peer-focus-visible:focus-ring peer-disabled:border-disabled peer-disabled:bg-disabled_subtle peer-disabled:cursor-not-allowed';

/** Checkbox with optional label and supporting text (Figma "Checkbox"). */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, hint, size = 'sm', indeterminate, className, disabled, ...rest },
  ref,
) {
  const inner = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => { if (inner.current) inner.current.indeterminate = !!indeterminate; }, [indeterminate]);
  const icon = size === 'sm' ? 'size-3' : 'size-3.5';
  return (
    <label className={cx('inline-flex items-start', size === 'sm' ? 'gap-2' : 'gap-3', disabled ? 'cursor-not-allowed' : 'cursor-pointer', className)}>
      <span className={cx('relative inline-flex', size === 'sm' ? 'mt-0.5' : 'mt-0.5')}>
        <input ref={mergeRefs(ref, inner)} type="checkbox" disabled={disabled} className="peer absolute inset-0 m-0 opacity-0 cursor-[inherit]" {...rest} />
        <span aria-hidden="true" className={cx(boxBase, size === 'sm' ? 'size-4 rounded-xs' : 'size-5 rounded-sm')}>
          <svg viewBox="0 0 14 14" fill="none" className={cx(icon, 'hidden text-fg-white [:checked:not(:indeterminate)+span>&]:block [:disabled+span>&]:text-fg-disabled_subtle')}>
            <path d="M11.667 3.5 5.25 9.917 2.333 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 14 14" fill="none" className={cx(icon, 'hidden text-fg-white [:indeterminate+span>&]:block [:disabled+span>&]:text-fg-disabled_subtle')}>
            <path d="M2.917 7h8.166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <ChoiceLabel label={label} hint={hint} size={size} disabled={disabled} />
    </label>
  );
});

export type RadioProps = ChoiceProps;

/** Single radio button. Group several with the same `name`, or use RadioGroup (Figma "Checkbox", Type=Radio). */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, hint, size = 'sm', className, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx('inline-flex items-start', size === 'sm' ? 'gap-2' : 'gap-3', disabled ? 'cursor-not-allowed' : 'cursor-pointer', className)}>
      <span className="relative mt-0.5 inline-flex">
        <input ref={ref} type="radio" disabled={disabled} className="peer absolute inset-0 m-0 opacity-0 cursor-[inherit]" {...rest} />
        <span aria-hidden="true" className={cx(boxBase, 'rounded-full', size === 'sm' ? 'size-4' : 'size-5')}>
          <span className={cx('hidden rounded-full bg-fg-white [:checked+span>&]:block [:disabled+span>&]:bg-fg-disabled_subtle', size === 'sm' ? 'size-1.5' : 'size-2')} />
        </span>
      </span>
      <ChoiceLabel label={label} hint={hint} size={size} disabled={disabled} />
    </label>
  );
});
