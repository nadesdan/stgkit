import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { SECTIONS, CHAPTERS } from '../data/sections.js';
import { searchSections, sectionFile } from '../js/sections.js';
import { pdfSkip } from './pdfs.js';

test('every section points inside its chapter file', pdfSkip, () => {
  for (const s of SECTIONS) {
    const c = CHAPTERS[s.n.split('.')[0]];
    assert.ok(c && s.pdf >= c.from && s.pdf <= c.to, s.n);
    assert.ok(existsSync(new URL(`../${c.file}`, import.meta.url)), c.file);
  }
});

test('titles are clean headings', () => {
  for (const s of SECTIONS) assert.ok(s.t.length > 1 && !/description$|general measures$/i.test(s.t), `${s.n} ${s.t}`);
});

test('search finds conditions that have no summary', () => {
  assert.ok(searchSections(SECTIONS, 'endocarditis').some((s) => s.n === '3.5'));
  assert.ok(searchSections(SECTIONS, 'atrial flutter').some((s) => s.n === '3.3.1.2'));
  assert.deepEqual(searchSections(SECTIONS, 'zzzz'), []);
  assert.deepEqual(searchSections(SECTIONS, ''), []);
});

test('section page is counted from the start of its chapter', () => {
  const s = SECTIONS.find((x) => x.n === '3.5');
  assert.equal(sectionFile(CHAPTERS, s).page, s.pdf - CHAPTERS['3'].from + 1);
});
