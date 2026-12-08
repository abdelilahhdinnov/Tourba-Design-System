# Slider

Pick a number or a range by dragging (Figma "Sliders").

- Pass a number for one handle, `[low, high]` for a range. `min`, `max`, `step`.
- `label`: `none`, `bottom` (value under each handle) or `top-floating` (tooltip above).
- Arrow keys step, Page Up/Down jump 10%, Home/End go to the ends.
- Consumer provides: `aria-label`, and `formatValue` for units ("12 ha").
