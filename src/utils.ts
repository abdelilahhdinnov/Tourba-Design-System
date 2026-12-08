import * as React from 'react';

/** Join class names, skipping falsy values. */
export function cx(...parts: Array<string | number | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** State that is controlled when `value` is defined, uncontrolled otherwise. */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = React.useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const set = React.useCallback(
    (v: T) => {
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange],
  );
  return [current, set] as const;
}

/** Calls `handler` on a pointer-down outside every ref, while `active`. */
export function useOutsideClick(refs: Array<React.RefObject<HTMLElement | null>>, handler: () => void, active = true) {
  React.useEffect(() => {
    if (!active) return;
    const onDown = (e: PointerEvent) => {
      if (refs.every((r) => !r.current || !r.current.contains(e.target as Node))) handler();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [refs, handler, active]);
}

/** Merge several refs into one callback ref. */
export function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>): React.RefCallback<T> {
  return (node) => {
    for (const r of refs) {
      if (typeof r === 'function') r(node);
      else if (r) (r as React.MutableRefObject<T | null>).current = node;
    }
  };
}

export type IconComponent = React.FC<{ className?: string; size?: number; 'aria-hidden'?: boolean | 'true' | 'false' }>;
