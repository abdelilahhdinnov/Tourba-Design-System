# Input

Text field with label, hint and error (Figma "Inputs").

- Always give a `label`. Use `hideLabel` only when the context names the field (a search bar), and the label still reaches screen readers.
- `hint` sits under the field; `error` replaces it, turns the border red and shows an alert icon.
- `icon` adds a leading icon (`SearchLg` for search, `Mail01` for email); `leadingText` adds an add-on such as "https://" or "+212"; `trailing` takes any node.
- `tooltip` puts a help icon next to the label. `required` adds a brand asterisk.
- Sizes `sm` 40px and `md` 44px.
- Consumer provides: `value`/`onChange` (or `defaultValue`), `name`, `type`, `autoComplete`.
