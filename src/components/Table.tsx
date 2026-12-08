import * as React from 'react';
import { ArrowDown, ChevronSelectorVertical } from '@untitledui/icons';
import { cx } from '../utils';

export interface TableColumn<T> {
  /** Unique key; also the field read from each row when there is no render. */
  key: string;
  header: React.ReactNode;
  /** Custom cell content. */
  render?: (row: T) => React.ReactNode;
  /** Numbers align right (with tabular figures). Default left. */
  align?: 'left' | 'right' | 'center';
  /** Makes the header a sort button. Sorts by sortValue, else the row field. */
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  /** CSS width, e.g. "30%" or 120. */
  width?: string | number;
  /** Primary column: text-primary and medium weight (usually the first). */
  primary?: boolean;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Title above the table; also its accessible name. */
  title?: React.ReactNode;
  /** Small badge next to the title, e.g. a count. */
  badge?: React.ReactNode;
  /** Supporting line under the title. */
  description?: React.ReactNode;
  /** Top-right of the header: Buttons, a Dropdown. */
  actions?: React.ReactNode;
  /** Filters row under the header: search Input, Select, Tags. */
  toolbar?: React.ReactNode;
  /** Pagination or summary under the rows. */
  footer?: React.ReactNode;
  onRowClick?: (row: T) => void;
  /** compact = 12px cell padding, comfortable = 16px (default). */
  density?: 'compact' | 'comfortable';
  /** Shown when rows is empty. */
  empty?: React.ReactNode;
  defaultSort?: { key: string; direction: 'asc' | 'desc' };
  className?: string;
}

const aligns = { left: 'text-left', right: 'text-right tabular-nums', center: 'text-center' };

/** A data table in a card, with header, filters, sorting, row clicks and an empty state (Figma "Tables"). Scrolls sideways when narrow. */
export function Table<T>({
  columns, rows, rowKey, title, badge, description, actions, toolbar, footer, onRowClick,
  density = 'comfortable', empty = 'Nothing here yet.', defaultSort, className,
}: TableProps<T>) {
  const [sort, setSort] = React.useState(defaultSort);
  const id = React.useId();
  const sorted = React.useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return rows;
    const get = col.sortValue ?? ((r: T) => (r as Record<string, unknown>)[col.key] as string | number);
    const dir = sort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = get(a), y = get(b);
      return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir;
    });
  }, [rows, columns, sort]);
  const toggle = (key: string) =>
    setSort((s) => (s?.key === key ? { key, direction: s.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' }));
  const pad = density === 'compact' ? 'px-6 py-3' : 'px-6 py-4';

  return (
    <div className={cx('flex flex-col overflow-hidden rounded-lg border border-secondary bg-primary shadow-xs', className)}>
      {(title || actions || toolbar) && (
        <div className="flex flex-col gap-4 border-b border-secondary px-6 py-6">
          {(title || actions) && (
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex items-center gap-2">
                  {title && <h3 id={`${id}-t`} className="text-lg font-semibold text-primary">{title}</h3>}
                  {badge}
                </div>
                {description && <p className="text-sm text-tertiary">{description}</p>}
              </div>
              {actions && <div className="flex items-center gap-3">{actions}</div>}
            </div>
          )}
          {toolbar && <div className="flex flex-wrap items-center gap-3">{toolbar}</div>}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse" aria-labelledby={title ? `${id}-t` : undefined}>
          <thead className="border-b border-secondary bg-secondary">
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th key={c.key} scope="col" style={{ width: c.width }}
                    aria-sort={active ? (sort!.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                    className={cx('whitespace-nowrap px-6 py-3 text-xs font-semibold text-quaternary', aligns[c.align ?? 'left'])}>
                    {c.sortable ? (
                      <button type="button" onClick={() => toggle(c.key)}
                        className={cx('inline-flex items-center gap-1 rounded-sm hover:text-secondary focus-visible:focus-ring', active && 'text-secondary')}>
                        {c.header}
                        {active
                          ? <ArrowDown aria-hidden="true" className={cx('size-3 transition-transform duration-150', sort!.direction === 'asc' && 'rotate-180')} />
                          : <ChevronSelectorVertical aria-hidden="true" className="size-3 text-fg-quaternary" />}
                      </button>
                    ) : c.header}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary">
            {sorted.length === 0 ? (
              <tr><td colSpan={columns.length} className="px-6 py-12 text-center text-sm text-tertiary">{empty}</td></tr>
            ) : sorted.map((r) => (
              <tr key={rowKey(r)} onClick={onRowClick ? () => onRowClick(r) : undefined}
                className={cx('transition-colors', onRowClick ? 'cursor-pointer hover:bg-primary_hover' : 'hover:bg-primary_hover')}>
                {columns.map((c) => (
                  <td key={c.key} className={cx(pad, 'text-sm', c.primary ? 'font-medium text-primary' : 'text-tertiary', aligns[c.align ?? 'left'], c.align === 'right' && 'whitespace-nowrap')}>
                    {c.render ? c.render(r) : String((r as Record<string, unknown>)[c.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footer && <div className="flex items-center justify-between gap-3 border-t border-secondary px-6 py-3 text-sm text-tertiary">{footer}</div>}
    </div>
  );
}
