import * as React from 'react';
import { cx, useControllable } from '../utils';

type SliderValue = number | [number, number];

export interface SliderProps<V extends SliderValue = SliderValue> {
  /** One number for a single handle, [low, high] for a range. */
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Where the value is shown. none · bottom · top-floating. Default none. */
  label?: 'none' | 'bottom' | 'top-floating';
  formatValue?: (value: number) => string;
  /** Accessible name. For a range, the handles are announced as "<name> minimum" / "maximum". */
  'aria-label': string;
  disabled?: boolean;
  className?: string;
}

/** Single or range slider with keyboard support (Figma "Slider"). */
export function Slider<V extends SliderValue>({
  value, defaultValue, onChange, min = 0, max = 100, step = 1, label = 'none', formatValue = String,
  'aria-label': ariaLabel, disabled, className,
}: SliderProps<V>) {
  const [val, setVal] = useControllable<SliderValue>(value, (defaultValue ?? min) as SliderValue, onChange as (v: SliderValue) => void);
  const range = Array.isArray(val);
  const vals = range ? (val as [number, number]) : [val as number];
  const track = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<number | null>(null);

  const pct = (n: number) => ((n - min) / (max - min)) * 100;
  const snap = (n: number) => Math.min(max, Math.max(min, Math.round((n - min) / step) * step + min));
  const setAt = (i: number, n: number) => {
    const v = snap(n);
    if (!range) return setVal(v);
    const [a, b] = val as [number, number];
    setVal(i === 0 ? [Math.min(v, b), b] : [a, Math.max(v, a)]);
  };
  const fromPointer = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    return min + ((clientX - r.left) / r.width) * (max - min);
  };

  const onTrackDown = (e: React.PointerEvent) => {
    if (disabled) return;
    const n = fromPointer(e.clientX);
    const i = range ? (Math.abs(n - vals[0]) <= Math.abs(n - vals[1]) ? 0 : 1) : 0;
    drag.current = i;
    setAt(i, n);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    (track.current?.querySelectorAll<HTMLElement>('[role="slider"]')[i])?.focus();
  };

  const lo = range ? pct(vals[0]) : 0;
  const hi = pct(range ? vals[1] : vals[0]);

  return (
    <div className={cx('w-full', label === 'top-floating' && 'pt-12', label === 'bottom' && 'pb-8', disabled && 'opacity-50', className)}>
      <div
        ref={track}
        className={cx('relative flex h-6 touch-none items-center', disabled ? 'cursor-not-allowed' : 'cursor-pointer')}
        onPointerDown={onTrackDown}
        onPointerMove={(e) => { if (drag.current !== null) setAt(drag.current, fromPointer(e.clientX)); }}
        onPointerUp={() => { drag.current = null; }}
      >
        <div className="h-2 w-full rounded-full bg-quaternary" />
        <div className="absolute h-2 rounded-full bg-fg-brand-primary" style={{ left: `${lo}%`, width: `${hi - lo}%` }} />
        {vals.map((n, i) => (
          <div key={i} className="absolute -translate-x-1/2" style={{ left: `${pct(n)}%` }}>
            <div
              role="slider" tabIndex={disabled ? -1 : 0}
              aria-label={range ? `${ariaLabel} ${i === 0 ? 'minimum' : 'maximum'}` : ariaLabel}
              aria-valuemin={min} aria-valuemax={max} aria-valuenow={n} aria-valuetext={formatValue(n)}
              aria-disabled={disabled || undefined}
              onKeyDown={(e) => {
                if (disabled) return;
                const big = Math.max(step, (max - min) / 10);
                const map: Record<string, number> = {
                  ArrowRight: n + step, ArrowUp: n + step, ArrowLeft: n - step, ArrowDown: n - step,
                  PageUp: n + big, PageDown: n - big, Home: min, End: max,
                };
                if (e.key in map) { e.preventDefault(); setAt(i, map[e.key]); }
              }}
              className="size-6 rounded-full border-2 border-slider-handle-border bg-slider-handle-bg shadow-md outline-none transition-shadow focus-visible:focus-ring"
            />
            {label !== 'none' && (
              <span
                aria-hidden="true"
                className={cx(
                  'absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-md font-medium text-primary',
                  label === 'top-floating' ? 'bottom-full mb-3 rounded-md border border-secondary_alt bg-primary px-3 py-2 text-xs font-semibold text-secondary shadow-lg' : 'top-full mt-2',
                )}
              >
                {formatValue(n)}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
