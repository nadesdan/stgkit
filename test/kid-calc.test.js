import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { kidCalcs, bandFor } from '../js/kid-calc.js';
import { calcs } from '../js/calc.js';
import { KID_DOSES, PEF } from '../data/kid-doses.js';
import { KID_TOOL_LINKS } from '../data/tool-links.js';
import { PAEDS_TOPICS } from '../data/paeds.js';
import { PHC_TOOL_LINKS } from '../data/tool-links.js';
import { ALL_TOPICS } from '../data/guides.js';
import { TOOL_TABLES } from '../data/tool-tables.js';
import { pdfSkip } from './pdfs.js';

const table = (id) => KID_DOSES.find((t) => t.id === id);

test('child and adult calculators never share a name', () => {
  for (const key of Object.keys(kidCalcs)) assert.ok(!calcs[key], key);
});

test('every child calculator link is a real calculator and paediatric topic', () => {
  const ids = new Set(PAEDS_TOPICS.map((t) => t.id));
  for (const [key, list] of Object.entries(KID_TOOL_LINKS)) {
    assert.ok(kidCalcs[key], key);
    for (const id of list) assert.ok(ids.has(id), `${key}: ${id}`);
  }
});

test('dose bands match the printed rows at their edges', () => {
  assert.equal(bandFor(table('paracetamol'), 5).dose, '48 mg');
  assert.equal(bandFor(table('paracetamol'), 5.1).dose, '72 mg');
  assert.equal(bandFor(table('amoxicillin'), 11).dose, '375 mg');
  assert.equal(bandFor(table('cotrimoxazole'), 5.95).dose, '100/20 mg');
  assert.equal(bandFor(table('cotrimoxazole'), 6).dose, '200/40 mg');
  assert.equal(bandFor(table('arv-abc'), 10).band, '10–13.9 kg');
});

test('a weight in a gap or below the table gets no dose', () => {
  assert.equal(bandFor(table('paracetamol'), 3), undefined);
  assert.equal(bandFor(table('morphine'), 4.7), undefined);
  assert.match(kidCalcs.kidDose.run({ drug: 'paracetamol', kg: 3 }), /No band/);
});

test('every dose row has a page and the original is on disk', pdfSkip, () => {
  for (const t of KID_DOSES) for (const r of t.rows) assert.ok(r.page && r.dose, `${t.id} ${r.band}`);
  assert.ok(existsSync('excerpts/dosing/appendix-4.pdf'));
});

test('emergency numbers, caps and peak flow', () => {
  assert.match(kidCalcs.kidEmergency.run({ age: 4 }), /Estimated weight 19 kg\nET tube 5 mm/);
  assert.match(kidCalcs.kidAnaphylaxis.run({ kg: 70 }), /^0\.5 mL/);
  assert.match(kidCalcs.kidAsthma.run({ kg: 50, age: 5 }), /Prednisone 30 mg/);
  assert.equal(Object.keys(PEF).length, 81);
  assert.equal(kidCalcs.kidPef.run({ cm: 120, sex: 'm', ref: 'a' }), 'Predicted 205 L/min. 80% = 164 L/min');
  assert.equal(kidCalcs.kidMaturity.run({ score: 35 }), '38 weeks');
  assert.equal(kidCalcs.kidEmergency.run({ kg: 200 }), null);
});

const burns = (v) => kidCalcs.kidBurns.run({ kg: 24, age: 6, ...v });

test('burns fluids follow the method of the worked example on page 1.26', () => {
  // By hand, 24 kg and 20%: 4 x 24 x 20 = 1920 mL, half is 960. Maintenance 1000 + 500 + 80 = 1580 mL.
  const out = burns({ pct: 20 });
  assert.match(out, /960 mL \+ dextrose saline 527 mL \(186 mL\/hour/);
  assert.match(out, /960 mL \+ 1053 mL \(126 mL\/hour/);
  assert.equal(kidCalcs.kidMaintenance.run({ kg: 24, age: 6 }), '1580 mL in 24 hours (66 mL/hour)');
  assert.match(kidCalcs.kidMaintenance.run({ kg: 8, age: 1 }), /^960 mL/);
});

test('burns at exactly 10%: the conflict is shown and no volume is given', () => {
  const at = burns({ pct: 10 });
  assert.match(at, /unclear/);
  assert.match(at, /1\.25.*1\.26/s);
  assert.doesNotMatch(at, /\d\s?mL/);
  assert.doesNotMatch(burns({ pct: 10, hours: 3, given: 100 }), /\d\s?mL/);
  assert.equal(burns({ pct: 9.9 }), 'Under 10%: oral fluids');
  assert.match(burns({ pct: 10.1 }), /^First 8 hours/);
});

test('burns: hours since the burn and fluid already given', () => {
  // 960 mL due by 8 hours; 3 hours gone and 260 mL given leaves 700 mL over 5 hours = 140 mL/hour.
  assert.match(burns({ pct: 20, hours: 3, given: 260 }), /5 hours left\).* 700 mL, 140 mL\/hour \(960 mL due, 260 mL already given\)\nPlus maintenance: dextrose saline 66 mL\/hour/);
  assert.match(burns({ pct: 20, hours: 4 }), /960 mL, 240 mL\/hour \(960 mL due, none entered/);
  assert.match(burns({ pct: 20, hours: 0 }), /960 mL, 120 mL\/hour/);
  assert.match(burns({ pct: 20, given: 260 }), /^Fluid already given is not taken off/);
  assert.match(burns({ pct: 20, hours: 3, given: 960 }), /No burn fluid rate shown/);
});

test('burns: no catch-up rate late in, or after, the first 8 hours', () => {
  for (const hours of [6.5, 7.9]) assert.match(burns({ pct: 20, hours }), /No rate shown/);
  for (const hours of [8, 12, 23.9]) {
    const out = burns({ pct: 20, hours, given: 100 });
    assert.match(out, /no catch-up plan: get senior advice/);
    assert.doesNotMatch(out, /First 8 hours:/);
  }
  assert.match(burns({ pct: 20, hours: 24 }), /first-day plan no longer applies/);
});

test('burns: bad input gives no answer', () => {
  for (const v of [{ pct: 0 }, { pct: -5 }, { pct: 101 }, { pct: 20, hours: -1 }, { pct: 20, given: -1 }, { pct: 20, kg: 0 }, { pct: 20, kg: 81 }, { pct: '' }]) assert.equal(burns(v), null, JSON.stringify(v));
});

test('primary care child calculators', () => {
  assert.equal(kidCalcs.phcBurns.run({ kg: 12, pct: 25 }), 'First 8 hours: 105 mL/hour\nNext 16 hours: 76 mL/hour');
  assert.match(kidCalcs.phcBurns.run({ kg: 40, pct: 25 }), /up to 35 kg/);
  assert.match(kidCalcs.phcArrest.run({ age: 4 }), /Estimated weight 16 kg\nArrest: adrenaline 1:10 000 1\.6 mL/);
  assert.match(kidCalcs.phcSeizure.run({ kg: 40, age: 11 }), /Midazolam buccal 10 mg = 2 mL/);
  assert.match(kidCalcs.phcSeizure.run({ kg: 6, age: 0.3 }), /no buccal midazolam/);
  assert.match(kidCalcs.phcAnaphylaxis.run({ kg: 60, age: 11 }), /0\.5 mL IM/);
  assert.match(kidCalcs.phcShock.run({ kg: 20 }), /ceftriaxone IM once, table dose 1 500 mg/);
});

test('primary care links and child tables are complete', () => {
  const ids = new Set(ALL_TOPICS.map((t) => t.id));
  for (const [key, list] of Object.entries(PHC_TOOL_LINKS)) {
    assert.ok(kidCalcs[key], key);
    for (const id of list) assert.ok(ids.has(id), `${key}: ${id}`);
  }
  for (const t of Object.values(TOOL_TABLES)) {
    assert.match(t.caption, /STG/);
    assert.match(t.caption, /page/);
    for (const r of t.rows) assert.equal(r.length, t.head.length, t.title);
  }
});

test('every chapter dose matches a line on its topic page', async () => {
  const { PAEDS_DOSES, PHC_DOSES } = await import('../data/child-doses.js');
  const { findTopic } = await import('../data/guides.js');
  for (const d of [...PAEDS_DOSES, ...PHC_DOSES]) {
    const t = findTopic(d.topic);
    const text = JSON.stringify(t.sections).replace(/(\d) (?=000)/g, '$1');
    assert.ok(text.includes(String(d.lo)), `${d.topic} ${d.label}: ${d.lo}`);
    if (d.hi) assert.ok(text.includes(String(d.hi)), `${d.topic} ${d.label}: ${d.hi}`);
    assert.ok(Object.values(t.sources).some((s) => s.page === d.page && s.section.startsWith(d.sec)), `${d.topic} ${d.label}: page`);
  }
});

test('chapter doses work out and stop at the printed maximum', async () => {
  const { doseText, DOSE_LINKS } = await import('../js/kid-calc.js');
  const { PAEDS_DOSES } = await import('../data/child-doses.js');
  const cholera = PAEDS_DOSES.find((d) => d.topic === 'paed-cholera');
  assert.match(doseText(cholera, 10, 'Paediatric STG'), /200 mg by mouth, once \(20 mg\/kg\)/);
  assert.match(doseText(cholera, 50, 'Paediatric STG'), /750 mg by mouth, once[\s\S]*maximum, 750 mg/);
  for (const key of Object.keys(DOSE_LINKS)) assert.ok(kidCalcs[key].run({ drug: '0', kg: 12 }), key);
  assert.equal(kidCalcs.pd2.run({ drug: '', kg: 12 }), null);
});
