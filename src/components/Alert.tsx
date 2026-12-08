import * as React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle, InfoCircle } from '@untitledui/icons';
import { cx } from '../utils';
import { FeaturedIcon } from './FeaturedIcon';
import { CloseButton } from './CloseButton';

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'gray' | 'brand' | 'success' | 'warning' | 'error';
  title?: React.ReactNode;
  /** Links or buttons under the text, e.g. two link Buttons. */
  actions?: React.ReactNode;
  /** Shows a close button; remove the alert from your state here. */
  onDismiss?: () => void;
}

const icons = { gray: InfoCircle, brand: InfoCircle, success: CheckCircle, warning: AlertTriangle, error: AlertCircle };

/** An inline message about the page or a task (Figma "Alerts"). Errors and warnings are announced at once. */
export function Alert({ tone = 'gray', title, actions, onDismiss, className, children, ...rest }: AlertProps) {
  return (
    <div
      role={tone === 'error' || tone === 'warning' ? 'alert' : 'status'}
      className={cx('flex items-start gap-4 rounded-lg border border-primary bg-primary_alt p-4 shadow-xs animate-tb-slide-down', className)}
      {...rest}
    >
      <FeaturedIcon icon={icons[tone]} type="light" color={tone} size="sm" className="shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && <p className="text-sm font-semibold text-secondary">{title}</p>}
        {children && <div className="text-sm text-tertiary">{children}</div>}
        {actions && <div className="mt-2 flex items-center gap-3">{actions}</div>}
      </div>
      {onDismiss && <CloseButton size="sm" aria-label="Dismiss" onClick={onDismiss} className="-m-1 shrink-0" />}
    </div>
  );
}
