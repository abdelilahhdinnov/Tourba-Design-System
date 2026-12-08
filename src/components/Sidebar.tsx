import * as React from 'react';
import { cx, type IconComponent } from '../utils';
import { Tooltip } from './Tooltip';

export interface SidebarItem {
  id: string;
  label: string;
  /** 20px icon from @untitledui/icons. Required when the sidebar can collapse. */
  icon?: IconComponent;
  /** Renders a link; otherwise a button that calls onSelect. */
  href?: string;
  /** Count at the end of the row, e.g. 12. */
  badge?: React.ReactNode;
  /** Small coloured dot instead of a count (new activity). */
  dot?: boolean;
}
export interface SidebarSection { title?: string; items: SidebarItem[] }

export interface SidebarProps {
  sections: SidebarSection[];
  /** Id of the current page's item. */
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Top slot, usually <Logo />. */
  header?: React.ReactNode;
  /** Bottom slot: an AvatarLabelGroup, a settings link, a help card. */
  footer?: React.ReactNode;
  /** Icons only (80px wide). Labels become tooltips. */
  collapsed?: boolean;
  /** Accessible name of the navigation. Default "Main". */
  label?: string;
  className?: string;
}

/** The app's main navigation column (Figma "Sidebar navigation"): logo, grouped links with icons and counts, footer. */
export function Sidebar({ sections, activeId, onSelect, header, footer, collapsed, label = 'Main', className }: SidebarProps) {
  return (
    <nav aria-label={label}
      className={cx('flex h-full shrink-0 flex-col border-r border-secondary bg-primary transition-[width] duration-150', collapsed ? 'w-20' : 'w-72', className)}>
      {header && <div className={cx('flex h-18 shrink-0 items-center', collapsed ? 'justify-center px-4' : 'px-6')}>{header}</div>}
      <div className={cx('flex flex-1 flex-col gap-6 overflow-y-auto py-4', collapsed ? 'px-4' : 'px-4')}>
        {sections.map((s, i) => (
          <div key={s.title ?? i} className="flex flex-col gap-1">
            {s.title && !collapsed && <div className="px-3 pb-1 text-xs font-semibold text-quaternary">{s.title}</div>}
            {s.title && collapsed && i > 0 && <div aria-hidden="true" className="mb-1 border-t border-secondary" />}
            <ul className="flex flex-col gap-1">
              {s.items.map((it) => {
                const active = it.id === activeId;
                const Icon = it.icon;
                const cls = cx(
                  'group relative flex h-10 w-full items-center gap-3 rounded-md text-md font-semibold transition-colors focus-visible:focus-ring',
                  collapsed ? 'justify-center' : 'px-3',
                  active ? 'bg-active text-secondary_hover' : 'text-secondary hover:bg-primary_hover hover:text-secondary_hover',
                );
                const body = (
                  <>
                    {Icon && <Icon aria-hidden="true" className={cx('size-5 shrink-0', active ? 'text-fg-quaternary_hover' : 'text-fg-quaternary group-hover:text-fg-quaternary_hover')} />}
                    {!collapsed && <span className="flex-1 truncate text-left">{it.label}</span>}
                    {!collapsed && it.badge !== undefined && (
                      <span className="rounded-full border border-secondary bg-secondary px-2 text-xs font-medium text-secondary">{it.badge}</span>
                    )}
                    {it.dot && <span aria-hidden="true" className={cx('size-2 rounded-full bg-fg-success-secondary', collapsed && 'absolute right-2 top-2')} />}
                  </>
                );
                const common = { className: cls, 'aria-current': active ? ('page' as const) : undefined, 'aria-label': collapsed ? it.label : undefined };
                const el = it.href
                  ? <a href={it.href} {...common} onClick={onSelect ? () => onSelect(it.id) : undefined}>{body}</a>
                  : <button type="button" {...common} onClick={() => onSelect?.(it.id)}>{body}</button>;
                return <li key={it.id}>{collapsed ? <Tooltip title={it.label} placement="right">{el}</Tooltip> : el}</li>;
              })}
            </ul>
          </div>
        ))}
      </div>
      {footer && <div className={cx('shrink-0 border-t border-secondary py-6', collapsed ? 'flex justify-center px-4' : 'px-4')}>{footer}</div>}
    </nav>
  );
}
