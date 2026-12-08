# Alert

An inline message about the page or a task (Figma "Alerts").

- `tone`: gray, brand, success, warning, error. Each shows a matching featured icon; error and warning are announced at once.
- `title` says what happened, the body says what to do. `actions` takes link Buttons ("View parcel", "Dismiss").
- `onDismiss` adds a close button; remove the alert from your state there.
- For a decision that blocks the task, use Modal instead.
