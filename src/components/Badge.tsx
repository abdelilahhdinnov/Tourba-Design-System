import * as React from 'react';
import { ArrowRight, XClose } from '@untitledui/icons';
import { cx, type IconComponent } from '../utils';

export type BadgeColor =
  | 'gray' | 'brand' | 'error' | 'warning' | 'success'
  | 'gray-blue' | 'blue-light' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange';

// Every class written out in full so Tailwind can see it.
export const badgeColors: Record<BadgeColor, { tint: string; dot: string; remove: string }> = {
  gray: { tint: 'bg-utility-gray-50 border-utility-gray-200 text-utility-gray-700', dot: 'bg-utility-gray-500', remove: 'text-utility-gray-400 hover:bg-utility-gray-100 hover:text-utility-gray-500' },
  brand: { tint: 'bg-utility-brand-50 border-utility-brand-200 text-utility-brand-700', dot: 'bg-utility-brand-500', remove: 'text-utility-brand-400 hover:bg-utility-brand-100 hover:text-utility-brand-500' },
  error: { tint: 'bg-utility-error-50 border-utility-error-200 text-utility-error-700', dot: 'bg-utility-error-500', remove: 'text-utility-error-400 hover:bg-utility-error-100 hover:text-utility-error-500' },
  warning: { tint: 'bg-utility-warning-50 border-utility-warning-200 text-utility-warning-700', dot: 'bg-utility-warning-500', remove: 'text-utility-warning-400 hover:bg-utility-warning-100 hover:text-utility-warning-500' },
  success: { tint: 'bg-utility-success-50 border-utility-success-200 text-utility-success-700', dot: 'bg-utility-success-500', remove: 'text-utility-success-400 hover:bg-utility-success-100 hover:text-utility-success-500' },
  'gray-blue': { tint: 'bg-utility-gray-blue-50 border-utility-gray-blue-200 text-utility-gray-blue-700', dot: 'bg-utility-gray-blue-500', remove: 'text-utility-gray-blue-400 hover:bg-utility-gray-blue-100 hover:text-utility-gray-blue-500' },
  'blue-light': { tint: 'bg-utility-blue-light-50 border-utility-blue-light-200 text-utility-blue-light-700', dot: 'bg-utility-blue-light-500', remove: 'text-utility-blue-light-400 hover:bg-utility-blue-light-100 hover:text-utility-blue-light-500' },
  blue: { tint: 'bg-utility-blue-50 border-utility-blue-200 text-utility-blue-700', dot: 'bg-utility-blue-500', remove: 'text-utility-blue-400 hover:bg-utility-blue-100 hover:text-utility-blue-500' },
  indigo: { tint: 'bg-utility-indigo-50 border-utility-indigo-200 text-utility-indigo-700', dot: 'bg-utility-indigo-500', remove: 'text-utility-indigo-400 hover:bg-utility-indigo-100 hover:text-utility-indigo-500' },
  purple: { tint: 'bg-utility-purple-50 border-utility-purple-200 text-utility-purple-700', dot: 'bg-utility-purple-500', remove: 'text-utility-purple-400 hover:bg-utility-purple-100 hover:text-utility-purple-500' },
  pink: { tint: 'bg-utility-pink-50 border-utility-pink-200 text-utility-pink-700', dot: 'bg-utility-pink-500', remove: 'text-utility-pink-400 hover:bg-utility-pink-100 hover:text-utility-pink-500' },
  orange: { tint: 'bg-utility-orange-50 border-utility-orange-200 text-utility-orange-700', dot: 'bg-utility-orange-500', remove: 'text-utility-orange-400 hover:bg-utility-orange-100 hover:text-utility-orange-500' },
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** pill = fully rounded tint · badge = 6px corners tint · modern = white with border and coloured dot. Default pill. */
  type?: 'pill' | 'badge' | 'modern';
  /** Default gray. */
  color?: BadgeColor;
  /** sm 22px · md 24px · lg 28px tall. Default md. */
  size?: 'sm' | 'md' | 'lg';
  /** Coloured status dot before the label. */
  dot?: boolean;
  iconLeading?: IconComponent;
  iconTrailing?: IconComponent;
  /** Small round image (avatar, flag) before the label. */
  image?: string;
  /** Shows an X button that calls this. */
  onRemove?: () => void;
  /** Accessible name of the X button. Default "Remove". */
  removeLabel?: string;
}

const sizeBox = {
  sm: { pill: 'h-5.5 px-2 text-xs', badge: 'h-5.5 px-1.5 text-xs', lead: 'pl-1.5', trail: 'pr-1', gap: 'gap-1' },
  md: { pill: 'h-6 px-2.5 text-sm', badge: 'h-6 px-2 text-sm', lead: 'pl-2', trail: 'pr-1', gap: 'gap-1.5' },
  lg: { pill: 'h-7 px-3 text-sm', badge: 'h-7 px-2.5 text-sm', lead: 'pl-2.5', trail: 'pr-1.5', gap: 'gap-1.5' },
};

/** Status and category label (Figma "Badge"). */
export function Badge({
  type = 'pill', color = 'gray', size = 'md', dot, iconLeading: Leading, iconTrailing: Trailing, image,
  onRemove, removeLabel = 'Remove', className, children, ...rest
}: BadgeProps) {
  const s = sizeBox[size];
  const c = badgeColors[color];
  const hasLead = dot || Leading || image;
  const iconSize = size === 'lg' ? 'size-3.5' : 'size-3';
  return (
    <span
      className={cx(
        'inline-flex items-center whitespace-nowrap border font-medium',
        type === 'pill' ? 'rounded-full' : 'rounded-sm',
        type === 'modern' ? 'bg-primary border-primary text-secondary shadow-xs' : c.tint,
        type === 'pill' ? s.pill : s.badge, s.gap,
        hasLead && s.lead, (onRemove || Trailing) && s.trail,
        className,
      )}
      {...rest}
    >
      {dot && <span aria-hidden="true" className={cx('size-1.5 shrink-0 rounded-full', type === 'modern' ? c.dot : c.dot)} />}
      {image && <img src={image} alt="" className="size-4 shrink-0 rounded-full object-cover" />}
      {Leading && <Leading aria-hidden="true" className={cx(iconSize, 'shrink-0')} />}
      {children}
      {Trailing && <Trailing aria-hidden="true" className={cx(iconSize, 'shrink-0')} />}
      {onRemove && (
        <button
          type="button" aria-label={removeLabel} onClick={onRemove}
          className={cx('inline-flex size-4 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:focus-ring', type === 'modern' ? 'text-fg-quaternary hover:bg-primary_hover' : c.remove)}
        >
          <XClose aria-hidden="true" className="size-3" />
        </button>
      )}
    </span>
  );
}

export interface BadgeGroupProps extends React.HTMLAttributes<HTMLElement> {
  /** The short label inside the inner badge, e.g. "New feature". */
  badge: React.ReactNode;
  /** Inner badge before (leading) or after (trailing) the message. Default leading. */
  align?: 'leading' | 'trailing';
  /** Default brand. */
  color?: Extract<BadgeColor, 'gray' | 'brand' | 'error' | 'warning' | 'success'>;
  /** pill = tinted · modern = white with border. Default pill. */
  type?: 'pill' | 'modern';
  size?: 'md' | 'lg';
  /** Makes the group a link. */
  href?: string;
  /** Message after (or before) the badge. */
  children: React.ReactNode;
}

/** Announcement pill: a badge plus a message and arrow, e.g. above a page title (Figma "Badge group"). */
export function BadgeGroup({ badge, align = 'leading', color = 'brand', type = 'pill', size = 'md', href, className, children, ...rest }: BadgeGroupProps) {
  const c = badgeColors[color];
  const Tag = (href ? 'a' : 'span') as 'a';
  const inner = (
    <span
      className={cx(
        'inline-flex items-center rounded-full border px-2.5 font-medium',
        size === 'lg' ? 'h-7' : 'h-6',
        type === 'modern' ? 'bg-primary border-primary text-secondary shadow-xs' : cx(c.tint, 'bg-primary'),
      )}
    >
      {type === 'modern' && <span aria-hidden="true" className={cx('mr-1.5 size-1.5 rounded-full', c.dot)} />}
      {badge}
    </span>
  );
  return (
    <Tag
      href={href}
      className={cx(
        'group inline-flex items-center gap-2 rounded-full border p-1 font-medium transition-colors',
        size === 'lg' ? 'text-sm' : 'text-xs',
        align === 'leading' ? 'pr-2.5' : 'pl-3',
        type === 'modern' ? 'bg-primary border-primary text-secondary shadow-xs hover:bg-primary_hover' : c.tint,
        href && 'focus-visible:focus-ring',
        className,
      )}
      {...(rest as React.HTMLAttributes<HTMLAnchorElement>)}
    >
      {align === 'leading' && inner}
      <span className="inline-flex items-center gap-1">
        {children}
        {align === 'leading' && <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />}
      </span>
      {align === 'trailing' && inner}
    </Tag>
  );
}
