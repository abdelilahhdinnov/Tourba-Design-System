import * as React from 'react';
import { cx } from '../utils';

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  /** Supporting line under the title. */
  description?: React.ReactNode;
  /** Top-right of the header: a Badge, a Dropdown, a few Buttons. */
  actions?: React.ReactNode;
  /** Edge-to-edge media above the header (image, map, chart). */
  media?: React.ReactNode;
  /** Actions row at the bottom, separated by a border. */
  footer?: React.ReactNode;
  /** No padding around the body: for a Table or a list that runs edge to edge. */
  flush?: boolean;
  /** Hover shadow and pointer, for a card that is one big link. */
  interactive?: boolean;
}

/** A white container for one subject: a list, a chart, a form section, a KPI group. */
export function Card({ title, description, actions, media, footer, flush, interactive, className, children, ...rest }: CardProps) {
  const header = title || description || actions;
  return (
    <div
      className={cx(
        'flex flex-col overflow-hidden rounded-lg border border-secondary bg-primary shadow-xs',
        interactive && 'cursor-pointer transition-shadow duration-150 hover:shadow-md',
        className,
      )}
      {...rest}
    >
      {media}
      {header && (
        <div className={cx('flex items-start gap-4 px-6 pt-6', flush ? 'border-b border-secondary pb-6' : '')}>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {title && <h3 className="text-lg font-semibold text-primary">{title}</h3>}
            {description && <p className="text-sm text-tertiary">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-3">{actions}</div>}
        </div>
      )}
      {children !== undefined && <div className={cx('flex-1', !flush && (header ? 'px-6 pb-6 pt-4' : 'p-6'))}>{children}</div>}
      {footer && <div className="flex items-center justify-end gap-3 border-t border-secondary px-6 py-4">{footer}</div>}
    </div>
  );
}
