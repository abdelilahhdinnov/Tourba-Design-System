# @tourba/design-system

The Tourba design system: design tokens, a Tailwind v4 theme and React components for every TOURBA web interface, and the same tokens and matching components for the React Native apps. Built from the Figma file "❖ Tourba UI – Design system"; class names match its variable names.

**Browsable reference:** https://claude.ai/artifact/GfCMkxCB1NYiBZb83Kuckh

## Use it in a project

```bash
npm i github:abdelilahhdinnov/Tourba-Design-System#v0.4.0 @untitledui/icons
```

Always install a release tag (`#vX.Y.Z`), so each app stays on a known version until you choose to upgrade. See [Versions](#versions).

In the app's main CSS:

```css
@import "tailwindcss";
@import "@tourba/design-system/styles.css";
@source "../node_modules/@tourba/design-system/dist";
```

In `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

In your components:

```tsx
import { Button, Input, Badge, Avatar } from '@tourba/design-system';
import { Plus } from '@untitledui/icons';

<Button iconLeading={Plus}>Add parcel</Button>
```

Tourba interfaces are light-only: there is no dark theme.

## React Native

The mobile apps use `@tourba/design-system/native`: the same tokens as the web, and React Native components built from them. No CSS or DOM code, so it works in any React Native or Expo app.

```bash
npm i github:abdelilahhdinnov/Tourba-Design-System#v0.4.0
npx expo install @expo-google-fonts/inter expo-font
```

```tsx
import { StyleSheet, Text, View } from 'react-native';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { color, space, radius, shadow, font } from '@tourba/design-system/native';

const s = StyleSheet.create({
  card: { backgroundColor: color['bg-primary'], borderColor: color['border-secondary'], borderWidth: 1, borderRadius: radius.lg, padding: space[4], gap: space[4], ...shadow.xs },
  title: { ...font('lg', 'semibold'), color: color['text-primary'] },
  body: { ...font('sm'), color: color['text-tertiary'] },
});
```

- `color`: the same names as the web classes and Figma (`color['bg-brand-solid']`, `color['utility-brand-50']`).
- `space`: steps `1, 2, 3, 4, 6, 8, 12, 20` (dp). `radius`: `sm, md, lg, xl, full`.
- `font(size, weight)`: size, line height, letter spacing and the Inter file for that weight. Load the four Inter weights with `useFonts` first; `fontFamily` lists the names.
- `shadow`: iOS shadow props plus Android `elevation`. `boxShadow` has the CSS strings for React Native 0.76+ with the New Architecture.
- `motion`: easing points for `Easing.bezier(...motion.easing)` and durations in ms. `layout.paddingMobile` is the screen padding.

### Components

```tsx
import { Button, Card, Input, Select, Checkbox, Badge } from '@tourba/design-system/native';

<Card title="Heir 1" actions={<Badge color="blue" dot>New</Badge>}>
  <Input label="Phone number" required leadingText="+234" keyboardType="phone-pad" />
  <Select label="Relationship" options={relations} value={relation} onChange={setRelation} />
  <Checkbox checked={consent} onChange={setConsent} label="The heir consents to data processing" />
</Card>
<Button size="lg" fullWidth onPress={next}>Continue</Button>
```

| Group | Components |
|---|---|
| Text | `Typography` (size, weight, colour token) |
| Actions | `Button` (primary, secondary, tertiary, link; destructive; loading), `ButtonGroup` (segmented control) |
| Forms | `Input` (with `multiline` for a text area), `Select` (opens a bottom sheet), `Checkbox`, `RadioGroup`, `Toggle`, `Field` |
| Display | `Card`, `Badge`, `Avatar`, `Alert`, `ProgressBar`, `Tabs` |
| Overlays | `Modal` (bottom sheet or centred dialog) |

Props follow the web components where they can (`hierarchy`, `size`, `destructive`, `label`, `hint`, `error`, `required`, `color`, `tone`). Differences: `onPress` instead of `onClick`, Toggle uses `value`/`onValueChange`, cards have 16 padding on phones, and every control is at least 44 high to touch.

Icons are not bundled: any icon component that takes `size` and `color` works (`lucide-react-native`, or a `react-native-svg` icon), passed as `iconLeading`, `icon` and so on. Needs React Native 0.74 or later.

**See them without a phone:** `npm run preview:native` opens every component in a browser at phone width, through react-native-web. Check on a real device before shipping: browsers do not show native shadows, fonts and keyboards exactly.

## Versions

Each release is a git tag with notes in [CHANGELOG.md](CHANGELOG.md). Apps upgrade when they choose to:

```bash
npx tourba-ds version            # installed version and the latest release
npx tourba-ds upgrade            # latest release within the same major version, then prints what's new
npx tourba-ds upgrade 0.1.0      # a specific version, also to roll back
npx tourba-ds upgrade --major    # allow a breaking upgrade (read the changelog first)
```

`upgrade` also refreshes the `tourba-ui` skill in `~/.claude/skills/` and the project's `.claude/skills/`, if it's installed there.

### Releasing (maintainers)

1. Describe the change under `## Unreleased` in `CHANGELOG.md` and commit.
2. Run `npm run release -- patch`, `minor` or `major`. Add `--dry-run` to preview.
3. If components or docs changed, republish the claude.ai Design System page.

## Make Claude use it

1. Copy `skills/tourba-ui/` into `~/.claude/skills/` (all projects) or a project's `.claude/skills/`.
2. Copy `templates/CLAUDE.md` into each Tourba project, or merge it into the existing `CLAUDE.md`.

## Layout

| Path | What |
|---|---|
| `tokens/tokens.json` | Source of truth: colours (light only), type, spacing, radius, shadow, blur, motion |
| `src/styles/` | Generated `tokens.css` (CSS variables) and `theme.css` (Tailwind v4 theme) |
| `src/components/` | React components |
| `src/native/` | React Native tokens (`tokens.ts` is generated) and components |
| `examples/native-preview/` | Every native component at phone width in a browser (`npm run preview:native`) |
| `assets/logos/` | Lockup, wordmark, logomark and symbol (SVG) |
| `artifact/` | Brand book, guidelines and previews for the claude.ai Design System page |
| `skills/tourba-ui/` | Claude skill |
| `templates/CLAUDE.md` | Rules to drop into each project |
| `examples/demo/` | Sample screen built only from the system (`npm run demo`) |

## Scripts

- `npm run build`: tokens (web and native) and logos, then JS, native JS, types and CSS into `dist/`
- `npm run release -- patch|minor|major`: cut a release
- `npm run build:artifact -- <dir>`: files for the Design System page
