// Generates src/styles/tokens.css (CSS variables, light + dark) and
// src/styles/theme.css (Tailwind v4 theme) from tokens/tokens.json.
// tokens.json is the single source of truth: edit it, then `npm run tokens`.
//
// Naming: every semantic colour keeps its Figma name, so code and Figma match one to one.
//   text-*   → text colour utilities          text-primary, text-tertiary, text-error-primary
//   fg-*     → icon colours (text-fg-*, bg-fg-*, fill/stroke)   text-fg-quaternary, bg-fg-success-secondary
//   bg-*     → background utilities           bg-primary, bg-secondary, bg-brand-solid
//   border-* → border / outline / ring / divide utilities      border-primary, border-brand
//   utility-<hue>-<step>, component tokens → any colour utility  bg-utility-brand-50, text-utility-brand-700
// CSS variables are prefixed --tb- so they never collide with Tailwind's own namespaces.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const t = JSON.parse(readFileSync(new URL('tokens/tokens.json', root), 'utf8'));
const out = new URL('src/styles/', root);
mkdirSync(out, { recursive: true });

// Resolve "{brand.500}" / "{white}" / "#hex" to a hex value.
function resolve(ref) {
  const m = /^\{(.+)\}$/.exec(ref);
  if (!m) return ref;
  const [scale, step] = m[1].split('.');
  const p = t.primitives[scale];
  const v = step === undefined ? p : p?.[step];
  if (typeof v !== 'string') throw new Error(`Unknown token reference ${ref}`);
  return v;
}

// Flatten every themed colour into [{ name, light, dark }].
const c = t.color;
const semantic = [...c.text, ...c.border, ...c.fg, ...c.bg, ...c.component].map((x) => ({
  name: x.name, light: resolve(x.light), dark: resolve(x.dark),
}));
const utility = [];
for (const [hue, h] of Object.entries(c.utility.hues)) {
  for (const step of c.utility.steps) {
    const darkStep = (h.darkMap ?? c.utility.darkMap)[step];
    utility.push({
      name: `utility-${hue}-${step}`,
      light: t.primitives[h.light][step],
      dark: t.primitives[h.dark][darkStep],
    });
  }
}
const colours = [...semantic, ...utility];

// ---- tokens.css ----------------------------------------------------------------------------
const decl = (k, v) => `  --tb-${k}: ${v};`;
let css = `/* Tourba — generated from tokens/tokens.json. Do not edit by hand. */\n\n`;
css += `:root,\n[data-theme="light"] {\n`;
css += colours.map((x) => decl(x.name, x.light)).join('\n') + '\n';
css += Object.entries(t.shadow).map(([k, v]) => decl(`shadow-${k}`, v.light)).join('\n') + '\n';
css += `  color-scheme: light;\n}\n\n`;
css += `[data-theme="dark"],\n.dark {\n`;
css += colours.filter((x) => x.dark !== x.light).map((x) => decl(x.name, x.dark)).join('\n') + '\n';
css += Object.entries(t.shadow).map(([k, v]) => decl(`shadow-${k}`, v.dark)).join('\n') + '\n';
css += `  color-scheme: dark;\n}\n`;
writeFileSync(new URL('tokens.css', out), css);

// ---- theme.css (Tailwind v4) -----------------------------------------------------------------
const L = [];
L.push('/* Tourba — Tailwind v4 theme, generated from tokens/tokens.json. Do not edit by hand. */');
L.push('@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *, .dark, .dark *));', '');
L.push('@theme {');
// Switch off Tailwind's default palette, radii, shadows and type scale: only Tourba values exist.
L.push('  --color-*: initial;');
L.push('  --color-white: #ffffff;', '  --color-black: #000000;', '  --color-transparent: transparent;', '  --color-current: currentColor;');
L.push(`  --spacing: ${t.spacing.base};`);
L.push('  --radius-*: initial;');
for (const [k, v] of Object.entries(t.radius)) L.push(`  --radius-${k}: ${v};`);
L.push('  --container-*: initial;');
for (const [k, v] of Object.entries(t.width)) L.push(`  --container-${k}: ${v};`);
L.push('  --blur-*: initial;');
for (const [k, v] of Object.entries(t.blur)) L.push(`  --blur-${k}: ${v};`);
L.push('  --font-*: initial;');
for (const [k, v] of Object.entries(t.type.families)) L.push(`  --font-${k}: ${v};`);
L.push('  --font-weight-*: initial;');
for (const [k, v] of Object.entries(t.type.weights)) L.push(`  --font-weight-${k}: ${v};`);
L.push('  --text-*: initial;');
for (const s of t.type.sizes) {
  L.push(`  --text-${s.name}: ${s.size};`);
  L.push(`  --text-${s.name}--line-height: ${s.lineHeight};`);
  if (s.letterSpacing) L.push(`  --text-${s.name}--letter-spacing: ${s.letterSpacing};`);
}
L.push(`  --ease-out: ${t.motion['ease-out']};`);
const anims = {
  'fade-in': ['150ms', '{ from { opacity: 0; } to { opacity: 1; } }'],
  'fade-out': ['100ms', '{ from { opacity: 1; } to { opacity: 0; } }'],
  'scale-in': ['150ms', '{ from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: none; } }'],
  'slide-down': ['150ms', '{ from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }'],
  'slide-up': ['150ms', '{ from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }'],
  'spin': ['800ms', '{ to { transform: rotate(360deg); } }'],
};
for (const [k, [d]] of Object.entries(anims)) {
  const loop = k === 'spin' ? 'linear infinite' : `${t.motion['ease-out']} both`;
  L.push(`  --animate-tb-${k}: tb-${k} ${d} ${loop};`);
}
for (const [k, [, body]] of Object.entries(anims)) L.push(`  @keyframes tb-${k} ${body}`);
L.push('}', '');

L.push('@media (prefers-reduced-motion: reduce) {\n  *, ::before, ::after {\n    animation-duration: 1ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 1ms !important;\n    scroll-behavior: auto !important;\n  }\n}', '');

// Colours point at the variables so they follow the active theme.
L.push('@theme inline {');
for (const x of c.text) L.push(`  --text-color-${x.name.slice(5)}: var(--tb-${x.name});`);
for (const x of c.fg) {
  L.push(`  --text-color-${x.name}: var(--tb-${x.name});`);
  L.push(`  --background-color-${x.name}: var(--tb-${x.name});`);
  L.push(`  --color-${x.name}: var(--tb-${x.name});`);
}
for (const x of c.bg) {
  L.push(`  --background-color-${x.name.slice(3)}: var(--tb-${x.name});`);
  // ring-bg-primary: the separator ring around stacked avatars and status dots.
  L.push(`  --ring-color-${x.name}: var(--tb-${x.name});`);
}
for (const x of c.border) {
  const k = x.name.slice(7);
  L.push(`  --border-color-${k}: var(--tb-${x.name});`);
  L.push(`  --outline-color-${k}: var(--tb-${x.name});`);
  L.push(`  --ring-color-${k}: var(--tb-${x.name});`);
  L.push(`  --divide-color-${k}: var(--tb-${x.name});`);
}
for (const x of [...c.component, ...utility]) L.push(`  --color-${x.name}: var(--tb-${x.name});`);
for (const k of Object.keys(t.shadow)) L.push(`  --shadow-${k}: var(--tb-shadow-${k});`);
L.push('}', '');

// Focus rings: an outline 2px away from the control, like Figma's focus-ring effect styles
// (2px gap in bg-primary, 2px ring in brand). Outline, not box-shadow, so it stacks with shadow-*.
L.push(`@utility focus-ring {\n  outline: 2px solid var(--tb-focus-ring);\n  outline-offset: 2px;\n}`);
L.push(`@utility focus-ring-error {\n  outline: 2px solid var(--tb-focus-ring-error);\n  outline-offset: 2px;\n}`);
writeFileSync(new URL('theme.css', out), L.join('\n') + '\n');
console.log(`tokens.css + theme.css written (${semantic.length} semantic, ${utility.length} utility colours)`);
