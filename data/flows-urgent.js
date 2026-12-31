// Guided flows rebuilt in Phase 7 against the Adult Hospital STG, 21 December 2026. DRAFT, not clinically reviewed.
// Rules: a result that is not known leads to getting the result, plus what the STG allows meanwhile.
// Where the STG is silent the ending says so. `app` marks a step the STG does not print; the page labels it. `from` names another topic whose page a step cites.
const C = (title, prompt, opts, now) => ({ type: 'choice', title, prompt, ...(now && { now }), options: opts.map(([id, label, next]) => ({ id, label, next })) });
const N = (title, prompt, unit, min, max, branches, els, unk, now) => ({ type: 'number', title, prompt, unit, min, max, ...(now && { now }), branches, else: els, unknown: unk });
const s = (t, from) => ({ t, ...(from && { from }) });
const u = (t, from) => ({ t, urgent: true, ...(from && { from }) });
const a = (t) => ({ t, app: true });
const au = (t) => ({ t, urgent: true, app: true });
const O = (urgent, title, lead, ...steps) => ({ type: 'outcome', urgent, title, lead, blocks: [{ steps }] });
const F = (id, topic, title, start, nodes) => ({ id, topic, title, start, nodes });

// ---- hyperkalaemia (7.1.4, p. 7.12) ----
const CALCIUM = 'Calcium gluconate 10% 10 mL slow IV over 10 minutes. Repeat if ECG changes persist after 5 minutes or recur.';
const HYPERK_REFER = u('K⁺ above 7 mmol/L not responding to treatment: acute dialysis. Discuss all cases with the referral centre.');
const ECG_ASK = 'Peaked T, flat P, wide QRS, sine wave or new arrhythmia?';
const GET_K = au('Send an urgent potassium now, and do a 12-lead ECG. Answer again with the result.');

// ---- stroke (14.1.1, pp. 14.1 to 14.3) ----
const BP = s('BP: do not actively lower unless systolic is above 220 or diastolic above 120. Then lower to about 180/110 in the first 24 hours.');
const STROKE_CARE = s('Check the swallow before anything by mouth; nasogastric tube if unsafe. Protect the airway if unconscious. ECG for a coronary event or atrial fibrillation.');
const THROMBOLYSIS = [
  u('Do not give aspirin.'),
  u('Refer immediately to a hospital that can give thrombolysis: alteplase IV 0.9 mg/kg (maximum 90 mg), 10% as a bolus and the rest over an hour.'),
];

// ---- DKA (8.6.2, pp. 8.14 to 8.17) ----
const DKA_FLUID = u('Sodium chloride 0.9% IV 15–20 mL/kg in the first hour (under 20 years: 10–20 mL/kg), then 5–15 mL/kg/hour. Not more than 50 mL/kg in the first 4 hours. Renal or cardiac disease: monitor with central venous pressure.');
const DKA_INSULIN = u('Short-acting insulin 50 units in 200 mL sodium chloride 0.9%, IV infusion at 0.1 unit/kg/hour. If glucose does not fall by 3 mmol/L in the first hour, double the rate hourly until it falls by 3–4 mmol/L per hour. Glucose below 14 mmol/L: reduce to 1–2 units/hour.');
const DKA_LOWK = au('Potassium falls below 3.5 mmol/L on insulin: get senior advice about the insulin.');
const DKA_CARE = [
  s('High care ward where possible. Look for the cause, such as infection or MI. Nasogastric tube if unconscious.'),
  s('Glucose below 15 mmol/L with ketones still present: change to dextrose 5% or 10% in sodium chloride 0.9%, and continue insulin until acidosis and ketosis have resolved.'),
  s('Enoxaparin 40 mg SC daily. No bicarbonate: no proven role and possible harm.'),
];

// ---- status epilepticus (14.5, pp. 14.15 to 14.17) ----
const DEXTROSE = 'Dextrose 50% 50 mL by rapid IV injection. Recheck glucose over the next 5–10 minutes.';
const STOPPED = [['yes', 'Yes, stopped', 'e_stopped'], ['no', 'No, still seizing', 'e_second'], ['unsure', 'Unsure', 'e_unsure']];
const NO_GLUCOSE = { when: { glu: 'unknown' }, steps: [u('Glucose has not been checked: check it now and treat it if low.')] };
const se = (urgent, title, lead, ...steps) => ({ type: 'outcome', urgent, title, lead, blocks: [NO_GLUCOSE, { steps }] });

const list = [
  F('hyperk', 'hyperkalaemia', 'Hyperkalaemia: guided flow', 'kval', {
    kval: N('Potassium', 'Serum K⁺ (mmol/L). Do a 12-lead ECG at the same time.', 'mmol/L', 1, 12, [{ lte: 6, bucket: 'norm', next: 'ecg' }], { bucket: 'sev', next: 'k_sev' }, { bucket: 'unknown', next: 'ecg_nok' }),
    ecg: C('ECG changes', ECG_ASK, [['yes', 'Yes', 'k_ecg'], ['no', 'No', 'k_recheck'], ['unsure', 'Unsure / no ECG yet', 'k_noecg']]),
    ecg_nok: C('ECG changes', ECG_ASK, [['yes', 'Yes', 'k_ecg_nok'], ['no', 'No', 'k_nok'], ['unsure', 'Unsure / no ECG yet', 'k_nok']]),
    k_sev: O(true, 'K⁺ above 6.0: emergency measures', 'Give all three, then arrange dialysis.',
      u(CALCIUM),
      u('Dextrose 50% 100 mL IV bolus, followed by soluble insulin 10 units as a push over 5 minutes. Check glucose hourly for up to 6 hours.'),
      u('Salbutamol 10–20 mg nebulised (each 5 mg: 1 mL of 5 mg/mL solution made up to 4 mL with sodium chloride 0.9%).'),
      HYPERK_REFER,
      s('These are short-term measures. If dialysis is not feasible: sodium polystyrene sulfonate 15 g orally with 15 mL lactulose 6-hourly, or 30–60 g rectally.')),
    k_ecg_nok: O(true, 'ECG changes, potassium not known: emergency', 'Needs a senior decision now. The STG does not cover this.',
      au('Get senior help now. Ask whether to treat before the result comes back.'), au('Keep the patient on a cardiac monitor.'), GET_K,
      u('The STG gives its emergency measures for K⁺ above 6.0. It does not say what to do before the result.')),
    k_nok: O(true, 'Potassium not known', 'The STG gives its emergency measures for K⁺ above 6.0.', GET_K,
      au('Any ECG change while waiting: get senior help.')),
    k_ecg: O(true, 'ECG changes with K⁺ 6.0 or below', 'Needs a senior decision now. The STG does not cover this.',
      au('Get senior help now. Ask whether to treat.'), au('Keep the patient on a cardiac monitor. Repeat the potassium and the ECG.'),
      u('The STG gives its emergency measures for K⁺ above 6.0.')),
    k_noecg: O(true, 'K⁺ 6.0 or below, no ECG yet', 'Do a 12-lead ECG now.', au('Do a 12-lead ECG, then answer again.')),
    k_recheck: O(false, 'K⁺ 6.0 or below, no ECG changes', 'Below the level the STG treats as an emergency.',
      a('Repeat an unexpected result.'),
      s('Avoid nephrotoxic medicines such as NSAIDs and aminoglycosides, and check all medicines for dose changes. Monitor creatinine, potassium and urine output.')),
  }),

  F('stroke', 'stroke', 'Stroke: guided flow', 'glu', {
    glu: N('Glucose', 'Capillary glucose now (mmol/L). The adult STG gives no number for low. The primary care STG gives two: below 3 (p. 21.22), and below 4 with symptoms in diabetes (p. 9.3). Below 4 is used here.', 'mmol/L', 0, 60, [{ lt: 4, bucket: 'low', next: 'st_hypo' }], { bucket: 'ok', next: 'onset' }, { bucket: 'unknown', next: 'st_noglu' }),
    onset: N('Hours since symptom onset', 'Hours since the symptoms began.', 'h', 0, 720, [{ lte: 3, bucket: 'early', next: 'ct' }], { bucket: 'late', next: 'sah' }, { bucket: 'unknown', next: 'st_time' }),
    ct: C('Signs of bleeding', 'Headache with a stiff neck, or bleeding on a CT already done?', [['haem', 'Yes', 'st_haem'], ['isch', 'No', 'st_early'], ['unsure', 'Unsure / no CT', 'st_early']]),
    sah: C('Signs of bleeding', 'Symptoms that suggest a subarachnoid bleed (such as headache or stiff neck), or bleeding on a CT already done?', [['yes', 'Yes', 'st_haem'], ['no', 'No', 'bleed'], ['unsure', 'Unsure / cannot assess yet', 'st_check']]),
    bleed: C('Brain imaging', 'Has a CT or MRI excluded bleeding in the brain?', [['yes', 'Yes, bleeding excluded', 'st_late'], ['no', 'No scan yet', 'st_noct'], ['unsure', 'Unsure / no report yet', 'st_noct']]),
    st_hypo: O(true, 'Low glucose: treat first', 'Low glucose can look like a stroke.', u(DEXTROSE, 'hypoglycaemia'), au('Examine again once glucose is normal, then answer again.')),
    st_noglu: O(true, 'Check glucose now', 'Low glucose can look like a stroke.', au('Check capillary glucose, then answer again.'),
      au('Do not let this delay referral if the symptoms began within 3 hours.')),
    st_early: O(true, 'Within 3 hours: refer now', 'No aspirin. Send to a hospital that can give thrombolysis.', ...THROMBOLYSIS, BP, STROKE_CARE),
    st_late: O(true, 'Over 3 hours, bleeding excluded: aspirin now', 'Start aspirin today.',
      u('Aspirin 300 mg orally immediately, then 150 mg daily. Give by nasogastric tube if unable to swallow.'), BP, STROKE_CARE,
      s('DVT prophylaxis; treat chest and urinary infections. Secondary prevention: aspirin 150 mg daily and rosuvastatin 10 mg at night (atorvastatin 10 mg on a protease inhibitor; simvastatin 10–20 mg on amlodipine).')),
    st_noct: O(true, 'Over 3 hours, bleeding not excluded: aspirin on hold', 'Sources disagree. A specialist needs to decide.',
      au('Arrange a CT now, and get specialist advice before giving aspirin.'),
      u('The STG gives aspirin immediately after 3 hours, unless symptoms suggest a subarachnoid bleed. It does not ask for a scan first.'),
      au('UK guidance (NICE NG128) gives aspirin only once a scan has excluded bleeding.'), BP, STROKE_CARE),
    st_time: O(true, 'Onset not known', 'The STG does not cover an unknown time of onset.',
      u('The STG decides by time: 3 hours or less, no aspirin and refer immediately for thrombolysis; more than 3 hours, aspirin unless symptoms suggest a subarachnoid bleed.'),
      au('Ask family and ambulance staff when the symptoms began, then answer again.'),
      au('If it cannot be found out, get specialist advice now, before any aspirin.'), BP, STROKE_CARE),
    st_check: O(true, 'Check for a subarachnoid bleed first', 'No aspirin until this is done.',
      u('Do not give aspirin if symptoms suggest a subarachnoid bleed, e.g. headache or stiff neck.'),
      au('Ask about headache, check for a stiff neck, then answer again.'),
      u('If it stays unclear, refer to a facility with a CT scanner.'), BP, STROKE_CARE),
    st_haem: O(true, 'Possible or confirmed bleed', 'No aspirin. Refer.',
      u('Do not give aspirin.'), u('Refer urgently to a facility with CT and specialist care.'), BP, STROKE_CARE,
      s('Start a palliative approach if the patient is deteriorating or the stroke is massive.')),
  }),

  F('dka', 'diabetic-ketoacidosis', 'DKA: guided flow', 'confirm', {
    confirm: C('Diagnosis', 'Raised glucose, ketones present and acidosis (low pH or bicarbonate)?', [['yes', 'Yes, all present', 'kq'], ['no', 'No', 'd_not'], ['unsure', 'Unsure / results pending', 'd_work']]),
    kq: N('Potassium', 'Serum potassium (mmol/L), before insulin.', 'mmol/L', 1, 12, [{ lt: 3.5, bucket: 'low', next: 'd_lowk' }, { lte: 5.5, bucket: 'mid', next: 'd_midk' }], { bucket: 'high', next: 'd_highk' }, { bucket: 'unknown', next: 'd_nok' }),
    d_not: O(false, 'Not DKA on these findings', 'Check for HHS and other causes.',
      s('HHS (usually older, type 2; glucose above 40 mmol/L, osmolality above 320 mOsm/L, low ketones, impaired consciousness) needs the same fluids first.')),
    d_work: O(true, 'Complete the work-up', 'Fluids can start while results are awaited.',
      u('Set up an IV line. Send glucose, ketones, venous gas and U&E now.'), DKA_FLUID,
      u('Potassium falls on insulin treatment.'), au('Know the potassium before starting insulin. Answer again once results are back.')),
    d_nok: O(true, 'Potassium unknown: fluids first, get K⁺', 'Insulin lowers potassium.', DKA_FLUID,
      u('Do not give insulin while the potassium is not known. Continue fluids and discuss with the referral facility.', 'phc-dka'),
      au('Send an urgent potassium, then answer again.'),
      u('Result not readily available: add potassium chloride 20 mmol to 1 L of fluid once urine output is adequate.'), ...DKA_CARE.slice(0, 1)),
    d_lowk: O(true, 'K⁺ below 3.5: senior advice before insulin', 'Potassium falls on insulin. The STG does not say whether to delay insulin here.',
      au('Get senior advice before starting insulin. If insulin is already running, ask now whether to pause it.'),
      u('Potassium chloride 40 mmol per 1 L of fluid (two 10 mL ampoules of 15%, 20 mmol each); maximum 40 mmol/hour; monitor K⁺ hourly.'), DKA_FLUID,
      DKA_CARE[0], s('Glucose below 15 mmol/L with ketones still present: change to dextrose 5% or 10% in sodium chloride 0.9%.'), DKA_CARE[2]),
    d_midk: O(true, 'K⁺ 3.5 to 5.5: insulin with 20 mmol potassium per litre', 'Fluids, potassium and insulin.', DKA_FLUID,
      u('Potassium chloride 20 mmol per 1 L of fluid (one 10 mL ampoule of 15%); maximum 40 mmol/hour. Monitor K⁺ hourly, then 2-hourly.'), DKA_INSULIN, DKA_LOWK, ...DKA_CARE),
    d_highk: O(true, 'K⁺ above 5.5: insulin, no potassium yet', 'Recheck K⁺ often: it falls with insulin.', DKA_FLUID,
      u('Add no potassium while K⁺ is above 5.5. Monitor K⁺ hourly, then 2-hourly, and add it as K⁺ falls.'), DKA_INSULIN, DKA_LOWK, ...DKA_CARE),
  }),

  F('se', 'status-epilepticus', 'Status epilepticus: guided flow', 'seiz', {
    seiz: C('Seizure duration', 'Seizure lasting 5 minutes or more, or repeated seizures without recovery between?', [['yes', 'Yes', 'glu'], ['found', 'Seizing now, start not seen', 'glu'], ['no', 'No', 'e_self'], ['unsure', 'Unsure if this is a seizure', 'e_notsure']]),
    glu: N('Glucose', 'Capillary glucose (mmol/L). The adult STG gives no number for low. The primary care STG gives two: below 3 (p. 21.22), and below 4 with symptoms in diabetes (p. 9.3). Below 4 is used here.', 'mmol/L', 0, 60, [{ lt: 4, bucket: 'low', next: 'resp_low' }], { bucket: 'ok', next: 'resp' }, { bucket: 'unknown', next: 'resp' }, [
      u('IV access: lorazepam 4 mg IV (not faster than 2 mg/minute), or midazolam 10 mg IV, or diazepam 10 mg IV over at least 5 minutes, or clonazepam 1 mg IV.'),
      u('No IV access: midazolam 10 mg IM or buccal. No midazolam: clonazepam 1 mg IM, or diazepam rectal 0.2–0.5 mg/kg (maximum 20 mg).'),
      u('Lateral position, nothing in the mouth. Oxygen to keep SpO₂ 95% or more.'),
      s('Pregnant over 20 weeks, or within 7 days of delivery: think of eclampsia, which is treated with magnesium sulfate.', 'eclampsia'),
    ]),
    resp: C('Response', '5 minutes after the benzodiazepine, has the seizure stopped?', STOPPED),
    resp_low: C('Response', '5 minutes after the benzodiazepine, has the seizure stopped?', STOPPED, [u(DEXTROSE, 'hypoglycaemia')]),
    e_self: O(false, 'Not status epilepticus', 'Watch closely and find the cause.',
      s('Lateral position, nothing in the mouth, oxygen, vital signs every 15 minutes. Check glucose and electrolytes, and look for the cause.'),
      u('If it lasts 5 minutes, or recurs without recovery, treat as status epilepticus.')),
    e_notsure: O(true, 'Not clear whether this is a seizure', 'No benzodiazepine until a senior has looked.',
      au('Check airway, breathing and consciousness, check glucose, and start timing. Get senior help now.'),
      s('Status can go on with little movement. It is confirmed on EEG and treated the same way.'),
      u('Clear seizure lasting 5 minutes, or repeated without recovery: treat as status epilepticus.'), au('Once it is clear, answer again.')),
    e_stopped: se(false, 'Seizure stopped', 'Find and treat the cause.',
      u('Watch for respiratory depression after the benzodiazepine; assist breathing if needed.'),
      s('Look for the cause: infection, stroke or trauma, eclampsia, poisoning, alcohol or benzodiazepine withdrawal, electrolytes, missed medicine. Take levels if on treatment.'),
      s('High risk of recurrence (such as known epilepsy with defaulted treatment): load with an antiseizure medicine.')),
    e_unsure: se(true, 'Not clear whether the seizure has stopped', 'The STG does not cover this.',
      au('Check airway, breathing and consciousness. Get senior help before more benzodiazepine: it can depress breathing.'),
      s('Status can go on with little movement. It is confirmed on EEG and treated the same way.')),
    e_second: se(true, 'Still seizing: repeat and escalate', 'Repeat the benzodiazepine once, then the next stage.',
      u('Repeat the benzodiazepine dose once. Watch for respiratory depression; assist with a bag-valve mask if needed.'),
      u('10–30 minutes, IV access, not drug- or toxin-induced: phenytoin 20 mg/kg in 200 mL sodium chloride 0.9% at no more than 50 mg/minute, with cardiac monitoring.'),
      u('Drug- or toxin-induced seizure, or possible phenytoin toxicity: no phenytoin. Go to refractory treatment and address the poisoning.'),
      u('No IV access: levetiracetam 60 mg/kg (maximum 4500 mg), crushed, via nasogastric tube.'),
      u('Refractory (30–60 minutes): propofol or midazolam infusion in high or intensive care. Doses are on the Summary tab. Prepare for intubation and arrange referral.')),
  }),
];
// The hyperkalaemia section only points to 7.1.4, where the treatment is printed.
for (const n of Object.values(list.find((f) => f.id === 'hyperk').nodes)) { n.src = 'emerg'; for (const b of n.blocks || []) for (const x of b.steps) x.src = 'emerg'; }
export const URGENT_FLOWS = Object.fromEntries(list.map((f) => [f.id, f]));
// The STG says what to do with these results missing.
URGENT_FLOWS.dka.nodes.kq.covered = true;
