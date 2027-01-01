// Four separate facts per topic. A source check by AI is not clinical review, and nothing here is approved.
const AI = 'AI source check (not clinical review)';
const checked = (date, scope, open) => ({ status: 'source-checked', sourceChecked: { date, by: AI, scope }, clinicalReview: null, localApproval: null, reviewDue: null, open });
export const DRAFT = { status: 'draft', sourceChecked: null, clinicalReview: null, localApproval: null, reviewDue: null, open: '' };
export const REVIEWS = {
  'paed-burns': checked('2026-12-13', 'fluids, timing, urine output, stopping and major-burn criteria against Paediatric STG pages 1.22 to 1.27', 'The source starts IV fluid above 10% but its worked example uses exactly 10%.'),
  'phc-hypertension': checked('2026-12-13', 'stepwise medicines, spironolactone precautions and monitoring against PHC STG pages 4.15 to 4.21', ''),
  'diabetic-ketoacidosis': checked('2026-12-13', 'fluids, potassium, insulin, monitoring and endpoints against Adult STG pages 8.14 to 8.17', 'The source does not say whether to delay insulin when potassium is below 3.5 mmol/L, and gives both 24 and 48 hours for replacing the deficit.'),
};
// Adult emergencies, compared step by step with the text of their cited sections.
for (const id of ['chest-pain-acs', 'acute-wheeze', 'acute-heart-failure', 'anaphylaxis', 'sepsis', 'hypoglycaemia', 'hyperkalaemia', 'upper-gi-bleed', 'status-epilepticus', 'stroke', 'poisoning-approach', 'cardiac-arrest', 'post-cardiac-arrest', 'angioedema', 'delirium', 'rapid-sequence-intubation', 'shock-hypovolaemic', 'shock-cardiogenic-neurogenic', 'burns']) REVIEWS[id] = checked('2026-12-13', 'summary steps against the text of the cited Adult STG sections; drawn charts and figures were not read', '');
// Higher-risk paediatric emergencies, main treatment steps against the cited section text.
for (const id of ['paed-anaphylaxis', 'paed-status', 'paed-dka', 'paed-cardiac-arrest', 'paed-shock', 'paed-sepsis', 'paed-asthma-acute', 'paed-meningitis', 'paed-hypoglycaemia', 'paed-hyperkalaemia', 'paed-foreign-body', 'paed-croup', 'paed-malaria-severe', 'paed-neonatal-resus', 'paed-poisoning', 'paed-paracetamol-poisoning', 'paed-organophosphate', 'paed-neonatal-hypoglycaemia', 'paed-neonatal-seizures', 'paed-neonatal-sepsis', 'paed-diarrhoea-shock', 'paed-iron-poisoning', 'paed-snakebite', 'paed-tbi']) REVIEWS[id] = checked('2026-12-13', 'main treatment steps and doses against the text of the cited Paediatric STG sections; drawn charts and figures were not read, and not every line of long sections', '');
// Higher-risk primary care emergencies, main treatment steps against the cited section text.
for (const id of ['phc-anaphylaxis', 'phc-shock', 'phc-status-epilepticus', 'phc-eclampsia', 'phc-pph', 'phc-cardiac-arrest-adult', 'phc-cardiac-arrest-child', 'phc-dka', 'phc-hypoglycaemia', 'phc-stemi', 'phc-asthma-acute-adult', 'phc-asthma-acute-child', 'phc-neonatal-resus', 'phc-sick-neonate', 'phc-meningitis', 'phc-severe-hypertension', 'phc-diarrhoea-child', 'phc-poisoning']) REVIEWS[id] = checked('2026-12-13', 'main treatment steps and doses against the text of the cited Primary Care STG sections; drawn charts and figures were not read, and not every line of long sections', '');
REVIEWS['phc-status-epilepticus'].open = 'Sections 21.2.11 and 15.5.2 give different speeds for intravenous diazepam.';
for (const id of ["paed-triage", "paed-massive-transfusion", "paed-intraosseous", "paed-varices", "paed-liver-failure", "paed-sam", "paed-haemophilia", "paed-hus-dic", "paed-tachyarrhythmia", "paed-bradycardia", "paed-cyanotic-spell", "paed-myocarditis", "paed-pericardial", "paed-heart-failure-acute", "paed-hypertensive-emergency", "paed-sjs", "paed-aki", "paed-adrenal-crisis", "paed-dka-cerebral-oedema", "paed-diabetic-hypo", "paed-diphtheria", "paed-encephalitis", "paed-rabies", "paed-tetanus", "paed-tbm", "paed-kawasaki", "paed-gbs", "paed-stroke", "paed-raised-icp", "paed-sedation", "paed-psychosis", "paed-epiglottitis", "paed-eye-injury", "paed-orbital-cellulitis", "paed-retropharyngeal", "paed-tracheitis", "paed-mastoiditis", "paed-anticholinergic-sympathomimetic", "paed-anticoagulant-poisoning", "paed-tca-poisoning", "paed-caustic-paraffin", "paed-neuroleptic-benzo-ethanol", "paed-opioid-poisoning", "paed-salicylate-poisoning", "paed-sulfonylurea", "paed-inh-theophylline", "paed-scorpion-spider", "paed-resp-distress", "paed-nec", "paed-cyanotic-newborn", "paed-hie", "paed-pall-emergencies", "paed-anaesthetic-complications", "paed-rsi", "paed-icu-potassium", "paed-inotropes"]) REVIEWS[id] = checked('2026-12-13', 'main treatment steps and doses against the text of the cited paediatric STG sections; not every line of long sections was read', '');
for (const id of ["paed-chart-survey", "paed-chart-arrest", "paed-chart-post-arrest", "paed-chart-newborn-resus", "paed-chart-asthma-acute-under6", "paed-chart-asthma-acute-6to11"]) REVIEWS[id] = checked('2026-12-13', 'steps against the guideline flow chart, read from the page image', '');

for (const id of ["phc-sam", "phc-acs-nstemi", "phc-heart-failure-child", "phc-severe-drug-rash", "phc-miscarriage", "phc-aph", "phc-pre-eclampsia", "phc-preterm", "phc-ectopic", "phc-aki", "phc-diabetic-hypo", "phc-malaria", "phc-vhf", "phc-septic-arthritis", "phc-stroke", "phc-febrile-seizure", "phc-aggression", "phc-suicide", "phc-croup", "phc-pneumonia-child", "phc-newborn-eye", "phc-eye-injury", "phc-red-eye", "phc-bradycardia", "phc-tachydysrhythmia", "phc-choking-child", "phc-delirium", "phc-pulmonary-oedema", "phc-animal-bite", "phc-snakebite", "phc-burns", "phc-burns-referral", "phc-sexual-assault", "phc-trauma"]) REVIEWS[id] = checked('2026-12-13', 'main treatment steps and doses against the text of the cited primary care STG sections; drawn charts and figures were not read, and not every line of long sections', '');

// Changed lines only, against the chapters NDoH published in December 2026.
for (const id of ['paed-croup', 'phc-croup', 'phc-pneumonia-child', 'paed-asthma-acute']) REVIEWS[id] = { ...REVIEWS[id], sourceChecked: { ...REVIEWS[id].sourceChecked, date: '2026-12-28', scope: `${REVIEWS[id].sourceChecked.scope}; on 28 December 2026 the changed doses and oxygen targets against the December 2026 chapter` } };

// Read against the 21 December 2026 adult book on 30 December 2026.
REVIEWS['tuberculosis'] = checked('2026-12-30', 'every step against Adult STG sections 27.1.1 and 27.3, 21 December 2026', 'Two follow-up lines are not in chapter 27: cotrimoxazole prophylaxis with HIV, and children under 5 as priority contacts.');
REVIEWS['tuberculosis-resistant'] = checked('2026-12-30', 'every step against Adult STG section 27.10, 21 December 2026', '');
REVIEWS['inhaler-spacer-devices'] = checked('2026-12-30', 'every step against Adult STG appendix VI, 21 December 2026', 'The STG gives two ages for the face mask: 1 to 5 years (page AVI.1) and under 3 years (page AVI.2).');

// The last emergency topics without a record, read on 30 December 2026.
for (const id of ['atrial-fibrillation', 'svt-atrial-flutter', 'wide-complex-tachycardia', 'bradycardia-heart-block', 'pulmonary-embolism', 'acute-kidney-injury', 'snakebite', 'scorpion-spider-sting', 'pep-occupational']) REVIEWS[id] = checked('2026-12-30', 'every step and guided-flow treatment against the text of the cited Adult STG sections, 21 December 2026', '');
for (const id of ['phc-human-bite', 'phc-stings']) REVIEWS[id] = checked('2026-12-30', 'every step against the text of the cited Primary Care STG section, 21 December 2026', '');
REVIEWS['paed-necrotic-spider'] = checked('2026-12-30', 'every step against Paediatric STG section 18.2.5.2, July 2026', '');
REVIEWS['paed-hyperkalaemia'] = checked('2026-12-31', 'every step against Paediatric STG section 6.4, pages 6.18 and 6.19, July 2026; section 7.9 only refers to 6.4', '');
REVIEWS['atrial-fibrillation'].open = 'The STG gives no rivaroxaban dose for eGFR 15 to 29 in atrial fibrillation. It starts rivaroxaban after warfarin at INR 3 or less here, but at 2.5 or less for venous thrombo-embolism.';
REVIEWS['pulmonary-embolism'].open = 'The STG starts rivaroxaban after warfarin at INR 2.5 or less here, but at 3 or less for atrial fibrillation.';

// Unresolved discrepancies held back or flagged on 31 December 2026 (CLINICAL_REVIEW.md rows 10, 15, 19, 27, 30, 31, 36).
for (const [id, open] of Object.entries({
  stroke: 'The STG gives aspirin after 3 hours without asking for a scan. UK guidance (NICE NG128) needs bleeding excluded by a scan first.',
  'phc-stroke': 'The STG gives aspirin before referral without asking for a scan. UK guidance (NICE NG128) needs bleeding excluded by a scan first.',
  hyperkalaemia: 'The STG gives no treatment for ECG changes when potassium is not known, or is 6.0 mmol/L or below.',
  'phc-sick-neonate': 'Page 6.31 both excludes jaundiced newborns from ceftriaxone and says to give it even if jaundiced.',
  'paed-neonatal-seizures': 'The first lipid emulsion dose is printed in mg/kg, a likely error for mL/kg.',
  'paed-anaesthetic-complications': 'The lipid emulsion infusion and maximum dose are printed in mg/kg, a likely error for mL/kg.',
})) REVIEWS[id] = { ...REVIEWS[id], open };

// Every emergency summary with text to compare was read again on 31 December 2026 (CLINICAL_REVIEW.md rows 74 to 79).
// Not the flow-chart topics, nor these, which are not emergency summaries.
const NOT_REREAD = ['phc-hypertension', 'tuberculosis', 'tuberculosis-resistant', 'inhaler-spacer-devices'];
for (const [id, r] of Object.entries(REVIEWS)) {
  if (NOT_REREAD.includes(id) || id.startsWith('paed-chart-')) continue;
  REVIEWS[id] = { ...r, sourceChecked: { ...r.sourceChecked, date: '2026-12-31', scope: `${r.sourceChecked.scope}; every step read again on 31 December 2026 against the current books` } };
}
for (const [id, open] of Object.entries({
  'paed-sedation': 'Page 14.5 prints haloperidol IM as 0.025 to 0.05 mg/kg a day with a maximum of 0.15 mg/kg a day, and no dose per injection.',
  'phc-sexual-assault': 'Page 21.61 lists metronidazole and ceftriaxone only for children of 45 kg and over, but gives metronidazole doses from age 1.',
  snakebite: 'Swelling that calls for antivenom is over 5 cm an hour here, over 2.5 cm an hour in the primary care and paediatric books.',
  'phc-snakebite': 'Swelling that calls for antivenom is over 2.5 cm an hour here, over 5 cm an hour in the adult book.',
  'paed-snakebite': 'Boomslang antivenom is 10 to 20 mL here, 20 mL for adults and children in the adult book. The adult book also uses a faster swelling limit.',
})) REVIEWS[id] = { ...REVIEWS[id], open: [REVIEWS[id].open, open].filter(Boolean).join(' ') };

// Batch 7 (CLINICAL_REVIEW.md rows 85, 88 and 89): every adult non-emergency topic read line by line on 1 January 2027 by one AI reader,
// each finding confirmed against the page by a second before it was fixed. Not clinical review.
for (const id of ["copd-exacerbation", "hypertensive-emergency", "community-acquired-pneumonia", "bacterial-meningitis", "pyelonephritis", "cellulitis", "paracetamol-overdose", "infective-endocarditis", "chronic-heart-failure", "rheumatic-heart-disease", "hypertension", "stable-angina", "cardiovascular-risk", "icu-shock", "kidney-replacement-selection", "androgen-bone", "mers", "peak-flow-asthma-monitoring", "inhaler-spacer-devices", "cv-risk-assessment-tools", "statin-ics-comparative-doses", "inhalation-anaesthesia-fluids", "implant-not-found", "icu-patient-safety", "hbv-hcc-caregivers", "surgical-prophylaxis", "adult-vaccination", "brucellosis-hydatid", "persistent-discharge", "persistent-ulcer-bubo", "cancer-pain", "chronic-pain", "neuropathic-pain", "acute-medical-pain", "palliative-breathlessness", "palliative-agitation", "palliative-gi", "palliative-mood-wounds", "contrast-media", "acute-glaucoma", "keratitis-endophthalmitis", "zoster-ophthalmicus", "uveitis-cmv-retinitis", "conjunctivitis-dry-eye", "epiglottitis-quinsy", "complicated-sinusitis-mastoiditis", "otitis-media", "rhinitis-vertigo", "septic-arthritis", "gout", "rheumatoid-arthritis", "osteoarthritis-spondylo", "lupus", "local-anaesthetic-toxicity", "anaesthetic-crises", "induction-relaxants", "perioperative-pain", "ponv", "neuraxial-anticoagulants", "nutrition-support", "sjs-ten", "skin-abscess-impetigo", "eczema", "leg-ulcers", "urticaria-psoriasis", "fungal-warts-acne", "tumour-lysis", "spinal-cord-compression", "malignant-obstruction", "cancer-treatment-toxicity", "ectopic-pregnancy", "miscarriage", "termination-of-pregnancy", "pelvic-inflammatory-disease", "abnormal-uterine-bleeding", "sexual-assault-care", "menstrual-fertility", "menopause-incontinence", "preeclampsia", "eclampsia", "postpartum-haemorrhage", "postpartum-fever", "preterm-labour", "labour-induction", "gestational-diabetes", "heart-disease-pregnancy", "pregnancy-infections", "antenatal-problems", "acute-agitation", "alcohol-withdrawal", "opioid-withdrawal", "substance-withdrawal", "anxiety-trauma-insomnia", "depression", "bipolar", "psychosis", "acute-pancreatitis", "acute-liver-failure", "cirrhosis-ascites", "hepatitis-b", "liver-biliary-sepsis", "infective-diarrhoea", "c-difficile", "dyspepsia-ulcer", "bowel-other", "icu-sepsis", "icu-antibiotics", "icu-aki-krt", "icu-transfusion", "massive-transfusion", "icu-analgesia-sedation", "icu-delirium", "icu-daily-care", "icu-endocrine", "abdominal-compartment", "icu-end-of-life", "febrile-neutropenia", "anaemia-iron", "anaemia-other", "sickle-cell", "haemophilia", "thrombocytopenia-dic", "vte-prophylaxis", "vte-treatment", "vte-pregnancy", "salicylate-iron-poisoning", "opioid-sedative-poisoning", "tca-lithium-theophylline", "cardiac-drug-inh-poisoning", "stimulant-poisoning", "household-chemical-poisoning", "toxic-alcohols", "organophosphate-pesticide", "anticoagulant-poisoning", "tia", "subarachnoid-haemorrhage", "dementia-wernicke", "epilepsy", "headache", "intracranial-pressure", "tb-cryptococcal-meningitis", "encephalitis-neuro-infections", "neurocysticercosis", "movement-disorders", "weakness-cord-myasthenia", "ckd", "ckd-complications", "glomerular-nephrotic", "hypokalaemia", "hypernatraemia", "hyponatraemia", "cystitis-recurrent-uti", "haematuria", "prostate-bladder", "renal-calculi", "adrenal-insufficiency", "thyroid-crisis", "hyperthyroidism", "hypothyroidism", "diabetes-type2", "diabetes-type1", "diabetic-foot-neuropathy", "dyslipidaemia", "hypercalcaemia", "hypocalcaemia", "osteoporosis", "pituitary-disorders", "adrenal-tumours", "art-regimens", "art-monitoring", "art-side-effects", "iris", "hiv-prophylaxis", "cryptococcosis", "pneumocystis", "toxoplasmosis", "hiv-opportunistic-other", "kaposi-hiv-kidney", "sexual-assault", "line-infection", "hospital-acquired-pneumonia", "wound-catheter-infection", "malaria-severe", "tetanus", "tick-bite-fever", "typhoid", "viral-haemorrhagic-fever", "schistosomiasis", "varicella-zoster", "covid-19", "asthma-chronic", "copd-chronic", "bronchiectasis", "lung-abscess-empyema", "aspiration-pneumonia", "tuberculosis", "tuberculosis-resistant"]) REVIEWS[id] = REVIEWS[id] ? { ...REVIEWS[id], sourceChecked: { ...REVIEWS[id].sourceChecked, date: '2027-01-01', scope: `${REVIEWS[id].sourceChecked.scope}; every step read line by line on 1 January 2027 against the cited sections of the 21 December 2026 book` } } : checked('2027-01-01', 'every step read line by line on 1 January 2027 against the cited sections of the 21 December 2026 book', '');
for (const [id, open] of Object.entries({
 "preeclampsia": "Page 6.8 gives labetalol at 2 mg/minute (120 mL/h at 1 mg/mL) and also 40 to 160 mL/h.",
 "preterm-labour": "Page 6.24 gives two different criteria for cerclage.",
 "antenatal-problems": "The text on page 6.16 stops tenofovir at creatinine 85 or more; the table says over 85.",
 "toxic-alcohols": "Page 19.35 prints the sodium bicarbonate dose as 50 to 100 mmol/L.",
 "ckd": "Page 7.2 manages stages 0 to 3 in primary care, page 7.9 refers stage 3 and above, and Figure 7.1 differs again.",
 "termination-of-pregnancy": "Page 5.12 allows outpatient care up to 14 weeks; page 5.15 makes medical TOP from 12 weeks inpatient.",
 "community-acquired-pneumonia": "The azithromycin erratum line is not in the 21 December 2026 book, and page 16.25 does not say whether IV days count towards 5 days of amoxicillin/clavulanic acid.",
 "tb-cryptococcal-meningitis": "Chapter 27 gives steroids for any grade of TB meningitis with CD4 above 200; section 14.8.1.1 gives them for grade II to III in HIV-negative people.",
 "dyslipidaemia": "The protease inhibitor row on page 8.21 says \"risks as above, after switching to atazanavir\"; its meaning is unclear.",
 "alcohol-withdrawal": "Page 15.33 repeats IM clonazepam after 60 minutes, and its note says at least 12 hours between doses.",
 "neuraxial-anticoagulants": "Page 12.14 restarts warfarin once the epidural catheter is out, and also checks INR daily while a catheter is in.",
 "leg-ulcers": "Page 4.11 prints \"avoid pressure elevation and compression\" for arterial insufficiency, which is ambiguous."
})) REVIEWS[id] = { ...REVIEWS[id], open: [REVIEWS[id].open, open].filter(Boolean).join(' ') };

// Clinician sign-offs. Only a named person may be recorded here, only when they have said which topic they reviewed.
// 'topic-id': { by: 'Dr Name Surname', date: 'YYYY-MM-DD', edition: '<edition text of the guide on that date>' }
export const SIGNOFFS = {};

// When the app adopted newer guideline text. A check or sign-off made before that date no longer covers these chapters.
export const SOURCE_UPDATES = [
  { guide: 'adult', chapters: [16, 27], date: '2026-12-28', what: 'chapter files of 10 December 2026' },
  { guide: 'phc', chapters: [17, 23], date: '2026-12-28', what: 'chapter files of 10 December 2026' },
  { guide: 'paeds', chapters: [10, 15], date: '2026-12-28', what: 'chapter files of December 2026' },
];

export const reviewFor = (id) => REVIEWS[id] || DRAFT;
