import * as React from 'react';
import { cx, type IconComponent } from '../utils';
import { Tooltip } from './Tooltip';

export interface ButtonUtilityProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** The icon (from @untitledui/icons). */
  icon: IconComponent;
  /** Accessible name, also shown as a tooltip. Required. */
  label: string;
  /** secondary = bordered · tertiary = borderless. Default secondary. */
  hierarchy?: 'secondary' | 'tertiary';
  /** xs 32px · sm 36px. Default sm. */
  size?: 'xs' | 'sm';
  /** Hide the tooltip (keep the accessible label). */
  noTooltip?: boolean;
}

/** Small icon-only button for toolbars and table rows: copy, edit, delete (Figma "Buttons/Button utility"). */
export const ButtonUtility = React.forwardRef<HTMLButtonElement, ButtonUtilityProps>(function ButtonUtility(
  { icon: Icon, label, hierarchy = 'secondary', size = 'sm', noTooltip, className, type = 'button', ...rest },
  ref,
) {
  const button = (
    <button
      ref={ref} type={type} aria-label={label}
      className={cx(
        'group inline-flex items-center justify-center rounded-md transition-colors duration-100 ease-out focus-visible:focus-ring disabled:cursor-not-allowed',
        size === 'xs' ? 'size-8' : 'size-9',
        hierarchy === 'secondary'
          ? 'bg-primary border border-primary shadow-xs-skeuomorphic hover:bg-primary_hover disabled:border-disabled_subtle disabled:shadow-xs'
          : 'hover:bg-primary_hover',
        'text-fg-quaternary hover:text-fg-quaternary_hover disabled:text-fg-disabled_subtle',
        className,
      )}
      {...rest}
    >
      <Icon aria-hidden="true" className={size === 'xs' ? 'size-4' : 'size-5'} />
    </button>
  );
  return noTooltip ? button : <Tooltip title={label}>{button}</Tooltip>;
});
