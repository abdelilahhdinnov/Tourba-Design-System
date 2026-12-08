import * as React from 'react';
import { cx } from '../utils';

export interface SpinnerProps extends React.SVGProps<SVGSVGElement> {
  /** Accessible label. Leave empty when the spinner sits inside a labelled control. */
  label?: string;
}

/** Loading spinner (Figma "Buttons/Button loading icon"). Inherits the text colour. */
export function Spinner({ label, className, ...rest }: SpinnerProps) {
  return (
    <svg
      viewBox="0 0 20 20" fill="none"
      role={label ? 'status' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      className={cx('animate-tb-spin', className)} {...rest}
    >
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M18 10a8 8 0 0 0-8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
