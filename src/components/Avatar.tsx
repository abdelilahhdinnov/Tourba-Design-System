import * as React from 'react';
import { Plus, User01 } from '@untitledui/icons';
import { cx } from '../utils';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Photo URL. Falls back to initials, then to a person icon, if missing or broken. */
  src?: string;
  /** Person or company name: used for alt text and initials. */
  name?: string;
  /** Overrides the initials computed from `name`. */
  initials?: string;
  /** xs 24 · sm 32 · md 40 · lg 48 · xl 56 · 2xl 64px. Default md. */
  size?: AvatarSize;
  /** Initials placeholder: neutral grey, or brand = solid green with white initials (the signed-in user in the app header). Default neutral. */
  color?: 'neutral' | 'brand';
  /** Green dot (online) or grey dot (offline) at the bottom right. */
  status?: 'online' | 'offline';
  /** Brand check badge at the bottom right. */
  verified?: boolean;
  /** Small company logo at the bottom right. */
  companyLogo?: string;
}

const box: Record<AvatarSize, string> = { xs: 'size-6', sm: 'size-8', md: 'size-10', lg: 'size-12', xl: 'size-14', '2xl': 'size-16' };
const text: Record<AvatarSize, string> = { xs: 'text-xs', sm: 'text-sm', md: 'text-md', lg: 'text-lg', xl: 'text-xl', '2xl': 'text-display-xs' };
const icon: Record<AvatarSize, string> = { xs: 'size-4', sm: 'size-5', md: 'size-6', lg: 'size-7', xl: 'size-8', '2xl': 'size-8' };
const dot: Record<AvatarSize, string> = { xs: 'size-1.5', sm: 'size-2', md: 'size-2.5', lg: 'size-3', xl: 'size-3.5', '2xl': 'size-4' };
const badge: Record<AvatarSize, string> = { xs: 'size-2.5', sm: 'size-3', md: 'size-3.5', lg: 'size-4', xl: 'size-4.5', '2xl': 'size-5' };

function initialsOf(name?: string) {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

/** Round user or company image with initials and placeholder fallbacks (Figma "Avatar"). */
export function Avatar({ src, name, initials, size = 'md', color = 'neutral', status, verified, companyLogo, className, ...rest }: AvatarProps) {
  const [broken, setBroken] = React.useState(false);
  React.useEffect(() => setBroken(false), [src]);
  const showImg = src && !broken;
  const letters = initials ?? initialsOf(name);
  return (
    <span
      role={name ? 'img' : undefined} aria-label={name}
      className={cx('relative inline-flex shrink-0 items-center justify-center rounded-full', box[size], className)}
      {...rest}
    >
      {showImg ? (
        <img src={src} alt="" onError={() => setBroken(true)} className="size-full rounded-full bg-avatar-bg-neutral object-cover ring-1 ring-inset ring-black/8" />
      ) : (
        <span className={cx('flex size-full items-center justify-center rounded-full', color === 'brand' ? 'bg-brand-solid' : 'border border-secondary bg-tertiary')}>
          {letters ? (
            <span aria-hidden="true" className={cx('font-semibold', color === 'brand' ? 'text-white' : 'text-quaternary', text[size])}>{letters}</span>
          ) : (
            <User01 aria-hidden="true" className={cx(color === 'brand' ? 'text-fg-white' : 'text-fg-quaternary', icon[size])} />
          )}
        </span>
      )}
      {status && (
        <span
          className={cx('absolute bottom-0 right-0 rounded-full ring-[1.5px] ring-bg-primary', dot[size], status === 'online' ? 'bg-fg-success-secondary' : 'bg-fg-disabled_subtle')}
        />
      )}
      {verified && !status && (
        <span className={cx('absolute -bottom-0.5 -right-0.5 inline-flex items-center justify-center rounded-full bg-brand-solid text-fg-white ring-[1.5px] ring-bg-primary', badge[size])}>
          <svg viewBox="0 0 10 10" fill="none" aria-hidden="true" className="size-3/5"><path d="M8 3 4.25 7 2 4.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      )}
      {companyLogo && !status && !verified && (
        <img src={companyLogo} alt="" className={cx('absolute -bottom-0.5 -right-0.5 rounded-full bg-primary object-cover ring-[1.5px] ring-bg-primary', badge[size])} />
      )}
    </span>
  );
}

export interface AvatarLabelGroupProps extends Omit<AvatarProps, 'size' | 'title'> {
  /** sm 32 · md 40 · lg 48 · xl 56px avatar. Default md. */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Main line. Defaults to `name`. */
  title?: React.ReactNode;
  /** Second line, e.g. an email or a role. */
  subtitle?: React.ReactNode;
}

const groupText = {
  sm: { title: 'text-sm', sub: 'text-xs', gap: 'gap-2' },
  md: { title: 'text-sm', sub: 'text-sm', gap: 'gap-2' },
  lg: { title: 'text-md', sub: 'text-md', gap: 'gap-3' },
  xl: { title: 'text-lg', sub: 'text-md', gap: 'gap-4' },
};

/** Avatar with a name and a second line, for user rows and menus (Figma "Avatar label group"). */
export function AvatarLabelGroup({ size = 'md', title, subtitle, name, className, ...avatar }: AvatarLabelGroupProps) {
  const t = groupText[size];
  return (
    <span className={cx('inline-flex min-w-0 items-center', t.gap, className)}>
      <Avatar size={size} name={typeof title === 'string' ? title : name} {...avatar} aria-hidden="true" role={undefined} />
      <span className="flex min-w-0 flex-col">
        <span className={cx('truncate font-semibold text-primary', t.title)}>{title ?? name}</span>
        {subtitle && <span className={cx('truncate text-tertiary', t.sub)}>{subtitle}</span>}
      </span>
    </span>
  );
}

export interface AvatarGroupProps {
  people: Array<{ src?: string; name: string }>;
  /** xs 24 · sm 32 · md 40px. Default sm. */
  size?: 'xs' | 'sm' | 'md';
  /** How many avatars to show before "+N". Default 5. */
  max?: number;
  /** Shows a round + button after the group. */
  onAdd?: () => void;
  addLabel?: string;
  className?: string;
}

/** Overlapping stack of avatars with an overflow count (Figma "Avatar group"). */
export function AvatarGroup({ people, size = 'sm', max = 5, onAdd, addLabel = 'Add member', className }: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <span className={cx('inline-flex items-center gap-2', className)}>
      <span className={cx('flex', size === 'md' ? '-space-x-3' : '-space-x-2')}>
        {shown.map((p, i) => (
          <Avatar key={i} src={p.src} name={p.name} size={size} className="ring-[1.5px] ring-bg-primary" />
        ))}
        {extra > 0 && (
          <span
            aria-label={`${extra} more`} role="img"
            className={cx('relative inline-flex items-center justify-center rounded-full border border-secondary bg-tertiary font-semibold text-quaternary ring-[1.5px] ring-bg-primary', box[size], size === 'xs' ? 'text-xs' : size === 'sm' ? 'text-sm' : 'text-md')}
          >
            +{extra}
          </span>
        )}
      </span>
      {onAdd && (
        <button
          type="button" onClick={onAdd} aria-label={addLabel}
          className={cx('inline-flex items-center justify-center rounded-full border border-primary bg-primary text-fg-quaternary transition-colors hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:focus-ring', box[size])}
        >
          <Plus aria-hidden="true" className={size === 'xs' ? 'size-3' : size === 'sm' ? 'size-4' : 'size-5'} />
        </button>
      )}
    </span>
  );
}
