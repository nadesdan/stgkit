// Batch 3 of the clinical review (2026-12-31). Expected values are typed from the printed pages, not from the app's data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { kidCalcs, doseText } from '../js/kid-calc.js';
import { PAEDS_DOSES, PHC_DOSES } from '../data/child-doses.js';
import { KID_DOSES } from '../data/kid-doses.js';
import { TABLE_NOTES } from '../data/dose-limits.js';
import { PAEDS_TOPICS } from '../data/paeds.js';
import { PHC_TOPICS } from '../data/phc.js';

const dose = (topic, label, kg) => {
  const list = topic.startsWith('phc') ? PHC_DOSES : PAEDS_DOSES;
  return doseText(list.find((d) => d.topic === topic && d.label.includes(label)), kg, 'STG');
};
const text = (id) => {
  const t = [...PAEDS_TOPICS, ...PHC_TOPICS].find((x) => x.id === id);
  return Object.values(t.sections).flat().map((s) => s.t).join('\n');
};

test('child nifedipine shows the printed weight list first and names the conflict', () => {
  const at20 = dose('phc-aki', 'nifedipine', 20);
  assert.match(at20, /Printed by weight: 2\.5 mg \(10–25 kg\)[\s\S]*By 0\.25–0\.5 mg\/kg: 5–10 mg[\s\S]*don't agree/);
  assert.doesNotMatch(dose('phc-aki', 'nifedipine', 10), /don't agree/);
  assert.match(dose('phc-aki', 'nifedipine', 25), /2\.5 mg \(10–25 kg\) or 5 mg \(25–50 kg\)/);
  assert.doesNotMatch(dose('phc-aki', 'nifedipine', 8), /Printed by weight/);
  assert.match(dose('phc-aki', 'nifedipine', 60), /Printed by weight: 10 mg \(over 50 kg\)/);
});

test('chlorphenamine is 12 hourly up to 12 kg and 6–8 hourly above', () => {
  assert.match(dose('phc-itch', 'Chlorphenamine', 12), /1 mg .*12 hourly/);
  assert.doesNotMatch(dose('phc-itch', 'Chlorphenamine', 12), /by mouth, 6–8 hourly/);
  assert.match(dose('phc-itch', 'Chlorphenamine', 13), /1\.2 mg .*6–8 hourly/);
});

test('the metronidazole table never shows 2 tablets of 400 mg as a 400 mg dose', () => {
  const out = kidCalcs.kidDose.run({ drug: 'metronidazole', kg: 60 });
  assert.match(out, />55 kg: 400 mg/);
  assert.doesNotMatch(out, /Tablet 400 mg: 2/);
  assert.match(out, /Tablet count not shown/);
  assert.match(kidCalcs.kidDose.run({ drug: 'metronidazole', kg: 30 }), /Tablet 400 mg: ½ tablet/);
});

test('table rows with no lowest weight show the dose by weight as well', () => {
  assert.match(kidCalcs.kidDose.run({ drug: 'morphine', kg: 1.5 }), /By 0\.05 mg\/kg: 0\.075 mg/);
  assert.match(kidCalcs.kidDose.run({ drug: 'hydrocortisone-anaphylaxis', kg: 4 }), /By 5 mg\/kg: 20 mg/);
  assert.doesNotMatch(kidCalcs.kidDose.run({ drug: 'morphine', kg: 10 }), /no lowest weight/);
});

test('every table note belongs to a real row', () => {
  for (const key of Object.keys(TABLE_NOTES)) {
    const [id, band] = key.split('|');
    assert.ok(KID_DOSES.find((t) => t.id === id)?.rows.some((r) => r.band === band), key);
  }
});

test('printed limits and durations are shown with the dose', () => {
  for (const [topic, label, re] of [
    ['paed-diarrhoea-persistent', 'Giardia', /5 days/],
    ['paed-meningitis', 'Contacts', /single 250 mg tablet/],
    ['paed-nas', 'Morphine', /up to 100 mcg\/kg/],
    ['paed-acute-pain', 'Ibuprofen', /Over 3 months only\. At most 40 mg\/kg a day/],
    ['paed-dka-cerebral-oedema', 'Sodium', /over 30 minutes/],
    ['phc-diarrhoea-child', 'Severe', /malnutrition: 10 mL\/kg over 10 minutes/],
    ['paed-asthma-acute', 'Magnesium', /over 2 \(page 15\.24\)/],
    ['paed-pneumonia', 'Severe', /10 mg\/kg clavulanate a day[\s\S]*gives 15/],
    ['paed-uti', 'IV amox', /allows 10/],
  ]) assert.match(dose(topic, label, 10), re, `${topic} ${label}`);
});

test('source conflicts are shown in the topics, not settled', () => {
  for (const id of ['paed-asthma-acute', 'paed-chart-asthma-acute-under6', 'paed-chart-asthma-acute-6to11']) assert.match(text(id), /disagree on ipratropium.*0\.25 mg.*0\.5 mg|disagree on ipratropium.*0\.5 mg.*0\.25 mg/, id);
  for (const id of ['paed-pneumonia', 'paed-pneumonia-special', 'paed-bronchiectasis', 'paed-effusion-abscess', 'paed-uti']) assert.match(text(id), /[Cc]lavulanate.*pharmacist or senior/, id);
  assert.match(text('phc-aki'), /2\.5 mg at 10–25 kg/);
  assert.match(text('phc-anaphylaxis'), /child 0\.01 mL\/kg, not above the adult 0\.5 mL/);
});

test('child TB maximums from chapter 10 are shown', () => {
  assert.match(text('paed-tb-preventive'), /6 months \(maximum 300 mg\)[\s\S]*maximum 1000 mg/);
  assert.match(text('paed-tbm'), /maximum 1000 mg a day.*maximum 40 mg a dose/);
  assert.match(text('paed-tbm'), /Under 3 kg: get expert advice/);
});

test('primary care page numbers are the printed pages, not section numbers', () => {
  const page = (id) => PHC_TOPICS.find((t) => t.id === id).sources.main.page;
  for (const [id, p] of [['phc-aki', '8.6'], ['phc-uti', '8.9'], ['phc-labour', '6.23'], ['phc-diarrhoea-child', '2.11'], ['phc-cholera', '2.8'], ['phc-boil-impetigo', '5.6'], ['phc-diabetic-hypo', '9.13']]) assert.equal(page(id), p, id);
  for (const d of PHC_DOSES) {
    const src = Object.values(PHC_TOPICS.find((t) => t.id === d.topic).sources).find((s) => s.section.split(' ')[0] === d.sec);
    if (src) assert.equal(d.page, src.page, `${d.topic} ${d.label}`);
  }
});
