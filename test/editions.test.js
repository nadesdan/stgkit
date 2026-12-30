import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS, GUIDES, findTopic, guideOf } from '../data/guides.js';
import { PREVIOUS_EDITIONS } from '../data/sources.js';

const text = (id) => JSON.stringify(findTopic(id).sections);

test('adult and primary care cite the 21 December 2026 books, and the replaced books stay on record', () => {
  for (const g of ['adult', 'phc']) {
    assert.equal(GUIDES[g].edition.updated, '2026-12-21');
    assert.match(GUIDES[g].edition.url, /Updated-21-December-2026\.pdf$/);
    const old = PREVIOUS_EDITIONS.find((e) => e.guide === g);
    assert.ok(old && old.url !== GUIDES[g].edition.url);
  }
});

test('every topic names a section and a page, and the page is in the chapter of that section', () => {
  for (const t of ALL_TOPICS) {
    assert.ok(Object.keys(t.sources).length, t.id);
    for (const s of Object.values(t.sources)) {
      assert.ok(s.section && s.page && s.pdfPage, `${t.id} ${s.section}`);
      const n = /^(\d+)[. ]/.exec(s.section);
      if (n && guideOf(t) !== 'paeds') assert.equal(s.page.split('.')[0], n[1], `${t.id} ${s.section} ${s.page}`);
    }
  }
});

test('TB topics cite chapter 27, not the sections it replaced', () => {
  for (const id of ['tuberculosis', 'tuberculosis-resistant']) for (const s of Object.values(findTopic(id).sources)) assert.match(s.section, /^27\./);
});

test('drug-resistant TB gives an action for each QTcF band', () => {
  const t = text('tuberculosis-resistant');
  for (const band of ['QTcF 450 ms or more with symptoms', 'QTcF 450 to under 470 ms', 'QTcF 470 to under 500 ms', 'QTcF 500 ms or more']) assert.ok(t.includes(band), band);
  assert.match(t, /still 500 or more, withhold all QT-prolonging medicines and all TB medicines/);
});

test('drug-sensitive TB covers dolutegravir, kidney, liver and vision', () => {
  const t = text('tuberculosis');
  for (const p of [/dolutegravir: give it twice daily/, /eGFR below 30/, /withhold TB treatment/, /stop ethambutol at once/]) assert.match(t, p);
});

test('the spacer topic shows that the STG gives two ages for the face mask', () => {
  const t = text('inhaler-spacer-devices');
  assert.match(t, /1 to 5 years: face mask required.*AVI\.1.*AVI\.2 differs: mask under 3 years/);
});
