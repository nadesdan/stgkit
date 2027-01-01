// Computes the PDF page range of each cited section (to its next non-child section, capped at 20 pages as a safety limit)
// and writes guidelines/excerpt-ranges.json. tools/build-excerpts.py then cuts the pages.
import { readFileSync, writeFileSync } from 'node:fs';
import { CITATIONS } from '../data/citations.js';
const idx = JSON.parse(readFileSync('guidelines/index.json', 'utf8'));
const lastPage = JSON.parse(readFileSync('guidelines/manifest.json', 'utf8')).lastChapterPage;
const MAX = 20;
const out = {};
for (const [topic, srcs] of Object.entries(CITATIONS)) {
  out[topic] = {};
  for (const [key, c] of Object.entries(srcs)) {
    const i = idx.findIndex((x) => x.n === c.n);
    const next = idx.slice(i + 1).find((x) => !x.n.startsWith(c.n + '.'));
    let end = next ? next.pdfPage : c.pdfPage;
    if (!next || next.n.startsWith('A')) end = lastPage;
    end = Math.max(c.pdfPage, Math.min(end, c.pdfPage + MAX - 1));
    out[topic][key] = { n: c.n, from: c.pdfPage, to: end };
  }
}
// Figures printed before their section heading.
out['cardiac-arrest'].algorithm = { n: '20.1', from: 663, to: 664 };
out['poisoning-approach'].main = { n: '19', from: 621, to: 626 };
out['opioid-withdrawal'].main = { n: '15.8.2', from: 539, to: 541 };
out['surgical-prophylaxis'].main = { n: '11', from: 401, to: 405 };
out['otitis-media'].main = { n: '17.4', from: 588, to: 589 };
out['paracetamol-overdose'].self = { n: '19', from: 625, to: 625 };
const missing = ['A5', 'A6', 'A7', 'A8', 'A9'].filter((n) => !idx.some((x) => x.n === n));
if (missing.length) {
  console.error(`guidelines/index.json has no entry for ${missing.join(', ')}: it was made by an older fetch-guidelines.mjs, or its last run failed.`);
  console.error('Run node tools/fetch-guidelines.mjs and check that it ends with a line starting OK; then run this again.');
  process.exit(1);
}
const appx = (n) => idx.find((x) => x.n === n).pdfPage;
for (const [topic, n, next] of [['peak-flow-asthma-monitoring', 'A5', 'A6'], ['inhaler-spacer-devices', 'A6', 'A7'], ['cv-risk-assessment-tools', 'A7', 'A8'], ['statin-ics-comparative-doses', 'A8', 'A9']]) out[topic].main = { n, from: appx(n), to: appx(next) - 1 };
const { newerRanges } = await import('./newer-chapters.mjs');
newerRanges(out, CITATIONS);
writeFileSync('guidelines/excerpt-ranges.json', JSON.stringify(out, null, 1));
console.log(Object.values(out).flatMap((o) => Object.values(o)).map((r) => r.to - r.from + 1).reduce((a, b) => a + b, 0), 'pages before de-duplication');
