import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { ALL_TOPICS, GUIDES } from '../data/guides.js';
import { affected, classify, compare } from '../tools/updates.mjs';

const known = JSON.parse(readFileSync(new URL('../tools/known-sources.json', import.meta.url), 'utf8')).files;
const page = (files) => files.map((f) => `<a href="${f}">x</a>`).join('\n');
const W = 'https://www.health.gov.za/wp-content/uploads/2027/02/';
const plant = (name) => compare(page([...known, W + name]), known).added;

test('the register holds every book and chapter file the app uses', () => {
  const used = [...Object.values(GUIDES).map((g) => g.edition.url), ...ALL_TOPICS.flatMap((t) => Object.values(t.sources).map((s) => s.newer))].filter(Boolean);
  for (const u of used) assert.ok(known.includes(u), u);
});

test('nothing is reported when the page has not changed', () => {
  assert.deepEqual(compare(page(known), known), { added: [], removed: [] });
});

test('a planted newer chapter is found, with the topics that cite it', () => {
  const [f] = plant('Adult-Hospital-Chapter-16-Respiratory-Disorders-with-supporting-NEMLC-Report-2025-9-Review-Version-1.4-1-February-2027.pdf');
  assert.equal(f.kind, 'chapter');
  assert.deepEqual([f.guides, f.chapter], [['adult'], 16]);
  const ids = affected(f, ALL_TOPICS);
  assert.ok(ids.includes('acute-wheeze') && ids.includes('copd-exacerbation'));
  assert.ok(!ids.includes('diabetic-ketoacidosis') && !ids.some((id) => /^(phc|paed)-/.test(id)));
});

test('a planted book, erratum, annexure and medicines list are each recognised', () => {
  const book = plant('Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-1-February-2027.pdf')[0];
  assert.equal(book.kind, 'book');
  assert.equal(affected(book, ALL_TOPICS).length, ALL_TOPICS.filter((t) => t.guide === 'phc').length);
  assert.equal(plant('Paediatric-STG-EML-errata-1-February-2027.pdf')[0].kind, 'erratum');
  const annex = plant('Paediatric-Hospital-Annexure-3-Devices-for-Respiratory-Conditions-Version-1.3-1-February-2027.pdf')[0];
  assert.equal(annex.kind, 'annexure');
  assert.ok(affected(annex, ALL_TOPICS).length > 0);
  assert.equal(plant('Essential-Medicines-List_V4.0_1-February-2027_Final.xlsx')[0].kind, 'medicines list');
});

test('drafts, slides and reviews are still listed, but not as guideline changes', () => {
  for (const n of ['Adult-Hospital-Chapter-8_Endocrine_4C_Feb2027.docx', 'Primary-Healthcare-Chapter-5-Skin-Implementation-Slides-1-February-2027.pdf', 'Some-Medicine_PHC-15-January-2027.pdf']) {
    const added = plant(n);
    assert.equal(added.length, 1);
    assert.equal(added[0].kind, 'other', n);
  }
  assert.equal(classify(`${W}Primary-Healthcare-Chapter-5-Skin-Conditions-with-supporting-NEMLC-report-1-February-2027.pdf`).kind, 'chapter');
});

test('a removed file is reported, and a page that did not load is an error, not good news', () => {
  assert.deepEqual(compare(page(known.slice(1)), known).removed, [known[0]]);
  assert.throws(() => compare('<html>Service unavailable</html>', known), /Check it by hand/);
});

test('the command reports a planted file and leaves the content and register alone', () => {
  const dir = mkdtempSync(join(tmpdir(), 'stg-'));
  try {
    const f = join(dir, 'page.html');
    writeFileSync(f, page([...known, `${W}Adult-Hospital-Chapter-27-Tuberculosis-with-supporting-NEMLC-Report-Version-1.3-1-February-2027.pdf`]));
    const files = ['../tools/known-sources.json', '../data/topics-resp.js', '../data/sources.js', '../data/reviews.js'].map((p) => new URL(p, import.meta.url));
    const before = files.map((p) => readFileSync(p, 'utf8'));
    const run = spawnSync(process.execPath, ['tools/check-updates.mjs', '--page', f], { cwd: new URL('..', import.meta.url), encoding: 'utf8' });
    assert.equal(run.status, 2, run.stderr);
    assert.match(run.stdout, /NEW chapter, chapter 27 \(Adult hospital\)/);
    assert.match(run.stdout, /tuberculosis-resistant/);
    assert.deepEqual(files.map((p) => readFileSync(p, 'utf8')), before);
  } finally { rmSync(dir, { recursive: true }); }
});
