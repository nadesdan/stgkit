// ICD-10 codes and guideline section numbers in the search box.
import test from 'node:test';
import assert from 'node:assert/strict';
import { topicsIn } from '../data/guides.js';
import { SECTIONS } from '../data/sections.js';
import { ICD } from '../data/icd.js';
import { readCode, lookupCode, coveredBy } from '../js/lookup.js';

const GUIDES = ['adult', 'phc', 'paeds'];
const find = (g, q) => lookupCode(q, { topics: topicsIn(g), codes: ICD[g], sections: g === 'adult' ? SECTIONS : [] });
const ids = (g, q) => find(g, q)?.topics.map((x) => x.t.id) ?? null;

test('codes and section numbers are told apart from words and doses', () => {
  assert.deepEqual(readCode('8.6.2'), { kind: 'section', code: '8.6.2' });
  assert.deepEqual(readCode(' Section 12.4. '), { kind: 'section', code: '12.4' });
  assert.deepEqual(readCode('e875'), { kind: 'icd', code: 'E87.5' });
  assert.deepEqual(readCode('J18'), { kind: 'icd', code: 'J18' });
  for (const q of ['DKA', '12', '2.5 mg', 'T4', 'HbA1c', 'G6PD', '3TC', 'COVID-19', 'E87.55', '']) assert.equal(readCode(q), null, q);
  for (const g of GUIDES) assert.equal(find(g, 'B12'), null, 'vitamin B12 is not a code any book prints');
});

test('a section number finds its own topic first, and only that section', () => {
  assert.deepEqual(ids('adult', '8.6.2'), ['diabetic-ketoacidosis']);
  assert.deepEqual(ids('adult', '7.2.1'), ['hyperkalaemia']);
  assert.equal(ids('adult', '3.2')[0], 'chest-pain-acs');
  assert.deepEqual(ids('adult', '99.1'), []);
  // Paediatric 7.9 Hyperkalaemia only says "see section 6.4", which is what the topic cites.
  assert.deepEqual(ids('paeds', '7.9'), ['paed-hyperkalaemia']);
  for (const g of GUIDES) for (const t of topicsIn(g)) {
    const n = (t.sources.main.section.match(/^\d+(?:\.\d+)+/) || [])[0];
    if (n) assert.ok(find(g, n).topics.some((x) => x.t === t && x.order === 0), `${g} ${n} ${t.id}`);
  }
  assert.ok(find('adult', '12.4').sections.every((s) => /^12\.4(\.|$)/.test(s.n)));
});

test('ICD-10 codes find the topic for the section that prints them', () => {
  const cases = [
    ['E87.5', 'hyperkalaemia', null, 'paed-hyperkalaemia'], ['T30', 'burns', 'phc-burns', 'paed-burns'],
    ['J18.9', 'community-acquired-pneumonia', 'phc-pneumonia-adult', 'paed-pneumonia'], ['E10.1', 'diabetic-ketoacidosis', 'phc-dka', 'paed-dka'],
    ['I10', 'hypertension', 'phc-hypertension', 'paed-hypertension'],
  ];
  for (const [code, ...want] of cases) GUIDES.forEach((g, i) => (want[i] ? assert.ok(ids(g, code).includes(want[i]), `${g} ${code}`) : assert.equal(ids(g, code), null)));
  assert.deepEqual(find('paeds', 'B26').bare, [{ n: '8.14', t: 'Mumps' }]);
});

test('every stored code is a whole ICD-10 code under a numbered section', () => {
  for (const g of GUIDES) for (const [n, [title, codes]] of Object.entries(ICD[g])) {
    assert.match(n, /^[1-9]\d?(\.\d+)+$/); assert.ok(title, `${g} ${n}`);
    for (const c of codes.split(' ')) assert.match(c, /^[A-Z]\d\d(\.\d)?$/, `${g} ${n}`);
  }
  // Three checked against the text of the page itself.
  assert.equal(ICD.adult['7.2.1'][1], 'E87.5');
  assert.equal(ICD.adult['3.2.2'][1], 'I21.4 I21.9 I20.0');
  assert.equal(ICD.paeds['7.9'][1], 'E87.5');
});

test('a section that a topic covers is never listed as having no summary', () => {
  const adult = topicsIn('adult');
  const bare = SECTIONS.filter((s) => !coveredBy(adult, s).length);
  const cited = new Set(adult.flatMap((t) => Object.values(t.sources).map((s) => (String(s.section || '').match(/^\d+(\.\d+)+/) || [])[0])));
  assert.deepEqual(bare.filter((s) => cited.has(s.n)), []);
  for (const n of ['8.6.2', '7.2.1', '20.16', '3.2', '16.1', '21.1.2.1']) assert.ok(!bare.some((s) => s.n === n), n);
  // One that really has no topic stays in the list.
  assert.ok(bare.some((s) => s.n === '20.21'));
});
