import * as React from 'react';
import { cx, useControllable, type IconComponent } from '../utils';
import { Radio } from './Checkbox';

export interface RadioGroupItem {
  value: string;
  label: React.ReactNode;
  hint?: React.ReactNode;
  /** Icon shown in cards. */
  icon?: IconComponent;
  /** Small text after the label in cards, e.g. a price or "Recommended". */
  aside?: React.ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Group label, read by screen readers and shown above the options. */
  label: React.ReactNode;
  hideLabel?: boolean;
  items: RadioGroupItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Form field name. Generated when omitted. */
  name?: string;
  /** list = plain radios · card = bordered cards with icon (Figma "Radio group item", Icon simple / Radio button). Default list. */
  variant?: 'list' | 'card';
  size?: 'sm' | 'md';
  /** Lay cards out in a row on wide screens. */
  horizontal?: boolean;
  className?: string;
}

/** A set of mutually exclusive options (Figma "Radio group"). */
export function RadioGroup({
  label, hideLabel, items, value, defaultValue = '', onChange, name, variant = 'list', size = 'sm', horizontal, className,
}: RadioGroupProps) {
  const [current, setCurrent] = useControllable(value, defaultValue, onChange);
  const autoName = React.useId();
  const groupName = name ?? autoName;
  return (
    <fieldset className={cx('flex flex-col gap-3', className)}>
      <legend className={cx('mb-3 text-sm font-medium text-secondary', hideLabel && 'sr-only')}>{label}</legend>
      <div className={cx('flex gap-3', horizontal ? 'flex-col sm:flex-row' : 'flex-col')}>
        {items.map((it) => {
          if (variant === 'list') {
            return (
              <Radio
                key={it.value} name={groupName} value={it.value} label={it.label} hint={it.hint} size={size}
                checked={current === it.value} disabled={it.disabled}
                onChange={() => setCurrent(it.value)}
              />
            );
          }
          const Icon = it.icon;
          const selected = current === it.value;
          return (
            <label
              key={it.value}
              className={cx(
                'relative flex flex-1 cursor-pointer items-start gap-3 rounded-lg border bg-primary p-4 transition-[border-color,box-shadow] duration-100',
                selected ? 'border-brand ring-1 ring-brand' : 'border-secondary hover:border-primary',
                'has-[:focus-visible]:focus-ring',
                it.disabled && 'cursor-not-allowed opacity-50',
              )}
            >
              {Icon && (
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-featured-icon-light-fg-brand">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
              )}
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex flex-wrap items-baseline gap-x-1">
                  <span className={cx('font-medium text-secondary', size === 'sm' ? 'text-sm' : 'text-md')}>{it.label}</span>
                  {it.aside && <span className={cx(size === 'sm' ? 'text-sm' : 'text-md', 'text-tertiary')}>{it.aside}</span>}
                </span>
                {it.hint && <span className={cx(size === 'sm' ? 'text-sm' : 'text-md', 'text-tertiary')}>{it.hint}</span>}
              </span>
              <input
                type="radio" name={groupName} value={it.value} checked={selected} disabled={it.disabled}
                onChange={() => setCurrent(it.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cx(
                  'inline-flex size-4 shrink-0 items-center justify-center rounded-full border',
                  selected ? 'border-transparent bg-brand-solid' : 'border-primary bg-primary',
                )}
              >
                {selected && <span className="size-1.5 rounded-full bg-fg-white" />}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
