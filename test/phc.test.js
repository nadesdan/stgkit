import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PHC_TOPICS, PHC_EXCERPTS } from '../data/phc.js';
import { ALL_TOPICS, GUIDES, findTopic, linkedTopics, guideOf } from '../data/guides.js';
import { search } from '../js/search.js';
import { pdfSkip } from './pdfs.js';

const steps = (t) => Object.values(t.sections).flat();

test('every id is unique across the guides', () => {
  assert.equal(new Set(ALL_TOPICS.map((t) => t.id)).size, ALL_TOPICS.length);
});

test('every primary care step has a source with a page', () => {
  for (const t of PHC_TOPICS) {
    assert.ok(t.summary && steps(t).length, t.id);
    for (const s of steps(t)) {
      const src = t.sources[s.src || 'main'];
      assert.ok(src?.pdfPage && src.page && !src.page.includes('?'), `${t.id}: ${s.t}`);
    }
  }
});

test('every primary care topic has its original pages on disk', pdfSkip, () => {
  for (const t of PHC_TOPICS) assert.ok(existsSync(PHC_EXCERPTS[t.id]?.file), t.id);
});

test('links point at topics that exist, and work both ways', () => {
  for (const t of ALL_TOPICS) {
    for (const id of t.links || []) {
      const other = findTopic(id);
      assert.ok(other, `${t.id} links to ${id}`);
      assert.ok(linkedTopics(other).includes(t), `${id} does not link back to ${t.id}`);
    }
  }
});

test('search finds a primary care emergency', () => {
  assert.equal(search(PHC_TOPICS, 'anaphylaxis', {})[0].id, 'phc-anaphylaxis');
});

test('every primary care topic is in a listed specialty', () => {
  for (const t of PHC_TOPICS) assert.ok(GUIDES.phc.specialties.includes(t.specialty), t.id);
});

test('emergency shortcuts that exist point into their own guide', () => {
  for (const [g, guide] of Object.entries(GUIDES)) for (const [id] of guide.emergencies) if (findTopic(id)) assert.equal(guideOf(findTopic(id)), g, id);
});

test('the number check ran over the current sources', () => {
  assert.ok(readFileSync('data/phc.js', 'utf8').startsWith('// GENERATED'));
});
