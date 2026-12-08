import * as React from 'react';
import { cx } from '../utils';
import { logoSvgs } from './logo-svgs';

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * lockup = app icon + "Tourba Platform" (app headers, sign-in) ·
   * wordmark = TOURBA with the field symbol in the O (marketing, documents) ·
   * logomark = the app icon tile (favicons, collapsed sidebars) ·
   * symbol = the field symbol alone (illustrations, loaders). Default lockup.
   */
  variant?: 'lockup' | 'wordmark' | 'logomark' | 'symbol';
  /** Height in px. Width follows the logo's proportions. Default 32. */
  height?: number;
  /** Accessible name. Default "Tourba". Pass "" when the logo is purely decorative. */
  label?: string;
}

/** The Tourba logo, inlined as SVG (Figma FOUNDATIONS › Logos). The lockup text follows text-brand-secondary, so it stays readable in dark mode. */
export function Logo({ variant = 'lockup', height = 32, label = 'Tourba', className, style, ...rest }: LogoProps) {
  return (
    <span
      role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}
      className={cx('inline-flex shrink-0 text-brand-secondary [&>svg]:h-full [&>svg]:w-auto', className)}
      style={{ height, ...style }}
      dangerouslySetInnerHTML={{ __html: logoSvgs[variant] }}
      {...rest}
    />
  );
}
