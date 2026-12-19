# Changelog

All notable changes to `@tourba/design-system`. Versions follow [semantic versioning](https://semver.org):

- **Patch** (0.1.1): bug fixes. Nothing changes for apps.
- **Minor** (0.2.0): new components, props, tokens or visual polish. Existing code keeps working.
- **Major** (1.0.0): something apps must change, such as a renamed or removed component, prop or token. The entry says exactly what to change.

Write new entries under **Unreleased**. `npm run release` moves them under the new version number.

## Unreleased

## 0.4.0 (2026-12-19)

### Added
- `AppShell`, `AppHeader` and `tourbaNavigation`: the Tourba platform frame. `device="web"` (design at 1440px) puts the sidebar on the left and the header beside it; `device="tablet"` (1280px) has no sidebar, and its header holds a menu button that opens the navigation as a drawer, the Online/Offline status, the centred TOURBA wordmark, the bell and the avatar menu. The navigation keeps the platform's order: Dashboards · CRM · Map view · Analysis · Admin interface. The page background is white. Also exports `TractorIcon` and `ShieldUserIcon`.
- `Sidebar` sections can be folding groups: give a section an `icon` and its title becomes a row with a chevron, its items indented (`defaultOpen`, default true). `divider: true` draws a line above a section. Long labels now wrap instead of being cut. The current item's icon is brand green.
- `Avatar` `color="brand"`: solid green with white initials, for the signed-in user.
- React Native components in `@tourba/design-system/native`: Typography, Button, ButtonGroup, Input, Select (bottom sheet), Checkbox, RadioGroup, Toggle, Field, Card, Badge, Avatar, Alert, ProgressBar, Tabs and Modal (sheet or dialog). Same props and colours as the web components where they can be, 44 minimum touch height, screen-reader roles and states. Icons are passed in, so no icon library is required.
- `examples/native-preview`: every native component at phone width in a browser, through react-native-web (`npm run preview:native`).

### Changed
- `react-native` is an optional peer dependency (0.74 or later), needed only for the native components.

## 0.3.0 (2026-12-09)

### Added
- `@tourba/design-system/native`: the tokens for React Native and Expo, generated from the same `tokens.json` as the web. Colours under their Figma names, spacing steps, radii, type sizes with a `font(size, weight)` helper for Inter, shadows (iOS props plus Android elevation, and `boxShadow` strings), motion and layout.

### Changed
- `react-dom` and `tailwindcss` are optional peer dependencies, so a React Native app can install the package without them.

## 0.2.0 (2026-12-08)

### Added
- Components: `Sidebar` (app navigation, collapsible), `Card`, `Stat` (KPI with trend), `Table` (sortable columns, toolbar, footer, row click), `Tabs` (button and underline styles), `Alert`, `Modal` (focus trap, Escape, focus restore).

### Changed (breaking)
- Radius is now five values: `rounded-sm` 4, `rounded-md` 8, `rounded-lg` 16, `rounded-xl` 24, `rounded-full`. `rounded-xxs`, `rounded-xs`, `rounded-2xl`, `rounded-3xl` and `rounded-4xl` are gone. Cards move from `rounded-xl` to `rounded-lg`, modals from `rounded-2xl` to `rounded-xl`.
- Spacing (padding, margin, gap) uses only steps 1, 2, 3, 4, 6, 8, 12, 20. Replace `p-5` with `p-6`, `gap-1.5` with `gap-2`, `px-2.5` with `px-3`, `px-3.5` with `px-4`, `p-10` with `p-12`, `p-16` with `p-20`.
- Colours are reduced to what the components use: 78 semantic and 42 utility colours. Utility hues are gray, brand, error, warning, success, blue and orange, steps 50, 100, 200, 400, 500, 700. Removed: gray-blue, blue-light, indigo, purple, pink, unused semantic tokens (such as `bg-brand-primary`, `border-tertiary`) and unused primitive steps.
- `Badge` colours are gray, brand, error, warning, success, blue and orange.

## 0.1.0 (2026-12-08)

### Added
- Tokens from the Tourba UI Figma file: primitives, 103 semantic colours (light theme only), 96 utility colours, Inter type scale, 4px spacing, radius, widths, shadows, blur and motion.
- Tailwind v4 theme with Figma-named utilities (`bg-brand-solid`, `text-tertiary`, `border-secondary`, `text-fg-quaternary`, `bg-utility-brand-50` ...). Tailwind's default palette, type scale, radii and shadows are switched off.
- Components: Button, ButtonGroup, ButtonUtility, CloseButton, Dropdown, Input, Textarea, Select, VerificationCodeInput, Checkbox, Radio, RadioGroup, Toggle, Slider, Field, Badge, BadgeGroup, Tag, Avatar, AvatarLabelGroup, AvatarGroup, FeaturedIcon, Dot, Tooltip, HelpIcon, ProgressBar, ProgressCircle, Spinner, VideoPlayer, Logo.
- Logos (lockup, wordmark, logomark, symbol) as SVG files and the `Logo` component.
- The `tourba-ui` Claude skill, `templates/CLAUDE.md`, and the `tourba-ds` upgrade command.
