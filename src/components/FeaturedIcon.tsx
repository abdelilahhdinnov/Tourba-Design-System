import * as React from 'react';
import { cx, type IconComponent } from '../utils';

export type FeaturedIconColor = 'brand' | 'gray' | 'error' | 'warning' | 'success';

export interface FeaturedIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  icon: IconComponent;
  /** light = round tint · dark = solid square · modern = white square with border · gradient = tinted square with a solid core. Default light. */
  type?: 'light' | 'dark' | 'modern' | 'gradient';
  /** Default brand. */
  color?: FeaturedIconColor;
  /** sm 32px · md 40px · lg 48px · xl 56px. Default md. */
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const box = { sm: 'size-8', md: 'size-10', lg: 'size-12', xl: 'size-14' };
const iconSize = { sm: 'size-4', md: 'size-5', lg: 'size-6', xl: 'size-7' };
const squareRadius = { sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-md', xl: 'rounded-lg' };

const light: Record<FeaturedIconColor, string> = {
  brand: 'bg-brand-secondary text-featured-icon-light-fg-brand',
  gray: 'bg-tertiary text-featured-icon-light-fg-gray',
  error: 'bg-error-secondary text-featured-icon-light-fg-error',
  warning: 'bg-warning-secondary text-featured-icon-light-fg-warning',
  success: 'bg-success-secondary text-featured-icon-light-fg-success',
};
const dark: Record<FeaturedIconColor, string> = {
  brand: 'bg-brand-solid',
  gray: 'bg-secondary-solid',
  error: 'bg-error-solid',
  warning: 'bg-warning-solid',
  success: 'bg-success-solid',
};
const gradientOuter: Record<FeaturedIconColor, string> = {
  brand: 'bg-utility-brand-50 border-utility-brand-200',
  gray: 'bg-utility-gray-50 border-utility-gray-200',
  error: 'bg-utility-error-50 border-utility-error-200',
  warning: 'bg-utility-warning-50 border-utility-warning-200',
  success: 'bg-utility-success-50 border-utility-success-200',
};

/** An icon in a coloured container, used to head modals, empty states and feature lists (Figma "Featured icon"). */
export function FeaturedIcon({ icon: Icon, type = 'light', color = 'brand', size = 'md', className, ...rest }: FeaturedIconProps) {
  if (type === 'gradient') {
    return (
      <span className={cx('relative inline-flex shrink-0 items-center justify-center rounded-full border', box[size], gradientOuter[color], className)} {...rest}>
        <span className={cx('inline-flex items-center justify-center rounded-full text-fg-white shadow-xs-skeuomorphic', dark[color], size === 'sm' ? 'size-6' : size === 'md' ? 'size-7' : size === 'lg' ? 'size-8' : 'size-10')}>
          <Icon aria-hidden="true" className={size === 'xl' ? 'size-5' : 'size-4'} />
        </span>
      </span>
    );
  }
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center', box[size],
        type === 'light' && cx('rounded-full', light[color]),
        type === 'dark' && cx(squareRadius[size], dark[color], 'text-fg-white shadow-xs-skeuomorphic'),
        type === 'modern' && cx(squareRadius[size], 'bg-primary border border-primary text-fg-secondary shadow-xs-skeuomorphic'),
        className,
      )}
      {...rest}
    >
      <Icon aria-hidden="true" className={iconSize[size]} />
    </span>
  );
}

export interface DotProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Default success. */
  color?: 'brand' | 'gray' | 'error' | 'warning' | 'success';
  size?: 'sm' | 'md' | 'lg';
  /** Adds a soft halo around the dot. */
  outline?: boolean;
}

const dotFill = { brand: 'bg-fg-brand-secondary', gray: 'bg-fg-quaternary', error: 'bg-fg-error-secondary', warning: 'bg-fg-warning-secondary', success: 'bg-fg-success-secondary' };
const dotHalo = { brand: 'ring-utility-brand-100', gray: 'ring-utility-gray-100', error: 'ring-utility-error-100', warning: 'ring-utility-warning-100', success: 'ring-utility-success-100' };

/** Status dot (Figma "_Dot"). Pair it with text: colour is never the only signal. */
export function Dot({ color = 'success', size = 'md', outline, className, ...rest }: DotProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-block shrink-0 rounded-full', dotFill[color],
        size === 'sm' ? 'size-1.5' : size === 'md' ? 'size-2' : 'size-2.5',
        outline && cx('ring-4', dotHalo[color]),
        className,
      )}
      {...rest}
    />
  );
}
