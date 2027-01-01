// Lists every point that waits for a doctor's decision: node tools/decisions.mjs > docs/DECISIONS.md
// Part 1: the open question shown on each topic page (data/reviews.js). Part 2: the rows of CLINICAL_REVIEW.md
// that are still open. It copies what the register and the topics say; it decides nothing.
import { readFileSync } from 'node:fs';
import { REVIEWS } from '../data/reviews.js';
import { GUIDES, findTopic, guideOf } from '../data/guides.js';

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const SITE = 'https://stgkit.vercel.app/';
const order = { adult: 0, phc: 1, paeds: 2 };

const topics = Object.entries(REVIEWS).filter(([, r]) => r.open).map(([id, r]) => ({ id, t: findTopic(id), open: r.open }))
  .sort((a, b) => order[guideOf(a.t)] - order[guideOf(b.t)] || a.t.title.localeCompare(b.t.title));

const rows = readFileSync('CLINICAL_REVIEW.md', 'utf8').split('\n')
  .filter((l) => /^\| \d+ \|/.test(l))
  .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))
  .filter((c) => /open/i.test(c[6]));
const sev = { High: 0, Medium: 1, Low: 2 };
rows.sort((a, b) => sev[a[1]] - sev[b[1]] || Number(a[0]) - Number(b[0]));

const out = [
  '# Decisions waiting for a doctor',
  '',
  `Made by \`node tools/decisions.mjs\` from \`data/reviews.js\` and \`CLINICAL_REVIEW.md\`. ${topics.length} topic questions and ${rows.length} open register rows. Nothing here is decided: each line says what the printed guideline says and what the app shows now. Write the decision in the last column, and the app and register are then changed to match.`,
  '',
  '## 1. Questions shown on topic pages',
  '',
  'Each appears on its topic as an amber "Waiting for a doctor\'s decision" box.',
  '',
  '| Guide | Topic | What the guideline says | Decision |',
  '|---|---|---|---|',
  ...topics.map(({ id, t, open }) => `| ${GUIDES[guideOf(t)].name} | [${cell(t.title)}](${SITE}#/topic/${id}) | ${cell(open)} | |`),
  '',
  '## 2. Open rows of the clinical review register',
  '',
  'Highest severity first. "Current position" is what the app does now; "Proposed" is what the register suggests, not a decision.',
  '',
  '| Row | Severity | Where | Source page | Current position | Proposed | Status | Decision |',
  '|---|---|---|---|---|---|---|---|',
  ...rows.map((c) => `| ${c.slice(0, 7).map(cell).join(' | ')} | |`),
  '',
];
console.log(out.join('\n'));
