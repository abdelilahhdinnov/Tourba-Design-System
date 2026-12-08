import * as React from 'react';
import { HelpCircle } from '@untitledui/icons';
import { cx } from '../utils';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  /** First line, bold. */
  title: React.ReactNode;
  /** Optional second line. Turns the tooltip into a wider, padded card. */
  description?: React.ReactNode;
  /** Default top. */
  placement?: TooltipPlacement;
  /** Show the little arrow. Default true. */
  arrow?: boolean;
  /** Delay before showing, in ms. Default 150. */
  delay?: number;
  /** The element that triggers the tooltip. It must accept a ref and focus events (a button, link or input). */
  children: React.ReactElement;
  className?: string;
}

const position: Record<TooltipPlacement, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};
const arrowPos: Record<TooltipPlacement, string> = {
  top: 'top-full left-1/2 -translate-x-1/2 -mt-1',
  bottom: 'bottom-full left-1/2 -translate-x-1/2 -mb-1',
  left: 'left-full top-1/2 -translate-y-1/2 -ml-1',
  right: 'right-full top-1/2 -translate-y-1/2 -mr-1',
};

/** Dark tooltip on hover and keyboard focus (Figma "Tooltip"). Escape hides it. */
export function Tooltip({ title, description, placement = 'top', arrow = true, delay = 150, children, className }: TooltipProps) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>();
  const id = React.useId();
  const show = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(true), delay); };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const child = React.Children.only(children) as React.ReactElement<Record<string, unknown>>;
  const trigger = React.cloneElement(child, { 'aria-describedby': open ? id : undefined });

  return (
    <span className="relative inline-flex" onPointerEnter={show} onPointerLeave={hide} onFocus={show} onBlur={hide}>
      {trigger}
      {open && (
        <span
          role="tooltip" id={id}
          className={cx(
            'pointer-events-none absolute z-50 w-max max-w-80 rounded-md bg-primary-solid shadow-lg animate-tb-fade-in',
            description ? 'p-3' : 'px-3 py-2',
            position[placement], className,
          )}
        >
          <span className="block text-xs font-semibold text-white">{title}</span>
          {description && <span className="mt-0.5 block text-xs font-medium text-tooltip-supporting-text">{description}</span>}
          {arrow && <span aria-hidden="true" className={cx('absolute size-2.5 rotate-45 rounded-[1px] bg-primary-solid', arrowPos[placement])} />}
        </span>
      )}
    </span>
  );
}

export interface HelpIconProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  placement?: TooltipPlacement;
  /** Accessible name of the icon button. Default "More information". */
  label?: string;
  className?: string;
}

/** Question-mark icon that shows a tooltip, for field labels and table headers (Figma "Help icon"). */
export function HelpIcon({ title, description, placement = 'top', label = 'More information', className }: HelpIconProps) {
  return (
    <Tooltip title={title} description={description} placement={placement}>
      <button
        type="button" aria-label={label}
        className={cx('inline-flex rounded-full text-fg-quaternary transition-colors hover:text-fg-quaternary_hover focus-visible:focus-ring', className)}
      >
        <HelpCircle aria-hidden="true" className="size-4" />
      </button>
    </Tooltip>
  );
}
