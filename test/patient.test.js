import test from 'node:test';
import assert from 'node:assert/strict';
import { setPatient, getPatient, clearPatient, fillFor, EXPIRY_MS, markTyped, clearTyped, calcLapsed, changedFrom } from '../js/patient.js';
import { explain } from '../js/problem.js';
import { calcs } from '../js/calc.js';
import { kidCalcs } from '../js/kid-calc.js';

test('patient details are validated, expire and can be cleared', () => {
  assert.ok(setPatient({ age: '', kg: 70 }));
  assert.ok(setPatient({ age: 30, kg: 0 }));
  assert.ok(setPatient({ age: 30, kg: 70, cr: -1 }));
  assert.ok(setPatient({ age: 30, kg: 7 }));
  assert.ok(setPatient({ age: 30, kg: 700 }));
  assert.ok(setPatient({ age: 30, kg: 70, cr: 0.9 }));
  assert.equal(setPatient({ age: 18, unit: 'months', kg: 11 }, 0), '');
  assert.equal(getPatient(EXPIRY_MS).years, 1.5);
  assert.equal(getPatient(EXPIRY_MS + 1), null);
  setPatient({ age: 30, kg: 70 }, 0); clearPatient();
  assert.equal(getPatient(0), null);
});

test('child and adult calculators are never filled from the wrong patient', () => {
  const fields = [['age', 'Age', 'years'], ['kg', 'Weight', 'kg'], ['cr', 'Creatinine', 'µmol/L']];
  setPatient({ age: 4, kg: 16 }, 0);
  assert.deepEqual(fillFor(fields, true, getPatient(0)).values, { age: 4, kg: 16 });
  assert.deepEqual(fillFor(fields, false, getPatient(0)).values, {});
  setPatient({ age: 30, kg: 70, cr: 90 }, 0);
  assert.deepEqual(fillFor(fields, true, getPatient(0)).values, {});
  assert.deepEqual(fillFor(fields, false, getPatient(0)).values, { age: 30, kg: 70, cr: 90 });
  clearPatient();
});

test('patient sex reaches the sex field', () => {
  setPatient({ age: 30, kg: 70, cr: 90, sex: 'f' }, 0);
  assert.equal(fillFor(calcs.crcl.fields, false, getPatient(0)).values.sex, 'f');
  clearPatient();
});

test('a calculator says which input is missing or unusable', () => {
  const c = calcs.weightDose;
  assert.equal(explain(c.fields, { dose: '', kg: '', conc: '' }), 'Still needed: Dose per kg, Weight');
  assert.match(explain(c.fields, { dose: '5', kg: '-1', conc: '' }), /Weight cannot be below 0/);
  assert.equal(explain(c.fields, { dose: '5', kg: '700', conc: '' }), 'Weight 700 is outside this calculator’s range (20–300 kg). Check the number.');
  assert.match(explain(c.fields, { dose: '', kg: '700', conc: '' }), /^Weight 700 is outside/);
  assert.match(explain(calcs.map.fields, { sbp: '60', dbp: '120' }), /outside what this calculator accepts/);
  for (const calc of Object.values({ ...calcs, ...kidCalcs })) assert.ok(explain(calc.fields, {}).length);
});

test('typed numbers lapse after 15 minutes, with or without patient details', () => {
  clearPatient(); clearTyped();
  assert.equal(calcLapsed(1e9), false);
  markTyped(0);
  assert.equal(calcLapsed(EXPIRY_MS), false);
  assert.equal(calcLapsed(EXPIRY_MS + 1), true);
  // Later use of either one keeps both.
  setPatient({ age: 30, kg: 70 }, 1000);
  assert.equal(calcLapsed(EXPIRY_MS + 1000), false);
  assert.equal(calcLapsed(EXPIRY_MS + 1001), true);
  clearPatient(); clearTyped();
  assert.equal(calcLapsed(1e9), false);
});

test('a filled number that is typed over is named', () => {
  const fields = [['age', 'Age'], ['kg', 'Weight'], ['cr', 'Creatinine']];
  assert.deepEqual(changedFrom(fields, { age: 30, kg: 70 }, { age: '30', kg: '70', cr: '90' }), []);
  assert.deepEqual(changedFrom(fields, { age: 30, kg: 70 }, { age: '30', kg: '90' }), ['Weight']);
  assert.deepEqual(changedFrom(fields, { age: 30, kg: 70 }, { age: '', kg: '70' }), ['Age']);
});
