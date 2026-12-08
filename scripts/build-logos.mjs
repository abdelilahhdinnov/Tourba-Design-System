// Turns assets/logos/*.svg into src/components/logo-svgs.ts so the Logo component can inline them
// (inline SVG works in every bundler, keeps the lockup text on currentColor, and needs no asset config).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const dir = new URL('assets/logos/', root);
const entries = readdirSync(dir).filter((f) => f.endsWith('.svg')).sort().map((f) => {
  const key = f.replace(/^tourba-/, '').replace(/\.svg$/, '');
  const svg = readFileSync(new URL(f, dir), 'utf8')
    .replace(/<svg([^>]*?)\swidth="[^"]*"\sheight="[^"]*"/, '<svg$1')
    .replace(/\sid="[^"]*"(?=[^>]*>)/g, (m) => (/(clip|mask|filter|paint)\d/.test(m) ? m : ''))
    // Ids must be unique per logo: two logos inlined on one page would otherwise share clip paths.
    .replace(/\bid="([^"]+)"/g, `id="tb-${key}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#tb-${key}-$1)`)
    .replace(/\n+/g, '')
    .trim();
  return [key, svg];
});
const body = entries.map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n');
writeFileSync(
  new URL('src/components/logo-svgs.ts', root),
  `// Generated from assets/logos by scripts/build-logos.mjs. Do not edit by hand.\nexport const logoSvgs = {\n${body}\n} as const;\n`,
);
console.log(`logo-svgs.ts written (${entries.map(([k]) => k).join(', ')})`);
