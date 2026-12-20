import test from 'node:test';
import assert from 'node:assert/strict';
import { topicsIn } from '../data/guides.js';
import { search } from '../js/search.js';

const top = (g, q) => search(topicsIn(g), q)[0].id;

test('the condition itself ranks above topics that only mention the word', () => {
  assert.equal(top('adult', 'hypertension'), 'hypertension');
  assert.equal(top('adult', 'hypertention'), 'hypertension'); // misspelt
  assert.equal(top('phc', 'hypertension'), 'phc-hypertension');
  assert.equal(top('paeds', 'hypertension'), 'paed-hypertension');
});

test('diagnostic shorthand favours the condition named and keeps related matches', () => {
  assert.equal(top('adult', 'DVT'), 'vte-treatment');
  assert.ok(search(topicsIn('adult'), 'DVT').some(({ id }) => id === 'pulmonary-embolism'));
  assert.equal(top('phc', 'UTI'), 'phc-uti');
  assert.equal(top('paeds', 'UTI'), 'paed-uti');
});

test('an exact literal title outranks a broader expanded match', () => {
  const direct = { id: 'direct', title: 'Blood clot' };
  const related = { id: 'related', title: 'Pulmonary embolism' };
  assert.deepEqual(search([related, direct], 'blood clot').map(({ id }) => id), ['direct', 'related']);
});
