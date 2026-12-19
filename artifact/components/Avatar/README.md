# Avatar

A person or company (Figma "Avatars"), with `AvatarLabelGroup` (avatar + name + subtitle) and `AvatarGroup` (overlapping stack).

- `color="brand"`: solid green with white initials, for the signed-in user in the header.
- Falls back from photo to initials (from `name`) to a user icon, so a broken photo never shows.
- Sizes xs 24 · sm 32 · md 40 · lg 48 · xl 56 · 2xl 64. `status` adds an online/offline dot; `verified` a brand tick; `companyLogo` a small logo.
- AvatarGroup shows `max` faces and a "+N" count; `onAdd` adds a dashed add button.
