// Builds the files of the Tourba Design System page (claude.ai artifact, Design System type) into
// a folder: node scripts/build-artifact.mjs <outDir>  → <outDir>/project/...
// Run `npm run build` first (index.d.ts is assembled from dist/components).
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const repo = resolve(new URL('..', import.meta.url).pathname);
const out = resolve(process.argv[2] ?? join(repo, 'artifact-dist'), 'project');
mkdirSync(join(out, 'components'), { recursive: true });

// ---- tokens.json in the page's list shape -------------------------------------------------
const t = JSON.parse(readFileSync(join(repo, 'tokens/tokens.json'), 'utf8'));
// The page lists only the tokens people use (semantic, utility, logo), as hex. Primitives stay in the repo.
const hex = (ref) => {
  const m = /^\{(.+)\}$/.exec(ref);
  if (!m) return ref.toLowerCase();
  const [scale, step] = m[1].split('.');
  const v = step === undefined ? t.primitives[scale] : t.primitives[scale][step];
  return v.toLowerCase();
};
const c = t.color;
const colors = [];
for (const x of [...c.text, ...c.border, ...c.fg, ...c.bg, ...c.component]) colors.push({ name: x.name, value: hex(x.value), usage: x.usage ?? '' });
for (const [hue, scale] of Object.entries(c.utility.hues)) {
  for (const step of c.utility.steps) colors.push({ name: `utility-${hue}-${step}`, value: t.primitives[scale][step].toLowerCase(), usage: c.utility.usage });
}
for (const k of ['logo-soil', 'logo-leaf']) colors.push({ name: k, value: t.primitives[k].toLowerCase(), usage: 'Logo colour only. Never in UI.' });
const sizes = t.type.sizes;
const style = (s, weight) => ({ name: s.name, fontSize: s.size, lineHeight: s.lineHeight, fontWeight: weight, ...(s.letterSpacing ? { letterSpacing: s.letterSpacing } : {}), usage: s.usage ?? `Figma "${s.figma}". Class text-${s.name}.` });
const pageTokens = {
  name: 'Tourba', version: 1,
  meta: { source: t.meta.source },
  color: { themes: t.themes.map((x) => ({ id: x.id, name: x.name })), tokens: colors },
  type: {
    fonts: [],
    families: { sans: t.type.families.sans, mono: t.type.families.mono },
    groups: [
      { name: 'Display', family: 'sans', styles: sizes.filter((s) => s.name.startsWith('display')).map((s) => style(s, 600)) },
      { name: 'Text', family: 'sans', styles: sizes.filter((s) => !s.name.startsWith('display')).map((s) => style(s, 400)) },
    ],
  },
  spacing: { note: t.spacing.usage, tokens: Object.entries(t.spacing.tokens).map(([k, v]) => ({ name: k, value: v.value, usage: `${v.usage} Tailwind ${k.slice(6)} (p-${k.slice(6)}, gap-${k.slice(6)}).` })) },
  radius: { tokens: Object.entries(t.radius).map(([k, v]) => ({ name: `radius-${k}`, value: v.value, usage: `${v.usage} rounded-${k}` })) },
  shadow: { tokens: Object.entries(t.shadow).map(([k, v]) => ({ name: `shadow-${k}`, value: v, usage: `shadow-${k}` })) },
  width: { tokens: Object.entries(t.width).map(([k, v]) => ({ name: `width-${k}`, value: v, usage: `max-w-${k}` })) },
  blur: { tokens: Object.entries(t.blur).map(([k, v]) => ({ name: `blur-${k}`, value: v, usage: `backdrop-blur-${k}` })) },
};
writeFileSync(join(out, 'tokens.json'), JSON.stringify(pageTokens, null, 2) + '\n');

// ---- README + component folders + asset READMEs -------------------------------------------
cpSync(join(repo, 'artifact/README.md'), join(out, 'README.md'));
cpSync(join(repo, 'artifact/components'), join(out, 'components'), { recursive: true });
if (existsSync(join(repo, 'artifact/assets'))) cpSync(join(repo, 'artifact/assets'), join(out, 'assets'), { recursive: true });

// ---- bundle.js: one classic script assigning window.Tourba, React from window -------------
const names = ['AppShell', 'AppHeader', 'Sidebar', 'Tabs', 'Button', 'ButtonGroup', 'ButtonUtility', 'CloseButton', 'Dropdown', 'Input', 'Textarea', 'Select',
  'VerificationCodeInput', 'Checkbox', 'RadioGroup', 'Toggle', 'Slider', 'Card', 'Stat', 'Table', 'Badge', 'Tag', 'Avatar',
  'FeaturedIcon', 'Tooltip', 'Alert', 'Modal', 'ProgressBar', 'ProgressCircle', 'VideoPlayer', 'Logo'];
const res = await build({
  entryPoints: [join(repo, 'scripts/artifact/entry.ts')], bundle: true, write: false, format: 'iife',
  globalName: '__Tourba', minify: true, target: 'es2019',
  jsx: 'transform', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment',
  alias: { react: join(repo, 'scripts/artifact/react-shim.cjs'), 'react-dom': join(repo, 'scripts/artifact/react-dom-shim.cjs') },
  tsconfigRaw: { compilerOptions: { jsx: 'react', jsxFactory: 'React.createElement', jsxFragmentFactory: 'React.Fragment' } },
});
let js = res.outputFiles[0].text;
const header = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: 'Tourba', components: names.map((name) => ({ name })) })} */\n`;
js = header + js + 'window.Tourba=__Tourba;\n';
if (/<\/script|<!--/i.test(js)) throw new Error('bundle.js contains </script or <!--');
writeFileSync(join(out, 'components/bundle.js'), js);

// ---- bundle.css: Tailwind compiled from the component sources + previews ------------------
execFileSync('npx', ['@tailwindcss/cli', '-i', join(repo, 'scripts/artifact/bundle.css.src'), '-o', join(out, 'components/bundle.css'), '--minify'], { cwd: repo, stdio: 'inherit' });
const css = readFileSync(join(out, 'components/bundle.css'), 'utf8');
if (/<\/style/i.test(css)) throw new Error('bundle.css contains </style');

// ---- index.d.ts: every component's declarations, as documentation -------------------------
const dts = ['import type * as React from \'react\';'];
for (const f of readdirSync(join(repo, 'dist/components')).filter((f) => f.endsWith('.d.ts') && f !== 'logo-svgs.d.ts').sort())
  dts.push(`// ${f.replace('.d.ts', '')}`, readFileSync(join(repo, 'dist/components', f), 'utf8').replace(/^import .*\n/gm, '').trim());
dts.push(`declare global { interface Window { Tourba: { ${names.map((n) => `${n}: typeof ${n}`).join('; ')}; Icons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> } } }`);
writeFileSync(join(out, 'components/index.d.ts'), dts.join('\n\n') + '\n');
console.log(`artifact files in ${out} (${colors.length} colours)`);
