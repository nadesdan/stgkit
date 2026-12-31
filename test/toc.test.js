import test from 'node:test';
import assert from 'node:assert/strict';
import { bookOrder, byLetter, compareSections } from '../js/toc.js';
import { GUIDES, isEmergency, topicsIn } from '../data/guides.js';

test('section numbers sort as numbers, not text', () => {
  assert.ok(compareSections('2.9 X', '2.10 Y') < 0);
  assert.ok(compareSections('3.3 X', '3.3.1 Y') < 0);
});

test('book order keeps every topic once under a named chapter, in chapter order', () => {
  for (const g of ['adult', 'phc', 'paeds']) {
    const chapters = bookOrder(topicsIn(g));
    const ids = chapters.flatMap((c) => c.topics.map((x) => x.topic.id));
    assert.equal(ids.length, topicsIn(g).length);
    assert.equal(new Set(ids).size, ids.length);
    for (const c of chapters) assert.match(c.title, /^(\d+\. \S|Appendices$)/);
    const nos = chapters.map((c) => parseInt(c.title, 10)).filter(Number.isFinite);
    assert.deepEqual(nos, [...nos].sort((a, b) => a - b));
  }
});

test('A to Z keeps every topic once, under its first letter, in alphabetical order', () => {
  for (const g of ['adult', 'phc', 'paeds']) {
    const groups = byLetter(topicsIn(g));
    const titles = groups.flatMap((x) => x.topics.map((t) => t.title));
    assert.equal(new Set(groups.flatMap((x) => x.topics.map((t) => t.id))).size, topicsIn(g).length);
    assert.equal(titles.length, topicsIn(g).length);
    const letters = groups.map((x) => x.letter).filter((l) => l !== '#');
    assert.deepEqual(letters, [...new Set(letters)].sort());
    for (const x of groups) if (x.letter !== '#') for (const t of x.topics) assert.equal(t.title.trim()[0].toUpperCase(), x.letter);
  }
});

test('A to Z sorts by the name shown, with digits and signs last', () => {
  const groups = byLetter([{ id: 1, title: 'beta' }, { id: 2, title: '5-HT' }, { id: 3, title: 'Zinc' }, { id: 4, title: 'Alpha' }], (t) => (t.id === 3 ? 'Bat' : t.title));
  assert.deepEqual(groups.map((g) => [g.letter, g.topics.map((t) => t.id)]), [['A', [4]], ['B', [3, 1]], ['#', [2]]]);
});

test('every topic has a heading in the specialty list', () => {
  for (const g of ['adult', 'phc', 'paeds']) {
    for (const t of topicsIn(g)) assert.ok(GUIDES[g].specialties.includes(t.specialty) && (t.specialty !== 'Emergency' || isEmergency(t)), t.id);
  }
});
