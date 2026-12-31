// Temporary details of the patient in front of you. Memory only: never stored, sent or named.
export const EXPIRY_MS = 15 * 60 * 1000;
export const CHILD_UNDER_YEARS = 13;
const PER_YEAR = { years: 1, months: 12, days: 365.25 };
let current = null;

const num = (v) => (v === '' || v === null || v === undefined ? NaN : Number(v));
const within = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;

/** Returns a message when something is wrong, otherwise stores the patient and returns ''. */
export function setPatient({ age, unit = 'years', kg, sex = '', cr = '' }, now = Date.now()) {
  const years = num(age) / PER_YEAR[unit];
  if (!within(years, 0, 120)) return 'Enter an age from 0 to 120 years.';
  if (!within(num(kg), 0.3, 300)) return 'Enter a weight from 0.3 to 300 kg.';
  if (years >= CHILD_UNDER_YEARS && num(kg) < 20) return 'Enter a weight from 20 to 300 kg for age 13 or older.';
  if (cr !== '' && !within(num(cr), 10, 5000)) return 'Enter creatinine from 10 to 5000 µmol/L, or leave it empty.';
  current = { years, ageText: `${num(age)} ${unit}`, kg: num(kg), sex: ['m', 'f'].includes(sex) ? sex : '', cr: cr === '' ? null : num(cr), used: now };
  return '';
}
export const clearPatient = () => { current = null; };
export function getPatient(now = Date.now()) {
  if (current && now - current.used > EXPIRY_MS) current = null;
  return current;
}
export const touchPatient = (now = Date.now()) => { if (getPatient(now)) current.used = now; };

/** Values this patient can put into a calculator. Adult and child calculators are never mixed. */
export function fillFor(fields, forChild, patient) {
  if (!patient) return { values: {}, blocked: '' };
  const isChild = patient.years < CHILD_UNDER_YEARS;
  if (forChild !== isChild) return { values: {}, blocked: isChild ? 'Patient is a child: not used in adult calculators.' : 'Patient is 13 or older: not used in child calculators.' };
  const has = { kg: patient.kg, wt: patient.kg, age: Math.round(patient.years * 100) / 100, cr: patient.cr, sex: patient.sex };
  const values = {};
  for (const [name] of fields) if (has[name] !== undefined && has[name] !== null && has[name] !== '') values[name] = has[name];
  return { values, blocked: '' };
}

// Numbers typed into calculators without patient details lapse on the same clock.
let typed = null;
export const markTyped = (now = Date.now()) => { typed = now; };
export const clearTyped = () => { typed = null; };
/** True when calculator numbers or patient details have been left unused for 15 minutes. */
export function calcLapsed(now = Date.now()) {
  const last = Math.max(typed ?? -Infinity, current?.used ?? -Infinity);
  return Number.isFinite(last) && now - last > EXPIRY_MS;
}

/** Labels of the filled numbers that no longer match the patient. */
export const changedFrom = (fields, filled, now) => fields.filter(([name]) => name in filled && String(now[name] ?? '') !== String(filled[name])).map(([, label]) => label);
