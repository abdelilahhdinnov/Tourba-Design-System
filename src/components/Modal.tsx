import * as React from 'react';
import { createPortal } from 'react-dom';
import { cx, type IconComponent } from '../utils';
import { CloseButton } from './CloseButton';
import { FeaturedIcon, type FeaturedIconColor } from './FeaturedIcon';

export interface ModalProps {
  open: boolean;
  /** Called on Escape, scrim click and the close button. */
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Featured icon above the title (light type). */
  icon?: IconComponent;
  iconColor?: FeaturedIconColor;
  children?: React.ReactNode;
  /** Buttons, right-aligned. Primary action last. */
  footer?: React.ReactNode;
  /** sm 400px · md 544px (default) · lg 800px. */
  size?: 'sm' | 'md' | 'lg';
  /** Set false for flows that must not close on a stray click. */
  closeOnScrim?: boolean;
}

const widths = { sm: 'max-w-100', md: 'max-w-136', lg: 'max-w-200' };
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** A dialog over the page for a focused task or a confirmation (Figma "Modals"). Traps focus, closes on Escape and restores focus. */
export function Modal({ open, onClose, title, description, icon, iconColor = 'brand', children, footer, size = 'md', closeOnScrim = true }: ModalProps) {
  const panel = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  React.useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const els = Array.from(panel.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    (els.find((el) => !el.hasAttribute('data-modal-close')) ?? els[0] ?? panel.current)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key !== 'Tab' || !panel.current) return;
      const all = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!all.length) return;
      const [a, z] = [all[0], all[all.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; prev?.focus(); };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div aria-hidden="true" className="absolute inset-0 bg-overlay/70 backdrop-blur-sm animate-tb-fade-in" onClick={closeOnScrim ? onClose : undefined} />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined} tabIndex={-1}
        className={cx('relative flex max-h-[calc(100vh-32px)] w-full flex-col rounded-xl bg-primary shadow-xl outline-none animate-tb-scale-in', widths[size])}>
        <CloseButton size="lg" data-modal-close onClick={onClose} className="absolute right-3 top-3" />
        <div className="flex flex-col gap-4 px-6 pt-6">
          {icon && <FeaturedIcon icon={icon} type="light" color={iconColor} size="lg" />}
          <div className="flex flex-col gap-1 pr-8">
            <h2 id={`${id}-t`} className="text-lg font-semibold text-primary">{title}</h2>
            {description && <p id={`${id}-d`} className="text-sm text-tertiary">{description}</p>}
          </div>
        </div>
        {children && <div className="overflow-y-auto px-6 pt-6">{children}</div>}
        {footer ? <div className="flex flex-wrap justify-end gap-3 px-6 pb-6 pt-8">{footer}</div> : <div className="pb-6" />}
      </div>
    </div>,
    document.body,
  );
}
