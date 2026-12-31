// Regression checks for errors found in the guideline audit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FIGURES } from '../data/figures.js';
import { EXCERPTS } from '../data/excerpts.js';

const text = (f) => readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8');
const topics = text('topics.js');
const flows = text('flows-more.js') + text('flows-urgent.js');
const rows = (id) => JSON.stringify(FIGURES[id].rows);

test('summary tables carry the STG thresholds and doses', () => {
  assert.match(rows('nac-regimen'), /200 mg\/kg.*100 mg\/kg/);
  assert.doesNotMatch(rows('nac-regimen'), /150 mg\/kg/);
  assert.match(rows('stroke-windows'), /3 hours or less/);
  assert.match(rows('dka-k'), /<3\.5.*3\.5 to 5\.5.*>5\.5/);
});

test('previously missing medicines are present', () => {
  assert.match(topics, /clopidogrel 75 mg daily for one month/);
  assert.match(flows, /Clopidogrel 75 mg daily for one month/);
  assert.match(topics, /amoxicillin 1 g 12-hourly plus metronidazole 400 mg/);
  assert.match(flows, /Dextrose 50% 100 mL IV bolus/);
  assert.match(flows, /do not give gentamicin/);
});

test('PE and chest pain excerpts include the treatment pages', () => {
  for (const p of [106, 107, 108]) assert.ok(EXCERPTS['pulmonary-embolism'].pages.includes(p));
  for (const p of [127, 128, 129]) assert.ok(EXCERPTS['chest-pain-acs'].pages.includes(p));
});
