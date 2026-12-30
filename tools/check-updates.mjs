// Reports guideline files on the NDoH page that the app has not seen, and the topics that cite what they may replace.
//   node tools/check-updates.mjs            report only (exit 0 nothing new, 2 something to look at, 1 could not check)
//   node tools/check-updates.mjs --accept   after a person has dealt with the report: record the page as it is now
//   node tools/check-updates.mjs --page f   read a saved page instead of the live one
// It never edits topics, doses or sources. See "Always use the latest guidelines" in README.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { ALL_TOPICS, GUIDES } from '../data/guides.js';
import { EDITION } from '../data/sources.js';
import { compare, pageFiles, affected } from './updates.mjs';

const REGISTER = new URL('./known-sources.json', import.meta.url);
const register = JSON.parse(readFileSync(REGISTER, 'utf8'));
const at = process.argv.indexOf('--page');
const accept = process.argv.includes('--accept');

// The files the app is built from. NDoH sometimes replaces a file under the same address, so their size is watched too.
const used = [...new Set([...Object.values(GUIDES).map((g) => g.edition.url), ...ALL_TOPICS.flatMap((t) => Object.values(t.sources).map((s) => s.newer))].filter(Boolean))];

try {
  let html;
  if (at > 0) html = readFileSync(process.argv[at + 1], 'utf8');
  else {
    const res = await fetch(EDITION.page);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${EDITION.page}`);
    html = await res.text();
  }
  const { added, removed } = compare(html, register.files);
  const sizes = {}, changed = [], unchecked = [];
  if (at < 0) await Promise.all(used.map(async (u) => {
    const n = await fetch(u, { method: 'HEAD' }).then((r) => (r.ok ? Number(r.headers.get('content-length')) : 0)).catch(() => 0);
    if (!n) unchecked.push(u);
    else { sizes[u] = n; if (register.sizes[u] && register.sizes[u] !== n) changed.push(u); }
  }));

  const main = added.filter((f) => f.kind !== 'other');
  console.log(`Register: ${register.files.length} files, read ${register.read}.`);
  for (const f of main) {
    const ids = affected(f, ALL_TOPICS);
    console.log(`\nNEW ${f.kind}${f.chapter ? `, chapter ${f.chapter}` : ''} (${f.guides.map((g) => GUIDES[g].name).join(', ') || 'guide not named'})\n  ${f.url}`);
    console.log(ids.length ? `  ${ids.length} topics cite this: ${ids.slice(0, 40).join(', ')}${ids.length > 40 ? ', …' : ''}` : '  No topic matched by chapter: check by hand.');
  }
  for (const u of changed) console.log(`\nCHANGED under the same address\n  ${u}`);
  const other = added.length - main.length;
  if (other) console.log(`\n${other} other new files (evidence reviews, slides, notices):\n${added.filter((f) => f.kind === 'other').map((f) => `  ${f.url}`).join('\n')}`);
  if (removed.length) console.log(`\n${removed.length} files no longer listed:\n${removed.map((u) => `  ${u}`).join('\n')}`);
  if (unchecked.length) console.log(`\nCould not check the size of:\n${unchecked.map((u) => `  ${u}`).join('\n')}`);
  if (!added.length && !changed.length && !removed.length) console.log(unchecked.length ? '\nNo new files, but the check is incomplete.' : '\nNothing new.');

  if (accept) {
    writeFileSync(REGISTER, `${JSON.stringify({ page: EDITION.page, read: new Date().toISOString().slice(0, 10), sizes: { ...register.sizes, ...sizes }, files: pageFiles(html) }, null, 1)}\n`);
    console.log('\nRegister updated. No content was changed.');
  } else process.exitCode = added.length || changed.length || removed.length ? 2 : unchecked.length ? 1 : 0;
} catch (e) {
  console.error(`Could not check: ${e.message}`);
  process.exitCode = 1;
}
