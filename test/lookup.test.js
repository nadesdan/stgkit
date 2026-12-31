// The one search box: exact names first, safe spelling correction, and the queries named in the Phase 2 brief.
import test from 'node:test';
import assert from 'node:assert/strict';
import { topicsIn } from '../data/guides.js';
import { EML } from '../data/eml.js';
import { buildIndex } from '../js/eml.js';
import { calcs } from '../js/calc.js';
import { kidCalcs } from '../js/kid-calc.js';
import { norm } from '../js/search.js';
import { lookup, vocabulary, correctWord, distance } from '../js/lookup.js';
import { MEDICINE_NAMES, BRAND_NAMES, TOOL_NAMES } from '../data/synonyms.js';
import { TOOL_TABLES } from '../data/tool-tables.js';
import { FIGURES } from '../data/figures.js';

const GUIDES = ['adult', 'phc', 'paeds'];
const meds = buildIndex(EML).meds;
const tools = Object.entries({ ...calcs, ...kidCalcs }).map(([k, c]) => ({ key: `c:${k}`, title: c.title }));
const vocab = vocabulary(GUIDES.flatMap(topicsIn), meds, tools);
const find = (g, q) => lookup(q, { topics: topicsIn(g), meds, tools, vocab });
const firstOf = (r) => { const k = r.order.find((x) => r[x].length); return k && [k, k === 'medicines' ? r.medicines[0].m.name : r[k][0].title]; };

test('every medicine name, typed in full, puts that medicine first', () => {
  const wrong = [];
  for (const m of meds) {
    const r = find('adult', m.name);
    const [kind, name] = firstOf(r) || [];
    // Spellings that differ only in case, accents or brackets are the same name.
    if (kind !== 'medicines' || norm(name.replace(/\(.*?\)/g, '')) !== norm(m.name.replace(/\(.*?\)/g, ''))) wrong.push(`${m.name} -> ${kind}: ${name}`);
  }
  assert.deepEqual(wrong, []);
});

test('every topic title, typed in full, puts that topic first', () => {
  const wrong = [];
  for (const g of GUIDES) for (const t of topicsIn(g)) {
    const [kind, name] = firstOf(find(g, t.title)) || [];
    if (kind !== 'topics' || norm(name) !== norm(t.title)) wrong.push(`${g}: ${t.title} -> ${kind}: ${name}`);
  }
  assert.deepEqual(wrong, []);
});

test('every synonym leads to a medicine that is on the list', () => {
  const listed = new Set(meds.map((m) => m.name));
  const seen = new Map();
  for (const [name, others] of [...Object.entries(MEDICINE_NAMES), ...Object.entries(BRAND_NAMES)]) {
    assert.ok(listed.has(name), `${name} is not in the EML spreadsheet`);
    for (const o of others) {
      assert.ok(!seen.has(norm(o)), `${o} is given for both ${seen.get(norm(o))} and ${name}`);
      seen.set(norm(o), name);
      assert.deepEqual(firstOf(find('adult', o)), ['medicines', name], o);
    }
  }
  const keys = new Set([...Object.keys({ ...calcs, ...kidCalcs, ...TOOL_TABLES, ...FIGURES })]);
  for (const k of Object.keys(TOOL_NAMES)) assert.ok(keys.has(k), k);
});

test('hypo and hyper are never swapped, however the word is misspelt', () => {
  const words = vocab.names.map(([w]) => w).filter((w) => /^hyp(o|er)/.test(w) && w.length > 7);
  assert.ok(words.length > 10);
  const bad = [];
  for (const w of words) for (let i = 0; i < w.length; i++) {
    const slips = [w.slice(0, i) + w.slice(i + 1), w.slice(0, i) + w[i] + w.slice(i), ...[...'aeiourtnlps'].map((c) => w.slice(0, i) + c + w.slice(i + 1)), i ? w.slice(0, i - 1) + w[i] + w[i - 1] + w.slice(i + 1) : w];
    for (const s of slips) {
      if (vocab.set.has(s)) continue; // a real word in its own right
      const { to } = correctWord(s, vocab);
      if (to && /^hyper/.test(to) !== /^hyper/.test(w) && /^hyp(o|er)/.test(to)) bad.push(`${s} (from ${w}) -> ${to}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('a misspelt medicine is never turned into a different one', () => {
  const words = vocab.names.filter(([, k]) => k === 'medicine').map(([w]) => w);
  const bad = [];
  for (const w of words) for (let i = 0; i < w.length; i++) {
    for (const s of [w.slice(0, i) + w.slice(i + 1), w.slice(0, i) + w[i] + w.slice(i), i ? w.slice(0, i - 1) + w[i] + w[i - 1] + w.slice(i + 1) : w]) {
      if (vocab.set.has(s)) continue;
      const { to } = correctWord(s, vocab);
      if (to && to !== w && `${to}s` !== w && `${w}s` !== to) bad.push(`${s} (from ${w}) -> ${to}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('real medicines that are not listed are not corrected to a listed one', () => {
  for (const w of ['cefixime', 'prednisolone', 'cefuroxime', 'felodipine', 'nicardipine', 'triazolam', 'quinidine', 'bumetanide', 'metoprolol', 'hydroxyzine', 'nortriptyline', 'clomipramine', 'fluvoxamine', 'penicillamine', 'pravastatin', 'glipizide', 'tiotropium', 'norepinephrine', 'rifamycin', 'sotalol']) {
    assert.equal(correctWord(norm(w), vocab).to, undefined, w);
  }
});

test('spelling slips find what was meant, and say so', () => {
  const cases = [['ceftriaxne', 'ceftriaxone'], ['cefrtiaxone', 'ceftriaxone'], ['paracetomol', 'paracetamol'], ['hyperkalmia', 'hyperkalaemia'], ['pnuemonia', 'pneumonia'], ['siezure', 'seizure'], ['meningitus', 'meningitis'], ['anaphylaxsis', 'anaphylaxis'], ['asthsma', 'asthma']];
  for (const [typed, meant] of cases) {
    const r = find('adult', typed);
    assert.equal(r.corrected, meant);
    assert.deepEqual(firstOf(r), firstOf(find('adult', meant)), typed);
  }
  for (const q of ['hyperkalemia', 'anemia', 'DKA', 'ceftr', 'pneumo']) assert.equal(find('adult', q).corrected, null, q);
  const unsure = find('adult', 'hyprkalaemia');
  assert.equal(unsure.corrected, null);
  assert.deepEqual(unsure.maybe, ['hyperkalaemia', 'hypokalaemia']);
});

test('the brief queries lead with the right result in each guide', () => {
  const T = 'topics'; const M = 'medicines'; const C = 'tools';
  const cases = [
    ['DKA', T, 'Diabetic ketoacidosis', 'Severe hyperglycaemia (DKA, HHS)', 'Diabetic ketoacidosis'],
    ['hyperkalemia', T, 'Hyperkalaemia', null, 'Hyperkalaemia'], ['hyperkalaemia', T, 'Hyperkalaemia', null, 'Hyperkalaemia'], ['high potassium', T, 'Hyperkalaemia', null, 'Hyperkalaemia'],
    ['burns', T, 'Burns', 'Burns', 'Burns'],
    ['ACS', T, 'Chest pain / acute coronary syndrome', 'Unstable angina and NSTEMI', null],
    ['SOB', T, 'Acute wheeze / asthma exacerbation', 'Acute asthma and COPD flare, 12 years and up', 'Acute asthma, 11 years and under'],
    ['HTN', T, 'Hypertension', 'Hypertension, adult', 'Hypertension in children'],
    ['T2DM', T, 'Type 2 diabetes', 'Type 2 diabetes, adolescent', 'Type 2 diabetes'],
    ['AKI', T, 'Acute kidney injury', 'Acute kidney injury and nephritic or nephrotic syndrome', 'Acute kidney injury'],
    ['ceftriaxone', M, 'Ceftriaxone', 'Ceftriaxone', 'Ceftriaxone'], ['frusemide', M, 'Furosemide', 'Furosemide', 'Furosemide'],
    ['epinephrine', M, 'Adrenaline (epinephrine)', 'Adrenaline (epinephrine)', 'Adrenaline (epinephrine)'],
    ['GCS', C, 'Glasgow Coma Scale total', 'Glasgow Coma Scale total', null], // the app does not offer this calculator in paediatrics
  ];
  for (const [q, kind, ...want] of cases) GUIDES.forEach((g, i) => {
    // null: this guide has no topic of that name, so no first result is laid down.
    if (want[i] === null) assert.ok(!topicsIn(g).some((t) => t.title === want[0]), `${g} ${q}`);
    else assert.deepEqual(firstOf(find(g, q)), [kind, want[i]], `${g} ${q}`);
  });
});

test('a synonym finds the topics that use the listed name', () => {
  const ids = (q) => find('adult', q).topics.map((t) => t.id);
  assert.deepEqual(new Set(ids('frusemide')), new Set(ids('furosemide')));
  assert.ok(ids('Lasix').includes('acute-heart-failure'));
});

test('one swap, slip, extra or missing letter each count once', () => {
  assert.deepEqual([distance('ab', 'ba'), distance('abc', 'abd'), distance('abc', 'abcd'), distance('abc', 'ab'), distance('abc', 'abc')], [1, 1, 1, 1, 0]);
  assert.ok(distance('ceftriaxone', 'cefazolin') > 2);
});

test('a brand name works with other words, and as it is typed', () => {
  for (const g of GUIDES) {
    assert.deepEqual(firstOf(find(g, 'Panado')), ['medicines', 'Paracetamol'], g);
    assert.equal(find(g, 'panad').medicines[0].m.name, 'Paracetamol', g);
  }
  assert.equal(find('adult', 'panado overdose').topics[0].title, 'Paracetamol overdose');
});

test('medicines and brands that are not listed are not corrected to a listed one', () => {
  for (const w of ['Celebrex', 'Stilnox', 'Zestril', 'Plendil', 'Bricanyl', 'Tritace', 'Cipralex', 'Aropax', 'Diovan', 'Lexamil', 'Myprodol', 'Stilpane', 'Zantac', 'Solian', 'Imdur', 'Medrone', 'Lamisil']) {
    const { to } = correctWord(norm(w), vocab);
    assert.equal(to, undefined, w);
  }
});
