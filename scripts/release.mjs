#!/usr/bin/env node
// Cut a release: npm run release -- patch | minor | major
// Moves the "Unreleased" changelog entries under the new version, bumps
// package.json, builds, commits, tags vX.Y.Z and pushes main with the tag.
import { execSync } from 'node:child_process';
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';

const sh = (cmd, opts = {}) => execSync(cmd, { encoding: 'utf8', stdio: opts.quiet ? 'pipe' : 'inherit', ...opts });
const out = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim();
const die = (msg) => { console.error(`\n✖ ${msg}\n`); process.exit(1); };

const bump = process.argv[2];
const dryRun = process.argv.includes('--dry-run');
if (!['patch', 'minor', 'major'].includes(bump)) die('Usage: npm run release -- patch | minor | major [--dry-run]');

if (out('git rev-parse --abbrev-ref HEAD') !== 'main') die('Release from the main branch.');
if (out('git status --porcelain')) die('Commit or stash your changes first (the working tree must be clean).');
sh('git fetch --tags --quiet origin');
if (out('git rev-list --count HEAD..origin/main') !== '0') die('origin/main has commits you do not have. Run git pull first.');

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const [ma, mi, pa] = pkg.version.split('.').map(Number);
const next = bump === 'major' ? `${ma + 1}.0.0` : bump === 'minor' ? `${ma}.${mi + 1}.0` : `${ma}.${mi}.${pa + 1}`;
if (out(`git tag -l v${next}`)) die(`Tag v${next} already exists.`);

const log = readFileSync('CHANGELOG.md', 'utf8');
const m = log.match(/## Unreleased\n([\s\S]*?)(?=\n## \d)/);
const notes = m ? m[1].trim() : '';
if (!notes) die('CHANGELOG.md has nothing under "## Unreleased". Describe the changes there first.');
if (bump === 'major' && !/must|rename|remov|replace/i.test(notes)) {
  console.warn('⚠ Major release: make sure the notes tell apps exactly what to change.');
}

const date = new Date().toISOString().slice(0, 10);
console.log(`\nReleasing v${next} (was v${pkg.version}):\n\n${notes}\n`);
if (dryRun) { console.log('(dry run: nothing changed)'); process.exit(0); }

writeFileSync('CHANGELOG.md', log.replace(/## Unreleased\n[\s\S]*?(?=\n## \d)/, `## Unreleased\n\n## ${next} (${date})\n\n${notes}\n`));
pkg.version = next;
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
const lockPath = 'package-lock.json';
try {
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
  lock.version = next;
  if (lock.packages?.['']) lock.packages[''].version = next;
  writeFileSync(lockPath, JSON.stringify(lock, null, 2) + '\n');
} catch { /* no lockfile */ }

// Keep install examples pointing at the newest release.
for (const f of ['README.md', 'skills/tourba-ui/SKILL.md']) {
  writeFileSync(f, readFileSync(f, 'utf8').replace(/Tourba-Design-System#v\d+\.\d+\.\d+/g, `Tourba-Design-System#v${next}`));
}

sh('npm run build', { quiet: true });
sh('git add -A');
sh(`git commit -q -m "Release v${next}"`);
// Pass the notes through a file: backticks in them would otherwise run in the shell.
const tagMsg = '.release-tag-msg';
writeFileSync(tagMsg, `v${next}\n\n${notes}\n`);
try { sh(`git tag -a v${next} --cleanup=verbatim -F ${tagMsg}`); } finally { unlinkSync(tagMsg); }
sh(`git push -q origin main v${next}`);

console.log(`\n✔ Released v${next} and pushed the tag.

Next:
  • Projects upgrade with:  npx tourba-ds upgrade
  • If components or docs changed, republish the claude.ai Design System page
    (node scripts/build-artifact.mjs <dir>, then publish <dir>/project/).
`);
