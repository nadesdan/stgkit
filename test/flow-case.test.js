import test from 'node:test';
import assert from 'node:assert/strict';
import { FLOWS } from '../data/flows.js';
import { newCase, openCase, addStep, goToStep, step, touchCase, caseLapsed, leaveTopic } from '../js/flow-case.js';

const { dka, stroke } = FLOWS;
const MIN = 60000;
const answered = (now) => { newCase(dka, now); addStep({ answers: { confirm: 'yes' }, editing: null }, { now }); addStep({ answers: { confirm: 'yes', sev: 'no' }, editing: null }, { now }); };

test('answers stay while the same topic is open, and end when it is left', () => {
  answered(0);
  leaveTopic('diabetic-ketoacidosis'); // its Summary or Guideline tab
  openCase(dka, MIN);
  assert.deepEqual(step().answers, { confirm: 'yes', sev: 'no' });
  leaveTopic('gout');
  openCase(dka, 2 * MIN);
  assert.deepEqual(step().answers, {});
});

test('a different flow never sees the answers', () => {
  answered(0);
  openCase(stroke, MIN);
  assert.deepEqual(step().answers, {});
  openCase(dka, MIN);
  assert.deepEqual(step().answers, {});
});

test('answers lapse after 15 minutes without use, and the reader is told', () => {
  answered(0);
  assert.equal(touchCase(14 * MIN), true);
  assert.equal(caseLapsed(28 * MIN), false); // use 14 minutes in keeps it going
  assert.equal(caseLapsed(30 * MIN), true);
  assert.equal(touchCase(30 * MIN), false);
  assert.equal(openCase(dka, 30 * MIN).lapsed, true);
  assert.deepEqual(step().answers, {});
  assert.equal(openCase(dka, 60 * MIN).lapsed, false); // nothing had been answered
});

test('Back and Forward move between the steps of one case', () => {
  answered(0);
  const { kase } = openCase(dka, 0);
  assert.ok(goToStep({ id: kase.id, at: 1 }, 0));
  assert.deepEqual(step().answers, { confirm: 'yes' });
  addStep({ answers: { confirm: 'yes', sev: 'yes' }, editing: null }, { now: 0 });
  assert.equal(kase.steps.length, 3); // the old step 2 is gone
  assert.equal(step().answers.sev, 'yes');
});

test('browser history cannot bring back an earlier case', () => {
  answered(0);
  const old = openCase(dka, 0).kase.id;
  newCase(dka, 0);
  assert.equal(goToStep({ id: old, at: 1 }, 0), false);
  assert.equal(goToStep(undefined, 0), false);
  assert.deepEqual(step().answers, {});
});
