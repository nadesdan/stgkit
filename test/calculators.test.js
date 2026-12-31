// Every calculator against answers worked by hand from the book, then the slips that matter: zero, minus, blank, missing decimal point, limits.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inventory } from '../tools/calculator-inventory.mjs';
import { calcs } from '../js/calc.js';
import { kidCalcs, doseText, oddWeight } from '../js/kid-calc.js';
import { KID_DOSES } from '../data/kid-doses.js';
import { PAEDS_DOSES, PHC_DOSES } from '../data/child-doses.js';
import { DOSE_LIMITS } from '../data/dose-limits.js';
import { ADULT_CASES, CHILD_CASES } from './expected/calculators.js';
import { PAEDS_PRINTED, PHC_PRINTED } from './expected/child-doses.js';

const all = { ...calcs, ...kidCalcs };
const byChapter = (key) => /^(pd|cd)\d+$/.test(key);
const rows = [...PAEDS_DOSES.map((d) => ['Paediatric STG', d]), ...PHC_DOSES.map((d) => ['Primary care STG', d])];
const row = (id) => rows.find(([, d]) => `${d.topic}|${d.label}` === id);
const say = (id, kg) => { const [guide, d] = row(id); return doseText(d, kg, guide); };

test('every calculator gives the hand-worked answer', () => {
  for (const [key, page, values, working, parts] of [...ADULT_CASES, ...CHILD_CASES]) {
    const out = all[key].run(values);
    for (const part of parts) assert.ok(out?.includes(part), `${key} ${JSON.stringify(values)} (${page}: ${working}) should say "${part}", said "${out}"`);
  }
});

test('every calculator has a hand-worked case', () => {
  const done = new Set([...ADULT_CASES, ...CHILD_CASES].map(([key]) => key));
  assert.deepEqual(Object.keys(all).filter((key) => !done.has(key) && !byChapter(key)), []);
});

test('zero, minus, blank and implausible numbers give no answer', () => {
  for (const [key, , values] of [...ADULT_CASES, ...CHILD_CASES]) {
    if (key === 'kidMaturity') continue; // zero and minus are real scores
    for (const [name, , , choices, range] of all[key].fields) {
      if (choices || !(name in values)) continue;
      assert.ok(range, `${key} ${name} has no believable range`);
      for (const bad of [-1, range[1] * 1.01 + 1]) assert.equal(all[key].run({ ...values, [name]: bad }), null, `${key} ${name}=${bad}`);
      // Blank or letters: no answer, or the lines that do not need this number.
      for (const bad of ['', 'abc', undefined]) assert.doesNotMatch(all[key].run({ ...values, [name]: bad }) ?? '', /NaN|undefined|null|Infinity/, `${key} ${name}=${bad}`);
      if (range[0] > 0) assert.equal(all[key].run({ ...values, [name]: 0 }), null, `${key} ${name}=0`);
    }
  }
});

test('a dose is never shown as zero', () => {
  for (const [key, , values] of [...ADULT_CASES, ...CHILD_CASES]) {
    const light = { ...values };
    for (const [name, , , choices, range] of all[key].fields) if (!choices && ['kg', 'wt', 'dose', 'mgh'].includes(name) && name in values) light[name] = range[0];
    const out = all[key].run(light);
    if (out) assert.doesNotMatch(out, /(?<![\d.])0 (mg|mL|mcg|units|J)\b/, `${key}: ${out}`);
  }
  for (const [guide, d] of rows) for (const kg of [0.5, 3, 12, 79]) assert.doesNotMatch(doseText(d, kg, guide), /(?<![\d.])0 (mg|mL|mcg|units)\b/, d.label);
});

test('every child dose matches the words printed in the book', () => {
  const spaced = (x) => String(x).replace(/(\d)(?=(\d{3})+$)/g, '$1 ');
  const has = (text, x) => new RegExp(`(?<![\\d.])${spaced(x).replace('.', '\\.')}(?![\\d])`).test(text);
  // Largest single dose where the page prints it another way.
  const maxAsPrinted = { 'paed-acute-pain|Paracetamol (3 months to 12 years)': 'Maximum 4 g/day' }; // 4 g in 4 doses
  for (const [list, printed] of [[PAEDS_DOSES, PAEDS_PRINTED], [PHC_DOSES, PHC_PRINTED]]) {
    assert.equal(list.length, printed.length);
    list.forEach((d, i) => {
      const [topic, label, , text] = printed[i];
      assert.equal(`${topic}|${label}`, `${d.topic}|${d.label}`);
      const units = d.unit === 'mg' && /mcg\/kg|μg\/kg/.test(text) ? 1000 : 1;
      assert.ok(has(text, d.lo) || has(text, d.lo * units), `${topic} ${label}: ${d.lo} not in "${text}"`);
      if (d.hi) assert.ok(has(text, d.hi) || has(text, d.hi * units), `${topic} ${label}: ${d.hi} not in "${text}"`);
      const other = maxAsPrinted[`${topic}|${label}`];
      if (d.max) assert.ok(other ? text.includes(other) : has(text, d.max) || has(text, d.max / 1000), `${topic} ${label}: maximum ${d.max} not in "${text}"`);
      // A maximum in the text must be in the data, unless it counts doses.
      if (/max|exceed/i.test(text) && !/4 doses per 24 hours/.test(text)) assert.ok(d.max, `${topic} ${label}: the page prints a maximum the app does not have: "${text}"`);
    });
  }
});

test('the four maximums that were missing now hold', () => {
  assert.match(say('paed-typhoid|Ceftriaxone', 40), /^2000 mg .*\n?/m);
  assert.match(say('paed-hypertension|Amlodipine', 70), /7–10 mg/);
  for (const [, d] of rows.filter(([, r]) => /-uti$/.test(r.topic) && /oral|up to 35/i.test(r.label) && /clavulanate/.test(r.label))) assert.equal(d.max, 1500, d.topic);
});

test('every size limit belongs to a real dose with no printed maximum', () => {
  for (const [id, limit] of Object.entries(DOSE_LIMITS)) {
    assert.ok(row(id), id);
    if (limit.stop) { assert.ok(!row(id)[1].max, id); assert.match(limit.stop[1], /page/, id); }
    if (limit.table) assert.ok(KID_DOSES.some((t) => t.id === limit.table), id);
  }
});

test('with no printed maximum the dose stops at the adult dose and says so', () => {
  for (const [id, limit] of Object.entries(DOSE_LIMITS).filter(([, l]) => l.stop && !l.table && !l.upTo && !l.bands)) {
    const [guide, d] = row(id);
    const top = 79 * (d.hi ?? d.lo);
    const out = doseText(d, 79, guide);
    if (top > limit.stop[0]) assert.match(out, /Stopped at the adult dose.*This is the app’s limit.*By weight alone/, id);
    assert.doesNotMatch(doseText(d, (limit.stop[0] / (d.hi ?? d.lo)) * 0.9, guide), /Stopped/, id);
  }
});

test('a dose for lighter children is refused above that weight', () => {
  for (const [id, limit] of Object.entries(DOSE_LIMITS).filter(([, l]) => l.upTo)) {
    const [sign, kg] = limit.upTo;
    assert.match(say(id, kg + 0.1), /No dose shown/, id);
    (sign === '<' ? assert.match : assert.doesNotMatch)(say(id, kg), /No dose shown/, id);
  }
});

test('the dosing table comes first where the section points to it', () => {
  const out = kidCalcs.phcShock.run({ kg: 40 });
  assert.match(out, /table dose 1 500 mg.*80 mg\/kg alone would be 3200 mg/);
  // Below the table: the mg/kg figure, and no invented band.
  assert.match(kidCalcs.phcAnaphylaxis.run({ kg: 10, age: 3 }), /no row for this weight. By 0.25 mg\/kg: 2.5 mg/);
});

test('promethazine follows the age limits', () => {
  assert.match(kidCalcs.kidAnaphylaxis.run({ kg: 12, age: 1.9 }), /Promethazine: not under 2 years/);
  assert.match(kidCalcs.kidAnaphylaxis.run({ kg: 12 }), /Promethazine: enter the age/);
  assert.match(kidCalcs.kidAnaphylaxis.run({ kg: 12, age: 2 }), /Promethazine 3–6 mg/);
});

test('an age and weight that cannot both be right are pointed out', () => {
  assert.match(kidCalcs.kidEmergency.run({ kg: 30, age: 1 }), /^Check the age and weight/);
  assert.doesNotMatch(kidCalcs.kidEmergency.run({ kg: 10, age: 1 }), /Check the age/);
  // Usual weights must pass: birth to 12 years.
  for (const [age, kg] of [[0, 3.3], [0.25, 6], [0.5, 7.5], [1, 9.5], [2, 12], [5, 18], [8, 25], [10, 32], [12, 40]]) assert.ok(!oddWeight(kg, age), `${age} years, ${kg} kg`);
});

test('pregnancy insulin units always add up', () => {
  for (let wt = 35; wt <= 250; wt++) {
    const a = calcs.gdmInsulin.run({ wt, plan: '1' });
    const total = +a.match(/Total (\d+)/)[1], night = +a.match(/intermediate (\d+)/)[1];
    const meals = a.match(/short-acting (\d+)(?: \+ (\d+) \+ (\d+))?/).slice(1);
    assert.equal(night + (meals[1] === undefined ? 3 * meals[0] : meals.reduce((x, y) => x + +y, 0)), total, a);
    const [t, am, pm] = calcs.gdmInsulin.run({ wt, plan: '2' }).match(/\d+/g).map(Number);
    assert.equal(am + pm, t, `${wt} kg`);
  }
});

test('the inventory is up to date', () => {
  assert.equal(readFileSync('docs/CALCULATORS.md', 'utf8').replace(/\r/g, ''), inventory(), 'run: node tools/calculator-inventory.mjs');
});
