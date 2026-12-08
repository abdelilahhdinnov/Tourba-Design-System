#!/usr/bin/env node
// tourba-ds: keep an app on the right version of the Tourba design system.
//   npx tourba-ds version             installed version, and the latest release
//   npx tourba-ds upgrade             latest release within the same major version
//   npx tourba-ds upgrade 0.3.1       a specific version (also for going back)
//   npx tourba-ds upgrade --major     allow a major (breaking) upgrade
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, cpSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const REPO = 'abdelilahhdinnov/tourba-design-system';
const PKG = '@tourba/design-system';
// TOURBA_DS_SOURCE overrides the git URL (for testing against a local clone).
const SOURCE = process.env.TOURBA_DS_SOURCE;
const URLS = SOURCE ? [SOURCE] : [`https://github.com/${REPO}.git`, `git@github.com:${REPO}.git`];

const args = process.argv.slice(2);
const cmd = args[0] ?? 'help';
const flag = (f) => args.includes(f);
const positional = args.slice(1).find((a) => !a.startsWith('-'));
const cwd = process.cwd();

const c = process.stdout.isTTY ? { b: (s) => `\x1b[1m${s}\x1b[0m`, dim: (s) => `\x1b[2m${s}\x1b[0m`, g: (s) => `\x1b[32m${s}\x1b[0m`, y: (s) => `\x1b[33m${s}\x1b[0m`, r: (s) => `\x1b[31m${s}\x1b[0m` } : { b: String, dim: String, g: String, y: String, r: String };
const die = (msg) => { console.error(c.r(`✖ ${msg}`)); process.exit(1); };

const parse = (v) => v.replace(/^v/, '').split('.').map(Number);
const cmp = (a, b) => { const x = parse(a), y = parse(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
const isVer = (v) => /^v?\d+\.\d+\.\d+$/.test(v);

function installed() {
  const p = join(cwd, 'node_modules', PKG, 'package.json');
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')).version : null;
}

function releases() {
  for (const url of URLS) {
    try {
      const out = execSync(`git ls-remote --tags --refs ${url}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      return out.split('\n').map((l) => l.split('refs/tags/')[1]).filter((t) => t && isVer(t)).map((t) => t.replace(/^v/, '')).sort(cmp);
    } catch { /* try the next URL */ }
  }
  die(`Couldn't reach github.com/${REPO}. Check you're online and signed in to GitHub (gh auth status).`);
}

function packageManager() {
  if (existsSync(join(cwd, 'pnpm-lock.yaml'))) return (spec) => `pnpm add ${spec}`;
  if (existsSync(join(cwd, 'yarn.lock'))) return (spec) => `yarn add ${spec}`;
  return (spec) => `npm install ${spec}`;
}

function notesBetween(from, to) {
  const p = join(cwd, 'node_modules', PKG, 'CHANGELOG.md');
  if (!existsSync(p)) return '';
  const sections = readFileSync(p, 'utf8').split(/\n(?=## \d)/).slice(1);
  return sections.filter((s) => { const v = s.match(/^## (\d+\.\d+\.\d+)/)?.[1]; return v && (!from || cmp(v, from) > 0) && cmp(v, to) <= 0; }).join('\n').trim();
}

function refreshSkill() {
  const src = join(cwd, 'node_modules', PKG, 'skills', 'tourba-ui');
  if (!existsSync(src)) return;
  const targets = [join(homedir(), '.claude', 'skills', 'tourba-ui'), join(cwd, '.claude', 'skills', 'tourba-ui')];
  for (const dest of targets.filter((d) => existsSync(d))) {
    const same = existsSync(join(dest, 'SKILL.md')) && readFileSync(join(dest, 'SKILL.md'), 'utf8') === readFileSync(join(src, 'SKILL.md'), 'utf8');
    if (same) continue;
    rmSync(dest, { recursive: true, force: true });
    cpSync(src, dest, { recursive: true });
    console.log(c.g('✔'), `Updated the Claude skill in ${dest.replace(homedir(), '~')}`);
  }
}

if (cmd === 'version' || cmd === 'check') {
  const cur = installed();
  const all = releases();
  const latest = all.at(-1);
  if (!latest) die('No releases published yet.');
  console.log(`Installed: ${cur ? c.b('v' + cur) : c.y('not installed')}`);
  console.log(`Latest:    ${c.b('v' + latest)}`);
  if (cur && cmp(latest, cur) > 0) {
    const newer = all.filter((v) => cmp(v, cur) > 0);
    const breaking = newer.some((v) => parse(v)[0] > parse(cur)[0]);
    console.log(`\n${newer.length} newer release(s): ${newer.map((v) => 'v' + v).join(', ')}`);
    console.log(breaking ? c.y('Includes a major version: read the changelog, then run npx tourba-ds upgrade --major') : 'Run: npx tourba-ds upgrade');
  } else if (cur) console.log(c.g('\nUp to date.'));
  process.exit(0);
}

if (cmd === 'upgrade') {
  const cur = installed();
  const all = releases();
  if (!all.length) die('No releases found.');
  let target;
  if (positional) {
    target = positional.replace(/^v/, '');
    if (!all.includes(target)) die(`v${target} doesn't exist. Releases: ${all.map((v) => 'v' + v).join(', ')}`);
  } else {
    const sameMajor = cur ? all.filter((v) => parse(v)[0] === parse(cur)[0]) : all;
    target = (flag('--major') || !cur ? all : sameMajor).at(-1) ?? all.at(-1);
    const newestOverall = all.at(-1);
    if (!flag('--major') && cur && cmp(newestOverall, target) > 0) {
      console.log(c.y(`Note: v${newestOverall} is a major release with breaking changes. Read`));
      console.log(c.y(`https://github.com/${REPO}/blob/main/CHANGELOG.md then run: npx tourba-ds upgrade --major\n`));
    }
  }
  if (cur && cmp(target, cur) === 0 && !flag('--force')) {
    console.log(c.g(`Already on v${cur}.`));
    refreshSkill();
    process.exit(0);
  }
  if (cur && parse(target)[0] > parse(cur)[0] && !flag('--major') && !positional) die('Major upgrade: pass --major.');

  const spec = SOURCE ? `git+${SOURCE}#v${target}` : `github:${REPO}#v${target}`;
  const run = packageManager()(spec);
  console.log(`${cur ? `v${cur} → ` : ''}${c.b('v' + target)}\n${c.dim('$ ' + run)}`);
  try { execSync(run, { stdio: 'inherit', cwd }); } catch { die('Install failed. Nothing was changed in package.json.'); }

  const notes = notesBetween(cur, target);
  if (notes) console.log(`\n${c.b("What's new")}\n\n${notes}\n`);
  refreshSkill();
  console.log(c.g(`✔ ${PKG} is now v${target}.`), cur && cmp(target, cur) < 0 ? '(downgraded)' : '');
  console.log(c.dim('Run your app and check the screens you use most. To go back: npx tourba-ds upgrade ' + (cur ?? '<version>')));
  process.exit(0);
}

console.log(`tourba-ds: manage the Tourba design system version in this app

  npx tourba-ds version            installed version and latest release
  npx tourba-ds upgrade            upgrade to the latest release (same major)
  npx tourba-ds upgrade 0.3.1      install a specific version (also to roll back)
  npx tourba-ds upgrade --major    allow a breaking (major) upgrade

Upgrading also refreshes the tourba-ui Claude skill in ~/.claude/skills and .claude/skills if present.`);
