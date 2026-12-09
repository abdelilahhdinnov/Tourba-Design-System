---
name: tourba-ui
description: Build user interfaces for TOURBA projects with the Tourba design system (React + Tailwind v4 on the web, tokens for React Native on mobile). Use whenever creating or changing any UI, page, screen, component, dashboard, form or styling in a Tourba project, or when asked to make something "on brand" for Tourba.
---

# Tourba UI

Every Tourba interface uses the `@tourba/design-system` package. Its tokens, Tailwind theme and React components are the only source of colour, type, spacing, radius and shadow. Class names match the variable names in the Figma file "❖ Tourba UI – Design system", so a designer's `bg-brand-solid` or `text-tertiary` is the same class in code.

## Before writing UI

1. Check the project is wired up (see Setup). If it isn't, set it up first.
2. Prefer an existing component. Read its props in `node_modules/@tourba/design-system/dist/components/*.d.ts`.
   - **Layout and navigation:** `Sidebar` (app navigation), `Card`, `Tabs`
   - **Actions:** `Button`, `ButtonGroup`, `ButtonUtility` (icon button with tooltip), `CloseButton`, `Dropdown` (action menu)
   - **Forms:** `Input`, `Textarea`, `Select`, `VerificationCodeInput`, `Checkbox`, `Radio`, `RadioGroup` (list or cards), `Toggle`, `Slider`, `Field` (label + hint wrapper for custom controls)
   - **Data:** `Table`, `Stat`
   - **Display:** `Badge`, `BadgeGroup`, `Tag`, `Avatar`, `AvatarLabelGroup`, `AvatarGroup`, `FeaturedIcon`, `Dot`, `Tooltip`, `HelpIcon`
   - **Feedback and overlays:** `Alert`, `Modal`, `ProgressBar`, `ProgressCircle`, `Spinner`
   - **Media and brand:** `VideoPlayer`, `Logo`
3. Icons come from `@untitledui/icons` (the set used in Figma): `import { Plus, SearchLg, Users01 } from '@untitledui/icons'`. Pass the component itself to `icon`, `iconLeading` or `iconTrailing` props. Use 20px in buttons and inputs, 16px in badges and tags.
4. If nothing fits, compose from Tailwind utilities that use Tourba tokens only (below). If the new pattern is reusable, add it to the design-system repo rather than to the app.

## Setup (React + Tailwind v4)

```bash
npm i github:abdelilahhdinnov/Tourba-Design-System#v0.3.0 @untitledui/icons
```

Always install a release tag. For an existing app, run `npx tourba-ds version` to see the installed version, and `npx tourba-ds upgrade` to move to the latest release. Never install from `main` and never edit `node_modules`. If a component lacks something you need, say so instead of working around it.

In the app's main CSS:

```css
@import "tailwindcss";
@import "@tourba/design-system/styles.css";
@source "../node_modules/@tourba/design-system/dist";
```

In `index.html`, load Inter at weights 400, 500, 600 and 700 from Google Fonts (`Roboto Mono` only if you show code).

## React Native (mobile apps)

Import tokens from `@tourba/design-system/native`; never copy hex values or sizes into the app. There are no native components yet, so build from React Native views with these tokens, and the hard rules below still apply.

```tsx
import { color, space, radius, shadow, font } from '@tourba/design-system/native';
const card = { backgroundColor: color['bg-primary'], borderColor: color['border-secondary'], borderWidth: 1, borderRadius: radius.lg, padding: space[6], ...shadow.xs };
const title = { ...font('lg', 'semibold'), color: color['text-primary'] };
```

- Colour names are the web class names: `color['text-tertiary']`, `color['bg-brand-solid']`, `color['utility-success-50']`.
- Spacing only from `space[1 | 2 | 3 | 4 | 6 | 8 | 12 | 20]`; radius only from `radius.sm | md | lg | xl | full`.
- Text always through `font(size, weight)`, which sets the Inter file per weight (load Inter 400/500/600/700 with `@expo-google-fonts/inter`). Never set `fontWeight` on Inter text.
- Shadows with `...shadow.xs` (cards) or `shadow.lg` (sheets, menus); they include Android `elevation`.
- Screen padding `layout.paddingMobile` (16). Touch targets at least 44 high.

## Hard rules

- **No raw values.** No hex/rgb colours, no `text-[15px]`, no `rounded-[10px]`, no arbitrary shadows. Tailwind's default palette, type scale, radii and shadows are switched off on purpose, so `bg-green-600` or `text-gray-500` won't exist.
- **Colours** are semantic and come in four families, each with its own prefix:
  - Text: `text-primary` (headings, values), `text-secondary` (labels, body in controls), `text-tertiary` (supporting text), `text-quaternary`, `text-placeholder`, `text-disabled`, `text-brand-secondary` (links), `text-error-primary`, `text-warning-primary`, `text-success-primary`, `text-white`
  - Backgrounds: `bg-primary` (page and cards), `bg-secondary` (page bands, table headers), `bg-tertiary`, `bg-active`, `bg-primary_hover`, `bg-brand-solid` (brand fills), `bg-brand-primary_alt` / `bg-brand-secondary` (tints), `bg-error-*`, `bg-warning-*`, `bg-success-*`, `bg-overlay` (modal scrim)
  - Borders: `border-primary` (controls), `border-secondary` (cards, dividers), `border-brand` (focus/selected), `border-error`
  - Icons (foreground): `text-fg-quaternary` (default icon grey), `text-fg-secondary`, `text-fg-brand-primary`, `text-fg-error-secondary`, `text-fg-success-secondary` ... `fg-*` also works with `bg-` for small marks such as dots and bars.
  - Hue accents (charts, avatars, tags): `bg-utility-<hue>-<50…700>`, `text-utility-<hue>-700`, hues `gray brand error warning success blue orange`, steps 50, 100, 200, 400, 500, 700. Nothing else exists: the colour set is kept to what the components use.
  - `_hover`, `_alt` and `_subtle` are part of the token name, as in Figma: `hover:bg-primary_hover`, `bg-secondary_subtle`.
- **Brand green** (`#158053`, Brand/500) is the primary button and nothing else that size. For brand text and icons use `text-brand-secondary` / `text-fg-brand-primary`, which are tuned for contrast on white.
- **Logo colours** `logo-soil` (#946832) and `logo-leaf` (#68AD44) belong to the logo. Don't use them in UI.
- **Type:** Inter only. Sizes are `text-xs` 12, `text-sm` 14 (default UI), `text-md` 16, `text-lg` 18, `text-xl` 20, `text-display-xs` 24, `text-display-sm` 30, `text-display-md` 36, `text-display-lg` 48, `text-display-xl` 60, `text-display-2xl` 72. Each sets its line height. Weights: `font-regular`, `font-medium`, `font-semibold`, `font-bold`. Page titles are `text-display-xs font-semibold text-primary`; section titles `text-lg font-semibold`; supporting text `text-sm text-tertiary`.
- **Spacing:** padding, margin and gap use only steps `1` 4px, `2` 8px, `3` 12px, `4` 16px, `6` 24px, `8` 32px, `12` 48px, `20` 80px (`p-6`, `gap-4`, `mt-2`). No `p-5`, `gap-1.5`, `px-3.5`. Cards `p-6`, gaps between cards `gap-6`, form fields `gap-4`, page padding `px-8 py-8` (desktop) or `px-4` (mobile). Sizes (`h-10`, `size-5`, `w-72`) are not spacing and may use any step.
- **Shape:** five radii only. `rounded-sm` 4px (tags, checkboxes), `rounded-md` 8px (buttons, inputs, menus, tooltips, sidebar items), `rounded-lg` 16px (cards, tables, video), `rounded-xl` 24px (modals), `rounded-full` (badges, avatars, toggles).
- **Elevation:** `shadow-xs` on inputs and secondary buttons (`shadow-xs-skeuomorphic`), `shadow-sm` on cards if needed, `shadow-lg` on menus and tooltips, `shadow-xl` on modals.
- **One primary `Button` per view.** Secondary actions are `hierarchy="secondary"`, toolbar actions `tertiary`, inline links `link-color`.
- **App layout:** `Sidebar` on the left, the page on `bg-secondary` with content in `max-w-container` (1280px), `mx-auto px-8 py-8`. Page title `text-display-xs`, then KPI `Stat`s in `Card`s, then `Tabs` and a `Table`. Lists of records are `Table`; choices from a list are `Select`; actions on a row are a `Dropdown` with `trigger="icon"`; confirmations are `Modal`; page messages are `Alert`.
- **Light only:** Tourba has no dark theme. Don't add `dark:` classes, a theme toggle or `prefers-color-scheme` styles.
- **Motion:** components animate themselves. For custom elements use only `animate-tb-fade-in`, `animate-tb-fade-out`, `animate-tb-scale-in`, `animate-tb-slide-down`, `animate-tb-slide-up`, `animate-tb-spin`, and `transition` with the default duration. No animation libraries. Reduced motion is handled globally.
- **Accessibility:** visible labels (or `aria-label` on icon-only buttons), `focus-visible:focus-ring` on custom interactive elements (`focus-ring-error` for invalid ones), never colour as the only signal, 44px touch targets on mobile.
- **Voice:** sentence case, verb-first buttons, no exclamation marks or emoji.

## Known gaps (v0.1)

`Select` has no search or multi-select tags yet; `Input` has no inline dropdown add-on. Required-field asterisks are `text-brand-tertiary` everywhere (Figma mixes two colours). If a screen needs one of these, say so rather than building a one-off.

## Reference

The browsable design system (brand book, tokens, live components, logos) is at https://claude.ai/artifact/GfCMkxCB1NYiBZb83Kuckh. The token source of truth is `tokens/tokens.json` in the design-system repo (`abdelilahhdinnov/Tourba-Design-System`). The Figma file is the design reference: https://www.figma.com/design/Jaia4rczgqCwKzGsNfc5Yi
