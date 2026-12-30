import test from 'node:test';
import assert from 'node:assert/strict';
import { splitDoses, doseLines, isStepLabel } from '../js/doses.js';
import { TOPICS } from '../data/topics.js';
import { PAEDS_TOPICS } from '../data/paeds.js';
import { PHC_TOPICS } from '../data/phc.js';
import { FLOWS } from '../data/flows.js';

const flowSteps = Object.values(FLOWS).flatMap((f) => Object.values(f.nodes).flatMap((n) => (n.blocks || []).flatMap((b) => b.steps)));
const steps = [...TOPICS.flatMap((t) => Object.values(t.sections).flat()), ...flowSteps].map((s) => s.t);
const words = (s) => (s.toLowerCase().match(/[\p{L}\p{N}%<>≥≤]+/gu) || []).sort();

test('dose rows keep every word of the sentence and add none', () => {
  let split = 0;
  for (const t of steps) {
    const rows = splitDoses(t);
    if (!rows) continue;
    split += 1;
    assert.deepEqual(words(rows.map((r) => [r.pre, r.n, r.d, r.m].join(' ')).join(' ')), words(t), t);
  }
  assert.ok(split > 60, `only ${split} steps split`);
});

test('a condition sits above the medicine it applies to', () => {
  const rows = splitDoses('Ceftriaxone 2 g IV daily. Severe penicillin allergy: moxifloxacin 400 mg daily.');
  assert.equal(rows[0].m, 'IV daily.');
  assert.equal(rows[1].pre, 'Severe penicillin allergy:');
});

test('no dose row for a medicine that must not be given', () => {
  assert.equal(splitDoses('Do not give aspirin 300 mg.'), null);
  assert.equal(splitDoses('Toxic dose above 200 mg/kg or 10 g.'), null);
});

test('ranges, targets and bracketed conditions stay with their medicine', () => {
  assert.equal(splitDoses('Paracetamol 500 mg–1 g 4–6-hourly.')[0].d, '500 mg–1 g');
  assert.equal(splitDoses('Enalapril, target 10 mg 12-hourly.')[0].d, 'target 10 mg');
  const rows = splitDoses('Enoxaparin 1 mg/kg SC 12-hourly (or 1.5 mg/kg daily; eGFR <30: 1 mg/kg daily) together with warfarin 5 mg daily.');
  assert.match(rows[0].m, /eGFR <30: 1 mg\/kg daily/);
});

test('a dose row keeps the whole of a spaced number, in every step', () => {
  assert.equal(splitDoses('Fluconazole 1 200 mg daily.')[0].d, '1 200 mg');
  assert.equal(splitDoses('Adrenaline 1:1 000, 1 mL IV.')[0].d, '1 mL');
  for (const t of steps) for (const r of splitDoses(t) || []) {
    // A row amount must never be the tail of a spaced number such as "1 200".
    if (/^\d{3}(?!\d)/.test(r.d)) assert.ok(!new RegExp(`(?<![:\\d])\\d{1,3} ${r.d.replace(/[.\/]/g, '\\$&')}`).test(t), t);
  }
});

test('shown lines keep every character of the step, spaces aside', () => {
  const bare = (s) => s.replace(/\s+/g, '');
  const all = [...steps, ...PAEDS_TOPICS.concat(PHC_TOPICS).flatMap((t) => Object.values(t.sections).flat().map((s) => s.t))];
  const join = (rows) => bare(rows.map((r) => r.text || r.pre + r.n + r.d + r.m).join(''));
  for (const t of all) { const lines = doseLines(t); if (lines) assert.equal(join(lines), join(splitDoses(t)), t); }
});

test('each medicine, step and following sentence starts its own line', () => {
  const steps4 = doseLines('Step 1: beclometasone 200 mcg with each reliever. Step 2: 200 mcg 12-hourly. Step 3: 200 mcg 12-hourly plus formoterol 12 mcg 12-hourly.');
  assert.deepEqual(steps4.map((l) => l.text || l.pre), ['Step 1:', 'Step 2: 200 mcg 12-hourly.', 'Step 3: 200 mcg 12-hourly plus']);
  assert.ok(isStepLabel('Step 1:') && !isStepLabel('Severe:'));
  assert.equal(doseLines('Rifampicin 10 mg/kg, pyrazinamide 25 mg/kg and levofloxacin by weight, daily.').at(-1).text, 'and levofloxacin by weight, daily.');
  assert.equal(doseLines('Moxifloxacin 400 mg IV daily. Mechanical ventilation may be needed (refer).')[1].text, 'Mechanical ventilation may be needed (refer).');
  assert.equal(doseLines('Stop smoking.'), null);
});
