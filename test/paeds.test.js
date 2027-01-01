import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PAEDS_TOPICS, PAEDS_EXCERPTS } from '../data/paeds.js';
import { GUIDES, findTopic, guideOf } from '../data/guides.js';
import { search } from '../js/search.js';
import { pdfSkip } from './pdfs.js';

const steps = (t) => Object.values(t.sections).flat();

test('every paediatric step has a source with a page', () => {
  for (const t of PAEDS_TOPICS) {
    assert.ok(t.summary && steps(t).length, t.id);
    for (const s of steps(t)) {
      const src = t.sources[s.src || 'main'];
      assert.ok(src?.pdfPage && src.page && !src.page.includes('?'), `${t.id}: ${s.t}`);
    }
  }
});

test('every paediatric topic has its original pages on disk and a listed specialty', pdfSkip, () => {
  for (const t of PAEDS_TOPICS) {
    assert.ok(existsSync(PAEDS_EXCERPTS[t.id]?.file), t.id);
    assert.ok(GUIDES.paeds.specialties.includes(t.specialty), t.id);
  }
});

test('every paediatric emergency shortcut exists', () => {
  for (const [id] of GUIDES.paeds.emergencies) assert.equal(findTopic(id) && guideOf(findTopic(id)), 'paeds', id);
});

test('search finds a paediatric emergency', () => {
  assert.equal(search(PAEDS_TOPICS, 'anaphylaxis', {})[0].id, 'paed-anaphylaxis');
});
