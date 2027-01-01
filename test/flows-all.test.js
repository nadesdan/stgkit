import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, urgentSteps } from '../data/topics.js';
import { FLOWS, flowForTopic } from '../data/flows.js';
import { findTopic } from '../data/guides.js';
import { FIGURES } from '../data/figures.js';
import { CASES } from '../data/cases.js';
import { walk, setAnswer, validateFlow, evaluate, visibleBlocks } from '../js/flow.js';

const sample = (n) => {
  const keys = ['lt', 'lte', 'gt', 'gte'];
  const vals = new Set([n.min, n.max]);
  for (const b of n.branches) {
    const v = b[keys.find((x) => x in b)];
    [v - 0.1, v, v + 0.1].forEach((x) => vals.add(+x.toFixed(2)));
  }
  return [...vals].filter((v) => v >= n.min && v <= n.max).concat('unknown');
};

/** Enumerate every answer combination (choices: all options; numbers: boundary probes). */
function* paths(flow, answers = {}) {
  const r = walk(flow, answers);
  if (r.outcome) { yield r; return; }
  const node = flow.nodes[r.currentId];
  const options = node.type === 'choice' ? node.options.map((o) => o.id) : sample(node);
  for (const v of options) yield* paths(flow, { ...answers, [r.currentId]: v });
}

test('at least 20 topics are fully complete (4 sections, urgent steps, guided flow, source)', () => {
  const complete = TOPICS.filter((t) => flowForTopic(t.id) && urgentSteps(t).length
    && ['assessment', 'management', 'escalation', 'followup'].every((s) => t.sections[s]?.length) && t.sources.main);
  assert.ok(complete.length >= 20, `only ${complete.length}`);
});

for (const flow of Object.values(FLOWS)) {
  test(`flow ${flow.id}: valid graph, every path terminates with content, urgent outcome exists`, () => {
    assert.deepEqual(validateFlow(flow), []);
    let n = 0, urgent = 0;
    for (const r of paths(flow)) {
      n++;
      if (r.outcome.urgent) urgent++;
      const blocks = visibleBlocks(r.outcome, r.path);
      assert.ok(blocks.length && blocks.every((b) => b.steps.length), `${flow.id}:${r.outcomeId} has no visible content`);
    }
    assert.ok(n > 0 && urgent > 0);
    assert.ok(findTopic(flow.topic), `${flow.id}: topic ${flow.topic}`);
  });

  test(`flow ${flow.id}: uncertain answers never fall through to a stable-looking default`, () => {
    // any 'unsure'/'unknown'/'not_*' option must lead to an urgent outcome, a work-up outcome, or a further question
    for (const [id, node] of Object.entries(flow.nodes)) {
      if (node.type !== 'choice') continue;
      for (const o of node.options.filter((x) => /unsure|unknown|not_/.test(x.id))) {
        const tgt = flow.nodes[o.next];
        const ok = tgt.type !== 'outcome' || tgt.urgent || /work|nogas|older|workup|unknown|recheck|watch|mild|other|std|self|^plan$|_iv$/.test(o.next);
        assert.ok(ok, `${flow.id}.${id}.${o.id} -> ${o.next} is not conservative`);
      }
    }
  });
}

test('every flow numeric node: invalid values rejected, unknown handled', () => {
  for (const f of Object.values(FLOWS)) for (const n of Object.values(f.nodes)) if (n.type === 'number') {
    assert.equal(evaluate(n, n.min - 1), null);
    assert.equal(evaluate(n, n.max + 1), null);
    assert.equal(evaluate(n, NaN), null);
    assert.ok(evaluate(n, 'unknown'));
  }
});

// Explicit threshold boundaries: [flow, node, value, expected bucket]
const B = [
  ['wheeze', 'pef', 32.9, 'lt33'], ['wheeze', 'pef', 33, 'sev'], ['wheeze', 'pef', 59.9, 'sev'], ['wheeze', 'pef', 60, 'mod'],
  ['dka', 'kq', 3.49, 'low'], ['dka', 'kq', 3.5, 'mid'], ['dka', 'kq', 5.5, 'mid'], ['dka', 'kq', 5.51, 'high'],
  ['hyperk', 'kval', 6, 'norm'], ['hyperk', 'kval', 6.01, 'sev'],
  ['se', 'glu', 3.9, 'low'], ['se', 'glu', 4, 'ok'],
  ['stroke', 'glu', 3.9, 'low'], ['stroke', 'glu', 4, 'ok'], ['stroke', 'onset', 3, 'early'], ['stroke', 'onset', 3.1, 'late'],
  ['para', 'tm', 3.9, 'early'], ['para', 'tm', 4, 'ok'], ['para', 'tm', 8, 'ok'], ['para', 'tm', 8.1, 'late'],
  ['brady', 'rate', 39, 'slow'], ['brady', 'rate', 40, 'ok'], ['fn', 'hours', 48, 'early'], ['fn', 'hours', 49, 'late'],
  ['hypona', 'na', 119, 'low'], ['hypona', 'na', 120, 'mild'], ['hypok', 'kval', 2.9, 'low'], ['hypok', 'kval', 3, 'mild'], ['hypok', 'kval', 3.5, 'normal'],
  ['bleed', 'hours', 3, 'early'], ['bleed', 'hours', 3.1, 'late'],
];
test('threshold boundaries', () => {
  for (const [f, n, v, want] of B) assert.equal(evaluate(FLOWS[f].nodes[n], v).bucket, want, `${f}.${n}=${v}`);
});

test('DKA: low or unknown potassium gives replacement and no insulin instruction', () => {
  const f = FLOWS.dka;
  const lowK = walk(f, { confirm: 'yes', kq: 3.0 });
  assert.equal(lowK.outcomeId, 'd_lowk');
  const low = JSON.stringify(visibleBlocks(lowK.outcome, lowK.path));
  assert.match(low, /40 mmol/);
  assert.doesNotMatch(low, /unit\/kg/);
  const unk = walk(f, { confirm: 'yes', kq: 'unknown' });
  const u = JSON.stringify(visibleBlocks(unk.outcome, unk.path));
  assert.match(u, /20 mmol/);
  assert.doesNotMatch(u, /unit\/kg/);
});

test('changed answers in other flows re-route and prune (DKA, stroke)', () => {
  let a = { confirm: 'yes', kq: 4 };
  assert.equal(walk(FLOWS.dka, a).outcomeId, 'd_midk');
  a = setAnswer(FLOWS.dka, a, 'confirm', 'no');
  assert.deepEqual(a, { confirm: 'no' });
  let s = { glu: 6, onset: 2, ct: 'isch' };
  s = setAnswer(FLOWS.stroke, s, 'glu', 2);
  assert.deepEqual(s, { glu: 2 });
});

test('topics whose flow was removed keep a Summary with the first treatment', () => {
  for (const [id, first] of [['anaphylaxis', /Adrenaline 1:1000, 0\.5 mL IM/], ['sepsis', /ceftriaxone 2 g[\s\S]*500 mL boluses/], ['hypoglycaemia', /dextrose 50% 50 mL[\s\S]*sugar by mouth/], ['acute-kidney-injury', /calcium gluconate 10%[\s\S]*Indications: refractory/], ['upper-gi-bleed', /1–2 L IV[\s\S]*variceal ligation/]]) {
    assert.equal(flowForTopic(id), null, id);
    assert.match(Object.values(findTopic(id).sections).flat().map((s) => s.t).join('\n'), first, id);
  }
});

test('every flow has at least one fictional case and all cases reach expected outcomes', () => {
  for (const id of Object.keys(FLOWS)) assert.ok(CASES.some((c) => c.flow === id), `no case for ${id}`);
  for (const c of CASES) assert.equal(walk(FLOWS[c.flow], c.answers).outcomeId, c.expect, c.id);
});

test('figures referenced by topics exist and are own-work or placeholder', () => {
  for (const t of TOPICS) for (const f of t.figures || []) assert.ok(['own-work', 'pending'].includes(FIGURES[f]?.permission), `${t.id}:${f}`);
});
