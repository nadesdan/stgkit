// Download the latest Adult Hospital STG/EML PDF + errata from NDoH, extract text, index sections.
// Usage: node tools/fetch-guidelines.mjs [--force]   (needs pdftotext on PATH)
// Output (git-ignored): guidelines/ahl.pdf, guidelines/ahl.txt, guidelines/index.json, guidelines/manifest.json
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'guidelines');
const PAGE = 'https://www.health.gov.za/nhi-edp-stgs-eml/';
mkdirSync(out, { recursive: true });

const html = await (await fetch(PAGE)).text();
const links = [...html.matchAll(/href="([^"]+\.pdf)"/gi)].map((m) => m[1]);
const dated = (u) => (u.match(/uploads\/(\d{4})\/(\d{2})\//) || []).slice(1).join('');
const consolidated = links.filter((u) => /Hospital-Level-Adult-Standard-Treatment-Guidelines/i.test(u)).sort((a, b) => dated(b).localeCompare(dated(a)))[0];
if (!consolidated) throw new Error('Consolidated Adult Hospital PDF link not found on NDoH page');
const errata = [...new Set(links.filter((u) => /Adult-Hospital|AHL|Primary-Healthcare-Adult-Hospital|Primary-Healthcare-and-Adult-Hospital/i.test(u) && /errat/i.test(u)))];

const pdf = resolve(out, 'ahl.pdf');
// pdftotext -layout if installed; otherwise PyMuPDF via tools/pdf-text.py, which gives the same index.
const toText = (from, to) => {
  try { return execFileSync('pdftotext', ['-layout', from, to]); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  for (const py of ['python', 'python3', 'py']) {
    try { return execFileSync(py, ['-I', resolve(root, 'tools/pdf-text.py'), from, to], { stdio: 'inherit' }); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
  throw new Error('Neither pdftotext nor Python was found. guidelines/index.json was not changed.');
};
const manifestPath = resolve(out, 'manifest.json');
const prev = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const txt = resolve(out, 'ahl.txt');
if (prev.url !== consolidated || !existsSync(pdf) || !existsSync(txt) || process.argv.includes('--force')) {
  const res = await fetch(consolidated);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${consolidated}`);
  writeFileSync(pdf, Buffer.from(await res.arrayBuffer()));
  toText(pdf, txt);
}
const text = readFileSync(resolve(out, 'ahl.txt'), 'utf8').split('\f');

// Section index: headings look like "3.3.1.1 ATRIAL FIBRILLATION"; printed page is the "3.30" footer number.
const sections = [];
// printed page per PDF page: footer when present, else previous known page + offset (same chapter)
const footer = (p) => {
  const lines = p.split('\n').map((l) => l.trim()).filter(Boolean).slice(-3);
  const upd = (lines.join(' ').match(/Last updated (.+?)(?:\s{2,}|\s+\d{1,2}\.\d{1,3}\s*$|$)/) || [])[1] || null;
  for (const l of lines.reverse()) {
    const m = l.match(/(?:^|\s)(\d{1,2})\.(\d{1,3})\s*$/);
    if (m && !/%|mg|kg|IU/.test(l.slice(0, 40)) ) return [Number(m[1]), Number(m[2]), upd];
  }
  return null;
};
const chapterOf = (p) => (p.split('\n').find((l) => /CHAPTER \d+/.test(l)) || '').match(/CHAPTER (\d+)/)?.[1] || null;
const printedAt = [], updatedAt = [];
let carry = null;
text.forEach((p, i) => {
  const f = footer(p);
  if (f) { carry = { ch: f[0], pg: f[1], at: i, upd: f[2] || carry?.upd || null }; }
  if (carry && !f && chapterOf(p) && String(carry.ch) !== chapterOf(p)) carry = null;
  const known = f ? carry : carry && carry.at >= i - 6 ? { ...carry, pg: carry.pg + (i - carry.at) } : null;
  printedAt[i] = known ? known.ch + '.' + known.pg : null;
  updatedAt[i] = known?.upd || null;
});
text.forEach((p, i) => {
  if (i < 40) return;
  const lines = p.split('\n');
  const printed = printedAt[i], upd = updatedAt[i];
  for (const l of lines) {
    const m = l.match(/^\s*(\d{1,2}(?:\.\d+)+)\s+([A-Z][A-Za-z0-9 ,'’()\/&\-–:]{2,80}?)\s*$/);
    if (m && m[2] === m[2].toUpperCase()) sections.push({ n: m[1], title: m[2].replace(/\s+/g, ' '), pdfPage: i + 1, page: printed, chapterUpdated: upd });
  }
});
// Appendices V, VI, VII and VIII are not numbered sections; give them keys A5 to A8. They move between editions, so find them by heading.
const appendix = (roman) => text.findIndex((p, i) => i > 700 && new RegExp(`^\\s*APPENDIX ${roman}\\s`).test(p)) + 1;
for (const [n, title, roman] of [['A5', 'ASTHMA MONITORING', 'V'], ['A6', 'DEVICES FOR RESPIRATORY CONDITIONS', 'VI'], ['A7', 'CARDIOVASCULAR RISK ASSESSMENT', 'VII'], ['A8', 'COMPARATIVE DOSE TABLES', 'VIII'], ['A9', 'END OF APPENDICES', '']]) {
  const pdfPage = roman ? appendix(roman) : text.findIndex((p, i) => i > 700 && /GUIDELINES FOR THE MOTIVATION OF A NEW/.test(p)) + 1;
  if (!pdfPage) throw new Error(`Appendix ${roman} not found`);
  const upd = text[pdfPage - 1].match(/(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (20\d\d)/);
  sections.push({ n, title, pdfPage, page: roman && `A${roman}.1`, chapterUpdated: upd ? upd[0] : 'not printed in the guideline' });
}
writeFileSync(resolve(out, 'index.json'), JSON.stringify(sections, null, 1));
writeFileSync(manifestPath, JSON.stringify({ fetchedAt: new Date().toISOString(), source: PAGE, url: consolidated, errata, pdfPages: text.length, sections: sections.length, lastChapterPage: appendix('I') - 1, printedAt, updatedAt }, null, 1));
console.log(`OK ${consolidated}\npages ${text.length}, sections ${sections.length}, errata links ${errata.length}`);
