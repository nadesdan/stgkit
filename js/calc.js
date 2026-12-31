// Pure bedside arithmetic. No drug doses are chosen here: the clinician enters the dose.
import { outOfRange } from './problem.js';

const num = (v) => (v === '' || v === null || v === undefined ? NaN : Number(v));
const ok = (...v) => v.every((x) => Number.isFinite(x));
const r1 = (x) => Math.round(x * 10) / 10;
// Doses and rates under 1 keep 2 figures, so a real dose never shows as 0.
const fine = (x) => (x >= 1 ? r1(x) : Number(x.toPrecision(2)));
// Shown under the answer when the dose typed is outside the range the STG prints.
const outside = (x, lo, hi, text) => (x < lo || x > hi ? `\nCheck: outside the STG range, ${text}` : '');

export const CALC_GROUPS = ['Doses and fluids', 'Heart and circulation', 'Kidney and electrolytes', 'Infections', 'Blood', 'Neurology', 'Poisoning', 'Anaesthesia and pain', 'Critical care', 'Obstetrics', 'Mental health'];
export const calcs = {
  weightDose: { group: 'Doses and fluids', source: 'Arithmetic: dose per kg × weight.', title: 'Weight-based dose', fields: [['dose', 'Dose per kg', 'mg/kg'], ['kg', 'Weight', 'kg'], ['conc', 'Concentration (optional)', 'mg/mL']],
    run: ({ dose, kg, conc }) => {
      dose = num(dose); kg = num(kg); conc = num(conc);
      if (!ok(dose, kg) || dose <= 0 || kg <= 0) return null;
      const mg = dose * kg;
      return ok(conc) && conc > 0 ? `${fine(mg)} mg = ${fine(mg / conc)} mL` : `${fine(mg)} mg`;
    } },
  infusion: { group: 'Doses and fluids', source: 'Arithmetic: dose per hour ÷ concentration.', title: 'Infusion rate', fields: [['mgh', 'Dose wanted', 'mg per hour'], ['conc', 'Concentration', 'mg/mL']],
    run: ({ mgh, conc }) => {
      mgh = num(mgh); conc = num(conc);
      if (!ok(mgh, conc) || mgh <= 0 || conc <= 0) return null;
      return `${fine(mgh / conc)} mL/hour`;
    } },
  fluid: { group: 'Doses and fluids', source: 'Arithmetic: volume per kg × weight.', title: 'Fluid volume', fields: [['mlkg', 'Volume per kg', 'mL/kg'], ['kg', 'Weight', 'kg']],
    run: ({ mlkg, kg }) => {
      mlkg = num(mlkg); kg = num(kg);
      if (!ok(mlkg, kg) || mlkg <= 0 || kg <= 0) return null;
      return `${Math.round(mlkg * kg)} mL`;
    } },
  burnsFluid: { group: 'Doses and fluids', source: 'STG 20.16: 4 mL × weight × % burn of sodium chloride 0.9% in 24 hours, half in the first 8 hours. For burns over 10% TBSA.', notes: ['Aim for urine output 0.5 mL/kg/hour and adjust to the response.', 'The adult STG does not say whether the first 8 hours start at the burn or on arrival, or how to count fluid already given. This is the full 24-hour plan: get senior advice if the patient arrives late or has had fluid.'], title: 'Burns fluid (adults)', fields: [['kg', 'Weight', 'kg'], ['tbsa', 'Burn', '% TBSA']],
    run: ({ kg, tbsa }) => {
      kg = num(kg); tbsa = num(tbsa);
      if (!ok(kg, tbsa) || kg <= 0 || tbsa <= 0 || tbsa > 100) return null;
      if (tbsa <= 10) return 'Burns of 10% or less: STG gives oral rehydration solution';
      const total = 4 * kg * tbsa;
      return `${Math.round(total)} mL in 24 hours: ${Math.round(total / 16)} mL/hour for 8 hours, then ${Math.round(total / 32)} mL/hour for 16 hours`;
    } },
  adrenaline: { group: 'Heart and circulation', source: 'Arithmetic for the STG dilution (chapter 20): adrenaline 10 mg in 1 L sodium chloride 0.9% (10 mcg/mL).', title: 'Adrenaline infusion rate', fields: [['kg', 'Weight', 'kg'], ['dose', 'Dose wanted', 'mcg/kg/min']],
    run: ({ kg, dose }) => {
      kg = num(kg); dose = num(dose);
      if (!ok(kg, dose) || kg <= 0 || dose <= 0) return null;
      return `${fine(dose * kg * 6)} mL/hour${outside(dose, 0.01, 1, '0.01–1 mcg/kg/min (23.3.1, page 23.4)')}${dose < 0.05 && dose >= 0.01 ? '\nThe emergencies chapter starts at 0.05 mcg/kg/min (20.7, page 20.12)' : ''}`;
    } },
  dobutamine: { group: 'Heart and circulation', source: 'Arithmetic for the STG dilution (20.12.3): dobutamine 250 mg made up to 50 mL (5 mg/mL).', notes: ['In the STG rate table the row labelled 2 mcg/kg/min matches 2.5 mcg/kg/min. This calculator uses the dose you type.'], title: 'Dobutamine infusion rate', fields: [['kg', 'Weight', 'kg'], ['dose', 'Dose wanted', 'mcg/kg/min']],
    run: ({ kg, dose }) => {
      kg = num(kg); dose = num(dose);
      if (!ok(kg, dose) || kg <= 0 || dose <= 0) return null;
      return `${fine((dose * kg * 60) / 5000)} mL/hour${outside(dose, 5, 20, '5–20 mcg/kg/min (20.10, page 20.18)')}${dose > 10 && dose <= 20 ? '\nIn cardiogenic shock the STG range is 5–10 mcg/kg/min (20.12.3, page 20.25)' : ''}`;
    } },
  gtn: { group: 'Heart and circulation', source: 'Arithmetic: dose per minute × 60 ÷ concentration. Dilutions as in STG 20.10.', title: 'Glyceryl trinitrate infusion rate', fields: [['dose', 'Dose wanted', 'mcg/min'], ['conc', 'Concentration', '', [['100', '100 mcg/mL'], ['200', '200 mcg/mL'], ['400', '400 mcg/mL']]]],
    run: ({ dose, conc }) => {
      dose = num(dose); conc = num(conc);
      if (!ok(dose, conc) || dose <= 0 || conc <= 0) return null;
      return `${fine((dose * 60) / conc)} mL/hour${outside(dose, 5, 200, '5–200 mcg/min (3.2.2, page 3.11)')}`;
    } },
  tbDose: { group: 'Infections', source: 'STG 27.1.1, Table 27.3 (10 December 2026): drug-sensitive TB, 12 years and older, by body weight. Adjust as weight changes.', notes: ['Continue RH for 7 months, not 4, in TB meningitis and bone or joint TB.', 'Check the latest national TB guideline.'], title: 'TB tablets by weight', fields: [['kg', 'Current weight', 'kg']],
    run: ({ kg }) => {
      kg = num(kg);
      if (!ok(kg) || kg <= 0) return null;
      if (kg < 25) return 'Under 25 kg: not covered by the STG table';
      const [n, alt] = kg < 30 ? [2, ' (or 1 tablet RH 300/150)'] : kg < 40 ? [3, ''] : kg < 65 ? [4, ' (or 2 tablets RH 300/150)'] : [5, ''];
      return `2 months: ${n} tablets RHZE daily. Then 4 months: ${n} tablets RH 150/75${alt} daily`;
    } },
  flucytosine: { group: 'Infections', source: 'STG 10.2.4.2, Table 10.9: flucytosine by weight (cryptococcal meningitis).', notes: ['Adjust the dose in kidney impairment.'], title: 'Flucytosine dose by weight', fields: [['kg', 'Weight', 'kg']],
    run: ({ kg }) => {
      kg = num(kg);
      if (!ok(kg) || kg <= 0) return null;
      if (kg < 30 || kg >= 80) return 'Outside the STG table (30–79 kg): use 25 mg/kg 6-hourly and get advice';
      return `${750 + 250 * (Math.floor(kg / 10) - 3)} mg 6-hourly`;
    } },
  pcp: { group: 'Infections', source: 'STG 10.2.9: cotrimoxazole for Pneumocystis pneumonia, 21 days.', notes: ['Monitor FBC and potassium. Prednisone if hypoxic.'], title: 'Pneumocystis cotrimoxazole dose', fields: [['kg', 'Weight', 'kg']],
    run: ({ kg }) => {
      kg = num(kg);
      if (!ok(kg) || kg <= 0) return null;
      return kg < 60 ? 'Oral: 3 tablets of 80/400 mg 6-hourly. IV: 240/1200 mg 6-hourly' : 'Oral: 4 tablets of 80/400 mg 6-hourly. IV: 320/1600 mg 6-hourly';
    } },
  map: { group: 'Heart and circulation', source: 'Standard bedside estimate, (SBP + 2 × DBP) ÷ 3. Not from the STG.', title: 'Mean arterial pressure', fields: [['sbp', 'Systolic', 'mmHg'], ['dbp', 'Diastolic', 'mmHg']],
    run: ({ sbp, dbp }) => {
      sbp = num(sbp); dbp = num(dbp);
      if (!ok(sbp, dbp) || sbp <= 0 || dbp <= 0 || dbp > sbp) return null;
      return `${Math.round((sbp + 2 * dbp) / 3)} mmHg`;
    } },
  crcl: { group: 'Kidney and electrolytes', source: 'Cockcroft and Gault, Nephron 1976. Not from the STG, which uses CKD-EPI eGFR for dosing in kidney disease.', title: 'Creatinine clearance (Cockcroft-Gault)', fields: [['age', 'Age', 'years'], ['kg', 'Weight', 'kg'], ['cr', 'Creatinine', 'µmol/L'], ['sex', 'Sex', '', [['m', 'Male'], ['f', 'Female']]]],
    run: ({ age, kg, cr, sex }) => {
      age = num(age); kg = num(kg); cr = num(cr);
      const s = String(sex || '').toLowerCase();
      if (!ok(age, kg, cr) || age <= 0 || kg <= 0 || cr <= 0 || !['m', 'f'].includes(s)) return null;
      const v = ((140 - age) * kg * (s === 'f' ? 1.04 : 1.23)) / cr;
      return `${Math.round(v)} mL/min (actual body weight; adjust in obesity or oedema)`;
    } },
  waterDeficit: { group: 'Kidney and electrolytes', source: 'STG 7.2.3. Total body water factor: 0.6 men, 0.5 women and elderly men, 0.45 elderly women. Rise above 140 only; recheck sodium often.', title: 'Water deficit (hypernatraemia)', fields: [['wt', 'Weight', 'kg'], ['factor', 'Body water factor', '', [['0.6', 'Men'], ['0.5', 'Women, elderly men'], ['0.45', 'Elderly women']]], ['na', 'Sodium', 'mmol/L']],
    run: ({ wt, factor, na }) => {
      wt = num(wt); factor = num(factor); na = num(na);
      if (!ok(wt, factor, na) || wt <= 0 || ![0.6, 0.5, 0.45].includes(factor) || na <= 145) return null;
      const deficit = wt * factor * (1 - 140 / na);
      const day = Math.min(deficit, deficit * 10 / (na - 140));
      return `Deficit ${r1(deficit)} L. First 24 hours ${r1(day)} L: ${Math.round(day * 1000 / 24 + 30)} mL/hour (includes 30 mL/hour losses).`;
    } },
  anionGap: { group: 'Kidney and electrolytes', source: 'STG 8.6.2: Na − (Cl + HCO3). Normal about 12; above 20 in DKA.', title: 'Anion gap', fields: [['na', 'Sodium', 'mmol/L'], ['cl', 'Chloride', 'mmol/L'], ['hco3', 'Bicarbonate', 'mmol/L']],
    run: ({ na, cl, hco3 }) => {
      na = num(na); cl = num(cl); hco3 = num(hco3);
      if (!ok(na, cl, hco3) || na <= 0 || cl <= 0 || hco3 < 0) return null;
      return `${r1(na - (cl + hco3))} mmol/L`;
    } },
  osmolality: { group: 'Kidney and electrolytes', source: 'STG 8.6.2: 2 × (Na + K) + glucose + urea. HHS: above 320.', title: 'Calculated osmolality', fields: [['na', 'Sodium', 'mmol/L'], ['k', 'Potassium', 'mmol/L'], ['glu', 'Glucose', 'mmol/L'], ['urea', 'Urea', 'mmol/L']],
    run: ({ na, k, glu, urea }) => {
      na = num(na); k = num(k); glu = num(glu); urea = num(urea);
      if (!ok(na, k, glu, urea) || na <= 0 || k <= 0 || glu < 0 || urea < 0) return null;
      return `${r1(2 * (na + k) + glu + urea)} mOsm/L`;
    } },
  corrNa: { group: 'Kidney and electrolytes', source: 'STG 8.6.2 (DKA and HHS) rough guide: sodium + glucose ÷ 3. Second figure: the common 0.3 per mmol/L formula (after Katz, 1973).', title: 'Sodium corrected for glucose', fields: [['na', 'Sodium', 'mmol/L'], ['glu', 'Glucose', 'mmol/L']],
    run: ({ na, glu }) => {
      na = num(na); glu = num(glu);
      if (!ok(na, glu) || na <= 0 || glu <= 0) return null;
      return `${r1(na + glu / 3)} mmol/L (STG rough guide). 0.3 formula: ${r1(na + 0.3 * (glu - 5.5))} mmol/L`;
    } },
  corrCa: { group: 'Kidney and electrolytes', source: 'Common form of Payne et al., BMJ 1973. The STG refers to corrected calcium but gives no formula.', title: 'Calcium corrected for albumin', fields: [['ca', 'Calcium', 'mmol/L'], ['alb', 'Albumin', 'g/L']],
    run: ({ ca, alb }) => {
      ca = num(ca); alb = num(alb);
      if (!ok(ca, alb) || ca <= 0 || alb <= 0) return null;
      return `${(Math.round((ca + 0.02 * (40 - alb)) * 100) / 100).toFixed(2)} mmol/L`;
    } },
  ivIron: { group: 'Blood', source: 'STG 2.1.1: 0.66 × weight × (100 − Hb × 100 ÷ 14.8). Use with a specialist; check the product leaflet.', title: 'Total IV iron dose', fields: [['wt', 'Weight', 'kg'], ['hb', 'Haemoglobin', 'g/dL']],
    run: ({ wt, hb }) => {
      wt = num(wt); hb = num(hb);
      if (!ok(wt, hb) || wt < 30 || wt > 300 || hb <= 0 || hb >= 14.8) return null;
      const mg = Math.round(0.66 * wt * (100 - hb * 100 / 14.8));
      return `About ${mg} mg total (iron sucrose 200 mg doses: ${Math.ceil(mg / 200)})${mg > 600 ? '\nThe STG says 600 mg to start, in three divided doses, is usually adequate (page 2.3)' : ''}`;
    } },
  enoxaparin: { group: 'Blood', source: 'STG 2.8.2: treatment 1.5 mg/kg daily or 1 mg/kg 12-hourly; eGFR below 30: 1 mg/kg daily. Morbid obesity: ask a specialist.', title: 'Enoxaparin treatment dose', fields: [['wt', 'Weight', 'kg'], ['renal', 'eGFR below 30', '', [['0', 'No'], ['1', 'Yes']]]],
    run: ({ wt, renal }) => {
      wt = num(wt); renal = num(renal);
      if (!ok(wt, renal) || wt < 30 || wt > 300 || ![0, 1].includes(renal)) return null;
      return renal ? `${Math.round(wt)} mg once daily` : `${Math.round(1.5 * wt)} mg once daily, or ${Math.round(wt)} mg 12-hourly`;
    } },
  sofa: { group: 'Critical care', source: 'STG 23.10, Table 23.6. The table prints 10–11 for 2 points on coma scale; 10–12 used here as in the original SOFA (Vincent, 1996).', title: 'SOFA score', fields: [
    ['resp', 'PaO2/FiO2 (mmHg)', '', [['0', '400 or more'], ['1', 'below 400'], ['2', 'below 300'], ['3', 'below 200 on support'], ['4', 'below 100 on support']]],
    ['plt', 'Platelets (×10⁹/L)', '', [['0', '150 or more'], ['1', 'below 150'], ['2', 'below 100'], ['3', 'below 50'], ['4', 'below 20']]],
    ['bili', 'Bilirubin (µmol/L)', '', [['0', 'below 20'], ['1', '20–32'], ['2', '33–101'], ['3', '102–204'], ['4', 'over 204']]],
    ['cvs', 'Circulation (mcg/kg/min)', '', [['0', 'MAP 70 or more'], ['1', 'MAP below 70'], ['2', 'Dobutamine, or dopamine under 5'], ['3', 'Adrenaline 0.1 or less'], ['4', 'Adrenaline over 0.1']]],
    ['cns', 'Glasgow Coma Scale', '', [['0', '15'], ['1', '13–14'], ['2', '10–12'], ['3', '6–9'], ['4', 'below 6']]],
    ['renal', 'Creatinine (µmol/L) or urine', '', [['0', 'below 110'], ['1', '110–170'], ['2', '171–299'], ['3', '300–440 or urine under 500 mL/day'], ['4', 'over 440 or urine under 200 mL/day']]]],
    run: (v) => {
      const x = ['resp', 'plt', 'bili', 'cvs', 'cns', 'renal'].map((k) => num(v[k]));
      if (!ok(...x) || x.some((n) => !Number.isInteger(n) || n < 0 || n > 4)) return null;
      return `SOFA ${x.reduce((a, b) => a + b, 0)} of 24. A rise of 2 or more with infection means sepsis.`;
    } },
  camIcu: { group: 'Critical care', source: 'STG 23.6.3, Table 23.5 (CAM-ICU-7).', title: 'CAM-ICU-7 delirium score', fields: [
    ['acute', 'Acute change or fluctuation', '', [['0', 'No'], ['1', 'Yes']]],
    ['attention', 'Letters SAVEAHAART correct', '', [['0', '8 or more'], ['1', '4–7'], ['2', '0–3']]],
    ['rass', 'RASS now', '', [['0', '0'], ['1', '+1 or −1'], ['2', 'above +1 or below −1']]],
    ['thinking', 'Questions and command correct', '', [['0', '4 or more'], ['1', '2–3'], ['2', '1 or none']]]],
    run: (v) => {
      const x = ['acute', 'attention', 'rass', 'thinking'].map((k) => num(v[k]));
      if (!ok(...x) || x.some((n, i) => !Number.isInteger(n) || n < 0 || n > (i ? 2 : 1))) return null;
      const t = x.reduce((a, b) => a + b, 0);
      return `${t} of 7: ${t <= 2 ? 'no delirium' : t <= 5 ? 'mild to moderate delirium' : 'severe delirium'}`;
    } },
  benzoEquiv: { group: 'Mental health', source: 'STG 15.8.6: approximate equivalents of diazepam 5 mg, and Table 15.1 reduction steps. Estimates only.', title: 'Benzodiazepine to diazepam', fields: [
    ['drug', 'Medicine', '', [['0', 'Alprazolam'], ['1', 'Bromazepam'], ['2', 'Clobazam'], ['3', 'Chlordiazepoxide'], ['4', 'Clonazepam'], ['5', 'Flunitrazepam'], ['6', 'Lorazepam'], ['7', 'Nitrazepam'], ['8', 'Oxazepam'], ['9', 'Temazepam'], ['10', 'Zolpidem'], ['11', 'Zopiclone']]], ['mg', 'Total daily dose', 'mg']],
    run: ({ drug, mg }) => {
      const eq = [[0.25],[1.5],[10],[12.5],[0.25,1],[0.5],[0.5],[5],[15],[10],[10],[7.5]][num(drug)];
      mg = num(mg);
      if (!eq || !ok(mg) || mg <= 0 || mg > 2000) return null;
      const [hi, lo] = [5 * mg / eq[0], 5 * mg / (eq[1] || eq[0])];
      const step = (x) => (x > 50 ? 10 : x >= 30 ? 5 : x >= 20 ? 2.5 : 1.25);
      const steps = step(lo) === step(hi) ? step(hi) : `${step(lo)}–${step(hi)}`;
      return `Diazepam about ${lo === hi ? r1(hi) : r1(lo) + '–' + r1(hi)} mg a day. First reductions: ${steps} mg a day every 1–2 weeks.`;
    } },
  gdmInsulin: { group: 'Obstetrics', source: 'STG 6.2: starting doses; adjust daily to glucose profiles. Metformin is continued with the 0.1 units/kg regimen.', title: 'Starting insulin in pregnancy', fields: [['wt', 'Weight', 'kg'], ['plan', 'Regimen', '', [['1', 'Meals + bedtime'], ['2', 'Twice-daily biphasic']]]],
    run: ({ wt, plan }) => {
      wt = num(wt); plan = num(plan);
      if (!ok(wt, plan) || wt < 35 || wt > 250 || ![1, 2].includes(plan)) return null;
      const r = Math.round;
      if (plan === 2) { const t = 0.5 * wt; const am = r(r(t) * 2 / 3); return `Total ${r(t)} units a day: ${am} before breakfast, ${r(t) - am} before supper`; }
      const t = 0.1 * wt;
      // Whole units that add up to the total. The STG splits two thirds equally over the meals; a unit left over goes to the earliest.
      const night = r(r(t) / 3), day = r(t) - night;
      const meals = [0, 1, 2].map((i) => Math.floor(day / 3) + (i < day % 3 ? 1 : 0));
      return `Total ${r(t)} units a day: intermediate ${night} at bedtime; short-acting ${meals[0] === meals[2] ? `${meals[0]} before each meal` : `${meals.join(' + ')} before breakfast, lunch and supper`}\nRounded to whole units by this app. Exact: ${r1(t)} a day, ${r1(t / 3)} at bedtime, ${r1(t * 2 / 9)} before each meal`;
    } },
  mtxEctopic: { group: 'Obstetrics', source: 'STG 5.13: 50 mg/m², surface area = √(height × weight ÷ 3600). Check the eligibility criteria first.', title: 'Methotrexate for ectopic pregnancy', fields: [['ht', 'Height', 'cm'], ['wt', 'Weight', 'kg']],
    run: ({ ht, wt }) => {
      ht = num(ht); wt = num(wt);
      if (!ok(ht, wt) || ht < 120 || ht > 220 || wt < 30 || wt > 250) return null;
      const bsa = Math.sqrt(ht * wt / 3600);
      return `Surface area ${bsa.toFixed(2)} m²: methotrexate ${Math.round(50 * bsa)} mg IM`;
    } },
  laMax: { group: 'Anaesthesia and pain', source: 'STG 12.9: lidocaine 3 mg/kg, lidocaine with adrenaline 7 mg/kg, bupivacaine 2 mg/kg. Sick or elderly patients need less.', title: 'Local anaesthetic maximum', fields: [
    ['drug', 'Solution', '', [['0', 'Lidocaine 1%'], ['1', 'Lidocaine 2%'], ['2', 'Lidocaine 2% with adrenaline'], ['3', 'Bupivacaine 0.5%']]], ['wt', 'Weight', 'kg']],
    run: ({ drug, wt }) => {
      const d = [[3, 10], [3, 20], [7, 20], [2, 5]][num(drug)];
      wt = num(wt);
      if (!d || !ok(wt) || wt < 30 || wt > 100) return null;
      const mg = d[0] * wt;
      return `Maximum ${r1(mg)} mg = ${r1(mg / d[1])} mL`;
    } },
  lipidRescue: { group: 'Anaesthesia and pain', source: 'STG 12.6.2: lipid emulsion 20% for local anaesthetic toxicity.', title: 'Lipid emulsion rescue', fields: [['wt', 'Weight', 'kg']],
    run: ({ wt }) => {
      wt = num(wt);
      if (!ok(wt) || wt < 30 || wt > 200) return null;
      return `Bolus ${r1(1.5 * wt)} mL over 1 minute, then ${r1(0.25 * wt)} mL/min (${r1(0.5 * wt)} mL/min if BP stays low). Limit about ${r1(10 * wt)} mL in 30 minutes.`;
    } },
  dantrolene: { group: 'Anaesthesia and pain', source: 'STG 12.6.1: 2.5 mg/kg, repeated to effect. 20 mg vials assumed (the STG example: 175 mg = 9 vials).', title: 'Dantrolene (malignant hyperthermia)', fields: [['wt', 'Weight', 'kg']],
    run: ({ wt }) => {
      wt = num(wt);
      if (!ok(wt) || wt < 30 || wt > 200) return null;
      return `${r1(2.5 * wt)} mg IV = ${Math.ceil(2.5 * wt / 20)} vials, repeat to effect`;
    } },
  apfel: { group: 'Anaesthesia and pain', source: 'STG 12.6.5.1, post-operative nausea and vomiting risk table.', title: 'PONV risk (Apfel)', fields: [
    ['female', 'Female', '', [['0', 'No'], ['1', 'Yes']]], ['smoke', 'Non-smoker', '', [['0', 'No'], ['1', 'Yes']]], ['history', 'Previous PONV or motion sickness', '', [['0', 'No'], ['1', 'Yes']]], ['opioid', 'Post-op opioids', '', [['0', 'No'], ['1', 'Yes']]]],
    run: (v) => {
      const x = ['female', 'smoke', 'history', 'opioid'].map((k) => num(v[k]));
      if (!ok(...x) || x.some((n) => n !== 0 && n !== 1)) return null;
      const t = x.reduce((a, b) => a + b, 0);
      return `Score ${t} of 4: about ${[10, 20, 40, 60, 80][t]}% risk (${['low', 'low', 'medium', 'high', 'high'][t]})`;
    } },
  cinRisk: { group: 'Kidney and electrolytes', source: 'STG 22.1: chance of a 25% creatinine rise after cardiac catheterisation with 200 mL non-ionic contrast. Other procedures and volumes differ.', title: 'Contrast kidney injury risk', fields: [
    ['egfr', 'eGFR', 'mL/min'], ['dm', 'Diabetes', '', [['0', 'No'], ['1', 'Yes']]], ['rf', 'Other risk factor', '', [['0', 'None'], ['1', 'Anaemia'], ['2', 'Over 75 years'], ['3', 'Heart failure or low BP'], ['4', 'More than one']]]],
    run: ({ egfr, dm, rf }) => {
      egfr = num(egfr); dm = num(dm); rf = num(rf);
      if (!ok(egfr, dm, rf) || egfr < 1 || egfr > 200) return null;
      // The printed rows share 60, 40 and 20. On the line, the higher-risk row is used.
      const row = egfr > 60 ? 0 : egfr > 40 ? 1 : egfr > 20 ? 2 : 3;
      const t = [[['7.5', '7.5', '7.5', '15', '15'], ['7.5', '15', '15', '15', '15'], ['7.5', '15', '15', '15', '25'], ['15', '15', '25', '25', '25']],
        [['7.5', '15', '15', '15', '25'], ['15', '15', '15', '25', '25'], ['15', '25', '25', '25', '25'], ['15', '25', '25', '25', '55']]];
      const risk = t[dm]?.[row][rf];
      if (!risk) return null;
      return `Kidney injury risk about ${risk}%; dialysis risk about ${{ '7.5': '0.04', 15: '0.12', 25: '1.1', 55: '13' }[risk]}%`;
    } },
  morphineTitrate: { group: 'Anaesthesia and pain', source: 'STG 25.1.2: add the day\u2019s breakthrough total divided by 6 to each 4-hourly dose. For cancer and serious-illness pain; check sedation and breathing first.', title: 'Oral morphine titration', fields: [['dose', 'Current 4-hourly dose', 'mg'], ['extra', 'Breakthrough total in 24 hours', 'mg']],
    run: ({ dose, extra }) => {
      dose = num(dose); extra = num(extra);
      if (!ok(dose, extra) || dose <= 0 || dose > 500 || extra < 0 || extra > 3000) return null;
      const next = dose + extra / 6;
      return `New dose ${r1(next)} mg 4-hourly; breakthrough dose ${r1(next)} mg; slow-release equivalent ${r1(next * 3)} mg 12-hourly`;
    } },
  cefazolin: { group: 'Infections', source: 'STG chapter 11, surgical antibiotic prophylaxis dosage recommendations. One dose before incision.', title: 'Cefazolin surgical prophylaxis', fields: [['wt', 'Weight', 'kg'], ['ht', 'Height (not needed in pregnancy)', 'cm'], ['preg', 'Pregnant', '', [['0', 'No'], ['1', 'Yes']]]],
    run: ({ wt, ht, preg }) => {
      wt = num(wt); preg = num(preg);
      if (!ok(wt, preg) || wt < 30 || wt > 300) return null;
      if (preg === 1) return `Cefazolin ${wt < 60 ? 1 : wt <= 100 ? 2 : 3} g IV`;
      ht = num(ht);
      if (!ok(ht) || ht < 120 || ht > 230) return null;
      const bmi = wt / (ht / 100) ** 2;
      return `Cefazolin ${wt >= 120 || bmi > 35 ? 3 : wt < 60 ? 1 : 2} g IV (BMI ${r1(bmi)})`;
    } },
  nac: { group: 'Poisoning', source: 'STG 19.5.1 (IV): 200 mg/kg in 500 mL dextrose 5% over 4 hours, then 100 mg/kg in 1000 mL over 16 hours.', title: 'Acetylcysteine (paracetamol)', fields: [['wt', 'Weight', 'kg']],
    run: ({ wt }) => {
      wt = num(wt);
      if (!ok(wt) || wt < 30 || wt > 300) return null;
      return `First: ${Math.round(200 * wt)} mg in 500 mL over 4 hours. Second: ${Math.round(100 * wt)} mg in 1000 mL over 16 hours.`;
    } },
  atropineOp: { group: 'Poisoning', source: 'STG 19.18.2: after boluses achieve effect, infuse 10% of the total bolus dose per hour, up to 20%. Wean over at least 24 hours.', title: 'Atropine infusion (organophosphate)', fields: [['total', 'Total bolus dose given', 'mg'], ['conc', 'Infusion strength', '', [['0.2', '0.2 mg/mL (40 mg in 200 mL)'], ['1', '1 mg/mL (200 mg in 200 mL)']]]],
    run: ({ total, conc }) => {
      total = num(total); conc = num(conc);
      if (!ok(total, conc) || total <= 0 || ![0.2, 1].includes(conc)) return null;
      return `Start ${r1(total * 0.1)} mg/hour = ${r1(total * 0.1 / conc)} mL/hour (up to ${r1(total * 0.2)} mg/hour = ${r1(total * 0.2 / conc)} mL/hour)`;
    } },
  ethanolAntidote: { group: 'Poisoning', source: 'STG 19.17.2: ethanol 20% oral or nasogastric, never IV.', title: 'Ethanol antidote (toxic alcohols)', fields: [['wt', 'Weight', 'kg'], ['drinker', 'Drinking history', '', [['0.5', 'Non-drinker'], ['1', 'Chronic drinker']]]],
    run: ({ wt, drinker }) => {
      wt = num(wt); drinker = num(drinker);
      if (!ok(wt, drinker) || wt <= 0 || wt > 300 || ![0.5, 1].includes(drinker)) return null;
      return `Ethanol 20%: load ${Math.round(4 * wt)} mL over 15–30 minutes, then ${Math.round(drinker * wt)} mL/hour`;
    } },
  abcd2: { group: 'Neurology', source: 'STG 14.1.2, Table 14.1. Score 4 or more is high risk.', title: 'ABCD2 score (after TIA)', fields: [
      ['age', 'Age 60 or more', '', [['0', 'No'], ['1', 'Yes']]], ['bp', 'BP 140/90 or more', '', [['0', 'No'], ['1', 'Yes']]],
      ['clin', 'Clinical features', '', [['0', 'Neither'], ['1', 'Speech disturbance, no weakness'], ['2', 'Unilateral weakness']]],
      ['dm', 'Diabetes', '', [['0', 'No'], ['1', 'Yes']]], ['dur', 'Duration', '', [['0', 'Under 10 minutes'], ['1', '10 to 59 minutes'], ['2', '1 hour or more']]]],
    run: ({ age, bp, clin, dm, dur }) => {
      const v = [age, bp, clin, dm, dur].map(num);
      if (!v.every((x, i) => Number.isInteger(x) && x >= 0 && x <= [1, 1, 2, 1, 2][i])) return null;
      const n = v.reduce((a, b) => a + b, 0);
      return `ABCD2 ${n} of 7 · ${n >= 4 ? 'high risk: urgent investigation and treatment' : 'below the high-risk threshold of 4'}`;
    } },
  alteplase: { group: 'Neurology', source: 'STG 14.1.1: stroke within 3 hours, at a thrombolysis centre. 0.9 mg/kg, maximum 90 mg; 10% bolus, rest over 1 hour.', title: 'Alteplase dose (stroke)', fields: [['wt', 'Weight', 'kg']],
    run: ({ wt }) => {
      wt = num(wt);
      if (!ok(wt) || wt <= 0 || wt > 300) return null;
      const total = Math.min(0.9 * wt, 90);
      return `Total ${r1(total)} mg: bolus ${r1(total * 0.1)} mg, then ${r1(total * 0.9)} mg over 1 hour`;
    } },
  gcs: { group: 'Neurology', source: 'Teasdale and Jennett, Lancet 1974; severity bands as used in head injury. Not from the STG.', notes: ['Severity: 13–15 mild, 9–12 moderate, 3–8 severe.', '8 or less: the airway may not be protected. Get senior help.', 'Score the best response. If needed, press on the trapezius or above the eye.', 'Cannot test a part (intubated, eyes swollen shut)? Record it as not testable, not as 1.', 'Record E, V and M separately, repeat to see the trend, and check glucose.'], title: 'Glasgow Coma Scale total', fields: [['e', 'Eye', '', [['4', 'Spontaneous'], ['3', 'To speech'], ['2', 'To pressure / pain'], ['1', 'None']]], ['v', 'Verbal', '', [['5', 'Oriented'], ['4', 'Confused'], ['3', 'Inappropriate words'], ['2', 'Sounds only'], ['1', 'None']]], ['m', 'Motor', '', [['6', 'Obeys commands'], ['5', 'Localises pain'], ['4', 'Withdraws (flexion)'], ['3', 'Abnormal flexion'], ['2', 'Extension'], ['1', 'None']]]],
    run: ({ e, v, m }) => {
      e = num(e); v = num(v); m = num(m);
      if (![[e, 4], [v, 5], [m, 6]].every(([x, max]) => Number.isInteger(x) && x >= 1 && x <= max)) return null;
      const n = e + v + m; return `GCS ${n} (E${e} V${v} M${m}) · ${n >= 13 ? 'mild' : n >= 9 ? 'moderate' : 'severe: protect the airway'}`;
    } },
};

// Believable range for every typed number, to catch slips such as 700 for 70 or mg/dL for µmol/L.
// Wide on purpose: a rare but real patient must still fit. These are input checks, not dose limits.
const RANGE = {
  kg: [20, 300], wt: [20, 300], ht: [120, 230], age: [13, 120], tbsa: [0, 100],
  sbp: [30, 300], dbp: [10, 200], cr: [10, 5000], na: [90, 200], k: [1, 12], cl: [50, 160], hco3: [0, 60],
  glu: [0.5, 150], urea: [0.1, 150], ca: [0.5, 6], alb: [5, 70], hb: [1, 14.7], egfr: [1, 200],
};
const RANGE_IN = {
  weightDose: { dose: [0.0001, 1000], conc: [0.001, 1000] },
  infusion: { mgh: [0.001, 20000], conc: [0.001, 1000] },
  fluid: { mlkg: [0.1, 100] },
  adrenaline: { dose: [0.01, 5] },
  dobutamine: { dose: [0.5, 40] },
  gtn: { dose: [1, 400] },
  ivIron: { wt: [30, 300] },
  enoxaparin: { wt: [30, 300] },
  benzoEquiv: { mg: [0.1, 2000] },
  gdmInsulin: { wt: [35, 250] },
  mtxEctopic: { ht: [120, 220], wt: [30, 250] },
  laMax: { wt: [30, 100] },
  lipidRescue: { wt: [30, 200] },
  dantrolene: { wt: [30, 200] },
  morphineTitrate: { dose: [0.5, 500], extra: [0, 3000] },
  cefazolin: { wt: [30, 300] },
  nac: { wt: [30, 300] },
  atropineOp: { total: [0.5, 1000] },
};
// The range becomes the fifth item of the field, and run() gives no answer outside it.
for (const [key, calc] of Object.entries(calcs)) {
  calc.fields = calc.fields.map(([name, label, unit, choices]) => (choices ? [name, label, unit, choices] : [name, label, unit, undefined, RANGE_IN[key]?.[name] ?? RANGE[name]]));
  const { run } = calc;
  calc.run = (values) => (outOfRange(calc.fields, values) ? null : run(values));
}
