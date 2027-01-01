// Guided flows for further emergency topics. DRAFT, not clinically reviewed. Same engine as AF.
// Clinical steps are copied from the topic itself (looked up by their opening words), so a flow
// cannot drift from its topic. Every step is from the guideline and cited.
import { BLOOD_TOPICS } from './topics-blood.js';
import { CARDIO_TOPICS } from './topics-cardio.js';
import { EMERGENCY_TOPICS } from './topics-emergency.js';
import { ENDO_TOPICS } from './topics-endo.js';
import { OBS_TOPICS } from './topics-obs.js';
import { RENAL_TOPICS } from './topics-renal.js';
import { TOX_TOPICS } from './topics-tox.js';
const TOPICS = [...BLOOD_TOPICS, ...CARDIO_TOPICS, ...EMERGENCY_TOPICS, ...ENDO_TOPICS, ...OBS_TOPICS, ...RENAL_TOPICS, ...TOX_TOPICS];

const a = (t) => ({ t, app: true });
const au = (t) => ({ t, urgent: true, app: true });
const C = (title, prompt, opts) => ({ type: 'choice', title, prompt, options: opts.map(([id, label, next]) => ({ id, label, next })) });
const N = (title, prompt, unit, min, max, branches, els, unk) => ({ type: 'number', title, prompt, unit, min, max, branches, else: els, unknown: unk });
const YNU = (y, n, u) => [['yes', 'Yes', y], ['no', 'No', n], ['unsure', 'Unsure / cannot assess yet', u]];

// Outcome builder for one topic: each step is the opening words of a topic step, or a step with its own source.
const p = (topicId) => {
  const all = Object.values(TOPICS.find((x) => x.id === topicId).sections).flat();
  const find = (s) => {
    if (typeof s !== 'string') return s;
    const hit = all.filter((x) => x.t.startsWith(s));
    if (hit.length !== 1) throw new Error(`${topicId}: ${hit.length} steps start "${s}"`);
    return hit[0];
  };
  return (urgent, title, lead, ...steps) => ({ type: 'outcome', urgent, title, lead, blocks: [{ steps: steps.map(find) }] });
};
const F = (id, topic, title, start, build) => ({ id, topic, title, start, nodes: build(p(topic)) });

const list = [
  F('svt', 'svt-atrial-flutter', 'Narrow tachycardia: guided flow', 'stable', (O) => ({
    stable: C('Stability', 'Hypotension, heart failure or severe symptoms?', YNU('sv_unstable', 'rhythm', 'sv_check')),
    rhythm: C('ECG', 'What does the 12-lead ECG show?', [
      ['junctional', 'Regular narrow, P waves not visible', 'sv_junctional'],
      ['irregular', 'Irregular narrow: atrial fibrillation', 'sv_af'],
      ['flutter', 'Atrial flutter', 'onset'],
      ['broad', 'Broad QRS', 'sv_broad'],
      ['unsure', 'Unsure / no clear trace', 'sv_unsure'],
    ]),
    onset: C('Duration of flutter', 'Present for more than 48 hours?', [['yes', 'Yes', 'sv_flutter_late_or_unknown'], ['no', 'No', 'sv_flutter'], ['unsure', 'Unsure', 'sv_flutter_late_or_unknown']]),
    sv_unstable: O(true, 'Unstable: consider cardioversion', 'Synchronised DC cardioversion.', au('Exclude sinus tachycardia (fever, sepsis, blood loss, PE) before cardioversion: treat the cause instead.'), 'Hypotensive, or adenosine'),
    sv_check: O(true, 'Check stability now', 'Cardioversion depends on it.', au('Measure BP, check for heart failure and do a 12-lead ECG now. Then answer again.'), 'Hypotensive, or adenosine'),
    sv_af: O(true, 'Atrial fibrillation', 'Use the atrial fibrillation flow.', au('Open the atrial fibrillation topic and its guided flow. Do not use the steps for junctional re-entry.')),
    sv_junctional: O(true, 'Junctional re-entry', 'Vagal manoeuvres, then adenosine.', 'Junctional re-entry: vagal', 'If vagal manoeuvres fail', 'Adenosine reaching the heart', 'Hypotensive, or adenosine'),
    sv_flutter: O(true, 'Atrial flutter, under 48 hours', 'Cardioversion works best. No adenosine or verapamil.', 'Atrial flutter: DC cardioversion', 'Flutter rate control'),
    sv_flutter_late_or_unknown: O(false, 'Atrial flutter, over 48 hours or unknown', 'Delay cardioversion unless severe.', 'Flutter present for more than 48 hours', 'Flutter rate control'),
    sv_broad: O(true, 'Broad complex: use the wide QRS flow', 'Do not treat as narrow tachycardia.', { t: 'Never give IV verapamil or adenosine for a wide QRS tachycardia; DC cardioversion is preferred.', urgent: true, src: 'wide' }),
    sv_unsure: O(true, 'Rhythm unclear', 'Doubt about the rhythm.', au('Get senior help to read the 12-lead ECG now, then answer again.'), au('Exclude sinus tachycardia (fever, sepsis, blood loss, PE) before cardioversion: treat the cause instead.'), { t: 'Wide QRS and doubt about the rhythm, or haemodynamic compromise: DC cardioversion under IV sedation is safest.', urgent: true, src: 'wide' }, 'Hypotensive, or adenosine'),
  })),
  F('wct', 'wide-complex-tachycardia', 'Wide QRS tachycardia: guided flow', 'pulse', (O) => ({
    pulse: C('Pulse', 'Is there a pulse?', [['yes', 'Yes', 'stable'], ['no', 'No: cardiac arrest', 'w_arrest'], ['unsure', 'Not sure', 'w_arrest']]),
    stable: C('Stability', 'Haemodynamic compromise, or doubt about the rhythm?', YNU('w_unstable', 'rhythm', 'w_unstable')),
    rhythm: C('Rhythm', 'What is the rhythm?', [
      ['regular', 'Regular, sustained', 'w_regular'],
      ['torsades', 'Torsades de pointes', 'w_torsades'],
      ['irregular', 'Irregular, sustained', 'w_irregular'],
      ['runs', 'Non-sustained runs', 'w_runs'],
      ['unsure', 'Unsure', 'w_unstable'],
    ]),
    w_arrest: O(true, 'No pulse: resuscitate', 'CPR and defibrillation.', 'Cardiac arrest: CPR'),
    w_unstable: O(true, 'Compromised or unsure: cardiovert', 'Safest option is DC cardioversion.', 'Haemodynamic compromise', 'Never give verapamil', 'Refer all wide QRS'),
    w_regular: O(true, 'Regular wide QRS tachycardia', 'DC cardioversion.', 'Regular, not in arrest', 'Never give verapamil', 'Regular VT recurring', 'Refer all wide QRS'),
    w_torsades: O(true, 'Torsades de pointes', 'Magnesium; stop QT-prolonging medicines.', 'Torsades de pointes', 'Torsades with bradycardia', 'Refer all wide QRS'),
    w_irregular: O(true, 'Sustained irregular wide QRS', 'Check rate and shape of complexes.', 'Sustained irregular', 'Never give verapamil', 'Refer all wide QRS'),
    w_runs: O(false, 'Non-sustained runs', 'Correct potassium; amiodarone.', 'Check serum potassium', 'Non-sustained irregular: amiodarone', 'Alternative for non-sustained', 'Never give verapamil'),
  })),
  F('brady', 'bradycardia-heart-block', 'Bradycardia: guided flow', 'arrest', (O) => ({
    arrest: C('Pulse', 'Cardiac arrest?', [['yes', 'Yes', 'b_arrest'], ['no', 'No, pulse present', 'sympt'], ['unsure', 'Not sure', 'b_arrest']]),
    sympt: C('Effect', 'Symptoms or hypotension?', YNU('block', 'rate', 'b_check')),
    block: C('ECG', 'AV nodal block with a narrow QRS escape rhythm?', [['yes', 'Yes, narrow QRS', 'b_atropine'], ['no', 'No: other rhythm or broad QRS', 'b_pace'], ['unsure', 'Unsure', 'b_ecg']]),
    rate: N('Heart rate', 'Heart rate', 'bpm', 10, 100, [{ lt: 40, bucket: 'slow', next: 'b_refer' }], { bucket: 'ok', next: 'degree' }, { bucket: 'unknown', next: 'b_refer' }),
    degree: C('Block', 'Second or third degree block, or sinus arrest?', YNU('b_refer', 'b_cause', 'b_refer')),
    b_arrest: O(true, 'Arrest', 'CPR first.', 'Cardiopulmonary resuscitation', { t: 'Cardiac arrest section: adrenaline 1:1000, 1 mL (1 mg) IV or intra-osseous, repeated every 3–5 minutes.', urgent: true, from: 'cardiac-arrest' }, { t: 'The STG differs: its heart block section gives adrenaline 1:10 000, 5 mL (0.5 mg) slow IV for asystole.' }),
    b_atropine: O(true, 'Narrow QRS block with symptoms', 'Atropine as a bridge; refer for pacing.', 'AV nodal block with a narrow', 'External pacing', au('Low BP: ask a senior before giving morphine.'), 'Refer after stabilisation'),
    b_check: O(true, 'Check BP and symptoms now', 'Treatment depends on them.', au('Measure BP, ask about faintness, chest pain and breathlessness, and do a 12-lead ECG. Then answer again.'), 'Refer after stabilisation'),
    b_ecg: O(true, 'Read the ECG first', 'The STG gives atropine only for AV block with a narrow QRS escape rhythm.', au('Get senior help now. Do a 12-lead ECG, then answer again.'), { t: 'External pacing should be available in all secondary hospitals.', urgent: true }, 'Sinus bradycardia under 50', 'Refer after stabilisation'),
    b_pace: O(true, 'Symptomatic bradycardia', 'Pacing; find the cause; refer.', 'External pacing', au('Low BP: ask a senior before giving morphine.'), 'Sinus bradycardia under 50', 'Sinus bradycardia: treat', 'Refer after stabilisation', 'Sinus arrest'),
    b_refer: O(true, 'Needs referral', 'Refer even without symptoms.', 'Refer after stabilisation', 'Sinus arrest', 'Heart block may also'),
    b_cause: O(false, 'No symptoms, 40 or more, no high-grade block', 'Treat the cause.', 'Sinus bradycardia needs treatment', 'Heart block may also'),
  })),
  F('arrest', 'cardiac-arrest', 'Cardiac arrest: guided flow', 'pulse', (O) => ({
    pulse: C('Pulse check (about 5 seconds)', 'Is there a carotid pulse?', [['no', 'No pulse', 'rhythm'], ['yes', 'Pulse present', 'a_rosc'], ['unsure', 'Not sure', 'rhythm']]),
    rhythm: C('Rhythm', 'Start compressions. What does the monitor show?', [
      ['shock', 'VF or pulseless VT', 'a_shock'], ['nonshock', 'PEA or asystole', 'a_pea'], ['unknown', 'No monitor yet', 'a_start'],
    ]),
    a_start: O(true, 'Start CPR now', 'Compressions; get a defibrillator or AED.', 'Make the scene safe', 'Compressions at 100', '30 compressions', { t: 'Check the rhythm as soon as the defibrillator or AED arrives, and defibrillate if shockable.', urgent: true }, au('Then answer again.')),
    a_shock: O(true, 'Shockable rhythm', 'Shock, then 2 minutes of CPR.', 'Shockable rhythm', 'Compressions at 100', '30 compressions', 'Adrenaline 1:1000', 'VF or pulseless VT not responding', 'Look for reversible causes'),
    a_pea: O(true, 'Non-shockable rhythm', 'CPR and adrenaline at once.', 'Non-shockable', 'Adrenaline 1:1000', 'Compressions at 100', '30 compressions', 'Look for reversible causes', 'Consider stopping'),
    a_rosc: O(true, 'Pulse present', 'Not in arrest.', au('Check breathing now. Not breathing normally: support ventilation and call for help. Pulse lost: start compressions.'), 'Return of circulation'),
  })),
  F('pet', 'preeclampsia', 'Pre-eclampsia: guided flow', 'fit', (O) => ({
    fit: C('Seizure', 'Has there been a seizure?', YNU('pe_fit', 'bp', 'pe_fit_unsure')),
    bp: C('Blood pressure', 'Systolic 160 or more, or diastolic 110 or more?', YNU('oral', 'features', 'pe_bp')),
    pe_bp: O(true, 'Measure the BP now', 'Treatment depends on it.', au('Measure BP now, by hand if needed, then answer again.'), { t: '160/110 or more needs treatment in high care.', urgent: true }, 'Monitor BP'),
    pe_check: O(true, 'Look for severe features now', 'Severe features need magnesium and specialist care.', au('Send platelets, ALT, AST and creatinine. Ask about headache, visual symptoms and upper abdominal pain, and check for pulmonary oedema. Then answer again.'), 'Severe features: specialist', 'Oral: methyldopa'),
    oral: C('Oral route', 'Can the patient swallow tablets?', [['yes', 'Yes', 'pe_nif'], ['no', 'No, or oral treatment not enough', 'pe_lab'], ['unsure', 'Unsure', 'pe_lab']]),
    features: C('Severe features', 'Low platelets, raised liver enzymes or creatinine, upper abdominal pain, headache, visual symptoms or pulmonary oedema?', YNU('pe_severe', 'pe_std', 'pe_check')),
    pe_fit: O(true, 'Eclampsia', 'Open the eclampsia topic now.', { t: 'Left lateral, clear airway, oxygen to keep saturation above 90%. Then magnesium sulfate 4 g in 200 mL sodium chloride 0.9% IV over 20 minutes.', urgent: true, from: 'eclampsia' }, 'Severe features: magnesium'),
    pe_fit_unsure: O(true, 'Possible seizure: treat as an emergency', 'The STG does not cover an unclear seizure.', au('Get senior help now, and ask whether to give magnesium. Measure BP and check for severe features.'), { t: 'Left lateral, clear airway, oxygen to keep saturation above 90%.', urgent: true, from: 'eclampsia' }, { t: 'The STG gives magnesium sulfate for a seizure and for severe features.', urgent: true }, 'Severe features: specialist', 'Monitor BP', au('Once it is clear, answer again.')),
    pe_nif: O(true, 'Severe hypertension', 'Nifedipine, magnesium, specialist.', 'Severe BP: high care', 'Severe features: magnesium', 'After delivery oxytocin', 'Severe features: specialist'),
    pe_lab: O(true, 'Severe hypertension, IV treatment', 'Labetalol infusion, magnesium, specialist.', 'Oral not possible', 'Severe features: magnesium', 'After delivery oxytocin', 'Severe features: specialist'),
    pe_severe: O(true, 'Severe features', 'Magnesium and specialist care.', 'Severe features: magnesium', 'Severe features: specialist', 'Monitor BP', 'After delivery oxytocin'),
    pe_std: O(false, 'No severe features', 'Oral treatment and monitoring.', 'Oral: methyldopa', 'Monitor BP', 'Chronic hypertension', 'Prevention if high risk'),
  })),
  F('ecl', 'eclampsia', 'Eclampsia: guided flow', 'loaded', (O) => ({
    loaded: C('Magnesium', 'Has the magnesium loading dose been given?', [['no', 'No', 'e_load'], ['yes', 'Yes', 'tox'], ['unsure', 'Unsure: check the chart', 'e_unsure']]),
    tox: C('Toxicity', 'Knee reflexes absent, urine below 100 mL in 4 hours, or respiratory rate below 16?', YNU('e_tox', 'refit', 'e_tox_unsure')),
    refit: C('Further fit', 'Another seizure?', YNU('e_refit', 'e_maint', 'e_refit_unsure')),
    e_load: O(true, 'Start treatment', 'Magnesium sulfate now.', 'Left lateral', 'Magnesium sulfate 4 g', 'Then 5 g IM', 'STOP if', 'Refer all to high'),
    e_unsure: O(true, 'Find out if magnesium was given', 'The loading dose comes first, and only once.', au('The STG does not say what to do if this stays unclear. Get senior help before giving a loading dose.'), 'STOP if', { t: 'If no loading dose was given, it is due now.', urgent: true }, 'Left lateral', 'Refer all to high'),
    e_tox: O(true, 'Possible magnesium toxicity', 'Stop magnesium.', 'STOP if', 'Respiratory depression', 'Refer all to high'),
    e_tox_unsure: O(true, 'Check for magnesium toxicity now', 'No more magnesium until this is done.', au('Check knee reflexes, breathing rate and urine output now, then answer again. If she is seizing, get senior help at once.'), 'STOP if', 'Respiratory depression', 'Left lateral', 'Refer all to high'),
    e_refit: O(true, 'Another seizure', 'Extra magnesium, then benzodiazepine.', 'Another fit', 'Left lateral', 'STOP if', 'Refer all to high'),
    e_refit_unsure: O(true, 'Not clear whether the seizure has recurred', 'No extra magnesium until a senior has decided.', au('Get senior help now, before any extra magnesium. The STG does not cover this.'), au('Check airway, breathing, consciousness, knee reflexes and urine output. If it is clearly another seizure, answer again.'), { t: 'The STG gives extra magnesium only for a recurrent seizure after the loading dose.', urgent: true }, 'Left lateral', 'STOP if', 'Refer all to high'),
    e_maint: O(true, 'Maintenance', 'Continue magnesium and monitor.', 'Then 5 g IM', 'STOP if', 'Keep checking reflexes', 'Refer all to high'),
  })),
  F('pph', 'postpartum-haemorrhage', 'Postpartum haemorrhage: guided flow', 'loss', (O) => ({
    loss: C('Blood loss', 'Over 500 mL, or any loss with tachycardia or low BP?', YNU('stage', 'p_watch', 'stage')),
    stage: C('Stage', 'Still bleeding after oxytocin and tranexamic acid?', [['no', 'Not yet given', 'p_first'], ['yes', 'Yes, still bleeding', 'htn'], ['unsure', 'Unsure what was given', 'p_unsure']]),
    htn: C('Ergometrine safety', 'Hypertension or heart disease?', YNU('p_noergo', 'p_ergo', 'p_noergo')),
    p_first: O(true, 'First-line treatment', 'Fluids, compression, oxytocin, tranexamic acid.', 'Over 500 mL', 'Two IV lines', 'Oxytocin 20 units', 'Tranexamic acid', 'Balloon tamponade'),
    p_unsure: O(true, 'Act now, and find out what was given', 'Do not repeat a dose without checking.', 'Two IV lines', 'Over 500 mL', au('Ask the staff and check the chart now: which medicine, how much, and when. Then answer again.'), { t: 'Not yet given: oxytocin 20 units in 1 L saline at 250 mL/h, and tranexamic acid 1 g IV over 10 minutes.', urgent: true }, { t: 'Tranexamic acid already given: repeat only after 30 minutes, if still bleeding.', urgent: true }, 'Balloon tamponade'),
    p_ergo: O(true, 'Ongoing bleeding', 'Ergometrine and escalate.', 'Still atonic', 'Tranexamic acid', 'If no prophylactic oxytocin', 'Balloon tamponade'),
    p_noergo: O(true, 'Ongoing bleeding, ergometrine to be avoided', 'Specialist advice and escalate.', { t: 'Avoid ergometrine with hypertension or heart disease. The STG allows it only in severe cases where the benefit outweighs the risk: discuss with a specialist now.', urgent: true }, 'Tranexamic acid', 'If no prophylactic oxytocin', 'Balloon tamponade'),
    p_watch: O(false, 'Below threshold: watch closely', 'Keep checking loss and tone.', 'Prevention: oxytocin'),
  })),
  F('snake', 'snakebite', 'Snakebite: guided flow', 'neuro', (O) => ({
    neuro: C('Neurotoxicity', 'Ptosis, drooling, difficulty swallowing, weakness or breathing difficulty?', YNU('s_neuro', 'haem', 's_check')),
    haem: C('Bleeding', 'Bleeding or abnormal clotting (including a failed 20-minute clotting test)?', YNU('both', 'cyto', 's_check')),
    both: C('Swelling with bleeding', 'Severe or rapidly progressing swelling as well?', YNU('s_both', 's_haem', 's_both')),
    cyto: C('Swelling', 'Severe or rapidly progressing cytotoxicity?', YNU('s_cyto', 's_watch', 's_check')),
    s_neuro: O(true, 'Neurotoxic', 'Airway first; polyvalent antivenom for any neurotoxicity.', 'Ventilate for neurotoxic', 'Polyvalent antivenom for any', 'Never give antivenom', 'Polyvalent antivenom does not', 'First adrenaline', 'Dose in 200 mL', 'Antivenom from South African'),
    s_haem: O(true, 'Haemotoxic', 'Boomslang needs monovalent antivenom.', 'Suspected boomslang', 'Never give antivenom', 'Boomslang with haemotoxicity', 'Ventilate for neurotoxic', 'Antivenom from South African'),
    s_both: O(true, 'Bleeding with swelling: which antivenom?', 'Adder bites can also upset clotting. The two antivenoms do not replace each other.', au('Identify the snake if possible. Snake not known: get specialist advice now on which antivenom.'), 'Severe cytotoxicity', 'Polyvalent antivenom for any', 'Polyvalent antivenom does not', 'Boomslang with haemotoxicity', 'Never give antivenom', 'First adrenaline', 'Dose in 200 mL', 'Suspected boomslang', 'Ventilate for neurotoxic', 'Antivenom from South African'),
    s_cyto: O(true, 'Severe cytotoxicity', 'Polyvalent antivenom.', 'Severe cytotoxicity', 'Polyvalent antivenom for any', 'Never give antivenom', 'Polyvalent antivenom does not', 'First adrenaline', 'Dose in 200 mL', 'Paracetamol; morphine', 'Antivenom from South African'),
    s_check: O(true, 'Not yet clear', 'Investigate and reassess often.', { t: 'Signs of neurotoxicity (ptosis, drooling, difficulty swallowing, weakness, breathing difficulty): be ready to ventilate, and give polyvalent antivenom if they appear.', urgent: true }, 'Severe cytotoxicity', 'Suspected boomslang', 'Monitor every bite', 'Antivenom from South African'),
    s_watch: O(false, 'No criteria for antivenom now', 'Observe for 24 hours.', 'Monitor every bite', 'Suspected boomslang', 'Cytotoxic: pain', 'Clean with chlorhexidine', 'Paracetamol; morphine'),
  })),
  F('poison', 'poisoning-approach', 'Poisoning: charcoal decision', 'agent', (O) => ({
    agent: C('Substance', 'Alcohol, hydrocarbon, iron, lithium, metal, acid or alkali?', YNU('po_none', 'airway', 'po_hold')),
    airway: C('Airway', 'Awake and cooperative, or intubated?', YNU('po_charcoal', 'po_hold', 'po_hold')),
    po_none: O(true, 'No charcoal', 'Supportive care; other methods for some agents.', 'Airway, breathing', 'No charcoal', 'Whole bowel irrigation', 'Urine or serum alkalinisation', 'Poisons Information'),
    po_hold: O(true, 'Hold charcoal', 'Protect the airway and identify the substance.', 'Airway, breathing', 'Establish that a toxic dose', 'No charcoal', 'Poisons Information'),
    po_charcoal: O(true, 'Charcoal can be given', 'Best within 1 hour.', 'Airway, breathing', 'Establish that a toxic dose', 'Activated charcoal', 'Poisons Information'),
  })),
  F('op', 'organophosphate-pesticide', 'Pesticide poisoning: guided flow', 'type', (O) => ({
    type: C('Likely agent', 'Which fits best?', [
      ['op', 'Organophosphate (secretions, small pupils, weakness)', 'o_op'],
      ['amitraz', 'Amitraz (drowsy, no sweating or salivation)', 'o_amitraz'],
      ['paraquat', 'Paraquat', 'o_paraquat'],
      ['unsure', 'Unsure', 'o_unsure'],
    ]),
    o_op: O(true, 'Organophosphate', 'Atropine until secretions dry.', 'Staff protection', 'Atropine 2 mg', 'Then infuse', 'Severe agitation', 'Refer if ventilation'),
    o_amitraz: O(true, 'Amitraz', 'Supportive care.', 'Staff protection', 'Amitraz: supportive', { t: 'Seizures: a benzodiazepine, not phenytoin. Mechanical ventilation may be needed.' }, { t: 'Poisons Information Helpline 0861 555 777 (24 hours).', urgent: true, from: 'poisoning-approach' }),
    o_paraquat: O(true, 'Paraquat', 'Limit oxygen.', 'Staff protection', 'Paraquat: oxygen', { t: 'Mechanical ventilation may be needed.' }, { t: 'Poisons Information Helpline 0861 555 777 (24 hours).', urgent: true, from: 'poisoning-approach' }),
    o_unsure: O(true, 'Agent unclear', 'Protect staff, support, call the helpline.', 'Staff protection', au('Wet chest, wheeze or slow pulse: get senior help now and do not wait for the name. The STG gives atropine for these in organophosphate poisoning, and for severe bradycardia with amitraz.'), 'Organophosphate: bronchorrhoea', 'Amitraz: coma', { t: 'Poisons Information Helpline 0861 555 777 (24 hours).', urgent: true, from: 'poisoning-approach' }),
  })),
  F('fn', 'febrile-neutropenia', 'Febrile neutropenia: guided flow', 'crit', (O) => ({
    crit: C('Definition', 'Neutrophils below 0.5 with fever, or a septic neutropenic patient?', YNU('hours', 'f_other', 'hours')),
    hours: N('Time in hospital', 'Hours since admission when fever started', 'h', 0, 2000, [{ lte: 48, bucket: 'early', next: 'f_early' }], { bucket: 'late', next: 'f_late' }, { bucket: 'unknown', next: 'f_late' }),
    f_early: O(true, 'Onset within 48 hours of admission', 'Cultures, then ceftriaxone plus gentamicin.', 'Take cultures', 'Within 48 hours', 'Line or skin', 'No response after', 'Consult haematology'),
    f_late: O(true, 'Onset after 48 hours or unknown', 'Cultures, then hospital-acquired cover.', 'Take cultures', 'After 48 hours', 'Line or skin', 'No response after', 'Consult haematology'),
    f_other: O(false, 'Does not meet the definition', 'Definition not met.', 'Neutrophils below 0.5'),
  })),
  F('delir', 'delirium', 'Delirium: guided flow', 'agit', (O) => ({
    agit: C('Behaviour', 'Agitated or acutely disturbed?', YNU('withdraw', 'dl_std', 'dl_work')),
    withdraw: C('Cautions', 'Substance withdrawal, Parkinson disease or antipsychotic intolerance?', YNU('dl_benzo', 'swallow', 'dl_which')),
    swallow: C('Oral route', 'Willing and able to swallow?', YNU('dl_oral', 'dl_im', 'dl_im')),
    dl_std: O(false, 'Not agitated', 'Find the cause; non-drug care.', 'Find the cause', 'Suspected alcohol withdrawal', 'Calm consistent', 'Review all medicines'),
    dl_work: O(false, 'Behaviour unclear', 'Find the cause and observe.', 'Find the cause', 'Suspected alcohol withdrawal', 'Check for dehydration', 'Calm consistent'),
    dl_benzo: O(true, 'Use a benzodiazepine', 'Withdrawal, Parkinson disease or intolerance.', 'Find the cause', 'Suspected alcohol withdrawal', 'Substance withdrawal', 'Benzodiazepines can depress'),
    dl_which: O(true, 'Find out before sedating', 'The STG uses different medicines for these patients.', 'Find the cause', au('Ask family and check the notes for alcohol or sedative use, Parkinson disease and past reactions to antipsychotics. Then answer again.'), { t: 'Haloperidol is the usual choice for agitation. A benzodiazepine is used instead for substance withdrawal, Parkinson disease or antipsychotic intolerance, and can worsen delirium.', urgent: true }, au('Cannot wait: get senior help to choose.'), 'Suspected alcohol withdrawal', 'Calm consistent'),
    dl_oral: O(true, 'Oral haloperidol', 'Small doses; find the cause.', 'Find the cause', 'Suspected alcohol withdrawal', 'Agitated or acutely disturbed', 'Use small regular doses', 'Calm consistent'),
    dl_im: O(true, 'IM treatment', 'Small doses; find the cause.', 'Find the cause', 'Suspected alcohol withdrawal', 'Cannot or will not swallow', 'No IM haloperidol', 'Use small regular doses', 'Physical restraint'),
  })),
  F('hypona', 'hyponatraemia', 'Low sodium: guided flow', 'na', (O) => ({
    na: N('Sodium', 'Serum sodium', 'mmol/L', 90, 180, [{ lt: 120, bucket: 'low', next: 'sev' }, { lt: 135, bucket: 'mild', next: 'volume' }], { bucket: 'normal', next: 'hn_normal' }, { bucket: 'unknown', next: 'hn_unknown' }),
    sev: C('Symptoms', 'Which fits best?', [
      ['severe', 'Seizures, reduced consciousness, respiratory arrest or acute water intoxication', 'hn_severe'],
      ['mild', 'Mild to moderate symptoms, or chronic', 'hn_moderate'],
      ['unsure', 'Unsure', 'hn_unsure'],
    ]),
    volume: C('Hydration', 'What is the fluid state?', [['dry', 'Dehydrated', 'hn_dry'], ['over', 'Overloaded', 'hn_over'], ['normal', 'Normal', 'hn_workup'], ['unsure', 'Unsure', 'hn_workup']]),
    hn_severe: O(true, 'Severe symptoms', '5% saline 60 mL; limit the rise.', 'Below 120 with severe', 'Total rise no more', 'Consult a specialist before', 'Monitor sodium'),
    hn_moderate: O(true, 'Below 120, less severe', '5% saline 30 mL; limit the rise.', 'Below 120 with mild', 'Total rise no more', 'Consult a specialist before', 'Monitor sodium'),
    hn_unsure: O(true, 'Severity unclear', 'Consult a specialist before IV sodium chloride.', 'Severe symptoms', 'Consult a specialist before', 'Total rise no more'),
    hn_normal: O(false, 'Not low', 'Low is below 135 mmol/L.', { t: 'Sodium is 135 mmol/L or more: not hyponatraemia.' }),
    hn_unknown: O(true, 'Sodium not known', 'Measure sodium before treating.', 'Severe symptoms'),
    hn_dry: O(false, 'Dehydrated, 120 or more', '0.9% saline.', 'Above 120, dehydrated', 'Total rise no more', 'Monitor sodium'),
    hn_over: O(false, 'Overloaded, 120 or more', 'Furosemide and restriction.', 'Fluid overload', 'Monitor sodium'),
    hn_workup: O(false, 'Work up the cause', 'Urine sodium and history.', 'Sodium below 135', 'Assess hydration', 'Consult a specialist before', 'Monitor sodium'),
  })),
  F('hypok', 'hypokalaemia', 'Low potassium: guided flow', 'kval', (O) => ({
    kval: N('Potassium', 'Serum potassium. Get the level before giving any potassium.', 'mmol/L', 1, 12, [{ lt: 3, bucket: 'low', next: 'sympt' }, { lt: 3.5, bucket: 'mild', next: 'sympt_mild' }, { lte: 6, bucket: 'normal', next: 'k_normal' }], { bucket: 'high', next: 'k_high' }, { bucket: 'unknown', next: 'k_unknown' }),
    sympt: C('Severity', 'Paralysis, rhabdomyolysis, arrhythmia, weak breathing or ECG change?', YNU('k_iv', 'k_senior', 'k_senior')),
    sympt_mild: C('Severity', 'Paralysis, rhabdomyolysis, arrhythmia, weak breathing or ECG change?', YNU('k_iv', 'vomit', 'k_senior')),
    vomit: C('Oral route', 'Vomiting?', YNU('k_senior', 'k_oral', 'k_senior')),
    k_iv: O(true, 'Severe and symptomatic', 'IV potassium, always diluted.', 'Severe or symptomatic', 'Ampoules must always', 'Check potassium after'),
    k_senior: O(true, 'The STG does not cover this case', 'The STG gives IV potassium for severe, symptomatic cases, and tablets for 3 to 3.4 without vomiting.',
      au('Do an ECG, check for muscle and breathing weakness, and get senior advice on IV or oral potassium.'), 'Ampoules must always', 'Find the cause'),
    k_oral: O(false, 'Mild to moderate', 'Oral replacement.', 'Mild to moderate', 'Continue until', 'Find the cause'),
    k_normal: O(false, 'Not low', 'The STG defines low as below 3.5 mmol/L.', { t: 'Potassium is 3.5 mmol/L or more: not hypokalaemia.' }),
    k_high: O(true, 'Potassium is high, not low', 'Give no potassium.', { t: 'K⁺ is above 6.0 mmol/L: this needs emergency treatment for hyperkalaemia. Open the hyperkalaemia topic now.', urgent: true, from: 'hyperkalaemia' }),
    k_unknown: O(true, 'Potassium not known', 'The STG gives potassium by level.',
      au('Give no potassium until the level is known. Send an urgent potassium and do a 12-lead ECG, then answer again.')),
  })),
  F('bleed', 'shock-hypovolaemic', 'Bleeding shock: guided flow', 'trauma', (O) => ({
    trauma: C('Cause', 'Trauma related?', YNU('hours', 'h_medical', 'h_cause')),
    hours: N('Time since injury', 'Hours since injury', 'h', 0, 72, [{ lte: 3, bucket: 'early', next: 'h_early' }], { bucket: 'late', next: 'h_late' }, { bucket: 'unknown', next: 'h_unknown' }),
    h_early: O(true, 'Trauma, within 3 hours', 'Control bleeding; tranexamic acid.', 'Direct pressure', 'Trauma: oxygen', 'Exsanguinating limb', 'Tranexamic acid', 'Emergency blood', 'Massive transfusion pack', 'No blood bank'),
    h_late: O(true, 'Trauma, over 3 hours', 'Control bleeding; tranexamic acid may harm now.', 'Direct pressure', 'Trauma: oxygen', 'Exsanguinating limb', { t: 'Tranexamic acid started more than 3 hours after the trauma may be harmful.', urgent: true, src: 'trauma' }, 'Emergency blood', 'Massive transfusion pack', 'No blood bank'),
    h_unknown: O(true, 'Time of injury unknown', 'Control bleeding; late tranexamic acid may harm.', 'Direct pressure', 'Trauma: oxygen', 'Exsanguinating limb', { t: 'Tranexamic acid started more than 3 hours after the trauma may be harmful.', urgent: true, src: 'trauma' }, 'Emergency blood', 'Massive transfusion pack'),
    h_cause: O(true, 'Cause of bleeding not clear', 'Start now while you find out.', 'Direct pressure', au('Look for injury and ask what happened, then answer again.'), { t: 'Start sodium chloride 0.9% IV, watching BP, pulse and response. If trauma is found, keep total fluid below 1.5 L where possible.', urgent: true }, { t: 'The STG gives tranexamic acid here only for trauma, within 3 hours of injury.', urgent: true }, 'Emergency blood', 'No response or later'),
    h_medical: O(true, 'Not trauma related', 'Fluid, blood, find the source.', 'Direct pressure', 'Not trauma related', 'Emergency blood', 'No response or later'),
  })),
  F('adrenal', 'adrenal-insufficiency', 'Adrenal insufficiency: guided flow', 'crisis', (O) => ({
    crisis: C('Crisis or severe stress', 'Hypotension, hypoglycaemia, acute severe illness, surgery or trauma?', YNU('ad_crisis', 'minor', 'ad_crisis')),
    minor: C('Known on replacement', 'Known adrenal insufficiency with a minor illness?', [['yes', 'Yes', 'ad_minor'], ['no', 'No', 'ad_workup'], ['unsure', 'Unsure', 'ad_workup']]),
    ad_crisis: O(true, 'Treat now', 'Hydrocortisone without delay.', 'Take blood for cortisol', 'Hydrocortisone 100 mg', 'Sodium chloride 0.9% guided'),
    ad_minor: O(false, 'Minor illness', 'Double the dose.', 'Minor illness'),
    ad_workup: O(false, 'Stable: investigate', 'Test, then refer.', 'Think of it', '08:00 cortisol', 'Refer all suspected'),
  })),
];

export const STG_FLOWS = Object.fromEntries(list.map((f) => [f.id, f]));
