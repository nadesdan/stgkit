// Guided flows for paediatric hospital and primary care topics, added 1 January 2027. DRAFT, not clinically reviewed.
// Every clinical step is taken word for word from its own topic (found by its opening words, so a change to the
// topic breaks the test rather than leaving the flow behind). `a()` marks a routing line the STG does not print;
// the page labels it. No dose or threshold here is new.
import { PAEDS_TOPICS } from './paeds.js';
import { PHC_TOPICS } from './phc.js';

const ALL = [...PAEDS_TOPICS, ...PHC_TOPICS];
/** The step of `topic` that starts with `start`, as printed in the topic (urgent mark kept). */
export function step(topic, start) {
  const t = ALL.find((x) => x.id === topic);
  const found = t && Object.values(t.sections).flat().find((s) => s.t.startsWith(start));
  if (!found) throw new Error(`flows-child: no step "${start}" in ${topic}`);
  return { t: found.t, ...(found.urgent && { urgent: true }), ...(found.src && found.src !== 'main' && { src: found.src }) };
}
const a = (t) => ({ t, app: true });
const C = (title, prompt, opts) => ({ type: 'choice', title, prompt, options: opts.map(([id, label, next]) => ({ id, label, next })) });
const O = (urgent, title, lead, blocks) => ({ type: 'outcome', urgent, title, lead, blocks: Array.isArray(blocks[0]) ? blocks.map((steps) => ({ steps })) : blocks });
const F = (id, topic, title, start, nodes) => ({ id, topic, title, start, nodes });
const ASK_AGAIN = a('Answer the questions again whenever the child changes.');

// ---- Paediatric acute asthma (Paediatric STG 15.4.1) ----
const pa = (s) => step('paed-asthma-acute', s);
const PAED_ASTHMA = F('paed_asthma', 'paed-asthma-acute', 'Acute asthma (child): guided flow', 'lt', {
  lt: C('Life-threatening signs', `${pa('Life-threatening:').t} Any of these?`, [
    ['yes', 'Yes, at least one', 'ast_lt'], ['no', 'No, none', 'sev'], ['unsure', 'Unsure / cannot assess yet', 'ast_check']]),
  sev: C('Severe signs', `${pa('Severe:').t} Any of these?`, [
    ['yes', 'Yes, at least one', 'ast_sev'], ['no', 'No, none', 'ast_mild'], ['unsure', 'Unsure / cannot assess yet', 'ast_check']]),
  ast_lt: O(true, 'Life-threatening asthma', 'Nebulised salbutamol with ipratropium every 15 minutes, oxygen, and high care.', [[
    pa('Life-threatening: salbutamol'), pa('Pages disagree on ipratropium'), pa('Oxygen to keep saturation'), pa('Cannot swallow:'),
    pa('Still poor: magnesium'), pa('ICU only:'), pa('IV fluids no more'), pa('High care for severe'),
  ]]),
  ast_sev: O(true, 'Severe asthma', 'Nebulised salbutamol with ipratropium every 20 minutes, oxygen, prednisone, and high care.', [[
    pa('Severe or poor response:'), pa('Oxygen to keep saturation'), pa('Prednisone 1 mg/kg'), pa('Cannot swallow:'),
    pa('Still poor: magnesium'), pa('IV fluids no more'), pa('High care for severe'),
  ]]),
  ast_mild: O(false, 'Mild or moderate asthma', 'Salbutamol by spacer every 20 minutes for an hour, and prednisone.', [[
    pa('Mild or moderate:'), pa('Prednisone 1 mg/kg'), a('Poor response after the first hour, or any severe sign: answer the questions again.'),
  ]]),
  ast_check: O(true, 'Assess the signs now', 'Oxygen, then check for severe and life-threatening signs.', [[
    pa('Oxygen to keep saturation'), a('Call a senior now and check the signs in the questions. Answer again once they are assessed.'),
  ]]),
});

// ---- Paediatric status epilepticus (Paediatric STG 13.x, under 13 years) ----
const ps = (s) => step('paed-status', s);
const PAED_SE = F('paed_se', 'paed-status', 'Status epilepticus (child): guided flow', 'dur', {
  dur: C('Length of the convulsion', 'Has the convulsion lasted 5 minutes or more?', [
    ['yes', 'Yes, 5 minutes or more', 'route'], ['no', 'No, under 5 minutes', 'se_watch'], ['unsure', 'Not known (found convulsing)', 'route']]),
  route: C('Access', 'Is there IV or intra-osseous access?', [['iv', 'Yes, IV or IO access', 'doses'], ['not_iv', 'No access yet', 'doses']]),
  doses: C('Benzodiazepine so far', 'How many benzodiazepine doses has the child had in this episode, including before arrival?', [
    ['none', 'None', 'se_first'], ['one', 'One', 'se_first'], ['two', 'Two, still convulsing', 'pois'], ['unknown', 'Not known', 'se_check']]),
  pois: C('Poisoning', 'Could this be poisoning?', [['yes', 'Yes, possible', 'se_second'], ['no', 'No', 'se_second'], ['unsure', 'Unsure', 'se_second']]),
  se_watch: O(false, 'Under 5 minutes', 'Protect the child, check glucose, and treat if it reaches 5 minutes.', [[
    ps('Treat any convulsion lasting 5 minutes.'), ps('Recovery position,'), ASK_AGAIN]]),
  se_first: O(true, 'Give a benzodiazepine', 'Benzodiazepine now; repeat once after 5 minutes.', [
    { steps: [ps('Recovery position,')] },
    { title: 'IV or IO access', when: { route: 'iv' }, steps: [ps('IV: lorazepam')] },
    { title: 'No access', when: { route: 'not_iv' }, steps: [ps('No IV: buccal midazolam')] },
    { steps: [ps('Repeat the benzodiazepine once'), ps('Meningitis not excluded:'), a('Still convulsing 5 minutes after the second dose: answer again with two doses given.')] },
  ]),
  se_second: O(true, 'Second-line treatment', 'Two benzodiazepine doses given: second-line medicine now.', [
    { when: { pois: 'yes' }, steps: [ps('Poisoning: no phenytoin.')] },
    { when: { pois: 'unsure' }, steps: [ps('Poisoning: no phenytoin.'), a('Poisoning not excluded: choose phenobarbital rather than phenytoin until it is.')] },
    { title: 'IV or IO access', when: { route: 'iv' }, steps: [ps('Second line: phenytoin'), ps('Then the other agent')] },
    { title: 'No access', when: { route: 'not_iv' }, steps: [ps('No IV access second line:')] },
    { steps: [ps('Meningitis not excluded:'), ps('Refractory, or no high care bed.')] },
  ]),
  se_check: O(true, 'Find out what has been given', 'Protect the airway and find out the doses given before more benzodiazepine.', [[
    ps('Recovery position,'), a('Find out every benzodiazepine dose given, including before arrival, and call a senior now. Answer again once known.')]]),
});

// ---- Paediatric shock (Paediatric STG) ----
const sh = (s) => step('paed-shock', s);
const SHOCK_BASE = [sh('Oxygen; IV or intra-osseous'), sh('Overload: rising')];
const PAED_SHOCK = F('paed_shock', 'paed-shock', 'Shock (child): guided flow', 'signs', {
  signs: C('Signs of shock', `${sh('Cold peripheries').t} Are these present?`, [
    ['yes', 'Yes', 'type'], ['no', 'No', 'shock_no'], ['unsure', 'Unsure', 'shock_check']]),
  type: C('Kind of shock', 'What is the most likely cause?', [
    ['hypo', 'Fluid loss (hypovolaemic)', 'shock_hypo'], ['septic', 'Infection (septic)', 'shock_septic'],
    ['malnut', 'Severe malnutrition', 'shock_malnut'], ['blood', 'Blood loss', 'shock_blood'],
    ['cardio', 'Heart (cardiogenic)', 'shock_cardio'], ['unsure', 'Unsure', 'shock_unsure']]),
  shock_no: O(false, 'No signs of shock now', 'Watch perfusion and reassess.', [[sh('Cold peripheries'), ASK_AGAIN]]),
  shock_check: O(true, 'Check perfusion now', 'Oxygen and access while perfusion is checked.', [[
    sh('Oxygen; IV or intra-osseous'), a('Check peripheries, pulse and capillary refill now, with a senior. Answer again once assessed.')]]),
  shock_hypo: O(true, 'Hypovolaemic shock', 'Saline or Ringer\'s 20 mL/kg rapidly, up to 40 mL/kg.', [[
    sh('Hypovolaemic:'), ...SHOCK_BASE, sh('Resuscitate and stabilise')]]),
  shock_septic: O(true, 'Septic shock', 'Cultures and antibiotics at once; 10 mL/kg boluses, reassessing after each.', [[
    sh('Cultures, then antibiotics'), sh('Septic: 10 mL/kg'), ...SHOCK_BASE, sh('Septic, still poor:'), sh('Septic shock not responding'), sh('Resuscitate and stabilise')]]),
  shock_malnut: O(true, 'Shock with severe malnutrition', 'Sodium chloride 0.9% 10 mL/kg over 20 minutes.', [[
    sh('Severe malnutrition:'), ...SHOCK_BASE, sh('Resuscitate and stabilise')]]),
  shock_blood: O(true, 'Shock from blood loss', 'Packed cells or whole blood 10–20 mL/kg.', [[
    sh('Blood loss:'), ...SHOCK_BASE, sh('Resuscitate and stabilise')]]),
  shock_cardio: O(true, 'Cardiogenic shock', 'Dobutamine; add adrenaline if needed.', [[
    sh('Cardiogenic:'), ...SHOCK_BASE, sh('Resuscitate and stabilise')]]),
  shock_unsure: O(true, 'Kind of shock not clear', 'Oxygen and access; decide the kind of shock with a senior before large volumes.', [[
    ...SHOCK_BASE, a('The fluid volume differs by kind of shock. Decide it with a senior now, then answer again.')]]),
});

// ---- Croup (Paediatric STG 15.5.2) ----
const cr = (s) => step('paed-croup', s);
const STEROID = (node) => [
  { when: { [node]: 'no' }, steps: [cr('Prednisone 2 mg/kg')] },
  { when: { [node]: 'yes' }, steps: [cr('No steroids if measles')] },
  { when: { [node]: 'unsure' }, steps: [cr('No steroids if measles'), a('Check for measles or herpes before giving a steroid.')] },
];
const MH = 'Measles, or suspected herpes?';
const PAED_CROUP = F('paed_croup', 'paed-croup', 'Croup: guided flow', 'grade', {
  grade: C('Grade of stridor', cr('Grade 1 inspiratory').t, [
    ['g1', 'Grade 1: inspiratory stridor only', 'mh1'], ['g2', 'Grade 2: expiratory stridor too', 'mh23'],
    ['g3', 'Grade 3: active expiration', 'mh23'], ['g4', 'Grade 4: cyanosis, apathy or retraction', 'croup_g4'], ['unsure', 'Unsure', 'croup_check']]),
  mh1: C('Measles or herpes', MH, [['yes', 'Yes', 'croup_mild'], ['no', 'No', 'croup_mild'], ['unsure', 'Unsure', 'croup_mild']]),
  mh23: C('Measles or herpes', MH, [['yes', 'Yes', 'croup_g23'], ['no', 'No', 'croup_g23'], ['unsure', 'Unsure', 'croup_g23']]),
  croup_mild: O(false, 'Grade 1 croup', 'A single steroid dose, unless measles or herpes.', [...STEROID('mh1'), { steps: [ASK_AGAIN] }]),
  croup_g23: O(true, 'Grade 2 or 3 croup', 'Nebulised adrenaline and a steroid; intubate grade 3 not better in 1 hour.', [
    { steps: [cr('Grade 2 up:')] }, ...STEROID('mh23'), { steps: [cr('Grade 3 not better'), cr('Intubate before referral')] }]),
  croup_g4: O(true, 'Grade 4 croup', 'Intubate.', [[cr('Grade 3 not better'), cr('Intubate before referral')]]),
  croup_check: O(true, 'Grade the stridor now', 'Decide the grade with a senior.', [[
    cr('Grade 1 inspiratory'), a('Grade the stridor now with a senior, then answer again.')]]),
});

// ---- Primary care acute asthma, 12 years and up (PHC STG) ----
const qa = (s) => step('phc-asthma-acute-adult', s);
const PHC_ASTHMA = F('phc_asthma', 'phc-asthma-acute-adult', 'Acute asthma (12 and up): guided flow', 'lt', {
  lt: C('Life-threatening signs', `${qa('Life-threatening:').t} Any of these?`, [
    ['yes', 'Yes, at least one', 'pa_lt'], ['no', 'No, none', 'sev'], ['unsure', 'Unsure / cannot assess yet', 'pa_check']]),
  sev: C('Severe signs', `${qa('Severe:').t} Any of these?`, [
    ['yes', 'Yes, at least one', 'pa_sev'], ['no', 'No, none', 'pa_mild'], ['unsure', 'Unsure / cannot assess yet', 'pa_check']]),
  pa_lt: O(true, 'Life-threatening asthma', 'Salbutamol with ipratropium every 15 minutes, hydrocortisone, and urgent referral.', [[
    qa('Life-threatening: salbutamol'), qa('Severe: oxygen'), qa('No sedation.'), qa('Urgent: severe')]]),
  pa_sev: O(true, 'Severe asthma', 'Oxygen, nebulised salbutamol every 20 minutes, prednisone, and urgent referral.', [[
    qa('Severe: oxygen'), qa('Poor response: add ipratropium'), qa('Prednisone 40 mg'), qa('No sedation.'), qa('Urgent: severe')]]),
  pa_mild: O(false, 'Mild to moderate asthma', 'Salbutamol every 20 minutes in the first hour, and prednisone.', [[
    qa('Mild to moderate:'), qa('Prednisone 40 mg'), qa('Urgent: severe'), qa('Check adherence'),
    a('Poor response, or any severe sign: answer the questions again.')]]),
  pa_check: O(true, 'Assess the signs now', 'Check for severe and life-threatening signs.', [[
    a('Call for help now and check the signs in the questions. Answer again once they are assessed.'), qa('No sedation.')]]),
});

export const CHILD_FLOWS = { paed_asthma: PAED_ASTHMA, paed_se: PAED_SE, paed_shock: PAED_SHOCK, paed_croup: PAED_CROUP, phc_asthma: PHC_ASTHMA };
