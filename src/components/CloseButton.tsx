import * as React from 'react';
import { XClose } from '@untitledui/icons';
import { cx } from '../utils';

export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** sm 36px · md 40px · lg 44px. Default md. */
  size?: 'sm' | 'md' | 'lg';
  /** Use on dark backgrounds (modals over images, bg-brand-section). */
  onDark?: boolean;
  /** Accessible label. Default "Close". */
  'aria-label'?: string;
}

const sizes = { sm: 'size-9 [&_svg]:size-5', md: 'size-10 [&_svg]:size-5', lg: 'size-11 [&_svg]:size-6' };

/** The X button for modals, panels and banners (Figma "Buttons/Button close X"). */
export const CloseButton = React.forwardRef<HTMLButtonElement, CloseButtonProps>(function CloseButton(
  { size = 'md', onDark, className, type = 'button', 'aria-label': label = 'Close', ...rest },
  ref,
) {
  return (
    <button
      ref={ref} type={type} aria-label={label}
      className={cx(
        'inline-flex items-center justify-center rounded-md transition-colors duration-100 ease-out focus-visible:focus-ring',
        onDark ? 'text-white/70 hover:bg-white/10 hover:text-white' : 'text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover',
        sizes[size], className,
      )}
      {...rest}
    >
      <XClose aria-hidden="true" />
    </button>
  );
});
