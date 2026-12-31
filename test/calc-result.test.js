import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitResult } from '../js/calc-result.js';
import { calcs } from '../js/calc.js';
import { kidCalcs, doseText } from '../js/kid-calc.js';
import { PAEDS_DOSES } from '../data/child-doses.js';
import { ADULT_CASES, CHILD_CASES } from './expected/calculators.js';

const kinds = (text) => splitResult(text).map((x) => x.kind);

test('no word of an answer is lost or changed by the layout', () => {
  for (const [key, , values] of [...ADULT_CASES, ...CHILD_CASES]) {
    const text = ({ ...calcs, ...kidCalcs })[key].run(values);
    assert.equal(splitResult(text).map((x) => x.line).join('\n'), text);
  }
});

test('limits and out-of-range notes stand apart from the amount', () => {
  assert.deepEqual(kinds(calcs.gtn.run({ dose: 300, conc: '200' })), ['amount', 'caution']);
  assert.equal(kinds(kidCalcs.kidEmergency.run({ kg: 30, age: 1 }))[0], 'caution');
  const d = PAEDS_DOSES.find((x) => x.topic === 'paed-sepsis' && x.label === 'Ceftriaxone');
  assert.deepEqual(kinds(doseText(d, 30, 'Paediatric STG')), ['amount', 'amount', 'caution', 'source']);
  assert.deepEqual(kinds(doseText(d, 5, 'Paediatric STG')), ['amount', 'amount', 'source']);
});
