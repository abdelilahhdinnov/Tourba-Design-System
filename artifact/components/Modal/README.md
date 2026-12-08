# Modal

A dialog over the page for a focused task or a confirmation (Figma "Modals").

- `title` and `description`; an optional `icon` (featured icon, light) for confirmations; `footer` holds the buttons, primary last.
- Sizes `sm` 400px (confirmations), `md` 544px (forms, default), `lg` 800px.
- Traps focus, closes on Escape, the close button and the scrim (`closeOnScrim={false}` for flows that must not be lost), and returns focus to the trigger.
- Destructive confirmations use a destructive primary Button and say what will be lost.
