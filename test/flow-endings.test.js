// Fictional answers for every ending of every flow, with the advice each must and must not carry.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { coverage } from '../tools/flow-coverage.mjs';
import { FLOWS } from '../data/flows.js';
import { findTopic } from '../data/guides.js';
import { walk, visibleBlocks, unsureAnswers } from '../js/flow.js';
import { CASES, byQuestion } from './flow-cases.js';

const shown = (r) => [r.outcome.title, r.outcome.lead, ...visibleBlocks(r.outcome, r.path).flatMap((b) => b.steps.map((x) => x.t))].join('\n');
const first = (r) => visibleBlocks(r.outcome, r.path)[0].steps[0].t;
for (const [id, rows] of Object.entries(CASES)) {
  test(`flow ${id}: every ending is reached and carries the right advice`, () => {
    for (const [given, ending, must, mustNot] of rows) {
      const answers = byQuestion(FLOWS[id], given);
      const r = walk(FLOWS[id], answers);
      const name = `${id} ${JSON.stringify(answers)}`;
      assert.equal(r.outcomeId, ending, name);
      assert.match(shown(r), must, name);
      if (mustNot) assert.doesNotMatch(shown(r), mustNot, name);
    }
    const taken = new Set(rows.flatMap(([given]) => walk(FLOWS[id], byQuestion(FLOWS[id], given)).path.map((p) => `${p.nodeId}:${p.bucket}`)));
    const choices = Object.entries(FLOWS[id].nodes).flatMap(([k, n]) => (n.type === 'choice' ? n.options.map((o) => `${k}:${o.id}`) : n.type === 'number' ? [...n.branches, n.else, n.unknown].map((b) => `${k}:${b.bucket}`) : []));
    assert.deepEqual(choices.filter((c) => !taken.has(c)), [], 'answers without a case');
    const endings = Object.keys(FLOWS[id].nodes).filter((k) => FLOWS[id].nodes[k].type === 'outcome');
    assert.deepEqual(endings.filter((k) => !rows.some((row) => row[1] === k)), [], 'endings without a case');
  });
}

test('the coverage page is up to date', () => assert.equal(readFileSync(new URL('../docs/FLOW_COVERAGE.md', import.meta.url), 'utf8').replace(/\r/g, ''), coverage()));

test('every flow has cases', () => assert.deepEqual(Object.keys(FLOWS).filter((id) => !CASES[id]), []));

test('the time-critical step comes first', () => {
  assert.match(first(walk(FLOWS.stroke, { glu: 6, onset: 2, ct: 'isch' })), /not give aspirin/);
  assert.match(first(walk(FLOWS.stroke, { glu: 6, onset: 5, sah: 'no', bleed: 'yes' })), /Aspirin 300 mg/);
  assert.match(first(walk(FLOWS.pph, { loss: 'yes', stage: 'yes', htn: 'yes' })), /Avoid ergometrine/);
  assert.match(FLOWS.se.nodes.glu.now[0].t, /lorazepam 4 mg/);
});

test('a step taken from another topic names a real one', () => {
  for (const f of Object.values(FLOWS)) for (const n of Object.values(f.nodes)) {
    for (const x of [...(n.now || []), ...(n.blocks || []).flatMap((b) => b.steps)]) if (x.from) assert.ok(findTopic(x.from)?.sources, `${f.id}: ${x.from}`);
  }
});

test('advice the STG does not print is labelled, and cites no page', () => {
  for (const f of Object.values(FLOWS)) for (const [id, n] of Object.entries(f.nodes)) {
    for (const x of [...(n.now || []), ...(n.blocks || []).flatMap((b) => b.steps)]) {
      if (x.app) assert.ok(!x.from && !x.src || f.id === 'hyperk', `${f.id}.${id}: ${x.t}`);
      else assert.doesNotMatch(x.t, /senior (help|advice|input|review)|answer again|change the answer/i, `${f.id}.${id}`);
    }
  }
});

test('unsure answers are named, except where the STG says what to do', () => {
  const names = (id, given) => unsureAnswers(FLOWS[id], walk(FLOWS[id], byQuestion(FLOWS[id], given)).path);
  assert.deepEqual(names('snake', ['unsure']), ['Neurotoxicity']);
  assert.deepEqual(names('snake', ['yes']), []);
  assert.deepEqual(names('dka', ['yes', 'unknown']), []);
  assert.deepEqual(names('para', ['single', 'unknown']), []);
});
