import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../data/topics.js';
import { calcs } from '../js/calc.js';
import { TOOL_LINKS } from '../data/tool-links.js';

test('every calculator link names a real calculator and real topics', () => {
  const ids = new Set(TOPICS.map((t) => t.id));
  for (const [key, list] of Object.entries(TOOL_LINKS)) {
    assert.ok(calcs[key], key);
    for (const id of list) assert.ok(ids.has(id), `${key}: ${id}`);
  }
});

test('emergency topics filed elsewhere all exist', async () => {
  const { EMERGENCY_ELSEWHERE } = await import('../data/emergency-ids.js');
  const ids = new Set(TOPICS.map((t) => t.id));
  for (const id of EMERGENCY_ELSEWHERE) assert.ok(ids.has(id), id);
});

test('every topic under the Emergency button is marked as an emergency', async () => {
  const { GUIDES, findTopic, guideOf, isEmergency } = await import('../data/guides.js');
  for (const [g, { emergencies }] of Object.entries(GUIDES)) {
    for (const [id] of emergencies) {
      const t = findTopic(id);
      assert.ok(t && guideOf(t) === g && isEmergency(t), `${g}: ${id}`);
    }
  }
});

test('a guided flow offers a calculator only where its ending gives that medicine or sum', async () => {
  const { FLOW_TOOLS } = await import('../data/tool-links.js');
  const { FLOWS } = await import('../data/flows.js');
  const { ADULT_CASES } = await import('./expected/calculators.js');
  const names = { dobutamine: /dobutamine 5/i, gtn: /GTN IV|glyceryl trinitrate IV/i, enoxaparin: /1\.5 mg\/kg daily/, nac: /N-acetylcysteine/, atropineOp: /10% of the total bolus/, alteplase: /alteplase IV 0\.9 mg\/kg/, osmolality: /osmolality/ };
  const checked = new Set(ADULT_CASES.map(([key]) => key));
  for (const [ending, keys] of Object.entries(FLOW_TOOLS)) {
    const nodes = Object.values(FLOWS).map((f) => f.nodes[ending]).filter(Boolean);
    assert.equal(nodes.length, 1, ending);
    assert.equal(nodes[0].type, 'outcome', ending);
    const text = nodes[0].blocks.flatMap((b) => b.steps.map((s) => s.t)).join(' ');
    for (const key of keys) {
      assert.ok(calcs[key] && checked.has(key), `${key} needs a hand-worked case`);
      assert.match(text, names[key], `${ending}: ${key}`);
    }
  }
});
