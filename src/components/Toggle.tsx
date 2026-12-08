import * as React from 'react';
import { cx, useControllable } from '../utils';

export interface ToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value' | 'defaultValue' | 'title'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Visible label. Without it, pass aria-label. */
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** sm 36×20 · md 44×24. Default sm. */
  size?: 'sm' | 'md';
  /** default = knob inside the track · slim = thin track with a bordered knob. Default default. */
  variant?: 'default' | 'slim';
}

/** On/off switch for settings that apply immediately (Figma "Toggle"). */
export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { checked, defaultChecked = false, onChange, label, hint, size = 'sm', variant = 'default', disabled, className, id, ...rest },
  ref,
) {
  const [on, setOn] = useControllable(checked, defaultChecked, onChange);
  const autoId = React.useId();
  const btnId = id ?? autoId;
  const md = size === 'md';
  const slim = variant === 'slim';

  const trackFill = disabled
    ? 'bg-disabled'
    : on ? 'bg-brand-solid group-hover:bg-brand-solid_hover' : 'bg-tertiary group-hover:bg-quaternary';
  // default: 36×20 / 44×24 track with a 16 / 20px knob inset by 2px.
  // slim:    36×16 / 40×20 frame, a thin track and a 16 / 20px bordered knob that sits on it.
  const track = slim
    ? cx('rounded-full', md ? 'h-4 w-10' : 'h-3.5 w-9', trackFill)
    : cx('rounded-full', md ? 'h-6 w-11' : 'h-5 w-9', trackFill);
  const knob = cx(
    'block rounded-full transition-transform duration-150 ease-out',
    md ? 'size-5' : 'size-4',
    slim ? cx('absolute left-0 top-1/2 border shadow-xs -translate-y-1/2', on ? 'border-(--tb-bg-brand-solid)' : 'border-toggle-border') : cx('shadow-sm', !on && 'translate-x-0.5'),
    disabled ? 'bg-toggle-button-fg_disabled' : 'bg-fg-white',
    on && (slim ? 'translate-x-5' : md ? 'translate-x-5.5' : 'translate-x-4.5'),
  );

  const button = (
    <button
      ref={ref} id={btnId} type="button" role="switch" aria-checked={on} disabled={disabled}
      onClick={() => setOn(!on)}
      className={cx('group relative inline-flex shrink-0 items-center rounded-full transition-colors focus-visible:focus-ring disabled:cursor-not-allowed', !label && className)}
      {...rest}
    >
      <span className={cx('relative flex items-center transition-colors duration-150', track)}>
        <span aria-hidden="true" className={knob} />
      </span>
    </button>
  );

  if (!label && !hint) return button;
  return (
    <div className={cx('inline-flex items-start', md ? 'gap-3' : 'gap-2', className)}>
      {button}
      <span className="flex flex-col">
        <label htmlFor={btnId} className={cx('font-medium', md ? 'text-md' : 'text-sm', disabled ? 'text-disabled' : 'cursor-pointer text-secondary')}>{label}</label>
        {hint && <span className={cx(md ? 'text-md' : 'text-sm', 'text-tertiary')}>{hint}</span>}
      </span>
    </div>
  );
});
