// Link/integrity checker. Exit 1 on errors. --strict also fails on unverified citations. --online HEAD-checks external URLs.
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOPICS, CONTENT_CHECK } from '../data/topics.js';
import { FLOWS } from '../data/flows.js';
import { findTopic } from '../data/guides.js';
import { FIGURES } from '../data/figures.js';
import { CASES } from '../data/cases.js';
import { EDITION, CHAPTERS, ERRATA } from '../data/sources.js';
import { APC_PATHWAYS } from '../apc/data.js';
import { validateFlow, outcomeSteps, walk } from '../js/flow.js';
import { hospitalLink, parseHandover } from '../js/handover.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [], warns = [];
const err = (m) => errors.push(m), warn = (m) => warns.push(m);
const ids = new Set(TOPICS.map((t) => t.id));

if (ids.size !== TOPICS.length) err('duplicate topic ids');
for (const t of TOPICS) {
  for (const [sec, steps] of Object.entries(t.sections))
    for (const st of steps) if (!t.sources[st.src || 'main']) err(`${t.id}/${sec}: unknown src "${st.src}"`);
  for (const f of t.figures || []) if (!FIGURES[f]) err(`${t.id}: missing figure ${f}`);
  if (t.flow && !FLOWS[t.flow]) err(`${t.id}: missing flow ${t.flow}`);
  for (const [k, s] of Object.entries(t.sources)) {
    if (!s.verified) warn(`unverified citation ${t.id}:${k}`);
    else if (!s.page) err(`${t.id}:${k} marked verified but has no page`);
  }
}
for (const t of TOPICS) {
  for (const [k, s] of Object.entries(t.sources)) if (!CHAPTERS[s.chapterNo]) err(`${t.id}:${k}: chapter ${s.chapterNo} not in register`);
  if (!CONTENT_CHECK[t.id]) warn(`wording not yet reconciled with PDF: ${t.id}`);
}
for (const e of ERRATA) for (const id of e.affects) if (!ids.has(id)) err(`erratum ${e.id}: unknown topic ${id}`);
for (const f of Object.values(FLOWS)) {
  // A flow may belong to a topic in any guide.
  if (!findTopic(f.topic)) err(`flow ${f.id}: topic ${f.topic} missing`);
  for (const p of validateFlow(f)) err(`flow ${f.id}: ${p}`);
  const topic = findTopic(f.topic);
  for (const [nid, n] of Object.entries(f.nodes)) if (n.type === 'outcome')
    for (const st of outcomeSteps(n)) if (topic && !topic.sources[st.src || 'main']) err(`flow ${f.id}/${nid}: unknown src ${st.src}`);
}
for (const c of CASES) {
  const f = FLOWS[c.flow];
  if (!f) { err(`case ${c.id}: flow missing`); continue; }
  try { if (walk(f, c.answers).outcomeId !== c.expect) err(`case ${c.id}: expected ${c.expect}`); } catch (e) { err(`case ${c.id}: ${e.message}`); }
}
// APC <-> hospital handover, both ends and the way back
const HOSP = 'http://localhost/index.html';
for (const p of APC_PATHWAYS) for (const s of p.steps) if (s.handover) {
  if (!ids.has(s.handover.topic)) { err(`APC ${p.id}/${s.id}: hospital topic ${s.handover.topic} missing`); continue; }
  const back = `apc/index.html#/p/${p.id}/${s.id}`;
  const link = hospitalLink({ topic: s.handover.topic, backPath: back, label: s.handover.label });
  const q = link.split('?')[1];
  const ho = parseHandover(q, HOSP);
  if (!ho || !ho.back.endsWith(`#/p/${p.id}/${s.id}`)) err(`APC ${p.id}/${s.id}: return link does not round-trip`);
}
// local files referenced from html
for (const page of ['index.html', 'apc/index.html']) {
  const html = readFileSync(resolve(root, page), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) {
    const target = resolve(root, dirname(page), m[1]);
    if (!existsSync(target)) err(`${page}: missing file ${m[1]}`);
  }
}
if (process.argv.includes('--online')) {
  const urls = [EDITION.url, EDITION.page, ...Object.values(CHAPTERS).map((c) => c.url), ...ERRATA.map((e) => e.url)];
  for (const u of urls) {
    try { const r = await fetch(u, { method: 'HEAD', redirect: 'follow' }); if (!r.ok) err(`external ${u}: HTTP ${r.status}`); }
    catch (e) { err(`external ${u}: ${e.message}`); }
  }
}
const strict = process.argv.includes('--strict');
console.log(`topics ${TOPICS.length}, flows ${Object.keys(FLOWS).length}, cases ${CASES.length}, APC pathways ${APC_PATHWAYS.length}`);
console.log(`warnings: ${warns.length} (unverified rows: author-added 'adapted' notes, and any topic not yet reconciled)`);
errors.forEach((e) => console.error('ERROR', e));
if (strict) warns.forEach((w) => console.error('STRICT', w));
process.exit(errors.length || (strict && warns.length) ? 1 : 0);
