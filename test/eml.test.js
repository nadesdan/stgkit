import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EML } from '../data/eml.js';
import { buildIndex, searchMeds, typedName, topicLinker, groupUses, showDose, useLine, missingFrom, isAntibiotic, LISTING, PUBS } from '../js/eml.js';
import { ALL_TOPICS, findTopic } from '../data/guides.js';

const index = buildIndex(EML);
const all = index.meds.flatMap((m) => m.uses);

test('every spreadsheet row with a medicine name is kept, with its row number', () => {
  assert.equal(all.length, 5226);
  assert.equal(new Set(all.map((u) => u.row)).size, all.length, 'row numbers are unique');
  assert.ok(all.every((u) => u.row >= 2 && PUBS[u.pub] && u.disorder));
  assert.equal(new Set(index.meds.map((m) => m.slug)).size, index.meds.length, 'slugs are unique');
});

test('values are the spreadsheet\'s own', () => {
  const albumin = index.bySlug.get('albumin').uses[0];
  assert.deepEqual([albumin.row, albumin.pub, albumin.dose, albumin.form, albumin.interval, albumin.prescriber], [2, 'adult', '40g (20%)', 'Solution', 'single dose', 'Doctor']);
  const amox = index.bySlug.get('amoxicillin').uses.find((u) => u.row === 4);
  assert.equal(amox.dose, '1g');
  assert.equal(amox.aware, 'Access');
});

test('names that differ only in capitals are one medicine', () => {
  for (const [a, b] of [['Anti-D immunoglobulin', 'Anti-D Immunoglobulin'], ['Potassium chloride', 'Potassium Chloride']]) {
    assert.equal(index.meds.filter((m) => m.uses.some((u) => true) && m.name.toLowerCase() === a.toLowerCase()).length, 1, `${a} / ${b}`);
  }
});

test('disorder numbers are only kept when they are text with dots', () => {
  assert.ok(all.every((u) => u.disNo === '' || /^\d+(\.\d+)+$/.test(u.disNo)));
});

test('search finds by name, class, condition and ICD-10, and filters by level', () => {
  assert.ok(searchMeds(index, 'amoxicillin').length >= 2);
  assert.ok(searchMeds(index, 'hypertension').length > 5);
  assert.ok(searchMeds(index, 'antibacterial').length > 10);
  const paeds = searchMeds(index, 'hypertension', 'paeds');
  assert.ok(paeds.length > 0 && paeds.every((m) => m.pubs.includes('paeds')));
  assert.equal(searchMeds(index, 'zzzz-no-such').length, 0);
});

test('every topic link goes to a real topic of the same guide, chapter and section', () => {
  const link = topicLinker(ALL_TOPICS);
  let n = 0;
  for (const u of all) {
    for (const t of link(u)) {
      n++;
      const topic = findTopic(t.id);
      assert.ok(topic, t.id);
      assert.equal(topic.guide || 'adult', u.pub);
      assert.equal(String(topic.sources.main.chapterNo), u.chapterNo);
      assert.ok(u.disNo === t.section || u.disNo.startsWith(t.section + '.'), `${u.disNo} vs ${t.section}`);
    }
  }
  assert.ok(n > 3000, 'most rows link to a topic');
});

test('grouping keeps every indication and its row', () => {
  const m = index.bySlug.get('amoxicillin');
  const g = groupUses(m.uses);
  assert.equal(g.reduce((s, x) => s + x.indications.length, 0), m.uses.length);
  assert.ok(g.length < m.uses.length);
});

test('display helpers', () => {
  assert.match(showDose('Paed'), /paediatric STG/);
  assert.equal(showDose('1g'), '1g');
  assert.equal(useLine({ form: 'Tablet', conc: '', dose: '875/125 mg', interval: '12 hourly', duration: '', route: 'Oral' }), 'Tablet, 875/125 mg, 12 hourly, Oral');
});

test('the offline cache lists the medicines data', () => {
  assert.ok(readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes('data/eml.js'));
});

test('a dose line says it is a listing and names what it leaves out', () => {
  assert.match(LISTING, /not a full regimen/);
  assert.equal(missingFrom({ dose: '1g', interval: 'Daily', route: 'IV', duration: '' }), 'Not stated here: how long.');
  assert.equal(missingFrom({ dose: '1g', interval: '', route: '', duration: '5 days' }), 'Not stated here: how often, route.');
  assert.equal(missingFrom({ dose: '1g', interval: 'Daily', route: 'IV', duration: '5 days' }), '');
  const abx = index.meds.filter(isAntibiotic).flatMap((m) => groupUses(m.uses)).filter((u) => u.dose && !u.duration);
  assert.ok(abx.length > 100);
  assert.ok(abx.every((u) => /how long/.test(missingFrom(u))));
  assert.ok(isAntibiotic(index.bySlug.get('ceftriaxone')) && !isAntibiotic(index.bySlug.get('albumin')));
});

test('the Medicines page finds a medicine by brand or older name', () => {
  for (const [q, name] of [['Panado', 'Paracetamol'], ['panad', 'Paracetamol'], ['Lasix', 'Furosemide'], ['frusemide', 'Furosemide'], ['Allergex', 'Chlorphenamine']]) {
    const found = searchMeds(index, q);
    assert.deepEqual(found.map((m) => m.name), [name], q);
  }
  assert.equal(typedName(index.bySlug.get('furosemide'), 'frusemide'), 'frusemide');
  assert.equal(typedName(index.bySlug.get('furosemide'), 'Lasix'), null, 'a brand is not another name');
  assert.equal(typedName(index.bySlug.get('paracetamol'), 'paracetamol'), null);
});
