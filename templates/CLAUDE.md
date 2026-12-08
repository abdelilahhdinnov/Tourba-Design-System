# Tourba project: UI rules

This project's interface uses the Tourba design system (`@tourba/design-system`, React + Tailwind v4, icons from `@untitledui/icons`).
Follow the `tourba-ui` skill for every UI change. In short:

- Use the package's components first: Button, ButtonGroup, Dropdown, Input, Select, Checkbox, RadioGroup, Toggle, Slider, Badge, Tag, Avatar, Tooltip, ProgressBar, ProgressCircle, FeaturedIcon, VideoPlayer, Logo.
- Style only with Tourba token utilities, named as in Figma (`bg-primary`, `bg-secondary`, `text-primary`, `text-tertiary`, `border-secondary`, `text-fg-quaternary`, `bg-brand-solid`, `text-display-xs`, `rounded-xl`, `shadow-xs` ...). Never use hex colours, arbitrary values or Tailwind's default palette.
- One primary (brand green) button per view. `rounded-md` controls, `rounded-xl` cards, 4px spacing grid, Inter.
- Dark mode is `data-theme="dark"` on `<html>`, with no `dark:` colour overrides.
- Motion comes built in. For custom elements, use only the `animate-tb-*` utilities. No animation libraries.
- WCAG AA: visible labels, `focus-visible:focus-ring`, never colour alone.
- The design system is pinned to a release tag in `package.json`. Upgrade only with `npx tourba-ds upgrade`, and only when asked. Then read the printed notes and fix anything they flag.
- A pattern you need twice belongs in the design-system repo, not in this app.
