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
