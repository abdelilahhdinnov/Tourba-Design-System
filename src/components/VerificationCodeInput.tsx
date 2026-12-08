import * as React from 'react';
import { cx, useControllable } from '../utils';

export interface VerificationCodeInputProps {
  /** 4 or 6 digits. Default 6. */
  digits?: 4 | 6;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  /** Called once every digit is filled. */
  onComplete?: (code: string) => void;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  /** sm 64px · md 80px · lg 96px boxes. Default md. */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

const box = { sm: 'size-16 text-display-lg', md: 'size-20 text-display-lg', lg: 'size-24 text-display-xl' };

/** One-time code input, one box per digit, with paste support (Figma "Verification code input field"). */
export function VerificationCodeInput({
  digits = 6, value, defaultValue = '', onChange, onComplete, label = 'Verification code', hint, error,
  size = 'md', disabled, autoFocus, className,
}: VerificationCodeInputProps) {
  const [code, setCode] = useControllable(value, defaultValue, onChange);
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);
  const groupId = React.useId();

  const update = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, digits);
    setCode(clean);
    if (clean.length === digits) onComplete?.(clean);
    return clean;
  };
  const focus = (i: number) => refs.current[Math.max(0, Math.min(digits - 1, i))]?.focus();

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <span id={`${groupId}-label`} className="text-sm font-medium text-secondary">{label}</span>
      <div role="group" aria-labelledby={`${groupId}-label`} className={cx('flex', size === 'sm' ? 'gap-2' : 'gap-3')}>
        {Array.from({ length: digits }, (_, i) => (
          <React.Fragment key={i}>
            {digits === 6 && i === 3 && <span aria-hidden="true" className="self-center text-display-xl font-medium text-placeholder_subtle">-</span>}
            <input
              ref={(el) => { refs.current[i] = el; }}
              inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={1}
              aria-label={`Digit ${i + 1}`} disabled={disabled} autoFocus={autoFocus && i === 0}
              aria-invalid={error ? true : undefined}
              value={code[i] ?? ''} placeholder="0"
              onChange={(e) => {
                const d = e.target.value.replace(/\D/g, '').slice(-1);
                if (!d) return;
                const arr = code.padEnd(digits, ' ').split('');
                arr[i] = d;
                update(arr.join('').replace(/ /g, ''));
                focus(i + 1);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Backspace') {
                  e.preventDefault();
                  update(code.slice(0, i) + code.slice(i + 1));
                  if (!code[i]) focus(i - 1);
                } else if (e.key === 'ArrowLeft') focus(i - 1);
                else if (e.key === 'ArrowRight') focus(i + 1);
              }}
              onPaste={(e) => {
                e.preventDefault();
                const pasted = update(e.clipboardData.getData('text'));
                focus(pasted.length);
              }}
              className={cx(
                'rounded-lg border bg-primary text-center font-medium text-brand-tertiary shadow-xs outline-none',
                'placeholder:text-placeholder_subtle transition-[border-color,box-shadow] duration-100 focus:ring-1',
                error ? 'border-error_subtle focus:border-error focus:ring-error' : 'border-primary focus:border-brand focus:ring-brand',
                'disabled:cursor-not-allowed disabled:bg-disabled_subtle disabled:border-disabled',
                box[size],
              )}
            />
          </React.Fragment>
        ))}
      </div>
      {(error || hint) && <p className={cx('text-sm', error ? 'text-error-primary' : 'text-tertiary')}>{error ?? hint}</p>}
    </div>
  );
}
