# ButtonGroup

Segmented control: a row of joined buttons where one is active (Figma "Button groups").

- Use for switching a view or period ("7 days / 30 days / 12 months"), 2–5 options. For actions use separate Buttons; for many options use Select.
- Items take `label`, `icon`, `dot` and `disabled`. The active one gets `bg-active`.
- Controlled (`value`, `onChange`) or uncontrolled (`defaultValue`). Each button reports `aria-pressed`.
- Consumer provides: an `aria-label` for the group.
