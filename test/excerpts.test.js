import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import { TOPICS } from '../data/topics.js';
import { EXCERPTS } from '../data/excerpts.js';
import { CITATIONS } from '../data/citations.js';
import { pdfSkip } from './pdfs.js';

test('every topic has an excerpt file covering its cited pages', pdfSkip, () => {
  for (const t of TOPICS) {
    const e = EXCERPTS[t.id];
    assert.ok(e, `no excerpt for ${t.id}`);
    assert.ok(existsSync(e.file) && statSync(e.file).size === e.bytes, `bad file ${e.file}`);
    assert.ok(readFileSync(e.file).subarray(0, 5).toString() === '%PDF-', `${e.file} is not a PDF`);
    for (const c of Object.values(CITATIONS[t.id])) assert.ok(e.pages.includes(c.pdfPage), `${t.id} missing cited page ${c.pdfPage}`);
    assert.ok(e.pages.length <= 30, `${t.id} excerpt too long`);
  }
});

test('table page links stay inside their excerpt', async () => {
  const { FIGURES } = await import('../data/figures.js');
  const { EXCERPTS } = await import('../data/excerpts.js');
  for (const [id, f] of Object.entries(FIGURES).filter(([, f]) => f.pages)) {
    assert.equal(f.pages.length, f.rows.length, id);
    for (const p of f.pages) if (p !== null) assert.ok(p >= 1 && p <= EXCERPTS[f.excerpt].pages.length, `${id} p${p}`);
  }
});
