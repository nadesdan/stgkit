import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CALC_GROUPS, calcs } from '../js/calc.js';

test('weight dose with and without concentration', () => {
  assert.equal(calcs.weightDose.run({ dose: 0.1, kg: 70 }), '7 mg');
  assert.equal(calcs.weightDose.run({ dose: 0.1, kg: 70, conc: 2 }), '7 mg = 3.5 mL');
});
test('infusion and fluid', () => {
  assert.equal(calcs.infusion.run({ mgh: 50, conc: 1 }), '50 mL/hour');
  assert.equal(calcs.fluid.run({ mlkg: 20, kg: 65 }), '1300 mL');
});
test('MAP and CrCl', () => {
  assert.equal(calcs.map.run({ sbp: 120, dbp: 60 }), '80 mmHg');
  assert.match(calcs.crcl.run({ age: 60, kg: 80, cr: 100, sex: 'm' }), /^79 mL\/min/);
  assert.match(calcs.crcl.run({ age: 60, kg: 80, cr: 100, sex: 'f' }), /^67 mL\/min/);
});
test('corrections', () => {
  assert.match(calcs.corrNa.run({ na: 125, glu: 35.5 }), /^136\.8 mmol.*0\.3 formula: 134 mmol/);
  assert.equal(calcs.corrCa.run({ ca: 2.0, alb: 20 }), '2.40 mmol/L');
});
test('GCS', () => assert.equal(calcs.gcs.run({ e: 3, v: 4, m: 5 }), 'GCS 12 (E3 V4 M5) · moderate'));
test('bad or missing input gives null, never a number', () => {
  for (const [k, c] of Object.entries(calcs)) assert.equal(c.run({}), null, k);
  assert.equal(calcs.weightDose.run({ dose: -1, kg: 70 }), null);
  assert.equal(calcs.map.run({ sbp: 60, dbp: 120 }), null);
  assert.equal(calcs.gcs.run({ e: 5, v: 1, m: 1 }), null);
  assert.equal(calcs.crcl.run({ age: 60, kg: 80, cr: 100, sex: 'x' }), null);
});

test('GCS severity bands change at 13 and 9', () => {
  assert.match(calcs.gcs.run({ e: 4, v: 4, m: 5 }), /^GCS 13 .*mild$/);
  assert.match(calcs.gcs.run({ e: 2, v: 2, m: 4 }), /^GCS 8 .*severe/);
});

test('emergency chapter calculators match the STG tables', () => {
  assert.match(calcs.burnsFluid.run({ kg: 70, tbsa: 20 }), /^5600 mL in 24 hours: 350 mL\/hour for 8 hours, then 175/);
  assert.match(calcs.burnsFluid.run({ kg: 70, tbsa: 10 }), /oral rehydration/);
  assert.equal(calcs.adrenaline.run({ kg: 70, dose: 0.1 }), '42 mL/hour');
  assert.equal(calcs.adrenaline.run({ kg: 110, dose: 1 }), '660 mL/hour');
  assert.equal(calcs.dobutamine.run({ kg: 70, dose: 10 }), '8.4 mL/hour');
  assert.equal(calcs.gtn.run({ dose: 20, conc: 200 }), '6 mL/hour');
});

test('TB tablets follow the STG Table 27.3 weight bands', () => {
  const t = (kg) => calcs.tbDose.run({ kg });
  const bands = [[25, 2, 1], [29.9, 2, 1], [30, 3], [39.9, 3], [40, 4, 2], [64.9, 4, 2], [65, 5], [90, 5]];
  for (const [kg, n, alt] of bands) {
    assert.equal(t(kg), `2 months: ${n} tablets RHZE daily. Then 4 months: ${n} tablets RH 150/75${alt ? ` (or ${alt} tablet${alt > 1 ? 's' : ''} RH 300/150)` : ''} daily`, `${kg} kg`);
  }
  assert.match(t(24.9), /not covered/);
});

test('HIV chapter dose tables', () => {
  const f = (kg) => calcs.flucytosine.run({ kg });
  assert.equal(f(30), '750 mg 6-hourly');
  assert.equal(f(49.5), '1000 mg 6-hourly');
  assert.equal(f(79), '1750 mg 6-hourly');
  assert.match(f(80), /Outside/);
  assert.match(calcs.pcp.run({ kg: 59 }), /^Oral: 3/);
  assert.match(calcs.pcp.run({ kg: 60 }), /^Oral: 4/);
});

test('DKA formulas from STG 8.6.2', () => {
  assert.equal(calcs.anionGap.run({ na: 140, cl: 100, hco3: 10 }), '30 mmol/L');
  assert.equal(calcs.osmolality.run({ na: 140, k: 4, glu: 40, urea: 10 }), '338 mOsm/L');
});

test('water deficit from STG 7.2.3', () => {
  assert.match(calcs.waterDeficit.run({ wt: 70, factor: 0.6, na: 160 }), /Deficit 5.3 L. First 24 hours 2.6 L: 139 mL\/hour/);
  assert.equal(calcs.waterDeficit.run({ wt: 70, factor: 0.6, na: 140 }), null);
  assert.equal(calcs.waterDeficit.run({ wt: 70, factor: 6, na: 160 }), null);
});

test('stroke calculators from STG 14.1', () => {
  assert.match(calcs.abcd2.run({ age: '1', bp: '1', clin: '2', dm: '0', dur: '0' }), /ABCD2 4 of 7 · high risk/);
  assert.match(calcs.abcd2.run({ age: '0', bp: '1', clin: '1', dm: '0', dur: '1' }), /ABCD2 3 of 7 · below/);
  assert.equal(calcs.alteplase.run({ wt: 70 }), 'Total 63 mg: bolus 6.3 mg, then 56.7 mg over 1 hour');
  assert.match(calcs.alteplase.run({ wt: 120 }), /Total 90 mg: bolus 9 mg/);
});

test('poisoning calculators from STG chapter 19', () => {
  assert.equal(calcs.nac.run({ wt: 70 }), 'First: 14000 mg in 500 mL over 4 hours. Second: 7000 mg in 1000 mL over 16 hours.');
  assert.match(calcs.atropineOp.run({ total: 60, conc: '0.2' }), /Start 6 mg\/hour = 30 mL\/hour/);
  assert.match(calcs.atropineOp.run({ total: 60, conc: '1' }), /= 6 mL\/hour/);
  assert.equal(calcs.ethanolAntidote.run({ wt: 60, drinker: '0.5' }), 'Ethanol 20%: load 240 mL over 15–30 minutes, then 30 mL/hour');
});

test('every calculator belongs to a group that the Tools page shows', () => {
  for (const [k, c] of Object.entries(calcs)) assert.ok(CALC_GROUPS.includes(c.group), k);
});

test('blood calculators from STG chapter 2', () => {
  assert.match(calcs.ivIron.run({ wt: 60, hb: 7 }), /^About 2087 mg total \(iron sucrose 200 mg doses: 11\)\nThe STG says 600 mg/);
  assert.equal(calcs.ivIron.run({ wt: 60, hb: 15 }), null);
  assert.equal(calcs.enoxaparin.run({ wt: 70, renal: '0' }), '105 mg once daily, or 70 mg 12-hourly');
  assert.equal(calcs.enoxaparin.run({ wt: 70, renal: '1' }), '70 mg once daily');
});

test('critical care scores from STG chapter 23', () => {
  assert.match(calcs.sofa.run({ resp: '2', plt: '1', bili: '0', cvs: '3', cns: '1', renal: '2' }), /^SOFA 9 of 24/);
  assert.equal(calcs.sofa.run({ resp: '5', plt: '1', bili: '0', cvs: '3', cns: '1', renal: '2' }), null);
  assert.equal(calcs.camIcu.run({ acute: '1', attention: '2', rass: '1', thinking: '2' }), '6 of 7: severe delirium');
  assert.equal(calcs.camIcu.run({ acute: '0', attention: '1', rass: '1', thinking: '0' }), '2 of 7: no delirium');
});

test('benzodiazepine equivalents from STG 15.8.6', () => {
  assert.match(calcs.benzoEquiv.run({ drug: '6', mg: 4 }), /^Diazepam about 40 mg a day. First reductions: 5 mg/);
  assert.match(calcs.benzoEquiv.run({ drug: '4', mg: 2 }), /^Diazepam about 10–40 mg/);
  assert.equal(calcs.benzoEquiv.run({ drug: '99', mg: 2 }), null);
});

test('pregnancy insulin starting doses from STG 6.2', () => {
  assert.match(calcs.gdmInsulin.run({ wt: 90, plan: '1' }), /^Total 9 units a day: intermediate 3 at bedtime; short-acting 2 before each meal\n/);
  assert.equal(calcs.gdmInsulin.run({ wt: 90, plan: '2' }), 'Total 45 units a day: 30 before breakfast, 15 before supper');
  assert.equal(calcs.gdmInsulin.run({ wt: 10, plan: '1' }), null);
});

test('ectopic methotrexate dose from STG 5.13', () => {
  assert.equal(calcs.mtxEctopic.run({ ht: 160, wt: 65 }), 'Surface area 1.70 m²: methotrexate 85 mg IM');
  assert.equal(calcs.mtxEctopic.run({ ht: 1.6, wt: 65 }), null);
});

test('anaesthesia calculators from STG chapter 12', () => {
  assert.equal(calcs.laMax.run({ drug: '0', wt: 70 }), 'Maximum 210 mg = 21 mL');
  assert.equal(calcs.laMax.run({ drug: '3', wt: 70 }), 'Maximum 140 mg = 28 mL');
  assert.match(calcs.lipidRescue.run({ wt: 70 }), /^Bolus 105 mL over 1 minute, then 17.5 mL\/min/);
  assert.equal(calcs.dantrolene.run({ wt: 70 }), '175 mg IV = 9 vials, repeat to effect');
  assert.equal(calcs.apfel.run({ female: '1', smoke: '1', history: '0', opioid: '1' }), 'Score 3 of 4: about 60% risk (high)');
  assert.equal(calcs.laMax.run({ drug: '0', wt: 0 }), null);
});

test('contrast kidney injury table from STG 22.1', () => {
  assert.equal(calcs.cinRisk.run({ egfr: 90, dm: '0', rf: '0' }), 'Kidney injury risk about 7.5%; dialysis risk about 0.04%');
  assert.equal(calcs.cinRisk.run({ egfr: 15, dm: '1', rf: '4' }), 'Kidney injury risk about 55%; dialysis risk about 13%');
  assert.equal(calcs.cinRisk.run({ egfr: 30, dm: '0', rf: '4' }), 'Kidney injury risk about 25%; dialysis risk about 1.1%');
  assert.equal(calcs.cinRisk.run({ egfr: '', dm: '0', rf: '0' }), null);
});

test('morphine titration worked example from STG 25.1.2', () => {
  assert.equal(calcs.morphineTitrate.run({ dose: 10, extra: 30 }), 'New dose 15 mg 4-hourly; breakthrough dose 15 mg; slow-release equivalent 45 mg 12-hourly');
  assert.equal(calcs.morphineTitrate.run({ dose: 0, extra: 30 }), null);
});

test('surgical cefazolin dose from STG chapter 11', () => {
  assert.equal(calcs.cefazolin.run({ wt: 55, ht: 165, preg: '0' }), 'Cefazolin 1 g IV (BMI 20.2)');
  assert.equal(calcs.cefazolin.run({ wt: 80, ht: 175, preg: '0' }), 'Cefazolin 2 g IV (BMI 26.1)');
  assert.equal(calcs.cefazolin.run({ wt: 100, ht: 160, preg: '0' }), 'Cefazolin 3 g IV (BMI 39.1)');
  assert.equal(calcs.cefazolin.run({ wt: 101, ht: '', preg: '1' }), 'Cefazolin 3 g IV');
  assert.equal(calcs.cefazolin.run({ wt: 80, ht: '', preg: '0' }), null);
});

test('every typed number has a range, and nothing is calculated outside it', () => {
  for (const [k, c] of Object.entries(calcs)) {
    // Mid-range numbers and first choices for every field, then one field at a time pushed out.
    const base = Object.fromEntries(c.fields.map(([n, , , choices, range]) => [n, choices ? choices[0][0] : String((range[0] + range[1]) / 2)]));
    for (const [n, , , choices, range] of c.fields) {
      if (choices) continue;
      assert.ok(range && range[0] < range[1], `${k}.${n}`);
      assert.equal(c.run({ ...base, [n]: String(range[1] * 1.01) }), null, `${k}.${n} high`);
      if (range[0] > 0) assert.equal(c.run({ ...base, [n]: String(range[0] * 0.99) }), null, `${k}.${n} low`);
    }
  }
});

test('typing slips give no answer', () => {
  assert.equal(calcs.alteplase.run({ wt: '700' }), null);
  assert.equal(calcs.weightDose.run({ dose: '5', kg: '700' }), null);
  assert.equal(calcs.crcl.run({ age: '150', kg: '70', cr: '90', sex: 'm' }), null);
  assert.equal(calcs.crcl.run({ age: '60', kg: '70', cr: '0.9', sex: 'm' }), null);
  assert.equal(calcs.corrCa.run({ ca: '2.1', alb: '3.5' }), null);
  assert.equal(calcs.anionGap.run({ na: '14', cl: '100', hco3: '10' }), null);
});

test('extreme but real patients still get an answer', () => {
  assert.ok(calcs.crcl.run({ age: '100', kg: '28', cr: '1800', sex: 'f' }));
  assert.ok(calcs.weightDose.run({ dose: '1', kg: '260' }));
  assert.ok(calcs.osmolality.run({ na: '172', k: '8.5', glu: '95', urea: '70' }));
  assert.ok(calcs.corrCa.run({ ca: '1.1', alb: '9' }));
});
