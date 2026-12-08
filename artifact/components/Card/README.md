# Card

The white container for one subject: a list, a chart, a form section (Figma "Cards").

- `title`, `description` and `actions` (top-right) make the header; `footer` adds a bordered actions row; `media` sits on top, edge to edge.
- `flush` removes the body padding, for a list or chart that runs to the edges.
- 16px radius (`radius-lg`), `border-secondary`, `shadow-xs`, 24px padding. Gaps between cards are 24px (`gap-6`).
- `interactive` adds a hover shadow when the whole card is a link; then make the title the link.
