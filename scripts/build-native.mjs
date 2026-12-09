// Generates src/native/tokens.ts for React Native from tokens/tokens.json.
// Same source as the web CSS, so web and mobile never drift apart.
// Values are React Native style values: colours as hex, lengths as numbers (dp),
// letter spacing in dp, shadows as both iOS/Android props and a boxShadow string.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const t = JSON.parse(readFileSync(new URL('tokens/tokens.json', root), 'utf8'));
const out = new URL('src/native/', root);
mkdirSync(out, { recursive: true });

const px = (v) => Number(String(v).replace(/px$/, ''));
function resolve(ref) {
  const m = /^\{(.+)\}$/.exec(ref);
  if (!m) return ref;
  const [scale, step] = m[1].split('.');
  const p = t.primitives[scale];
  const v = step === undefined ? p : p?.[step];
  if (typeof v !== 'string') throw new Error(`Unknown token reference ${ref}`);
  return v;
}

// ---- colours: same names as Figma and the web classes ----
const c = t.color;
const color = {};
for (const x of [...c.text, ...c.border, ...c.fg, ...c.bg, ...c.component]) color[x.name] = resolve(x.value);
for (const [hue, scale] of Object.entries(c.utility.hues)) {
  for (const step of c.utility.steps) color[`utility-${hue}-${step}`] = t.primitives[scale][step];
}

// ---- spacing: steps 1, 2, 3, 4, 6, 8, 12, 20 ----
const space = {};
for (const [k, v] of Object.entries(t.spacing.tokens)) space[k.replace('space-', '')] = px(v.value);

// ---- radius ----
const radius = {};
for (const [k, v] of Object.entries(t.radius)) radius[k] = px(v.value);

// ---- type: one style per size; weight is chosen with fontFamily (see index.ts) ----
const text = {};
for (const s of t.type.sizes) {
  const size = px(s.size);
  const style = { fontSize: size, lineHeight: px(s.lineHeight) };
  if (s.letterSpacing) style.letterSpacing = Math.round(parseFloat(s.letterSpacing) * size * 100) / 100;
  text[s.name] = style;
}

// ---- shadows ----
// iOS uses shadow* props, Android uses elevation; both come from the largest layer.
// boxShadow is the full CSS value, for React Native 0.76+ with the New Architecture.
const elevation = { xs: 1, 'xs-skeuomorphic': 1, sm: 2, md: 4, lg: 8, xl: 12, '2xl': 16, '3xl': 24 };
const shadow = {}, boxShadow = {};
for (const [k, v] of Object.entries(t.shadow)) {
  const outer = v.split(/,(?![^(]*\))/).map((s) => s.trim()).filter((s) => !s.startsWith('inset'))[0];
  const L = '(-?[\\d.]+)(?:px)?';
  const m = new RegExp(`^${L}\\s+${L}\\s+${L}(?:\\s+${L})?\\s+rgb\\((\\d+) (\\d+) (\\d+) \\/ ([\\d.]+)\\)$`).exec(outer);
  if (!m) throw new Error(`Cannot read shadow ${k}: ${outer}`);
  const hex = '#' + [m[5], m[6], m[7]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  shadow[k] = {
    shadowColor: hex,
    shadowOffset: { width: Number(m[1]), height: Number(m[2]) },
    shadowOpacity: Number(m[8]),
    shadowRadius: Number(m[3]) / 2,
    elevation: elevation[k] ?? 2,
  };
  boxShadow[k] = v;
}

const motion = {
  easing: t.motion['ease-out'].match(/[\d.]+/g).map(Number),
  duration: { fast: px(t.motion['duration-fast'].replace('ms', '')), base: px(t.motion['duration-base'].replace('ms', '')), slow: px(t.motion['duration-slow'].replace('ms', '')) },
};
const layout = { paddingMobile: px(t.container['padding-mobile']), paddingDesktop: px(t.container['padding-desktop']), maxWidth: px(t.container['max-width']) };

const j = (o) => JSON.stringify(o, null, 2);
const ts = `// Tourba tokens for React Native — generated from tokens/tokens.json by scripts/build-native.mjs.
// Do not edit by hand: edit tokens.json, then \`npm run tokens\`.

/** Colours, named as in Figma and the web classes: color['text-primary'], color['bg-brand-solid']. */
export const color = ${j(color)} as const;
export type ColorToken = keyof typeof color;

/** Spacing steps for padding, margin and gap (dp). Only 1, 2, 3, 4, 6, 8, 12, 20 exist. */
export const space = ${j(space)} as const;
export type SpaceToken = keyof typeof space;

/** Corner radii (dp): sm tags and checkboxes, md controls, lg cards, xl modals, full pills. */
export const radius = ${j(radius)} as const;
export type RadiusToken = keyof typeof radius;

/** Type sizes: fontSize, lineHeight and letterSpacing (dp). Pick the weight with font(). */
export const text = ${j(text)} as const;
export type TextToken = keyof typeof text;

/** Shadows as iOS shadow props plus Android elevation. */
export const shadow = ${j(shadow)} as const;
export type ShadowToken = keyof typeof shadow;

/** The same shadows as CSS strings, for the boxShadow style (React Native 0.76+, New Architecture). */
export const boxShadow = ${j(boxShadow)} as const;

/** Motion: easing as cubic-bezier control points (for Easing.bezier) and durations in ms. */
export const motion = ${j(motion)} as const;

/** Screen padding and the widest content column (dp). */
export const layout = ${j(layout)} as const;
`;
writeFileSync(new URL('tokens.ts', out), ts);
console.log(`src/native/tokens.ts written (${Object.keys(color).length} colours)`);
