# Dropdown

Action menu on a button (Figma "Dropdowns"). For choosing a value use `Select`.

- Items: `{label, icon, shortcut, onSelect, href, disabled, destructive}` or `'divider'`. Destructive items go last, after a divider.
- `trigger`: `'button'` (secondary button with a chevron), `'icon'` (the three-dot button for table rows) or a render function for a custom trigger such as an Avatar.
- `header` adds a block above the items (an account card); `align="end"` right-aligns the menu.
- Keyboard: arrows, Home/End, type-ahead, Escape returns focus to the trigger.
- Consumer provides: `aria-label` for an icon trigger, and `onSelect` per item.
