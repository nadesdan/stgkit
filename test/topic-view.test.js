import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS, findTopic } from '../data/guides.js';
import { STEP_MARKS } from '../data/step-marks.js';
import { doseParts, stepText, urgentHtml, sectionsHtml } from '../js/topic-view.js';

// Each medicine or sentence starts its own line, so it counts as a new word.
const words = (html) => html.replace(/<span class="rx/g, ' $&').replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
// The words and numbers of a step. A dose line may move a route behind its amount and drop a comma, so order and punctuation are left out.
const tokens = (s) => s.toLowerCase().split(/\s+/).map((x) => x.replace(/^[,.;:]+|[,.;:]+$/g, '')).filter(Boolean).sort().join(' ');
const shown = (html) => [...html.matchAll(/<li class="[^"]*">([\s\S]*?)<\/li>/g)].map((m) => tokens(words(m[1])));
const pageOf = (t) => urgentHtml(t) + sectionsHtml(t, '');

test('every step of every topic is on its page once, with every word and number', () => {
  for (const t of ALL_TOPICS) {
    const steps = Object.values(t.sections).flat().map((s) => tokens(s.t));
    assert.deepEqual(shown(pageOf(t)).sort(), steps.sort(), t.id);
  }
});

test('urgent steps are in the urgent card and the rest are in the sections', () => {
  for (const t of ALL_TOPICS) {
    const all = Object.values(t.sections).flat();
    assert.equal(shown(urgentHtml(t)).length, all.filter((s) => s.urgent).length, t.id);
  }
});

test('route, frequency and duration are set apart after a dose', () => {
  assert.deepEqual(doseParts('IV daily for 3 days.'), { parts: ['IV', 'daily', 'for 3 days'], rest: '.' });
  assert.deepEqual(doseParts('slow IV (at least 60 minutes) daily for 3 days'), { parts: ['slow IV', '(at least 60 minutes)', 'daily', 'for 3 days'], rest: '' });
  assert.deepEqual(doseParts('8-hourly (ampicillin group)'), { parts: ['8-hourly'], rest: ' (ampicillin group)' });
  assert.deepEqual(doseParts('if the patient is stable'), { parts: [], rest: 'if the patient is stable' });
});

test('a unit that continues after the dose is not pushed away from it', () => {
  const step = Object.values(findTopic('paed-burns').sections).flat().find((s) => s.t.startsWith('Second 24 hours'));
  assert.ok(words(stepText(step)).includes('1.5 mL/kg/% burn'));
});

test('each marked step exists once, and the DKA potassium warning comes before any insulin dose', () => {
  for (const [id, marks] of Object.entries(STEP_MARKS)) {
    const steps = Object.values(findTopic(id).sections).flat();
    for (const [kind, start] of marks) {
      assert.ok(['warning', 'unclear'].includes(kind), id);
      assert.equal(steps.filter((s) => s.t.startsWith(start)).length, 1, `${id}: ${start}`);
    }
  }
  const page = pageOf(findTopic('diabetic-ketoacidosis'));
  const warning = page.indexOf('<li class="warning">');
  assert.ok(warning > 0 && warning < page.indexOf('0.1 unit/kg/hour'));
  assert.ok(warning < page.indexOf('id="acc"'), 'in the urgent card');
});

test('the topic\'s own tables open Management, or follow the sections when there is no Management', () => {
  const t = (management) => ({ id: 'x', sections: { assessment: [{ t: 'Look.' }], management } });
  assert.match(sectionsHtml(t([{ t: 'Treat.' }]), '<figure>'), /id="p-management"[^>]*><figure>/);
  assert.match(sectionsHtml(t([]), '<figure>'), /<\/div><figure>$/);
});
