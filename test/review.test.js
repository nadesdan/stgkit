import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS, GUIDES, guideOf, findTopic } from '../data/guides.js';
import { REVIEWS, SIGNOFFS } from '../data/reviews.js';
import { STATES, reviewState, signoffProblem } from '../js/review.js';

const edition = { edition: 'Book A' };
const topic = { id: 'x', sources: { main: { chapterNo: 16, section: '16.1 Asthma', page: '16.1' } } };
const none = () => ({ sourceChecked: null });
const checked = (date) => () => ({ sourceChecked: { date, scope: 'steps' } });
const by = (o) => ({ by: 'Dr T Example', date: '2026-12-29', edition: 'Book A', ...o });
const at = (o) => reviewState(topic, edition, { signoffs: {}, updates: [], checkFor: none, ...o }).state;

test('the four states carry the agreed wording', () => {
  assert.deepEqual(Object.values(STATES), ['Source reconciliation pending', 'Source reconciled, clinician review pending', 'Clinician reviewed', 'Review required following a source update']);
});

test('every topic has a state, an edition, a section and a page', () => {
  for (const t of ALL_TOPICS) {
    const r = reviewState(t, GUIDES[guideOf(t)].edition);
    assert.ok(STATES[r.state] && r.edition && r.section && r.page, t.id);
  }
});

test('a topic moves through the states', () => {
  assert.equal(at({}), 'pending');
  assert.equal(at({ checkFor: checked('2026-12-13') }), 'reconciled');
  assert.equal(at({ signoffs: { x: by() } }), 'reviewed');
});

test('a source update after the check or the sign-off asks for review again', () => {
  const updates = [{ guide: 'adult', chapters: [16], date: '2026-12-30' }];
  assert.equal(at({ updates, checkFor: checked('2026-12-13') }), 'outdated');
  assert.equal(at({ updates, signoffs: { x: by() } }), 'outdated');
  assert.equal(at({ updates, signoffs: { x: by({ date: '2026-12-30' }) } }), 'reviewed');
  assert.equal(at({ updates: [{ ...updates[0], chapters: [3] }], signoffs: { x: by() } }), 'reviewed');
  assert.equal(at({ signoffs: { x: by({ edition: 'Older book' }) } }), 'outdated');
});

test('AI, a role or an unnamed reviewer cannot sign off a topic', () => {
  for (const name of ['', ' ', 'AI', 'Claude', 'Dr Claude Anthropic', 'AI source check (not clinical review)', 'ChatGPT', 'Dr AI Assistant', 'Reviewer', 'The STGkit team', 'Dr', 'Benjamin']) {
    assert.ok(signoffProblem(by({ by: name }), '2026-12-30'), name);
    assert.equal(at({ signoffs: { x: by({ by: name }) } }), 'pending', name);
  }
  for (const name of ['Dr D Benjamin', 'Prof A. van der Merwe', "Sr N O'Brien"]) assert.equal(signoffProblem(by({ by: name }), '2026-12-30'), '', name);
});

test('a sign-off needs a real past date and an edition', () => {
  for (const o of [{ date: '' }, { date: '30/12/2026' }, { date: '2027-01-01' }, { edition: '' }]) assert.ok(signoffProblem(by(o), '2026-12-30'));
});

test('every recorded sign-off is valid and names a topic in the app', () => {
  for (const [id, s] of Object.entries(SIGNOFFS)) { assert.equal(signoffProblem(s), '', id); assert.ok(findTopic(id), id); }
});

test('source checks name real topics and never claim clinical review', () => {
  for (const [id, r] of Object.entries(REVIEWS)) {
    assert.ok(findTopic(id), id);
    assert.match(r.sourceChecked.by, /not clinical review/);
    assert.equal(r.clinicalReview, null, id);
  }
});
