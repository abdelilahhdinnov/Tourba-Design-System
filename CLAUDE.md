# Tourba design system: maintainer notes

- The design reference is the Figma file "❖ Tourba UI – Design system" (Untitled UI PRO base, brand #158053, Inter). Only the FOUNDATIONS pages (Colors, Typography, Logos, Icons, Misc icons, Effect styles, Spacing/radius/grids) and the SHARED COMPONENTS pages (Buttons … Video players) are in scope.
- `tokens/tokens.json` is the single source of truth. Token names match the Figma variables (`bg-brand-solid`, `text-tertiary`, `fg-quaternary`, `utility-brand-50` ...). Edit it, then run `npm run build`. Never edit `src/styles/tokens.css` or `theme.css` by hand.
- CSS variables are prefixed `--tb-`. Tailwind namespaces map each family to its utility: `text-*` → text colour, `bg-*` → background, `border-*` → border/outline/ring/divide, `fg-*` → text and background, component and utility tokens → every colour utility.
- Logos live in `assets/logos/*.svg`; `npm run tokens` regenerates `src/components/logo-svgs.ts` from them.
- Components live in `src/components/*.tsx`. Use Tailwind utilities with Tourba tokens only, list every class in full (no string-built class names), and use `forwardRef` for controls. Icons come from `@untitledui/icons` (external in the bundle).
- Every component needs: a typed props interface with JSDoc, an export in `src/index.ts`, and guidelines plus a preview in `artifact/components/<Name>/`.
- Tourba is light-only: there is no dark theme. Colour pairs must pass WCAG AA; check new tokens before adding them.
- To refresh the claude.ai Design System page, run `node scripts/build-artifact.mjs <dir>` and publish `<dir>/project/`.
- Every change that apps will see gets a line under `## Unreleased` in `CHANGELOG.md`, saying what changed and, for breaking changes, exactly what apps must change.
- Release with `npm run release -- patch|minor|major` (from a clean, up-to-date main). Patch is for fixes. Minor adds components, props, tokens or polish. Major renames or removes something.
- The release script also updates the pinned tag in `README.md` and `skills/tourba-ui/SKILL.md`.
- `bin/tourba-ds.mjs` is the upgrade command apps run. Test it against a local clone with `TOURBA_DS_SOURCE=file:///path/to/bare.git`.
