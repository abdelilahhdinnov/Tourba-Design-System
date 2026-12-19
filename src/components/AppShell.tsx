import * as React from 'react';
import {
  BarChartSquare02, Beaker02, Bell01, CalendarDate, ChevronDown, Columns03, LayoutLeft, Map01, PieChart03, ShieldTick, User01, Users03,
} from '@untitledui/icons';
import { cx } from '../utils';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { ButtonUtility } from './ButtonUtility';
import { Dropdown, type DropdownEntry } from './Dropdown';
import { Logo } from './Logo';
import { Sidebar, type SidebarSection } from './Sidebar';

/* The Tourba platform frame: its navigation, its header, and the two layouts every screen is designed in.
   Web (1440px): sidebar on the left, header on the right of it.
   Tablet (1280px): no sidebar; the header has a menu button that opens the navigation as a drawer,
   the connection status, and the logo in the middle. */

type IconProps = React.SVGProps<SVGSVGElement>;
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24' };

/** Tractor, drawn like the Untitled UI icons (24px grid, 2px stroke). */
export function TractorIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M3 4h8.13a1 1 0 0 1 .99.86L13 11.25" /><path d="M4 11V4" /><path d="M8 10.1V4" />
      <path d="M18 5a1 1 0 0 0-1 1v5.57" /><path d="m10 11 11 .9a1 1 0 0 1 .8 1.1l-.66 4.16a1 1 0 0 1-.99.84H20" />
      <path d="M16 18h-5" /><circle cx="18" cy="18" r="2" /><circle cx="7" cy="15" r="5" /><path d="M7 15h.01" />
    </svg>
  );
}

/** Shield with a person: the admin area. */
export function ShieldUserIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M20 12.3c0 4.3-3.6 7.6-6.8 9.2a2.6 2.6 0 0 1-2.4 0C7.6 19.9 4 16.6 4 12.3V6.6a1.6 1.6 0 0 1 1.1-1.5l6.3-2.2a1.6 1.6 0 0 1 1.2 0l6.3 2.2A1.6 1.6 0 0 1 20 6.6z" />
      <circle cx="12" cy="10" r="2.5" /><path d="M7.8 17.2a5 5 0 0 1 8.4 0" />
    </svg>
  );
}

/** The platform's navigation, in its fixed order. Ids are the ones to pass as activeId. */
export const tourbaNavigation: SidebarSection[] = [
  { title: 'Dashboards', icon: PieChart03, items: [
    { id: 'operational-dashboard', label: 'Operational dashboard', icon: PieChart03 },
  ] },
  { title: 'CRM', icon: Columns03, items: [
    { id: 'farmers', label: 'Farmers', icon: User01 },
    { id: 'planning', label: 'Planning', icon: CalendarDate },
    { id: 'seeder-management', label: 'Seeder management', icon: TractorIcon },
    { id: 'service-provider', label: 'Service provider', icon: ShieldTick },
    { id: 'cooperative-management', label: 'Cooperative management', icon: Users03 },
  ] },
  { title: 'Map view', icon: Map01, items: [
    { id: 'map-view', label: 'Map view', icon: Map01 },
    { id: 'lead-qualification', label: 'Lead qualification', icon: BarChartSquare02 },
  ] },
  { items: [{ id: 'analysis', label: 'Analysis', icon: Beaker02 }] },
  { divider: true, items: [{ id: 'admin-interface', label: 'Admin interface', icon: ShieldUserIcon }] },
];

export type AppDevice = 'web' | 'tablet';
export interface AppUser { name: string; src?: string }

export interface AppHeaderProps {
  /** web: bell and avatar on the right · tablet: menu button, connection status, centred logo, bell and avatar. Default web. */
  device?: AppDevice;
  user: AppUser;
  /** Tablet only: the field app works offline, so the header says which mode it is in. Default true. */
  online?: boolean;
  /** Tablet only: opens the navigation drawer. */
  onMenuClick?: () => void;
  menuOpen?: boolean;
  /** Unread notifications; shows a dot on the bell. */
  notifications?: number;
  onNotificationsClick?: () => void;
  /** Items of the menu opened from the avatar (profile, settings, sign out). */
  userMenu?: DropdownEntry[];
  /** Extra controls placed before the bell, e.g. a country Select. */
  actions?: React.ReactNode;
  className?: string;
}

function UserButton({ user, device, userMenu }: { user: AppUser; device: AppDevice; userMenu?: DropdownEntry[] }) {
  const look = (props: React.ButtonHTMLAttributes<HTMLButtonElement> & { ref?: React.Ref<HTMLButtonElement> }) => (
    <button type="button" aria-label={`Account: ${user.name}`} {...props}
      className={cx('flex items-center gap-1 rounded-full transition-colors focus-visible:focus-ring',
        device === 'tablet' ? 'bg-secondary p-1 pr-2 hover:bg-secondary_hover' : 'hover:opacity-90')}>
      <Avatar name={user.name} src={user.src} size="md" color="brand" />
      {device === 'tablet' && <ChevronDown aria-hidden="true" className="size-4 text-fg-quaternary" />}
    </button>
  );
  if (!userMenu?.length) return look({});
  return <Dropdown items={userMenu} align="end" trigger={({ ref, open, ...p }) => look({ ...p, ref, 'aria-expanded': open })} />;
}

/** Top bar of every screen (Figma "App header"), in its web or tablet form. */
export function AppHeader({
  device = 'web', user, online = true, onMenuClick, menuOpen, notifications, onNotificationsClick, userMenu, actions, className,
}: AppHeaderProps) {
  const right = (
    <div className="flex items-center gap-3">
      {actions}
      <span className="relative">
        <ButtonUtility icon={Bell01} label="Notifications" hierarchy="tertiary" onClick={onNotificationsClick} />
        {!!notifications && <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 size-2 rounded-full bg-fg-error-secondary ring-2 ring-bg-primary" />}
      </span>
      <UserButton user={user} device={device} userMenu={userMenu} />
    </div>
  );
  if (device === 'tablet') {
    return (
      <header className={cx('relative flex h-18 shrink-0 items-center justify-between border-b border-secondary bg-primary px-6', className)}>
        <div className="flex items-center gap-4">
          <ButtonUtility icon={LayoutLeft} label={menuOpen ? 'Close navigation' : 'Open navigation'} hierarchy="tertiary" onClick={onMenuClick} aria-expanded={menuOpen} />
          <Badge type="pill" size="md" color={online ? 'success' : 'gray'}>{online ? 'Online' : 'Offline'}</Badge>
        </div>
        <Logo variant="wordmark" height={32} className="absolute left-1/2 -translate-x-1/2" />
        {right}
      </header>
    );
  }
  return (
    <header className={cx('flex h-18 shrink-0 items-center justify-end border-b border-secondary bg-primary px-8', className)}>{right}</header>
  );
}

export interface AppShellProps extends Omit<AppHeaderProps, 'device' | 'onMenuClick' | 'menuOpen' | 'className'> {
  /** web = sidebar + header (design at 1440px) · tablet = header only, navigation in a drawer (design at 1280px). Default web. */
  device?: AppDevice;
  /** Id of the current page in the navigation, e.g. "farmers". */
  activeId?: string;
  onNavigate?: (id: string) => void;
  /** Defaults to tourbaNavigation. */
  navigation?: SidebarSection[];
  children: React.ReactNode;
  /** Class for the page container. Default: centred, 1280px max, 32px padding. */
  contentClassName?: string;
  className?: string;
}

/** The whole frame of a Tourba screen. Put the page content inside. */
export function AppShell({
  device = 'web', activeId, onNavigate, navigation = tourbaNavigation, children, contentClassName, className, ...header
}: AppShellProps) {
  const [drawer, setDrawer] = React.useState(false);
  React.useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [drawer]);
  const go = (id: string) => { setDrawer(false); onNavigate?.(id); };
  const nav = <Sidebar sections={navigation} activeId={activeId} onSelect={go} header={<Logo variant="wordmark" height={32} />} />;
  return (
    <div className={cx('relative flex h-screen bg-primary', className)}>
      {device === 'web' && nav}
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader device={device} {...header} menuOpen={drawer} onMenuClick={() => setDrawer((d) => !d)} />
        <main className="min-h-0 flex-1 overflow-auto">
          <div className={contentClassName ?? cx('mx-auto w-full py-8', device === 'web' ? 'max-w-container px-8' : 'px-8')}>{children}</div>
        </main>
      </div>
      {device === 'tablet' && drawer && (
        <div className="absolute inset-0 z-40 flex">
          <div aria-hidden="true" className="absolute inset-0 bg-overlay/70 backdrop-blur-sm animate-tb-fade-in" onClick={() => setDrawer(false)} />
          <div role="dialog" aria-modal="true" aria-label="Navigation" className="relative h-full shadow-xl">{nav}</div>
        </div>
      )}
    </div>
  );
}
