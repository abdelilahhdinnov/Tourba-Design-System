# Changelog

All notable changes to `@tourba/design-system`. Versions follow [semantic versioning](https://semver.org):

- **Patch** (0.1.1): bug fixes. Nothing changes for apps.
- **Minor** (0.2.0): new components, props, tokens or visual polish. Existing code keeps working.
- **Major** (1.0.0): something apps must change, such as a renamed or removed component, prop or token. The entry says exactly what to change.

Write new entries under **Unreleased**. `npm run release` moves them under the new version number.

## Unreleased

## 0.1.0 (2026-12-08)

### Added
- Tokens from the Tourba UI Figma file: primitives, 103 semantic colours (light theme only), 96 utility colours, Inter type scale, 4px spacing, radius, widths, shadows, blur and motion.
- Tailwind v4 theme with Figma-named utilities (`bg-brand-solid`, `text-tertiary`, `border-secondary`, `text-fg-quaternary`, `bg-utility-brand-50` ...). Tailwind's default palette, type scale, radii and shadows are switched off.
- Components: Button, ButtonGroup, ButtonUtility, CloseButton, Dropdown, Input, Textarea, Select, VerificationCodeInput, Checkbox, Radio, RadioGroup, Toggle, Slider, Field, Badge, BadgeGroup, Tag, Avatar, AvatarLabelGroup, AvatarGroup, FeaturedIcon, Dot, Tooltip, HelpIcon, ProgressBar, ProgressCircle, Spinner, VideoPlayer, Logo.
- Logos (lockup, wordmark, logomark, symbol) as SVG files and the `Logo` component.
- The `tourba-ui` Claude skill, `templates/CLAUDE.md`, and the `tourba-ds` upgrade command.
