import test from 'node:test';
import assert from 'node:assert/strict';
import { FLOWS } from '../data/flows.js';
import { CASES } from '../data/cases.js';
import { walk, setAnswer, visibleBlocks, validateFlow, evaluate } from '../js/flow.js';

const af = FLOWS.af;
const run = (a) => walk(af, a);

test('flow graph is valid (reachable, acyclic, uncertain routes present)', () => {
  assert.deepEqual(validateFlow(af), []);
});

test('urgent route: unstable goes straight to cardioversion outcome', () => {
  const r = run({ stability: 'yes' });
  assert.equal(r.outcomeId, 'unstable');
  assert.ok(r.outcome.urgent);
  assert.match(r.outcome.lead, /cardioversion/i);
});

test('missing findings: unsure stability is treated as unstable, not as stable', () => {
  const r = run({ stability: 'unsure' });
  assert.equal(r.outcomeId, 'unsure_stability');
  assert.ok(r.outcome.urgent);
});

test('missing findings: no ECG routes to get-ECG, never to a rate-control plan', () => {
  const r = run({ stability: 'no', ecg: 'unknown' });
  assert.equal(r.outcomeId, 'no_ecg');
});

test('unanswered question stops the walk at that question', () => {
  assert.equal(run({}).currentId, 'stability');
  assert.equal(run({ stability: 'no' }).currentId, 'ecg');
});

test('onset threshold boundaries: 47.9 early, 48 late, 48.1 late, 0 early', () => {
  const b = (v) => evaluate(af.nodes.onset, v).bucket;
  assert.equal(b(0), 'early');
  assert.equal(b(47.9), 'early');
  assert.equal(b(48), 'late');
  assert.equal(b(48.1), 'late');
  assert.equal(b(720), 'late');
  assert.equal(b('unknown'), 'unknown');
});

test('invalid numeric answers are rejected', () => {
  for (const v of [-1, 721, NaN, Infinity, '12', null]) assert.equal(evaluate(af.nodes.onset, v), null, String(v));
  assert.throws(() => setAnswer(af, {}, 'onset', -5));
});

const base = { stability: 'no', ecg: 'irregular_narrow' };
const text = (a) => visibleBlocks(run(a).outcome, run(a).path).map((b) => b.steps.map((s) => s.t).join(' ')).join(' | ');

test('plan content follows onset and heart-failure answers', () => {
  assert.match(text({ ...base, onset: 6, hf: 'no' }), /DC cardioversion only if haemodynamically unstable/);
  assert.match(text({ ...base, onset: 48, hf: 'no' }), /No immediate DC cardioversion/);
  assert.match(text({ ...base, onset: 'unknown', hf: 'no' }), /Treat as >48 h/);
  assert.match(text({ ...base, onset: 6, hf: 'yes' }), /carvedilol/);
  assert.match(text({ ...base, onset: 6, hf: 'yes' }), /Avoid atenolol and verapamil/);
  assert.match(text({ ...base, onset: 6, hf: 'unsure' }), /atenolol and verapamil are contraindicated in heart failure/i);
  assert.doesNotMatch(text({ ...base, onset: 6, hf: 'yes' }), /verapamil 40/);
});

test('pre-excitation outcome warns against AV-nodal blockers', () => {
  const r = run({ stability: 'no', ecg: 'preexcited' });
  assert.equal(r.outcomeId, 'preexcitation');
  assert.match(r.outcome.lead, /Avoid AV-nodal/);
});

test('changed answers: earlier change re-routes and drops stale downstream answers', () => {
  let a = { stability: 'no', ecg: 'irregular_narrow', onset: 6, hf: 'no' };
  assert.equal(run(a).outcomeId, 'plan');
  a = setAnswer(af, a, 'stability', 'yes');
  assert.equal(run(a).outcomeId, 'unstable');
  assert.deepEqual(a, { stability: 'yes' }); // stale ecg/onset/hf removed
  a = setAnswer(af, a, 'stability', 'no');
  assert.equal(run(a).currentId, 'ecg'); // must be re-answered, no silent reuse
});

test('changed answers: changing onset keeps later valid answers and flips the block', () => {
  let a = { ...base, onset: 6, hf: 'no' };
  a = setAnswer(af, a, 'onset', 72);
  assert.equal(a.hf, 'no');
  assert.match(text(a), /No immediate DC cardioversion/);
});

test('fictional cases reach their expected outcomes', () => {
  for (const c of CASES) assert.equal(walk(FLOWS[c.flow], c.answers).outcomeId, c.expect, c.id);
});
