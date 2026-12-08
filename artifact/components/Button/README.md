# Button

The Tourba button, in five hierarchies and four sizes (Figma "Buttons").

- **primary**: Brand/500 green fill (`button-primary-bg`), white label. One per view, for what the page is for.
- **secondary**: white with `border-primary` and `shadow-xs-skeuomorphic`. Companion actions ("Cancel", "Export").
- **tertiary**: no border. Toolbars, cards, low-emphasis actions.
- **link-color** / **link-gray**: inline text actions.
- `destructive` turns any hierarchy red (`bg-error-solid` …) for delete and revoke.
- Sizes `sm` 36px, `md` 40px (default), `lg` 44px, `xl` 48px. Use `lg`+ on touch screens.
- Icons: pass an `@untitledui/icons` component to `iconLeading` / `iconTrailing` (20px). No children = icon-only: give it `aria-label`.
- `loading` shows a spinner and keeps the width; `loadingText` replaces the label. `href` renders a link.
- Labels: verb first, sentence case, 1–3 words.
- Consumer provides: `onClick` or `type="submit"`, and `aria-label` for icon-only buttons.
