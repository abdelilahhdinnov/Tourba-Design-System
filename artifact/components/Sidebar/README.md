# Sidebar

The app's main navigation column (Figma "Sidebar navigation"): logo on top, grouped links with icons and counts, a footer for the user.

- `sections`: `[{ title?, items: [{ id, label, icon, href?, badge?, dot? }] }]`. The current page's item (`activeId`) gets `bg-active` and `aria-current="page"`.
- Folding groups: give a section an `icon` and its `title` becomes a row with a chevron, its items indented (`defaultOpen`, default true). `divider: true` draws a line above a section. Long labels wrap instead of being cut; the current item's icon is brand green.
- For the Tourba platform, use `AppShell`, which sets the sidebar up with `tourbaNavigation`.
- 288px wide; `collapsed` shrinks it to 80px with icons only and tooltips on hover.
- `header` takes `<Logo />`; `footer` takes an `AvatarLabelGroup` or a settings link.
- Use it for every app with more than four top-level pages. Pages sit to its right on `bg-secondary` or `bg-primary`.
- Consumer provides: `activeId` and `onSelect` (or `href` per item).
