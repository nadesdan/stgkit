// Fictional answers for every ending of the flows rebuilt in Phase 7, with the advice each must and must not carry.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FLOWS } from '../data/flows.js';
import { findTopic } from '../data/guides.js';
import { walk, visibleBlocks } from '../js/flow.js';

const shown = (r) => [r.outcome.title, r.outcome.lead, ...visibleBlocks(r.outcome, r.path).flatMap((b) => b.steps.map((x) => x.t))].join('\n');
const first = (r) => visibleBlocks(r.outcome, r.path)[0].steps[0].t;
const INSULIN_DOSE = /\d+ units|unit\/kg/;

// [answers, ending, must show, must not show]
const CASES = {
  hyperk: [
    [{ kval: 6.1 }, 'k_sev', /Calcium gluconate[\s\S]*insulin 10 units[\s\S]*Salbutamol[\s\S]*dialysis/],
    [{ kval: 6, ecg: 'no' }, 'k_recheck', /Repeat/, INSULIN_DOSE],
    [{ kval: 5.8, ecg: 'yes' }, 'k_ecg', /senior help/, INSULIN_DOSE],
    [{ kval: 5.8, ecg: 'unsure' }, 'k_noecg', /12-lead ECG/, INSULIN_DOSE],
    [{ kval: 'unknown', ecg_nok: 'yes' }, 'k_ecg_nok', /senior help[\s\S]*does not say/, INSULIN_DOSE],
    [{ kval: 'unknown', ecg_nok: 'unsure' }, 'k_nok', /urgent potassium/, INSULIN_DOSE],
  ],
  hypok: [
    [{ kval: 'unknown' }, 'k_unknown', /urgent potassium/, /\d+ mmol/],
    [{ kval: 2.4, sympt: 'yes' }, 'k_iv', /40 mmol in 1 L/],
    [{ kval: 2.4, sympt: 'unsure' }, 'k_senior', /senior advice/, /40 mmol/],
    [{ kval: 3.2, sympt_mild: 'no', vomit: 'no' }, 'k_oral', /1200 mg/, /40 mmol/],
    [{ kval: 3.5 }, 'k_normal', /not hypokalaemia/, /\d+ mmol in/],
    [{ kval: 7 }, 'k_high', /no potassium[\s\S]*hyperkalaemia/, /\d+ mmol in/],
  ],
  stroke: [
    [{ glu: 2.1 }, 'st_hypo', /Dextrose 50%/, /Aspirin/],
    [{ glu: 'unknown' }, 'st_noglu', /capillary glucose/, /Aspirin/],
    [{ glu: 6, onset: 2, ct: 'isch' }, 'st_early', /not give aspirin[\s\S]*Refer immediately/, /Aspirin \d+|aspirin \d+/],
    [{ glu: 6, onset: 3, ct: 'unsure' }, 'st_early', /thrombolysis/, /Aspirin \d+|aspirin \d+/],
    [{ glu: 6, onset: 3.1, sah: 'no' }, 'st_late', /Aspirin 300 mg/, /alteplase/],
    [{ glu: 6, onset: 30, sah: 'unsure' }, 'st_check', /not give aspirin/, /alteplase|spirin \d+/],
    [{ glu: 6, onset: 30, sah: 'yes' }, 'st_haem', /not give aspirin[\s\S]*CT/, /alteplase|spirin \d+/],
    [{ glu: 6, onset: 'unknown' }, 'st_time', /last known well[\s\S]*does not cover/, /spirin \d+/],
  ],
  dka: [
    [{ confirm: 'no' }, 'd_not', /HHS/, INSULIN_DOSE],
    [{ confirm: 'unsure' }, 'd_work', /under 20 years/, INSULIN_DOSE],
    [{ confirm: 'yes', kq: 'unknown' }, 'd_nok', /20 mmol to 1 L of fluid once urine output/, INSULIN_DOSE],
    [{ confirm: 'yes', kq: 3.4 }, 'd_lowk', /senior advice before[\s\S]*40 mmol per 1 L/, INSULIN_DOSE],
    [{ confirm: 'yes', kq: 3.5 }, 'd_midk', /50 mL\/kg in the first 4 hours[\s\S]*20 mmol per 1 L[\s\S]*0\.1 unit\/kg\/hour/],
    [{ confirm: 'yes', kq: 5.6 }, 'd_highk', /no potassium while[\s\S]*0\.1 unit\/kg\/hour/, /\d+ mmol per 1 L/],
  ],
  se: [
    [{ seiz: 'no' }, 'e_self', /lasts 5 minutes/],
    [{ seiz: 'yes', glu: 6, resp: 'yes' }, 'e_stopped', /respiratory depression/, /has not been checked/],
    [{ seiz: 'yes', glu: 'unknown', resp: 'yes' }, 'e_stopped', /has not been checked/],
    [{ seiz: 'yes', glu: 6, resp: 'unsure' }, 'e_unsure', /senior help/, /phenytoin 20/],
    [{ seiz: 'unsure', glu: 2, resp_low: 'no' }, 'e_second', /phenytoin 20 mg\/kg[\s\S]*levetiracetam/],
  ],
  hypo: [
    [{ glu: 4 }, 'g_ok', /not confirmed/, /Dextrose/],
    [{ glu: 'unknown' }, 'g_unknown', /finger-prick[\s\S]*Dextrose 50%/],
    [{ glu: 2.1, swallow: 'yes' }, 'g_oral', /15 g\) sugar/],
    [{ glu: 2.1, swallow: 'unsure' }, 'g_iv', /Dextrose 50% 50 mL/, /15 g/],
  ],
  sepsis: [
    [{ sbp: 'unknown' }, 's_nobp', /Measure BP[\s\S]*ceftriaxone 2 g[\s\S]*500 mL/],
    [{ sbp: 89 }, 's_shock', /ceftriaxone 2 g[\s\S]*500 mL[\s\S]*adrenaline/],
    [{ sbp: 90 }, 's_sepsis', /ceftriaxone 2 g/],
  ],
  pph: [
    [{ loss: 'yes', stage: 'no' }, 'p_first', /Oxytocin 20 units/],
    [{ loss: 'yes', stage: 'yes', htn: 'no' }, 'p_ergo', /ergometrine 0\.5 mg/],
    [{ loss: 'yes', stage: 'yes', htn: 'unsure' }, 'p_noergo', /Avoid ergometrine/, /ergometrine 0\.5 mg/],
    [{ loss: 'no' }, 'p_watch', /oxytocin/],
  ],
  ecl: [
    [{ loaded: 'no' }, 'e_load', /4 g in 200 mL/],
    [{ loaded: 'unsure' }, 'e_unsure', /chart[\s\S]*senior help/, /5 g IM/],
    [{ loaded: 'yes', tox: 'unsure' }, 'e_tox', /calcium gluconate/],
    [{ loaded: 'yes', tox: 'no', refit: 'yes' }, 'e_refit', /2 g over 10 minutes/],
    [{ loaded: 'yes', tox: 'no', refit: 'no' }, 'e_maint', /5 g IM/],
  ],
};

for (const [id, rows] of Object.entries(CASES)) {
  test(`flow ${id}: every ending is reached and carries the right advice`, () => {
    for (const [answers, ending, must, mustNot] of rows) {
      const r = walk(FLOWS[id], answers);
      const name = `${id} ${JSON.stringify(answers)}`;
      assert.equal(r.outcomeId, ending, name);
      assert.match(shown(r), must, name);
      if (mustNot) assert.doesNotMatch(shown(r), mustNot, name);
    }
    const endings = Object.keys(FLOWS[id].nodes).filter((k) => FLOWS[id].nodes[k].type === 'outcome');
    assert.deepEqual(endings.filter((k) => !rows.some((row) => row[1] === k)), [], 'endings without a case');
  });
}

test('the time-critical step comes first', () => {
  assert.match(first(walk(FLOWS.stroke, { glu: 6, onset: 2, ct: 'isch' })), /not give aspirin/);
  assert.match(first(walk(FLOWS.stroke, { glu: 6, onset: 5, sah: 'no' })), /Aspirin 300 mg/);
  assert.match(first(walk(FLOWS.pph, { loss: 'yes', stage: 'yes', htn: 'yes' })), /Avoid ergometrine/);
  assert.match(FLOWS.se.nodes.glu.now[0].t, /lorazepam 4 mg/);
});

test('a step taken from another topic names a real one', () => {
  for (const f of Object.values(FLOWS)) for (const n of Object.values(f.nodes)) {
    for (const x of [...(n.now || []), ...(n.blocks || []).flatMap((b) => b.steps)]) if (x.from) assert.ok(findTopic(x.from)?.sources, `${f.id}: ${x.from}`);
  }
});
