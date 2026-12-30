import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS, findTopic } from '../data/guides.js';
import { urgentSteps } from '../data/topics.js';
import { FLOWS } from '../data/flows.js';
import { FIGURES } from '../data/figures.js';

const dka = findTopic('diabetic-ketoacidosis');

test('adult DKA: the potassium warning comes before every insulin dose', () => {
  assert.ok(dka.summary.indexOf('potassium') < dka.summary.indexOf('insulin 0.1'), 'summary line');
  assert.match(dka.summary, /below 3\.5 mmol\/L, get senior advice/);
  const urgent = urgentSteps(dka).map((x) => x.t);
  assert.ok(urgent.some((t) => /before starting insulin/.test(t) && /3\.5 mmol\/L/.test(t)), 'shown in the urgent box, above all other steps');
  const steps = dka.sections.management.map((x) => x.t);
  const warn = steps.findIndex((t) => /Check potassium before starting insulin/.test(t));
  const dose = steps.findIndex((t) => /0\.1 unit\/kg\/hour/.test(t));
  assert.ok(warn >= 0 && warn < dose);
});

test('adult DKA: the app says the STG is silent and sets no rule of its own', () => {
  const warning = dka.sections.management.find((x) => /Check potassium before/.test(x.t)).t;
  assert.match(warning, /STG does not say whether to delay/);
  assert.doesNotMatch(warning, /do not (start|give) insulin/i);
});

test('adult DKA flow: low potassium leads with senior advice and gives no insulin dose', () => {
  const steps = FLOWS.dka.nodes.d_lowk.blocks.flatMap((b) => b.steps);
  assert.match(steps[0].t, /senior advice before starting insulin/);
  assert.ok(steps[0].urgent);
  assert.ok(steps.every((x) => !/unit\/kg/.test(x.t)));
});

test('potassium counted in ampoules always states the strength', () => {
  const text = [
    ...ALL_TOPICS.flatMap((t) => [t.summary, ...Object.values(t.sections).flat().map((x) => x.t)]),
    ...Object.values(FLOWS).flatMap((f) => Object.values(f.nodes).flatMap((n) => (n.blocks || []).flatMap((b) => b.steps.map((x) => x.t)))),
    ...Object.values(FIGURES).flatMap((f) => (f.rows || []).flat()),
  ].filter((t) => /potassium/i.test(t) && /\d+\s+(mL\s+)?ampoules?|\bone\b.*ampoule|\btwo\b.*ampoule/i.test(t));
  assert.ok(text.length >= 3);
  for (const t of text) assert.match(t, /15%/, t);
});
