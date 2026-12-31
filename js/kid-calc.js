// Calculators for children. Kept apart from the adult ones in calc.js so neither is shown for the other.
import { KID_DOSES, PEF } from '../data/kid-doses.js';
import { PAEDS_DOSES, PHC_DOSES } from '../data/child-doses.js';
import { DOSE_LIMITS, TABLE_NOTES, OPEN_BOTTOM } from '../data/dose-limits.js';
import { outOfRange } from './problem.js';

const num = (v) => (v === '' || v === null || v === undefined ? NaN : Number(v));
const pos = (...v) => v.every((x) => Number.isFinite(x) && x > 0);
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;
const WEIGHT = ['kg', 'Weight', 'kg'];
const kidWeight = (kg) => pos(kg) && kg <= 80;
// Small volumes keep 2 decimals: 0.25 mL must not become 0.3, or 0.03 become 0.
const vol = (x) => (x >= 10 ? r1(x) : r2(x));

export const PAEDS_GROUP = 'Child calculators: Paediatric hospital STG';
export const DOSE_GROUP = 'Child dosing tables: Primary care STG';
export const PHC_GROUP = 'Child calculators: Primary care STG';
const AGE = ['age', 'Age', 'years'];
const ml = (x) => Math.round(x);
// Daily maintenance fluid, Paediatric STG page 1.26.
const maintenance = (kg, age) => (age <= 1 ? 120 * kg : 100 * Math.min(kg, 10) + 50 * Math.min(Math.max(kg - 10, 0), 10) + 20 * Math.max(kg - 20, 0));
// Primary care STG Table 21.10: mL per hour by weight band, for burns 10–20, >20–30, >30–40 and >40%.
export const PHC_BURNS = [
  // [over kg, up to kg, first 8 hours, next 16 hours]
  [2, 2.5, [15, 19, 23, 28], [12, 14, 17, 19]],
  [2.5, 3.5, [20, 25, 31, 36], [16, 19, 22, 25]],
  [3.5, 5, [28, 36, 44, 51], [23, 27, 31, 35]],
  [5, 7, [40, 50, 62, 73], [33, 38, 44, 49]],
  [7, 9, [53, 70, 84, 100], [43, 50, 58, 65]],
  [9, 11, [67, 85, 105, 120], [54, 64, 72, 82]],
  [11, 14, [82, 105, 125, 150], [64, 76, 86, 97]],
  [14, 17.5, [95, 125, 155, 185], [75, 91, 104, 118]],
  [17.5, 25, [115, 155, 190, 235], [91, 110, 129, 148]],
  [25, 35, [147, 200, 250, 310], [110, 138, 165, 190]],
];

export const bandFor = (table, kg) => table.rows.find((r) => (r.minInc ? kg >= r.min : kg > r.min) && (r.max === null || (r.maxEx ? kg < r.max : kg <= r.max)));

const NO_BAND = 'no band for this weight';
// The table dose in words, or that there is none for this weight.
const bandText = (id, kg) => {
  const row = bandFor(KID_DOSES.find((t) => t.id === id), kg);
  return row ? `${row.dose} (${row.band.replace(/ ?kg/g, '')} kg, Appendix IV page ${row.page})` : NO_BAND;
};
// Where the section says "See dosing table: Appendix IV": the table dose, then what mg/kg alone would give.
const tableFirst = (id, kg, per, unit) => {
  const text = bandText(id, kg);
  return text === NO_BAND ? `the dosing table has no row for this weight. By ${per} ${unit}/kg: ${tidy(per * kg)} ${unit}` : `table dose ${text}. ${per} ${unit}/kg alone would be ${tidy(per * kg)} ${unit}`;
};

// A row such as "<11 kg" gives every small baby the same dose, so the weight-based dose is shown beside it.
const lowNote = (id, r, kg) => (r.min === 0 && OPEN_BOTTOM[id] ? `This row has no lowest weight. By ${OPEN_BOTTOM[id]} mg/kg: ${tidy(OPEN_BOTTOM[id] * kg)} mg. If they differ, check before giving.` : '');
const rowText = (table, r, kg) => {
  const extra = TABLE_NOTES[`${table.id}|${r.band}`] || {};
  const forms = r.forms.map((f, i) => (f === '–' || f === '-' || i === extra.hide ? '' : `${table.forms[i]}: ${f}`)).filter(Boolean);
  return [`${r.band}: ${r.dose}`, ...forms, extra.note, lowNote(table.id, r, kg), `Appendix IV page ${r.page}`].filter(Boolean).join('\n');
};

export const kidCalcs = {
  kidEmergency: { group: PAEDS_GROUP, title: 'Child resuscitation numbers', source: 'Paediatric STG 1.1, primary survey chart, page 1.4.',
    notes: ['Use a measured weight when you have one. The estimate and tube size are for 1 to 10 years; neonates usually take a 3 to 3.5 mm tube.', 'Diarrhoea with shock and malnutrition use smaller boluses (10 mL/kg, STG 2.2.4).'],
    fields: [['kg', 'Weight (if known)', 'kg'], ['age', 'Age', 'years']],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      const byAge = pos(age) && age >= 1 && age <= 10;
      const w = pos(kg) ? kg : byAge ? age * 3 + 7 : NaN;
      if (!kidWeight(w)) return null;
      return [pos(kg) ? `Weight ${r1(w)} kg` : `Estimated weight ${r1(w)} kg`, byAge ? `ET tube ${r1(age / 4 + 4)} mm internal diameter` : '',
        `Fluid bolus ${Math.round(20 * w)} mL (20 mL/kg)`, `Adrenaline 1:10 000: ${vol(0.1 * w)} mL`, `Defibrillation ${Math.round(4 * w)} J`, `Dextrose 10%: ${Math.round(2 * w)} mL`].filter(Boolean).join('\n');
    } },
  kidAnaphylaxis: { group: PAEDS_GROUP, title: 'Child anaphylaxis adrenaline', source: 'Paediatric STG 1.1.3, pages 1.5 and 1.6.', fields: [WEIGHT, AGE],
    notes: ['The paediatric STG prints a maximum for adrenaline only. The others stop at the adult dose, which is this app’s limit: hydrocortisone 200 mg and promethazine 50 mg (Primary care STG 21.2.10, page 21.30), chlorphenamine 4 mg (Primary care STG 5.2, page 5.4).', 'Promethazine is not for children under 2 years. Steroids are never the first or only treatment.'],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      if (!kidWeight(kg)) return null;
      const prom = (x) => r1(Math.min(x * kg, 50));
      return [`${tidy(Math.min(0.01 * kg, 0.5))} mL of 1:1000 (1 mg/mL) IM. Repeat every 5 minutes if needed`,
        `Sodium chloride 0.9% or Ringer's ${ml(20 * kg)} mL fast; up to ${ml(60 * kg)} mL`,
        `Hydrocortisone ${ml(Math.min(5 * kg, 200))} mg IV 4–6 hourly`,
        !Number.isFinite(age) ? 'Promethazine: enter the age. Not under 2 years' : age < 2 ? 'Promethazine: not under 2 years' : `Promethazine ${prom(0.25)}–${prom(0.5)} mg IV or IM`,
        `Chlorphenamine ${r2(Math.min(0.1 * kg, 4))} mg by mouth 6 hourly`,
        `No response to IM doses: ${r2(0.06 * kg)} mg adrenaline in 50 mL dextrose 5%; 1 mL/hour = 0.02 mcg/kg/minute`].join('\n');
    } },
  kidAsthma: { group: PAEDS_GROUP, title: 'Child acute asthma doses', source: 'Paediatric STG 15.4.1 charts, pages 15.24 and 15.25. Ages 11 and under.', fields: [WEIGHT, ['age', 'Age', 'years']],
    notes: ['Magnesium only with a paediatrician and intensive care referral; under 6 years the chart limits it to children over 2.'],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      if (!kidWeight(kg) || !Number.isFinite(age) || age < 0) return null;
      if (age >= 12) return '12 years and older: outside this chart';
      const max = age < 2 ? 20 : age < 6 ? 30 : 40;
      return [`Prednisone ${r1(Math.min(kg, max))} mg by mouth (max ${max} mg)`, `Cannot swallow: hydrocortisone ${Math.round(Math.min(4 * kg, 100))} mg 6 hourly`,
        age > 2 ? `Magnesium sulfate ${Math.round(Math.min(50 * kg, 2000))} mg in 20 mL saline over 20 minutes` : ''].filter(Boolean).join('\n');
    } },
  kidRehydration: { group: PAEDS_GROUP, title: 'Child diarrhoea fluids', source: 'Paediatric STG 2.2.4, section starting page 2.9.', fields: [WEIGHT],
    run: ({ kg }) => {
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      return [`Shock: sodium chloride 0.9% ${Math.round(10 * kg)} mL over 20 minutes, reassess`, `Rehydrate: ORS ${Math.round(80 * kg)} mL over 4 hours (${Math.round(5 * kg)} mL every 15 minutes)`,
        `Nasogastric: ${Math.round(20 * kg)} mL/hour`, `No dehydration: ORS ${Math.round(10 * kg)} mL after each stool`].join('\n');
    } },
  kidBlood: { group: PAEDS_GROUP, title: 'Child blood product volumes', source: 'Paediatric STG chapter 3, page 3.1.', fields: [WEIGHT, ['rise', 'Haemoglobin rise wanted', 'g/dL']],
    run: ({ kg, rise }) => {
      kg = num(kg); rise = num(rise);
      if (!kidWeight(kg)) return null;
      return [pos(rise) ? `Packed cells ${Math.round(4 * kg * rise)} mL` : 'Packed cells: enter the haemoglobin rise', `Platelets: order ${Math.round(5 * kg)}–${Math.round(10 * kg)} mL, give the whole pack`,
        `Plasma ${Math.round(15 * kg)} mL`, `Cryoprecipitate ${tidy(kg / 10)} units`].join('\n');
    } },
  kidPef: { group: PAEDS_GROUP, title: 'Child predicted peak flow', source: 'Paediatric STG Annexure 2, pages A2.1 and A2.2. The African column is based on African American data.',
    fields: [['cm', 'Height', 'cm'], ['sex', 'Sex', '', [['m', 'Boy'], ['f', 'Girl']]], ['ref', 'Reference', '', [['a', 'African'], ['c', 'Caucasian']]]],
    run: ({ cm, sex, ref }) => {
      cm = Math.round(num(cm));
      if (!pos(cm) || !['m', 'f'].includes(sex) || !['a', 'c'].includes(ref)) return null;
      if (!PEF[cm]) return 'Height outside the table (100–180 cm)';
      const v = PEF[cm][(ref === 'a' ? 2 : 0) + (sex === 'f' ? 1 : 0)];
      return `Predicted ${v} L/min. 80% = ${Math.round(0.8 * v)} L/min`;
    } },
  kidPefVariability: { group: PAEDS_GROUP, title: 'Child peak flow variability (one day)', source: 'Paediatric STG Annexure 2, page A2.3: (highest − lowest) ÷ mean × 100, averaged over two weeks.',
    notes: ['Annexure 2 uses over 12% in children; for 6 to 11 years, chapter 15 says over 13% (page 15.26) but its chart still prints over 10% (page 15.37).'],
    fields: [['a', 'Reading 1', 'L/min'], ['b', 'Reading 2', 'L/min'], ['c', 'Reading 3', 'L/min'], ['d', 'Reading 4', 'L/min']],
    run: ({ a, b, c, d }) => {
      const v = [a, b, c, d].map(num);
      if (!pos(...v)) return null;
      return `${r1(((Math.max(...v) - Math.min(...v)) / (v.reduce((x, y) => x + y) / 4)) * 100)}% for this day`;
    } },
  kidMaturity: { group: PAEDS_GROUP, title: 'Newborn maturity score to weeks', source: 'Paediatric STG chapter 19, Ballard assessment, page 19.1.', fields: [['score', 'Total score (−10 to 50)', '']],
    run: ({ score }) => {
      score = num(score);
      if (!Number.isFinite(score)) return null;
      if (score < -10 || score > 50) return 'Score is from −10 to 50';
      const lo = Math.floor(score / 5) * 5;
      const weeks = (s) => 24 + (s / 5) * 2;
      return lo === score ? `${weeks(score)} weeks` : `Between ${weeks(lo)} and ${weeks(lo + 5)} weeks`;
    } },
  kidBurns: { group: PAEDS_GROUP, title: 'Child burns fluids', source: 'Paediatric STG 1.2.1, pages 1.25 to 1.27. Time counts from the burn, after any shock is treated.',
    notes: ['Volumes are estimates. Aim for urine 1–2 mL/kg/hour; if low, raise the rate by 50% each hour until adequate.', 'Stop resuscitation fluids if urine is above 1–2 mL/kg/hour or base excess is better than minus 4 (page 1.27).',
      'Taking off fluid already given, and spreading the rest over the hours left, is this app’s arithmetic. The STG does not describe it. Do not count shock boluses.'],
    fields: [WEIGHT, AGE, ['pct', 'Burn area', '% of body'], ['hours', 'Time since the burn (optional)', 'hours'], ['given', 'Burn fluid already given, not shock boluses (optional)', 'mL']],
    run: ({ kg, age, pct, hours, given }) => {
      kg = num(kg); age = num(age); pct = num(pct); hours = num(hours); given = num(given);
      if (!kidWeight(kg) || !pos(age, pct) || pct > 100 || hours < 0 || given < 0) return null;
      if (pct < 10) return 'Under 10%: oral fluids';
      if (pct === 10) return 'Exactly 10%: the STG is unclear, so no volumes are shown.\nPage 1.25 gives oral fluids under 10% and IV fluid over 10%. The worked example on page 1.26 gives IV fluid at 10%. The primary care STG (page 21.46) gives oral fluids at 10% or less.\nMeasure the burn again and get senior advice.';
      const half = (4 * kg * pct) / 2;
      const keep = maintenance(kg, age);
      const second = `Second 24 hours: sodium chloride 0.9% ${ml(1.5 * kg * pct)} mL + maintenance ${ml(keep)} mL`;
      const urine = `Urine target ${ml(kg)}–${ml(2 * kg)} mL/hour`;
      const next = `Next 16 hours: ${ml(half)} mL + ${ml((keep * 2) / 3)} mL (${ml((half + (keep * 2) / 3) / 16)} mL/hour in all)`;
      if (!Number.isFinite(hours)) {
        return [Number.isFinite(given) ? 'Fluid already given is not taken off: enter the time since the burn.' : '',
          `First 8 hours: sodium chloride 0.9% or Ringer's ${ml(half)} mL + dextrose saline ${ml(keep / 3)} mL (${ml((half + keep / 3) / 8)} mL/hour in all)`,
          next, second, urine].filter(Boolean).join('\n');
      }
      if (hours >= 24) return `More than 24 hours since the burn: the first-day plan no longer applies.\n${second}\n${urine}`;
      const had = Number.isFinite(given) ? given : 0;
      const gave = Number.isFinite(given) ? `${ml(had)} mL already given` : 'none entered as already given';
      if (hours >= 8) return `The first 8 hours have passed. ${ml(half)} mL of burn fluid was due by then; ${gave}.\nThe STG gives no catch-up plan: get senior advice on any shortfall.\nPlan for hours 8 to 24: ${ml(half)} mL + dextrose saline ${ml((keep * 2) / 3)} mL (${ml((half + (keep * 2) / 3) / 16)} mL/hour in all)\n${second}\n${urine}`;
      const left = half - had;
      if (left <= 0) return `${ml(had)} mL already given; ${ml(half)} mL was planned for the first 8 hours. No burn fluid rate shown: check urine output and get senior advice.\nMaintenance: dextrose saline ${ml(keep / 24)} mL/hour\n${next}\n${second}\n${urine}`;
      const time = 8 - hours;
      if (time < 2) return `Less than 2 hours remain of the first 8. ${ml(left)} mL of burn fluid is still due (${ml(half)} mL planned, ${gave}). No rate shown, because it would be very fast: get senior advice.\nMaintenance: dextrose saline ${ml(keep / 24)} mL/hour\n${next}\n${second}\n${urine}`;
      return [`Until 8 hours after the burn (${r1(time)} hours left): sodium chloride 0.9% or Ringer's ${ml(left)} mL, ${ml(left / time)} mL/hour (${ml(half)} mL due, ${gave})`,
        `Plus maintenance: dextrose saline ${ml(keep / 24)} mL/hour`,
        next, second, urine].join('\n');
    } },
  kidMaintenance: { group: PAEDS_GROUP, title: 'Child maintenance fluids', source: 'Paediatric STG page 1.26 (printed with the burns fluids).',
    notes: ['Up to 1 year: 120 mL/kg a day. Older: 100 mL/kg for the first 10 kg, 50 for the next 10, 20 above that.'],
    fields: [WEIGHT, AGE],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      if (!kidWeight(kg) || !pos(age)) return null;
      const v = maintenance(kg, age);
      return `${ml(v)} mL in 24 hours (${ml(v / 24)} mL/hour)`;
    } },
  kidShock: { group: PAEDS_GROUP, title: 'Child shock: fluids and inotropes', source: 'Paediatric STG 1.1.8, pages 1.16 to 1.18.',
    notes: ['Review every 15 minutes and after each bolus. Watch for fluid overload.'], fields: [WEIGHT],
    run: ({ kg }) => {
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      return [`Fluid loss: sodium chloride 0.9% or Ringer's ${ml(20 * kg)} mL fast (up to ${ml(40 * kg)} mL in all)`,
        `Septic: ${ml(10 * kg)} mL fast (up to ${ml(40 * kg)} mL in all)`, `Severe malnutrition: sodium chloride 0.9% ${ml(10 * kg)} mL over 20 minutes`,
        `Blood loss: packed cells or whole blood ${ml(10 * kg)}–${ml(20 * kg)} mL`, `Dobutamine ${ml(5 * kg)}–${ml(15 * kg)} mcg/minute`,
        `Adrenaline infusion ${r2(0.05 * kg)}–${r1(kg)} mcg/minute`, `Septic, not responding to inotropes: hydrocortisone ${ml(kg)}–${ml(2 * kg)} mg 6 hourly`].join('\n');
    } },
  phcArrest: { group: PHC_GROUP, title: 'Child arrest and slow or fast pulse (clinic)', source: 'Primary care STG 21.1.2 to 21.1.4, pages 21.10 to 21.14. Atropine 0.02 mg/kg: page 21.13.',
    notes: ['Weight estimate (age + 4) × 2 is for when there is no resuscitation tape; used here for 1 to 12 years.', 'Atropine and bradycardia adrenaline are doctor prescribed.'],
    fields: [['kg', 'Weight (if known)', 'kg'], AGE],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      const w = pos(kg) ? kg : pos(age) && age >= 1 && age <= 12 ? (age + 4) * 2 : NaN;
      if (!kidWeight(w)) return null;
      return [pos(kg) ? `Weight ${r1(w)} kg` : `Estimated weight ${r1(w)} kg`, `Arrest: adrenaline 1:10 000 ${vol(0.1 * w)} mL IV or IO`,
        `Low glucose: dextrose 10% ${ml(2 * w)}–${ml(5 * w)} mL, then ${ml(3 * w)}–${ml(5 * w)} mL/hour`,
        `Slow pulse from heart block or vagal tone: atropine ${r2(Math.min(0.02 * w, 0.5))} mg IV (max 0.5 mg)`,
        `Atropine, Appendix IV table for bradycardia and poisoning: ${bandText('atropine', w)}. It uses 0.05 mg/kg, the section 0.02 mg/kg. Check which applies`,
        `Unstable fast rhythm: synchronised shock ${r1(0.5 * w)}–${ml(w)} J (max ${ml(4 * w)} J)`].join('\n');
    } },
  phcShock: { group: PHC_GROUP, title: 'Child shock (clinic)', source: 'Primary care STG 21.2.9, pages 21.26 and 21.27.',
    notes: ['Stop fluids if breathing worsens. Refer all.', 'Ceftriaxone: not more than 1 g in one injection site; neonates get no calcium fluids for 48 hours after it.', 'Jaundiced or premature newborn: get neonatal specialist advice before ceftriaxone.'], fields: [WEIGHT],
    run: ({ kg }) => {
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      return [`Sodium chloride 0.9% or Ringer's ${ml(10 * kg)} mL over 20 minutes; repeat until better`,
        `Not from trauma or watery diarrhoea: ceftriaxone IM once, ${tableFirst('ceftriaxone-80', kg, 80, 'mg')}`].join('\n');
    } },
  phcAnaphylaxis: { group: PHC_GROUP, title: 'Child anaphylaxis (clinic)', source: 'Primary care STG 21.2.10, pages 21.29 and 21.30.',
    notes: ['No child maximum is printed for adrenaline, so it stops at the adult 0.5 mL on the same pages. That is this app’s limit.', 'Hydrocortisone and promethazine come from the Appendix IV tables the section points to.'],
    fields: [WEIGHT, AGE],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      if (!kidWeight(kg)) return null;
      return [`Adrenaline 1:1000 ${tidy(Math.min(0.01 * kg, 0.5))} mL IM (0.01 mL/kg); repeat in 5 minutes if no better`,
        bandText('adrenaline', kg) === NO_BAND ? '' : `Dosing table for the same dose: ${bandText('adrenaline', kg)}`,
        `Low blood pressure: sodium chloride 0.9% ${ml(20 * kg)} mL over 5 to 10 minutes`,
        'Wheeze: salbutamol 2.5–5 mg with ipratropium 0.25 mg, made up to 4 mL', `Hydrocortisone IM or slow IV, ${tableFirst('hydrocortisone-anaphylaxis', kg, 5, 'mg')}`,
        !pos(age) ? 'Promethazine: enter the age' : age > 2 ? `Promethazine IM or slow IV, ${tableFirst('promethazine', kg, 0.25, 'mg')}` : 'Promethazine: only over 2 years'].filter(Boolean).join('\n');
    } },
  phcSeizure: { group: PHC_GROUP, title: 'Child seizure (clinic, under 12)', source: 'Primary care STG 21.2.11, pages 21.31 and 21.32. Stop any seizure lasting over 5 minutes.',
    notes: ['Watch breathing: benzodiazepines can depress it.', 'Section 15.5.1 gives a different midazolam dose for under 13s. Appendix IV gives banded doses.'],
    fields: [WEIGHT, AGE],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      if (!kidWeight(kg) || !Number.isFinite(age) || age < 0) return null;
      if (age >= 12) return '12 years and older: use the adult doses in the topic';
      const mid = Math.min(0.5 * kg, 10);
      return [age < 0.5 ? 'Under 6 months: no buccal midazolam' : `Midazolam buccal ${r1(mid)} mg = ${r2(mid / 5)} mL of 5 mg/mL; repeat once after 5 minutes`,
        kg > 13 ? 'Or midazolam IM 5 mg; repeat once after 5 to 10 minutes' : '',
        `Or diazepam rectal ${r1(Math.min(0.5 * kg, 10))} mg (max 10 mg in 1 hour)`,
        `Still fitting after 2 doses and 20 minutes: phenobarbital crushed, by nasogastric tube, ${tableFirst('phenobarbital', kg, 20, 'mg')}`].filter(Boolean).join('\n');
    } },
  phcBurns: { group: PHC_GROUP, title: 'Child burns drip rate (clinic)', source: 'Primary care STG 21.3.2, Table 21.10, pages 21.46 and 21.47.',
    notes: ['Fluid: sodium chloride 0.9% with 100 mL of dextrose 50% added to each litre.', 'For burns over 10% while waiting for transfer.', 'The primary care STG does not say when the first 8 hours start or how to count fluid already given. This is the printed table only.'],
    fields: [WEIGHT, ['pct', 'Burn area', '% of body']],
    run: ({ kg, pct }) => {
      kg = num(kg); pct = num(pct);
      if (!pos(kg, pct) || pct > 100) return null;
      if (pct <= 10) return '10% or less: oral fluids';
      const row = PHC_BURNS.find(([over, to]) => kg > over && kg <= to);
      if (!row) return 'The table covers weights over 2 kg up to 35 kg';
      const col = pct <= 20 ? 0 : pct <= 30 ? 1 : pct <= 40 ? 2 : 3;
      return `First 8 hours: ${row[2][col]} mL/hour\nNext 16 hours: ${row[3][col]} mL/hour`;
    } },
  kidDose: { group: DOSE_GROUP, title: 'Child dose by weight', source: 'Primary care STG, Appendix IV Standard Paediatric Dosing Tables, 18 August 2026: page numbers are from this file. The 1 December 2026 copy in the book prints the same doses. These are primary care regimens, not hospital ones.',
    notes: ['Check the indication, the route and the maximum before prescribing. Hospital doses may differ.'],
    fields: [['drug', 'Medicine', '', KID_DOSES.map((t) => [t.id, t.drug])], WEIGHT],
    link: ['excerpts/dosing/appendix-4.pdf', 'Open the original tables (PDF)'],
    run: ({ drug, kg }) => {
      const t = KID_DOSES.find((x) => x.id === drug);
      if (!t) return null;
      const head = `${t.drug} (${t.use})\n${t.regimen}`;
      const extra = t.note ? `\n${t.note}` : '';
      if (t.by === 'age') return `${head}\n${t.rows.map((r) => `${r.band}: ${r.dose} (${r.forms.filter((f) => f !== '–').join(' or ')})`).join('\n')}\nAppendix IV page ${t.rows[0].page}`;
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      const row = bandFor(t, kg);
      if (!row) return `${head}\nNo band for ${r2(kg)} kg in this table. Open the original page ${t.rows[0].page}${extra}`;
      return `${head}\n${rowText(t, row, kg)}${extra}`;
    } },
};

// One dose calculator for each chapter, built from data/child-doses.js.
export const PAEDS_DOSE_GROUP = 'Child doses by chapter: Paediatric hospital STG';
export const PHC_DOSE_GROUP = 'Child doses by chapter: Primary care STG';
export const DOSE_LINKS = {};
const tidy = (x) => (x >= 100 ? Math.round(x) : x >= 10 ? r1(x) : x >= 0.1 ? r2(x) : Number(x.toPrecision(2)));
const big = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, x >= 10000 ? ' ' : '');

export function doseText(d, kg, guideName) {
  const limit = DOSE_LIMITS[`${d.topic}|${d.label}`] || {};
  const stop = d.max ?? limit.stop?.[0] ?? Infinity;
  const top = (d.hi ?? d.lo) * kg;
  const range = (cut) => { const [a, b] = [d.lo * kg, top].map((v) => big(tidy(Math.min(v, cut)))); return a === b ? a : `${a}–${b}`; };
  const rate = `${big(d.lo)}${d.hi ? `–${big(d.hi)}` : ''} ${d.unit}/kg`;
  const lines = [`${d.topicTitle}: ${d.label}`];
  if (limit.upTo && !(limit.upTo[0] === '<' ? kg < limit.upTo[1] : kg <= limit.upTo[1])) return [lines[0], `No dose shown: this one is for children ${limit.upTo[0] === '<' ? 'under' : 'up to'} ${limit.upTo[1]} kg.`, limit.upTo[2] || 'Open the topic for heavier children.', `${guideName} ${d.sec}, page ${d.page}`].join('\n');
  const row = limit.table && bandFor(KID_DOSES.find((t) => t.id === limit.table), kg);
  if (row && d.max && parseFloat(row.dose.replace(/ /g, '')) > d.max) {
    // The section and the table disagree. The section names this use, so its maximum stands and the table is shown.
    lines.push(`${range(stop)} ${d.unit} ${d.how} (${rate})`, `The dosing table prints more: ${bandText(limit.table, kg)}`);
  } else if (limit.table) {
    // The section sends the reader to the table, so the table is the answer and mg/kg is the check.
    const extra = (row && TABLE_NOTES[`${limit.table}|${row.band}`]) || {};
    lines.push(row ? `Dosing table: ${bandText(limit.table, kg)}, ${extra.how ? d.how.replace(/\S+ hourly/, extra.how) : d.how}` : `The dosing table has no row for this weight. ${d.how}`, `By weight alone (${rate}): ${range(stop)} ${d.unit}`);
    if (extra.how) lines.push(extra.note);
  } else if (limit.bands) {
    const printed = limit.bands.filter(([from, to]) => kg >= from && (to === null || kg <= to));
    const low = Math.min(d.lo * kg, stop), high = Math.min(top, stop);
    lines.push(printed.length ? `Printed by weight: ${printed.map(([, , dose, band]) => `${dose} ${d.unit} (${band})`).join(' or ')}, ${d.how}` : `The page prints fixed doses only from ${limit.bands[0][0]} kg, so this is by weight, ${d.how}`,
      `By ${rate}: ${range(stop)} ${d.unit}`);
    if (printed.some(([, , dose]) => dose < low || dose > high)) lines.push(`Page ${limit.bandPage} prints both and they don't agree. Ask a doctor which to give.`);
  } else lines.push(`${range(stop)} ${d.unit} ${d.how} (${rate})`);
  if (top > stop && limit.bands) lines.push(`Stopped at ${stop} ${d.unit}, the most this page prints for a child (over 50 kg)`);
  else if (top > stop) {
    lines.push(d.max ? `Stopped at the printed maximum, ${big(d.max)} ${d.unit}`
      : `Stopped at the adult dose, ${big(stop)} ${d.unit} (${limit.stop[1]}). This is the app’s limit: the STG prints no child maximum. By weight alone: ${range(Infinity)} ${d.unit}`);
  } else if (!d.max && !limit.stop && !limit.table && !limit.young && !limit.upTo && !d.unit.startsWith('mL')) {
    lines.push(`No maximum is printed for this dose. ${limit.perKg ? `Adults are also dosed by weight (${limit.perKg}).` : limit.adult ? '' : 'Compare it with the usual adult dose.'}`.trim());
  }
  if (limit.adult) lines.push(limit.adult);
  if (d.note) lines.push(d.note);
  lines.push(`${guideName} ${d.sec}, page ${d.page}`);
  return lines.join('\n');
}

for (const [list, group, guideName, prefix] of [[PAEDS_DOSES, PAEDS_DOSE_GROUP, 'Paediatric STG', 'pd'], [PHC_DOSES, PHC_DOSE_GROUP, 'Primary care STG', 'cd']]) {
  for (const ch of new Set(list.map((d) => d.ch))) {
    const rows = list.filter((d) => d.ch === ch);
    const key = `${prefix}${ch}`;
    kidCalcs[key] = { group, title: `Child doses: ${rows[0].chapter}`, source: `${guideName} chapter ${ch}. The result names the section and page.`,
      notes: ['Each dose is only for the use named. Check age limits and the topic before prescribing.'],
      fields: [['drug', 'Use and medicine', '', rows.map((d, i) => [String(i), `${d.topicTitle}: ${d.label}`])], WEIGHT],
      run: ({ drug, kg }) => {
        const d = rows[drug === '' || drug === undefined ? -1 : Number(drug)];
        kg = num(kg);
        return d && kidWeight(kg) ? doseText(d, kg, guideName) : null;
      } };
    DOSE_LINKS[key] = [...new Set(rows.map((d) => d.topic))];
  }
}

// Believable ranges for typed numbers, as in calc.js: input checks, not dose limits.
const KID_RANGE = { kg: [0.4, 80], age: [0, 13], cm: [40, 200], rise: [0.5, 12], a: [20, 900], b: [20, 900], c: [20, 900], d: [20, 900], pct: [0, 100], hours: [0, 240], given: [0, 30000] };
// Middle of the usual weights for an age. From 1 year it is the STG's own estimate (page 1.4); under 1 year it runs from 3.5 kg at birth to 10 kg.
const usualWeight = (age) => (age < 1 ? 3.5 + 6.5 * age : 3 * age + 7);
export const oddWeight = (kg, age) => kg > 2.2 * usualWeight(age) || kg < 0.5 * usualWeight(age);

for (const calc of Object.values(kidCalcs)) {
  calc.fields = calc.fields.map(([name, label, unit, choices]) => (choices || !KID_RANGE[name] ? [name, label, unit, choices] : [name, label, unit, undefined, KID_RANGE[name]]));
  const { run } = calc;
  const both = ['kg', 'age'].every((n) => calc.fields.some(([f]) => f === n));
  calc.run = (values) => {
    if (outOfRange(calc.fields, values)) return null;
    const out = run(values);
    const kg = num(values.kg), age = num(values.age);
    // Under 1 kg only a newborn fits, and preterm babies are outside any age estimate.
    return out && both && pos(kg) && Number.isFinite(age) && !(age < 0.25) && oddWeight(kg, age) ? `Check the age and weight: ${kg} kg is unusual at ${age} year${age === 1 ? '' : 's'}.\n${out}` : out;
  };
}
