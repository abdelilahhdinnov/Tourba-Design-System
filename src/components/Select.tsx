import * as React from 'react';
import { Check, ChevronDown } from '@untitledui/icons';
import { cx, useControllable, useOutsideClick, type IconComponent } from '../utils';
import { Field, controlBox } from './Field';

export interface SelectOption {
  value: string;
  label: string;
  /** Grey text after the label, e.g. "@handle" or a region. */
  supportingText?: string;
  icon?: IconComponent;
  /** Avatar image URL shown before the label. */
  avatar?: string;
  /** Green status dot before the label. */
  dot?: boolean;
  disabled?: boolean;
}

export interface SelectProps {
  label?: React.ReactNode;
  hideLabel?: boolean;
  tooltip?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
  options: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** sm 40px · md 44px. Default md. */
  size?: 'sm' | 'md';
  /** Icon in the trigger before the value. */
  icon?: IconComponent;
  disabled?: boolean;
  /** Form field name; a hidden input carries the value. */
  name?: string;
  id?: string;
  className?: string;
}

function Leading({ o, size }: { o: SelectOption; size: 'sm' | 'md' }) {
  const Icon = o.icon;
  if (o.avatar) return <img src={o.avatar} alt="" className="size-6 shrink-0 rounded-full object-cover" />;
  if (o.dot) return <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-fg-success-secondary" />;
  if (Icon) return <Icon aria-hidden="true" className={cx('shrink-0 text-fg-quaternary', size === 'sm' ? 'size-4' : 'size-5')} />;
  return null;
}

/** Pick one value from a list (Figma "Select"). Full keyboard support: arrows, Home/End, Enter, Escape, type-ahead. */
export function Select({
  label, hideLabel, tooltip, hint, error, required, placeholder = 'Select', options, value, defaultValue = null,
  onChange, size = 'md', icon: Icon, disabled, name, id, className,
}: SelectProps) {
  const [selected, setSelected] = useControllable<string | null>(value, defaultValue, onChange as (v: string | null) => void);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const autoId = React.useId();
  const triggerId = id ?? autoId;
  const listId = `${triggerId}-list`;
  const wrap = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const list = React.useRef<HTMLUListElement>(null);
  const typed = React.useRef({ text: '', at: 0 });
  const current = options.find((o) => o.value === selected) ?? null;

  const close = React.useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  }, []);
  useOutsideClick([wrap], () => close(false), open);

  const openList = (at?: number) => {
    if (disabled) return;
    const idx = at ?? Math.max(0, options.findIndex((o) => o.value === selected));
    setActive(idx);
    setOpen(true);
    requestAnimationFrame(() => list.current?.focus());
  };
  const move = (from: number, dir: 1 | -1) => {
    for (let i = 1; i <= options.length; i++) {
      const j = (from + dir * i + options.length) % options.length;
      if (!options[j].disabled) return j;
    }
    return from;
  };
  const choose = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    setSelected(o.value);
    close();
  };
  React.useEffect(() => {
    if (open && active >= 0) list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => move(a, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => move(a, -1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(move(-1, 1)); }
    else if (e.key === 'End') { e.preventDefault(); setActive(move(options.length, -1)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape' || e.key === 'Tab') { if (e.key === 'Escape') e.preventDefault(); close(e.key === 'Escape'); }
    else if (e.key.length === 1) {
      const now = Date.now();
      typed.current.text = (now - typed.current.at > 600 ? '' : typed.current.text) + e.key.toLowerCase();
      typed.current.at = now;
      const hit = options.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setActive(hit);
    }
  };

  return (
    <Field id={triggerId} label={label} hideLabel={hideLabel} required={required} tooltip={tooltip} hint={hint} error={error} disabled={disabled} className={className}>
      <div ref={wrap} className="relative">
        {name && <input type="hidden" name={name} value={selected ?? ''} />}
        <button
          ref={trigger} id={triggerId} type="button" disabled={disabled}
          aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${triggerId}-msg` : undefined}
          onClick={() => (open ? close(false) : openList())}
          onKeyDown={(e) => {
            if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList(); }
          }}
          className={cx(
            controlBox.base, error ? controlBox.error : controlBox.ok, controlBox.size[size],
            'text-left outline-none disabled:cursor-not-allowed disabled:bg-disabled_subtle disabled:border-disabled',
            open && !error && 'border-brand ring-1 ring-brand',
          )}
        >
          {Icon && <Icon aria-hidden="true" className="size-5 shrink-0 text-fg-quaternary" />}
          {current && <Leading o={current} size={size} />}
          <span className={cx('flex min-w-0 flex-1 items-baseline gap-2 truncate', size === 'sm' ? 'text-sm' : 'text-md')}>
            {current ? (
              <>
                <span className={cx('truncate font-medium', disabled ? 'text-disabled' : 'text-primary')}>{current.label}</span>
                {current.supportingText && <span className="truncate text-tertiary">{current.supportingText}</span>}
              </>
            ) : (
              <span className="truncate text-placeholder">{placeholder}</span>
            )}
          </span>
          <ChevronDown aria-hidden="true" className={cx('size-5 shrink-0 text-fg-quaternary transition-transform duration-150', open && 'rotate-180')} />
        </button>

        {open && (
          <ul
            ref={list} id={listId} role="listbox" tabIndex={-1}
            aria-labelledby={triggerId}
            aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
            onKeyDown={onListKey}
            className="absolute z-50 mt-1 max-h-80 w-full overflow-auto rounded-md border border-secondary_alt bg-primary py-1 shadow-lg outline-none animate-tb-slide-down"
          >
            {options.map((o, i) => {
              const isSel = o.value === selected;
              return (
                <li
                  key={o.value} id={`${listId}-${i}`} data-index={i} role="option"
                  aria-selected={isSel} aria-disabled={o.disabled || undefined}
                  onPointerMove={() => !o.disabled && setActive(i)}
                  onClick={() => choose(i)}
                  className="px-1.5 py-px"
                >
                  <div
                    className={cx(
                      'flex cursor-pointer items-center gap-2 rounded-sm py-2.5 pl-2 pr-2.5',
                      size === 'sm' ? 'text-sm' : 'text-md',
                      i === active && 'bg-primary_hover',
                      o.disabled && 'cursor-not-allowed opacity-50',
                    )}
                  >
                    <Leading o={o} size={size} />
                    <span className="flex min-w-0 flex-1 items-baseline gap-2">
                      <span className="truncate font-medium text-primary">{o.label}</span>
                      {o.supportingText && <span className="truncate text-tertiary">{o.supportingText}</span>}
                    </span>
                    {isSel && <Check aria-hidden="true" className="size-5 shrink-0 text-fg-brand-primary" />}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Field>
  );
}
