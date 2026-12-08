import * as React from 'react';
import { cx, useControllable } from '../utils';

export interface TabItem { id: string; label: React.ReactNode; badge?: React.ReactNode; content?: React.ReactNode; disabled?: boolean }
export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** button-gray (default) · button-brand · underline (page sections). */
  variant?: 'button-gray' | 'button-brand' | 'underline';
  /** sm 36px · md 40px. Default sm. */
  size?: 'sm' | 'md';
  /** Accessible name of the tab list. */
  'aria-label'?: string;
  className?: string;
}

/** Switches between views of the same subject (Figma "Tabs"). Arrow keys, Home and End move between tabs. */
export function Tabs({ items, value, defaultValue, onChange, variant = 'button-gray', size = 'sm', className, ...aria }: TabsProps) {
  const [current, setCurrent] = useControllable<string>(value, defaultValue ?? items.find((x) => !x.disabled)?.id ?? '', onChange);
  const base = React.useId();
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabled = items.map((x, i) => (x.disabled ? -1 : i)).filter((i) => i >= 0);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const pos = enabled.indexOf(i);
    const map: Record<string, number> = { ArrowRight: pos + 1, ArrowLeft: pos - 1, Home: 0, End: enabled.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = enabled[(map[e.key] + enabled.length) % enabled.length];
    refs.current[next]?.focus();
    setCurrent(items[next].id);
  };
  const underline = variant === 'underline';
  const active = items.find((x) => x.id === current);
  return (
    <div className={className}>
      <div role="tablist" aria-label={aria['aria-label']} className={cx('flex', underline ? 'gap-3 border-b border-secondary' : 'gap-1')}>
        {items.map((it, i) => {
          const sel = it.id === current;
          return (
            <button
              key={it.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab"
              id={`${base}-t-${it.id}`} aria-selected={sel} aria-controls={it.content !== undefined ? `${base}-p-${it.id}` : undefined}
              tabIndex={sel ? 0 : -1} disabled={it.disabled} onClick={() => setCurrent(it.id)} onKeyDown={(e) => onKey(e, i)}
              className={cx(
                'inline-flex items-center gap-2 whitespace-nowrap font-semibold transition-colors focus-visible:focus-ring disabled:cursor-not-allowed disabled:text-disabled',
                size === 'md' ? 'text-md' : 'text-sm',
                underline
                  ? cx('-mb-px border-b-2 px-1', size === 'md' ? 'pb-3' : 'pb-3', sel ? 'border-fg-brand-primary_alt text-brand-secondary' : 'border-transparent text-quaternary hover:border-brand hover:text-brand-secondary')
                  : cx('rounded-md px-3', size === 'md' ? 'h-10' : 'h-9',
                    sel
                      ? variant === 'button-brand' ? 'bg-brand-primary_alt text-brand-secondary' : 'bg-active text-secondary_hover'
                      : variant === 'button-brand' ? 'text-quaternary hover:bg-brand-primary_alt hover:text-brand-secondary' : 'text-quaternary hover:bg-primary_hover hover:text-secondary'),
              )}
            >
              {it.label}
              {it.badge !== undefined && (
                <span className={cx('rounded-full border px-2 text-xs font-medium', sel ? 'border-brand_alt bg-brand-primary_alt text-brand-secondary' : 'border-secondary bg-secondary text-secondary')}>{it.badge}</span>
              )}
            </button>
          );
        })}
      </div>
      {active?.content !== undefined && (
        <div key={active.id} role="tabpanel" id={`${base}-p-${active.id}`} aria-labelledby={`${base}-t-${active.id}`} tabIndex={0}
          className="pt-6 outline-none animate-tb-fade-in">
          {active.content}
        </div>
      )}
    </div>
  );
}
