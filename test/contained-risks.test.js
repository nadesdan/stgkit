// High-risk findings held back until a specialist settles them. What each must and must not show was written from
// the cited pages before the change, not read back from the app. Rows are in CLINICAL_REVIEW.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { findTopic, ALL_TOPICS } from '../data/guides.js';
import { FLOWS } from '../data/flows.js';
import { walk, visibleBlocks } from '../js/flow.js';
import { PHC_DOSES } from '../data/child-doses.js';
import { doseText } from '../js/kid-calc.js';
import { calcs } from '../js/calc.js';
import { EML_CONFLICTS } from '../data/eml-conflicts.js';

const steps = (id) => Object.values(findTopic(id).sections).flat().map((x) => x.t);
const end = (id, answers) => { const r = walk(FLOWS[id], answers); return visibleBlocks(r.outcome, r.path).flatMap((b) => b.steps.map((x) => x.t)).join('\n'); };

test('stroke: no aspirin dose unless a scan has excluded bleeding (row 52)', () => {
  const doses = /spirin \d+ ?mg/;
  for (const onset of [0, 3, 3.1, 24, 'unknown']) for (const sah of ['yes', 'no', 'unsure']) for (const ct of ['haem', 'isch', 'unsure']) for (const bleed of ['yes', 'no', 'unsure']) {
    const given = doses.test(end('stroke', { glu: 6, onset, ct, sah, bleed }));
    assert.equal(given, onset > 3 && sah === 'no' && bleed === 'yes', JSON.stringify({ onset, sah, bleed }));
  }
  for (const id of ['stroke', 'phc-stroke']) {
    const s = steps(id); const dose = s.findIndex((t) => /spirin 300 mg/.test(t));
    assert.match(s[dose + 1], /does not ask for .* first[\s\S]*NICE NG128/, `${id}: the conflict sits beside the dose`);
  }
});

test('DKA with potassium below 3.5: nothing tells the reader to run insulin (row 10)', () => {
  const low = end('dka', { confirm: 'yes', kq: 3.4 });
  assert.doesNotMatch(low, /continue insulin|\d+ units|unit\/kg/i);
  assert.match(low, /senior advice before starting insulin/);
  assert.match(end('dka', { confirm: 'yes', kq: 'unknown' }), /Do not give insulin while the potassium is not known/);
});

test('eclampsia: an unclear recurrence is not treated as another seizure (row 36)', () => {
  const at = (refit) => end('ecl', { loaded: 'yes', tox: 'no', refit });
  assert.match(at('yes'), /magnesium 2 g/);
  assert.doesNotMatch(at('unsure'), /\d g\b/);
});

test('hyperkalaemia: ECG changes outside the STG rule lead with senior help and give no dose (row 31)', () => {
  for (const a of [{ kval: 'unknown', ecg_nok: 'yes' }, { kval: 5.9, ecg: 'yes' }]) {
    assert.match(end('hyperk', a), /^Get senior help now/);
    assert.doesNotMatch(end('hyperk', a), /\d+ (mL|mg|units)/);
  }
});

test('newborn ceftriaxone: both STG lines are quoted and neither is chosen (row 27)', () => {
  const s = steps('phc-sick-neonate');
  assert.ok(s.every((t) => !/ceftriaxone \d+ mg\/kg/.test(t) || /not jaundiced or premature/.test(t)));
  const conflict = s.find((t) => /even if jaundiced/.test(t));
  assert.ok(/only if jaundice has been excluded/.test(conflict) && /specialist advice/.test(conflict));
  assert.ok(/jaundice has been excluded/.test(EML_CONFLICTS[1477].stg) && /specialist advice/.test(EML_CONFLICTS[1477].stg) && !/15 times/.test(EML_CONFLICTS[1477].stg));
  for (const id of ['phc-fever', 'phc-septic-arthritis', 'phc-newborn-eye', 'phc-diarrhoea-child', 'phc-dysentery', 'phc-shock']) {
    const list = steps(id); const dose = list.findIndex((t) => /ceftriaxone \d+ mg\/kg/.test(t));
    assert.match(list[dose + 1], /jaundiced or premature newborn/, id);
  }
  for (const id of ['phc-sick-neonate', 'phc-fever', 'phc-septic-arthritis', 'phc-newborn-eye', 'phc-dysentery']) {
    const row = PHC_DOSES.find((d) => d.topic === id && /ceftriaxone/i.test(d.label));
    assert.match(doseText(row, 3, 'Primary care STG'), /Jaundiced or premature newborn: get neonatal specialist advice first/, id);
  }
});

test('child lipid emulsion: no figure whose unit is in doubt is shown (rows 15 and 19)', () => {
  for (const t of ALL_TOPICS.filter((x) => x.guide === 'paeds')) for (const x of Object.values(t.sections).flat()) {
    if (/lipid/i.test(x.t)) assert.deepEqual((x.t.match(/\d[\d.]* ?m[gL]\/kg\S*/g) || []).filter((d) => d !== '1.5 mL/kg,'), [], `${t.id}: ${x.t}`);
  }
  assert.ok(steps('paed-neonatal-seizures').filter((t) => /lipid/i.test(t)).every((t) => !/\d\/kg|\d m[gL]/.test(t)));
  assert.match(calcs.lipidRescue.run({ wt: 70 }), /^Bolus 105 mL/); // Adult STG 12.6.2 prints mL/kg throughout
  assert.equal(calcs.lipidRescue.run({ wt: 20 }), null);
});

test('emergency flows: an "Unsure" answer never leads straight to a treatment that depends on it (row 53)', () => {
  const at = (id, a) => end(id, a);
  assert.doesNotMatch(at('ahf', { perf: 'unsure' }), /obutamine/);
  assert.doesNotMatch(at('pe', { shock: 'no', dx: 'yes', rx: 'unsure' }), /warfarin 5 mg|Rivaroxaban 15/);
  assert.doesNotMatch(at('hte', { organ: 'yes', type: 'unsure' }), /abetalol IV/);
  assert.doesNotMatch(at('delir', { agit: 'yes', withdraw: 'unsure' }), /(lorazepam|clonazepam|diazepam|haloperidol) \d/i);
  assert.doesNotMatch(at('bleed', { trauma: 'unsure' }), /acid 1 g/);
  assert.doesNotMatch(at('brady', { arrest: 'no', sympt: 'yes', block: 'unsure' }), /tropine \d|orphine \d/);
});

test('chest pain: a thrombolytic dose only when time and contraindications are both answered (row 54)', () => {
  for (const time of ['early', 'pain', 'late', 'unsure']) for (const contra of ['yes', 'no', 'unsure']) {
    const given = /treptokinase 1\.5|lteplase \(max/.test(end('cp', { haemo: 'no', ecg: 'stemi', time, contra }));
    assert.equal(given, ['early', 'pain'].includes(time) && contra === 'no', `${time} ${contra}`);
  }
});

test('asthma: one severe feature outranks a good peak flow (row 55)', () => {
  assert.match(end('wheeze', { lt: 'no', pef: 90, sevf: 'yes' }), /ipratropium 0\.5 mg/);
});

test('snakebite: swelling with abnormal clotting shows both antivenoms and who gets each (row 56)', () => {
  const t = end('snake', { neuro: 'no', haem: 'yes', both: 'yes' });
  assert.match(t, /raised INR/); assert.match(t, /puff adder 80 mL/); assert.match(t, /monovalent antivenom 20 mL/);
});

test('emergency summaries: disputed doses show both printed figures (rows 74, 75, 78)', () => {
  const sed = steps('paed-sedation').filter((t) => /haloperidol/i.test(t)).join(' ');
  assert.match(sed, /0\.05 mg\/kg a day/); assert.match(sed, /0\.15 mg\/kg a day/); assert.match(sed, /specialist advice/);
  for (const id of ['snakebite', 'phc-snakebite']) { const t = steps(id).join(' '); assert.match(t, /2\.5 cm an hour/); assert.match(t, /5 cm an hour in the adult|5 cm an hour here/); }
  assert.match(steps('paed-snakebite').join(' '), /20 mL to adults and children alike/);
  assert.match(steps('phc-sexual-assault').join(' '), /45 kg and over, all once: azithromycin 1 g, metronidazole and ceftriaxone/);
});

test('emergency summaries: reasons not to give a medicine are all shown (rows 76, 77, 79)', () => {
  assert.match(steps('paed-rsi').join(' '), /malignant hyperthermia/);
  assert.match(steps('phc-stemi').join(' '), /bleeding disorder/);
  assert.match(steps('atrial-fibrillation').join(' '), /No DOAC with active bleeding/);
  assert.match(steps('paed-tbi').join(' '), /sodium is over 160/);
});

test('non-emergency topics: printed limits sit beside the medicine (row 81)', () => {
  for (const id of ['phc-dysentery', 'phc-fever', 'phc-uti', 'phc-postpartum-infection', 'phc-pneumonia-adult']) assert.match(steps(id).join(' '), /calcium-containing fluids/, id);
  for (const id of ['chronic-pain', 'rheumatoid-arthritis', 'osteoarthritis-spondylo', 'phc-osteoarthritis', 'phc-gout', 'phc-rheumatoid']) assert.match(steps(id).join(' '), /No NSAID in pregnancy/, id);
  for (const id of ['phc-ckd', 'phc-hypertension', 'paed-heart-failure', 'paed-hypertension', 'paed-neonatal-heart-failure']) assert.match(steps(id).join(' '), /renal artery stenosis/, id);
});

test('pneumonia: an unsure severity gives no antibiotic dose (row 80)', () => {
  assert.doesNotMatch(end('cap', { danger: 'unsure' }), /ceftriaxone|azithromycin|moxifloxacin/i);
});
