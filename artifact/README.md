# Tourba Design System

The shared visual language for every TOURBA interface: the farmer and cooperative platform, field tools, dashboards and internal back-offices. It is built from the Figma file **❖ Tourba UI – Design system** (an Untitled UI PRO base, re-branded in Tourba green and set in **Inter**), and every token keeps its Figma name, so a designer's `bg-brand-solid` is the developer's `bg-brand-solid`.

Tourba is about land: soil, crops and the people who work them. Its interfaces should feel **calm, clear and trustworthy**, like a well-kept field register: mostly white and grey, one deep green for action, and colour used to say something (a status, a crop, a region), never to decorate.

## Principles

1. **Grey does the work, green decides.** Most of the screen is `bg-primary`, `bg-secondary` and the grey text tokens. Brand green (`button-primary-bg`, Brand/500 #158053) marks the one primary action per view.
2. **Semantic tokens only.** Use `text-*`, `bg-*`, `border-*` and `fg-*` tokens, never primitives (`brand-500`, `gray-700`). They switch for dark mode by themselves.
3. **Calm containers.** 8px radius (`radius-md`) for controls, 12px (`radius-xl`) for cards, hairline `border-secondary` borders, and `shadow-xs` at most on resting surfaces.
4. **Data first.** Numbers are big (`display-sm`), tabular and labelled; tables are the default for records.
5. **Accessible by default.** Text meets 4.5:1 in both themes, every interactive element shows `focus-ring`, and status always has a word or icon, never colour alone.

## Voice

- Plain and practical, written for farmers, agronomists and cooperative staff: "169 of 248 visits done."
- Sentence case everywhere. Buttons are verbs: "Add parcel", "Export", "Plan a visit". No exclamation marks or emoji.
- Units are written out and consistent: ha, mm, °C, MAD. French and Arabic copy follow the same rules.

## Colour

All colours are semantic tokens with a light and a dark value; primitives exist only to feed them.

| Role | Tokens | Rule |
|---|---|---|
| Text | `text-primary` (headings, values), `text-secondary` (labels, control text), `text-tertiary` (supporting text), `text-quaternary`, `text-placeholder`, `text-disabled` | Body copy is `text-tertiary` under a `text-primary` title. |
| Brand text | `text-brand-primary`, `text-brand-secondary` (links), `text-brand-tertiary` | `text-brand-secondary` for links and brand accents in text. |
| Backgrounds | `bg-primary` (page, cards), `bg-secondary` (bands, table headers), `bg-tertiary`, `bg-active`, `bg-primary_hover`, `bg-overlay` | `_hover`, `_alt`, `_subtle` suffixes are part of the name, as in Figma. |
| Brand fills | `button-primary-bg` / `_hover` (the primary button), `bg-brand-solid`, `bg-brand-primary`, `bg-brand-secondary` | Big green fills are for the primary button and brand sections only. |
| Borders | `border-primary` (controls, 3:1), `border-secondary` (cards, dividers), `border-tertiary`, `border-brand` (selected, focus), `border-error` | |
| Icons | `fg-quaternary` (default icon grey), `fg-tertiary`, `fg-brand-primary`, `fg-success-secondary`, `fg-error-secondary` … | Used as `text-fg-*` for icons and `bg-fg-*` for dots and bars. |
| Status | `*-error-*`, `*-warning-*`, `*-success-*` | Always with an icon or a word. |
| Categories | `utility-<hue>-50…700` for gray, brand, error, warning, success, gray-blue, blue-light, blue, indigo, purple, pink, orange | Badges and tags: 50 fill, 200 border, 700 text. Charts and dots: 500. |
| Logo | `logo-soil` #946832, `logo-leaf` #68AD44 | The logo's earth and leaf. Logo only, never UI. |
| Focus | `focus-ring`, `focus-ring-error` | 2px outline, 2px offset. |

Dark mode is a full second theme (`data-theme="dark"`); shadows fade out there by design, so borders carry the structure.

## Typography

Inter is the only UI typeface (Roboto Mono for code). Load it from Google Fonts at 400, 500, 600 and 700:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Style | Size / line | Use |
|---|---|---|
| `display-2xl` … `display-lg` | 72/90 … 48/60, −2% tracking | Marketing heroes only |
| `display-md` | 36 / 44, −2% | Hero numbers |
| `display-sm` | 30 / 38 | KPI values |
| `display-xs` | 24 / 32 | Page titles (semibold) |
| `xl` | 20 / 30 | Large section titles |
| `lg` | 18 / 28 | Card and section titles (semibold) |
| `md` | 16 / 24 | Intros, page subtitles, nav |
| `sm` | 14 / 20 | Default UI text: labels, table cells, buttons |
| `xs` | 12 / 18 | Table headers, badges, captions |

Weights are `regular` 400, `medium` 500 (labels), `semibold` 600 (titles, buttons) and `bold` 700 (rare). Numbers in tables and KPIs use `tabular-nums`.

## Space, radius, elevation

- **Spacing** is a 4px grid (Figma `spacing-xs` 4 … `spacing-11xl` 160; Tailwind `p-1` … `p-40`). Cards use 20–24px padding, form fields 16–20px gaps, pages `px-8 py-8` on desktop and `px-4` on mobile. Content width is `container` 1280px; long text stops at `paragraph` 720px.
- **Radius:** `radius-sm` 6 for tags and checkboxes, `radius-md` 8 for buttons, inputs, menus and tooltips, `radius-xl` 12 for cards and media, `radius-2xl` 16 for modals, `radius-full` for badges, avatars and toggles.
- **Elevation:** `shadow-xs` on inputs and cards, `shadow-xs-skeuomorphic` on secondary buttons, `shadow-lg` on menus and tooltips, `shadow-xl`–`3xl` on modals. Background blur (`blur-sm` … `blur-xl`) only on overlays.
- **Motion:** quick and quiet, one ease-out curve (`cubic-bezier(.165,.84,.44,1)`), 100–250ms. Menus fade and scale in, hints slide down. Reduced motion is honoured everywhere.

## Iconography

- **UI icons** are Untitled UI line icons (`@untitledui/icons`, 1,100+ icons, 24px grid, 2px stroke, round caps, `currentColor`). 20px in buttons and inputs, 16px in badges and tags, 24px in featured icons. Default icon colour is `fg-quaternary`.
- Icons that stand alone get an accessible name; decorative ones are `aria-hidden`.
- **Featured icons** put an icon in a tinted shape for KPI cards, empty states and dialogs.
- Flags, payment and file-type icons from the Figma file are not part of v0.1.

## Logo

Four forms, all in Assets › Logos and in React as `<Logo />`:

- **Lockup:** the app tile with "Tourba Platform". Default for app headers and sign-in.
- **Wordmark:** TOURBA with the field symbol in the O. Marketing, documents, splash screens.
- **Logomark:** the app tile alone. Favicons, app icons, collapsed sidebars.
- **Symbol:** the field symbol (soil, furrows and leaf). Loaders and illustrations.

Keep clear space of half the logo's height on every side, keep it at least 24px high, and never recolour, stretch or put it on busy photos. The lockup's text follows `text-brand-secondary`, so it works on both themes.

## Components

Each has guidelines and a live preview on this page.

- **Actions:** `Button`, `ButtonGroup`, `ButtonUtility`, `CloseButton`, `Dropdown`
- **Forms:** `Input`, `Textarea`, `Select`, `VerificationCodeInput`, `Checkbox` (+ `Radio`), `RadioGroup`, `Toggle`, `Slider`
- **Display:** `Badge` (+ `BadgeGroup`), `Tag`, `Avatar` (+ `AvatarLabelGroup`, `AvatarGroup`), `FeaturedIcon` (+ `Dot`), `Tooltip` (+ `HelpIcon`)
- **Feedback:** `ProgressBar`, `ProgressCircle`, `Spinner`
- **Media and brand:** `VideoPlayer`, `Logo`

## Using it in code (React + Tailwind v4)

The code lives in the private `tourba-design-system` repository. `tokens/tokens.json` is the source of truth; `npm run build` generates the CSS variables and the Tailwind theme.

```bash
npm i github:abdelilahhdinnov/tourba-design-system#v0.1.0 @untitledui/icons
```

```css
/* app.css */
@import "tailwindcss";
@import "@tourba/design-system/styles.css";
@source "../node_modules/@tourba/design-system/dist";
```

```tsx
import { Button, Badge, Input } from '@tourba/design-system';
import { Plus, SearchLg } from '@untitledui/icons';

<Input hideLabel label="Search" icon={SearchLg} placeholder="Search a farmer" />
<Button iconLeading={Plus}>Add parcel</Button>
<Badge dot color="success">Tracked</Badge>
```

Tailwind's default palette, type scale, radii and shadows are switched off: only Tourba tokens exist, named as in Figma (`bg-primary`, `text-tertiary`, `border-secondary`, `text-fg-quaternary`, `bg-utility-brand-50`, `text-display-xs`, `rounded-xl`, `shadow-xs`). Never write `dark:` colour overrides. Claude follows the `tourba-ui` skill in every Tourba project.

## Sources and assumptions

- Colours, type, spacing, radius, shadows, blur, logos and components come from the Figma file's FOUNDATIONS and SHARED COMPONENTS pages, read in December 2026. Mockups and design annotations are design-only and not in code.
- The primary button is bound to the Brand/500 primitive in Figma; it is exposed as the component token `button-primary-bg`.
- Figma colours the required-field asterisk two ways; code uses `text-brand-tertiary` everywhere.
- Not in v0.1: searchable and multi-select Select, input add-on dropdowns, flag/payment/file icons.
