# Sidebar

The app's main navigation column (Figma "Sidebar navigation"): logo on top, grouped links with icons and counts, a footer for the user.

- `sections`: `[{ title?, items: [{ id, label, icon, href?, badge?, dot? }] }]`. The current page's item (`activeId`) gets `bg-active` and `aria-current="page"`.
- 288px wide; `collapsed` shrinks it to 80px with icons only and tooltips on hover.
- `header` takes `<Logo />`; `footer` takes an `AvatarLabelGroup` or a settings link.
- Use it for every app with more than four top-level pages. Pages sit to its right on `bg-secondary` or `bg-primary`.
- Consumer provides: `activeId` and `onSelect` (or `href` per item).
