import * as React from 'react';
import { cx, type IconComponent } from '../utils';
import { Spinner } from './Spinner';

export type ButtonHierarchy = 'primary' | 'secondary' | 'tertiary' | 'link-color' | 'link-gray';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** primary = solid brand (one per view) · secondary = white with border · tertiary = text with hover fill · link-color / link-gray = inline text links. Default primary. */
  hierarchy?: ButtonHierarchy;
  /** sm 36px · md 40px · lg 44px · xl 48px tall. Default md. */
  size?: ButtonSize;
  /** Red version for delete / remove actions. */
  destructive?: boolean;
  /** Icon component (from @untitledui/icons) before the label. */
  iconLeading?: IconComponent;
  /** Icon component after the label. */
  iconTrailing?: IconComponent;
  /** Shows a spinner and blocks clicks. Keeps the label unless `loadingText` is false. */
  loading?: boolean;
  /** Text shown while loading. Default: the label. Pass false to show the spinner alone. */
  loadingText?: React.ReactNode | false;
  /** Renders an <a> with button styling. */
  href?: string;
  target?: string;
  rel?: string;
  fullWidth?: boolean;
  /** Label. Leave it out for an icon-only button, and give `aria-label`. */
  children?: React.ReactNode;
}

const sizes: Record<ButtonSize, { box: string; iconOnly: string }> = {
  sm: { box: 'h-9 px-3 gap-1 text-sm', iconOnly: 'size-9' },
  md: { box: 'h-10 px-3.5 gap-1 text-sm', iconOnly: 'size-10' },
  lg: { box: 'h-11 px-4 gap-1.5 text-md', iconOnly: 'size-11' },
  xl: { box: 'h-12 px-4.5 gap-1.5 text-md', iconOnly: 'size-12' },
};

const look: Record<ButtonHierarchy, string> = {
  primary:
    'bg-button-primary-bg text-white hover:bg-button-primary-bg_hover ' +
    'disabled:bg-disabled disabled:text-fg-disabled disabled:border disabled:border-disabled_subtle disabled:shadow-xs aria-disabled:bg-disabled aria-disabled:text-fg-disabled',
  secondary:
    'bg-primary text-secondary border border-primary shadow-xs-skeuomorphic hover:bg-primary_hover hover:text-secondary_hover ' +
    'disabled:text-fg-disabled disabled:border-disabled_subtle disabled:shadow-xs disabled:bg-primary',
  tertiary: 'text-tertiary hover:bg-primary_hover hover:text-tertiary_hover disabled:text-fg-disabled disabled:bg-transparent',
  'link-color': 'text-button-primary-bg hover:text-button-primary-bg_hover disabled:text-fg-disabled',
  'link-gray': 'text-tertiary hover:text-tertiary_hover disabled:text-fg-disabled',
};

const lookDestructive: Record<ButtonHierarchy, string> = {
  primary:
    'bg-error-solid text-white hover:bg-error-solid_hover focus-visible:focus-ring-error ' +
    'disabled:bg-disabled disabled:text-fg-disabled disabled:border disabled:border-disabled_subtle disabled:shadow-xs',
  secondary:
    'bg-primary text-error-primary border border-error_subtle shadow-xs-skeuomorphic hover:bg-error-primary hover:text-error-primary_hover focus-visible:focus-ring-error ' +
    'disabled:text-fg-disabled disabled:border-disabled_subtle disabled:shadow-xs disabled:bg-primary',
  tertiary: 'text-error-primary hover:bg-error-primary hover:text-error-primary_hover focus-visible:focus-ring-error disabled:text-fg-disabled disabled:bg-transparent',
  'link-color': 'text-error-primary hover:text-error-primary_hover disabled:text-fg-disabled',
  'link-gray': 'text-error-primary hover:text-error-primary_hover disabled:text-fg-disabled',
};

// Secondary and tertiary icons are quieter than their label (fg-quaternary), as in Figma.
const iconTone: Record<ButtonHierarchy, string> = {
  primary: 'text-current',
  secondary: 'text-fg-quaternary group-hover:text-fg-quaternary_hover group-disabled:text-fg-disabled_subtle',
  tertiary: 'text-fg-quaternary group-hover:text-fg-quaternary_hover group-disabled:text-fg-disabled_subtle',
  'link-color': 'text-current',
  'link-gray': 'text-fg-quaternary group-hover:text-fg-quaternary_hover',
};

/** The Tourba button. Matches Figma "Buttons/Button" and "Buttons/Button destructive". */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    hierarchy = 'primary', size = 'md', destructive, iconLeading: Leading, iconTrailing: Trailing,
    loading, loadingText, href, target, rel, fullWidth, className, children, type = 'button', disabled, ...rest
  },
  ref,
) {
  const isLink = hierarchy === 'link-color' || hierarchy === 'link-gray';
  const iconOnly = children == null || children === false;
  const label = loading ? (loadingText === undefined ? children : loadingText) : children;
  const iconClass = cx('size-5 shrink-0', destructive ? 'text-current' : iconTone[hierarchy]);

  const classes = cx(
    'group relative inline-flex items-center justify-center font-semibold whitespace-nowrap select-none rounded-md',
    'transition-[background-color,color,box-shadow] duration-100 ease-out focus-visible:focus-ring',
    'disabled:cursor-not-allowed',
    isLink ? cx('gap-1', size === 'lg' || size === 'xl' ? 'text-md' : 'text-sm') : iconOnly ? sizes[size].iconOnly : sizes[size].box,
    destructive ? lookDestructive[hierarchy] : look[hierarchy],
    loading && 'pointer-events-none',
    fullWidth && 'w-full',
    className,
  );

  const content = (
    <>
      {loading ? <Spinner className={cx('size-5', iconTone[hierarchy])} /> : Leading && <Leading aria-hidden="true" className={iconClass} />}
      {label != null && label !== false && <span className={isLink ? undefined : 'px-0.5'}>{label}</span>}
      {!loading && Trailing && <Trailing aria-hidden="true" className={iconClass} />}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as unknown as React.Ref<HTMLAnchorElement>}
        href={disabled ? undefined : href} target={target} rel={rel ?? (target === '_blank' ? 'noreferrer' : undefined)}
        aria-disabled={disabled || undefined}
        className={cx(classes, disabled && 'pointer-events-none')}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} disabled={disabled} aria-busy={loading || undefined} className={classes} {...rest}>
      {content}
    </button>
  );
});
