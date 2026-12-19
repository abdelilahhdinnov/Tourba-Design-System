# Tourba project: UI rules

This project's interface uses the Tourba design system (`@tourba/design-system`, React + Tailwind v4, icons from `@untitledui/icons`).
Follow the `tourba-ui` skill for every UI change. In short:

- Use the package's components first: Sidebar, Card, Tabs, Table, Stat, Alert, Modal, Button, ButtonGroup, Dropdown, Input, Select, Checkbox, RadioGroup, Toggle, Slider, Badge, Tag, Avatar, Tooltip, ProgressBar, ProgressCircle, FeaturedIcon, VideoPlayer, Logo.
- Style only with Tourba token utilities, named as in Figma (`bg-primary`, `bg-secondary`, `text-primary`, `text-tertiary`, `border-secondary`, `text-fg-quaternary`, `bg-brand-solid`, `text-display-xs`, `rounded-lg`, `shadow-xs` ...). Never use hex colours, arbitrary values or Tailwind's default palette.
- One primary (brand green) button per view. Radii: `rounded-sm` 4, `rounded-md` 8 (controls), `rounded-lg` 16 (cards), `rounded-xl` 24 (modals), `rounded-full`. Spacing steps 1, 2, 3, 4, 6, 8, 12, 20 only. Inter.
- Light theme only: no dark mode, no `dark:` classes.
- React Native apps: use the components from `@tourba/design-system/native` (Button, Input, Select, Checkbox, RadioGroup, Toggle, Card, Badge, Avatar, Alert, ProgressBar, Tabs, Modal, Typography), and its `color`, `space`, `radius`, `shadow` and `font()` for anything custom. Never hard-code hex values, sizes or `fontWeight` on Inter.
- Motion comes built in. For custom elements, use only the `animate-tb-*` utilities. No animation libraries.
- WCAG AA: visible labels, `focus-visible:focus-ring`, never colour alone.
- The design system is pinned to a release tag in `package.json`. Upgrade only with `npx tourba-ds upgrade`, and only when asked. Then read the printed notes and fix anything they flag.
- A pattern you need twice belongs in the design-system repo, not in this app.
