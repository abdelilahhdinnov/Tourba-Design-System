# Tabs

Switches between views of the same subject (Figma "Tabs").

- `button-gray` (default) for filters and in-card switches, `button-brand` for a stronger selection, `underline` for page sections under a title.
- Items: `{ id, label, badge?, content?, disabled? }`. With `content`, Tabs renders the panel too.
- Arrow keys, Home and End move between tabs. Sizes `sm` 36px and `md` 40px.
- Use ButtonGroup instead when the choice is a value (a period), not a view.
