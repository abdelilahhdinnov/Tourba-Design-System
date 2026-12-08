import * as React from 'react';
import { ChevronDown, DotsVertical } from '@untitledui/icons';
import { cx, useOutsideClick, type IconComponent } from '../utils';

export interface DropdownItem {
  label: React.ReactNode;
  icon?: IconComponent;
  /** Keyboard hint shown at the end, e.g. "⌘K". Display only. */
  shortcut?: string;
  onSelect?: () => void;
  /** Renders the item as a link. */
  href?: string;
  disabled?: boolean;
  /** Red text for delete / sign-out style actions. */
  destructive?: boolean;
}

export type DropdownEntry = DropdownItem | 'divider';

export interface DropdownProps {
  items: DropdownEntry[];
  /** button = secondary button with chevron · icon = three-dot icon button · custom = render your own trigger. Default button. */
  trigger?: 'button' | 'icon' | ((props: React.ButtonHTMLAttributes<HTMLButtonElement> & { ref: React.Ref<HTMLButtonElement>; open: boolean }) => React.ReactElement);
  /** Text of the default button trigger. */
  label?: React.ReactNode;
  /** Accessible name for the icon trigger. Default "More actions". */
  'aria-label'?: string;
  /** Optional block at the top of the menu (e.g. an AvatarLabelGroup for the signed-in user). */
  header?: React.ReactNode;
  /** Which edge of the trigger the menu lines up with. Default start. */
  align?: 'start' | 'end';
  /** Menu width. Default w-60 (240px). */
  menuClassName?: string;
  className?: string;
}

/** Action menu opened from a button (Figma "Dropdown"). Arrow keys move, Enter selects, Escape closes. */
export function Dropdown({
  items, trigger = 'button', label = 'Options', header, align = 'start', menuClassName, className, ...aria
}: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const menu = React.useRef<HTMLDivElement>(null);
  const menuId = React.useId();

  const enabled = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []);
  const close = React.useCallback((refocus = true) => { setOpen(false); if (refocus) btn.current?.focus(); }, []);
  useOutsideClick([wrap], () => close(false), open);

  const openMenu = (focusLast = false) => {
    setOpen(true);
    requestAnimationFrame(() => { const els = enabled(); (focusLast ? els[els.length - 1] : els[0])?.focus(); });
  };
  const onMenuKey = (e: React.KeyboardEvent) => {
    const els = enabled();
    const i = els.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); els[(i + 1) % els.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); els[(i - 1 + els.length) % els.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); els[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); els[els.length - 1]?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') close(false);
  };

  const triggerProps = {
    ref: btn,
    type: 'button' as const,
    'aria-haspopup': 'menu' as const,
    'aria-expanded': open,
    'aria-controls': open ? menuId : undefined,
    onClick: () => (open ? close(false) : openMenu()),
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); openMenu(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); openMenu(true); }
    },
  };

  let triggerEl: React.ReactElement;
  if (typeof trigger === 'function') triggerEl = trigger({ ...triggerProps, open });
  else if (trigger === 'icon') {
    triggerEl = (
      <button
        {...triggerProps} aria-label={aria['aria-label'] ?? 'More actions'}
        className="inline-flex size-9 items-center justify-center rounded-md text-fg-quaternary transition-colors hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:focus-ring"
      >
        <DotsVertical aria-hidden="true" className="size-5" />
      </button>
    );
  } else {
    triggerEl = (
      <button
        {...triggerProps}
        className="group inline-flex h-10 items-center gap-1 rounded-md border border-primary bg-primary px-3.5 text-sm font-semibold text-secondary shadow-xs-skeuomorphic transition-colors hover:bg-primary_hover hover:text-secondary_hover focus-visible:focus-ring"
      >
        <span className="px-0.5">{label}</span>
        <ChevronDown aria-hidden="true" className={cx('size-5 text-fg-quaternary transition-transform duration-150', open && 'rotate-180')} />
      </button>
    );
  }

  return (
    <div ref={wrap} className={cx('relative inline-flex', className)}>
      {triggerEl}
      {open && (
        <div
          ref={menu} id={menuId} role="menu" onKeyDown={onMenuKey}
          className={cx(
            'absolute top-full z-50 mt-1 overflow-hidden rounded-md border border-secondary_alt bg-primary shadow-lg animate-tb-slide-down',
            align === 'end' ? 'right-0' : 'left-0',
            menuClassName ?? 'w-60',
          )}
        >
          {header && <div className="border-b border-secondary p-3">{header}</div>}
          <div className="py-1">
            {items.map((it, idx) => {
              if (it === 'divider') return <div key={idx} role="separator" className="my-1 border-t border-secondary" />;
              const Icon = it.icon;
              const ItemTag = (it.href ? 'a' : 'div') as 'a';
              return (
                <div key={idx} className="px-1.5 py-px">
                  <ItemTag
                    role="menuitem" tabIndex={-1} href={it.href}
                    aria-disabled={it.disabled || undefined}
                    onClick={(e: React.MouseEvent) => {
                      if (it.disabled) { e.preventDefault(); return; }
                      it.onSelect?.();
                      close();
                    }}
                    onKeyDown={(e: React.KeyboardEvent) => {
                      if ((e.key === 'Enter' || e.key === ' ') && !it.href) { e.preventDefault(); if (!it.disabled) { it.onSelect?.(); close(); } }
                    }}
                    className={cx(
                      'group flex cursor-pointer items-center gap-3 rounded-sm px-2.5 py-2 text-sm font-semibold outline-none transition-colors',
                      'hover:bg-primary_hover focus:bg-primary_hover',
                      it.destructive ? 'text-error-primary' : 'text-secondary',
                      it.disabled && 'cursor-not-allowed opacity-50 hover:bg-transparent',
                    )}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-2">
                      {Icon && <Icon aria-hidden="true" className={cx('size-4 shrink-0', it.destructive ? 'text-fg-error-secondary' : 'text-fg-quaternary')} />}
                      <span className="truncate">{it.label}</span>
                    </span>
                    {it.shortcut && (
                      <kbd className="rounded-xs border border-secondary px-1 py-px font-sans text-xs font-medium text-quaternary">{it.shortcut}</kbd>
                    )}
                  </ItemTag>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
