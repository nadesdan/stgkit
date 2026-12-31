import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toolWords, findTools } from '../js/tool-search.js';
import { calcs, CALC_GROUPS } from '../js/calc.js';

const index = Object.entries(calcs).map(([k, c]) => ({ key: `c:${k}`, words: toolWords({ key: `c:${k}`, title: c.title, group: c.group, words: `${c.source} ${c.fields.flatMap(([, l, , ch]) => [l, ...(ch || []).map(([, t]) => t)]).join(' ')}` }) }));
const has = (q, key) => assert.ok(findTools(index, q).has(`c:${key}`), `${q}: ${key}`);

test('a calculator is found by its name, medicine, source or a common short form', () => {
  has('alteplase', 'alteplase');
  has('lorazepam', 'benzoEquiv');
  has('cockcroft', 'crcl');
  has('gcs', 'gcs');
  has('coma', 'gcs');
  has('burn', 'burnsFluid');
  has('  Weight  dose ', 'weightDose');
});

test('nothing typed shows everything, and nonsense shows nothing', () => {
  assert.equal(findTools(index, '  '), null);
  assert.equal(findTools(index, 'zzzz').size, 0);
});

test('every adult calculator sits in a listed group, and no group is empty', () => {
  const used = new Set(Object.values(calcs).map((c) => c.group));
  assert.deepEqual([...used].sort(), [...CALC_GROUPS].sort());
});
