# Table

A data table in a card (Figma "Tables"): header with title, badge and actions, a toolbar for filters, sortable columns, row clicks, an empty state and a footer.

- `columns`: `{ key, header, render?, align?, sortable?, sortValue?, width?, primary? }`. Mark the first column `primary`; right-align numbers.
- Header `bg-secondary` with 12px semibold labels; cells 14px `text-tertiary`, rows divided by `border-secondary`.
- `density`: `comfortable` (16px cells, default) or `compact` (12px).
- Row actions go in the last column as a `Dropdown` with `trigger="icon"`. Statuses are Badges with a dot.
- Scrolls sideways on narrow screens; never squeeze columns into wrapped text.
