// DRAFT Sections found missing in a comparison with another STG app (appendices V, VI, VII and VIII; STG 12.2.2, 12.5, 5.14.2, 23.11.1, 23.1.1, 23.9, 24.1.5). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, specialty, chapter, rest) => ({ id, title, specialty, chapter, sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), reference: true, routine: true, ...rest });

export const APPX_TOPICS = [
  topic('peak-flow-asthma-monitoring', 'Peak flow and asthma monitoring', 'Respiratory', 'Appendices', {
    abbreviations: ['PEF', 'ACT'], aliases: ['peak expiratory flow', 'reversibility', 'asthma control test'],
    symptoms: ['cough at night', 'wheeze'],
    keywords: ['peak flow', 'bronchodilator reversibility', 'variability', 'salbutamol'],
    summary: 'Peak flow calculations that support an asthma diagnosis: percent predicted, reversibility above 20%, daily variability above 10% in adults.',
    sections: {
      assessment: [
        s('Percent predicted peak flow: take the best of 3 readings, find the predicted value for the patient\'s sex, age and height on the nomogram, divide observed by predicted and multiply by 100 (for example 200 / 440 = 45%).'),
        s('Bronchodilator reversibility: best of 3 peak flows before; salbutamol 400 mcg by metered dose inhaler and spacer without a mask; wait 15 minutes; repeat peak flow. (Post minus pre) divided by pre, times 100. An improvement above 20% strongly suggests asthma (for example 300 to 400 is 33%).'),
        s('Peak flow variability: measure 4 times a day. For each day take (highest minus lowest) divided by the mean of the 4 readings, times 100; average over two weeks. Variability above 10% in adults and above 12% in children strongly supports asthma.'),
        s('Asthma Control Test: a validated questionnaire the patient completes before each visit; a score of 19 or more suggests adequate control.'),
      ],
      management: [
        s('Use these results with Section 16.1: Asthma, acute and Section 16.2: Asthma, chronic persistent.'),
      ],
    },
  }),
  topic('inhaler-spacer-devices', 'Inhalers, spacers and nebulisers', 'Respiratory', 'Appendices', {
    aliases: ['spacer', 'metered dose inhaler', 'dry powder inhaler', 'nebuliser', 'MDI', 'DPI'],
    symptoms: ['inhaler not working'],
    keywords: ['spacer volume', 'face mask', 'inhaler technique', 'rinse mouth'],
    summary: 'Use a spacer with every metered dose inhaler. Under 3 years: face mask. From 3 to 5 years the STG gives two answers. From 6 years: mouthpiece.',
    sections: {
      management: [
        s('Spacers may be used with all metered dose inhalers at all ages. They matter most in young children and in acute attacks. Dry powder inhalers do not use one.'),
        s('Under 1 year: small spacer (150–250 mL) with a face mask and valve.'),
        s('1 to 5 years: face mask required, valve highly recommended (table, page AVI.1). Page AVI.2 differs: mask under 3 years, removed as soon as the child can use the mouthpiece.'),
        s('6 to 11 years: a mouthpiece may be used; a valve is still highly recommended.'),
        s('12 years and over: a mouthpiece may be used; a valve is preferable, not essential.'),
        s('Spacer size: 150 to 500 mL in young children, up to 750 mL in adolescents and adults.'),
        s('Show the technique more than once. Re-educate whenever a patient changes device type, and check that the dose is right for the new device: doses may not be equivalent.'),
        s('New spacer: prime it with two doses of the medicine before first use.'),
        s('Spacer, adults and older children: shake the inhaler, exhale fully, press once and inhale slowly to full inhalation, hold the breath for 10 seconds, breathe out through the nose. Repeat for each puff, at least 30 seconds apart.'),
        s('Cannot do a single breath-hold: press once, then breathe slowly and deeply through the spacer for at least 6 breaths. This needs a spacer with a valve.'),
        s('Spacer with a face mask: hold it firmly over the mouth and nose, press once, keep it on for at least six breaths, wait at least 30 seconds between puffs. Wash the face afterwards.'),
        s('Dry powder inhaler (adults and children over 6 years): no shaking; load the dose; breathe out away from the device; breathe in quickly and forcefully to full inhalation; hold the breath 5 to 10 seconds; wait at least 30 seconds between puffs.'),
        s('Rinse the mouth with water after inhaled corticosteroids.'),
        s('Jet nebuliser: at least 4 mL in the cup, held upright, oxygen at 6 to 8 L/min. Patient calm and relaxed; breathe slowly and deeply through the mouth until all the medicine is used; use a mouthpiece rather than a face mask where possible; avoid rapid forceful breathing (including crying), nebulising while asleep, and a loose face mask or holding the nebuliser near a child\'s nose and mouth.'),
      ],
    },
  }),
  topic('cv-risk-assessment-tools', 'Cardiovascular risk assessment tools', 'Cardiology', 'Appendices', {
    abbreviations: ['CVD', 'BMI'], aliases: ['Framingham', 'risk score', '10-year risk', 'HEARTS'],
    symptoms: [],
    keywords: ['BMI-based risk', 'Framingham points', 'statin', 'colour block'],
    summary: 'Without laboratory tests use the BMI-based colour chart; with cholesterol use the Framingham points score. Above 20% in 10 years is high risk.',
    sections: {
      assessment: [
        s('Non-laboratory (BMI-based) screening: measure BMI (weight in kg divided by height in metres squared) and blood pressure; use the patient\'s sex, age, BMI, systolic blood pressure and smoking status to find the colour block on the chart.'),
        s('Colour codes for the 10-year risk of heart attack or stroke: under 5% (less than 1 in 20); 5–10% (between 1 in 10 and 1 in 20); 10–20% (between 1 in 5 and 1 in 10); over 20% (more than 1 in 5). Explain the risk to the patient.'),
        s('Laboratory-based screening (only for people without cardiovascular disease or a genetic disorder such as familial hypercholesterolaemia): Framingham score. Add the points for age, total cholesterol, HDL cholesterol, smoking, diabetes and systolic blood pressure (treated or untreated) in Section A, then read the 10-year risk in Section B.'),
        s('A 10-year risk of heart attack above 20% is 15 points or more for men and 18 points or more for women. Score every patient individually; many combinations add up to the same total.'),
        s('Type 2 diabetics over 40 years of age qualify for statin therapy whatever their risk score.'),
      ],
      management: [
        s('Manage the risk as in Section 3.1: Ischaemic heart disease and atherosclerosis, prevention (the appendix prints "4.1", which is Acne in this book).'),
      ],
    },
  }),
  topic('statin-ics-comparative-doses', 'Statin and inhaled steroid comparative doses', 'Respiratory', 'Appendices', {
    aliases: ['statin intensity', 'ICS dose', 'inhaled corticosteroid low medium high', 'beclometasone', 'budesonide', 'fluticasone'],
    symptoms: [],
    keywords: ['atorvastatin', 'pravastatin', 'simvastatin', 'rosuvastatin', 'protease inhibitor', 'mometasone', 'ciclesonide'],
    summary: 'NEMLC comparative doses. Statins: low intensity for primary prevention, moderate for secondary prevention, high for familial hypercholesterolaemia. Inhaled steroid doses are grouped low, medium and high.',
    sections: {
      management: [
        s('The tables give comparative doses, not equivalent doses: switching from a low dose of one medicine to a low dose of another may change potency. They support procurement and switching.'),
        s('Statin approval: low intensity for primary prevention; moderate for secondary prevention; high for familial hypercholesterolaemia. NEMLC recommends the lowest recommended statin dose for ease of implementation. Reduce the dose if myalgia is suspected.'),
        s('Atorvastatin: 20 mg moderate, 80 mg high. Pravastatin: 20 mg low, 80 mg moderate. Simvastatin: 10 mg low, 40 mg moderate. Rosuvastatin: 10 mg moderate, 40 mg high.'),
        u('Protease inhibitor ARVs: atorvastatin and rosuvastatin at most 10 mg a day (the maximum may differ between protease inhibitors); avoid pravastatin (no data with lopinavir/ritonavir); simvastatin is contraindicated. Simvastatin with amlodipine: maximum 10–20 mg.'),
        s('Inhaled corticosteroid daily doses, adults and adolescents 12 years and over (low / medium / high, mcg): beclometasone CFC 200–500 / over 500–1 000 / over 1 000; beclometasone HFA 100–200 / over 200–400 / over 400; budesonide 200–400 / over 400–800 / over 800; ciclesonide 80–160 / over 160–320 / over 320.'),
        s('Fluticasone furoate 100 / not applicable / 200; fluticasone propionate (DPI or HFA) 100–250 / over 250–500 / over 500; mometasone furoate 110–220 / 220–440 / over 440.'),
      ],
    },
  }),
  topic('inhalation-anaesthesia-fluids', 'Inhalation anaesthetic agents and perioperative fluids', 'Anaesthesia', 'Anaesthesiology and intensive care', {
    extra: ['fluids'],
    aliases: ['sevoflurane', 'halothane', 'isoflurane', 'volatile agent', 'maintenance fluid', 'Ringer lactate'],
    symptoms: [],
    keywords: ['inhalational induction', 'MAC', 'awareness', 'sodium chloride 0.9%', 'balanced solution', 'TURP'],
    summary: 'Intravenous induction is preferred in adults; use sevoflurane (or halothane) for inhalational induction. Sodium chloride 0.9% is the usual maintenance fluid.',
    sections: {
      management: [
        s('Adults: intravenous induction is preferable; inhalational induction is for difficult airways or severe needle phobia.'),
        s('Inhalational induction: use only halothane or sevoflurane, titrated to effect; isoflurane is too irritant. Halothane can cause hepatitis after repeated exposure within 3 months and sensitises the heart to catecholamines (dysrhythmias if anaesthesia is light or the patient is hypercarbic). Sevoflurane avoids these problems and has faster onset and emergence.'),
        s('Maintenance in a spontaneously breathing patient: titrate the volatile agent to clinical effect. After a neuromuscular blocker the dose must prevent awareness, about 1 MAC (isoflurane MAC = 1.2%), judged by tachycardia, hypertension, sweating and lacrimation.'),
        s('Perioperative maintenance fluid: sodium chloride 0.9% IV is the most common crystalloid. Use a fluid with more sodium if there is a risk of perioperative hyponatraemia, for example transurethral resection of the prostate.', 'fluids'),
        s('A balanced solution such as Ringer lactate IV may suit some patients, for example presenting with hyponatraemia or after previous renal replacement therapy.', 'fluids'),
      ],
    },
  }),
  topic('implant-not-found', 'Contraceptive implant that cannot be felt', 'Gynaecology', 'Gynaecology', {
    aliases: ['implant removal', 'deep implant', 'lost implant'],
    symptoms: ['implant cannot be palpated'],
    keywords: ['ultrasound', 'subdermal implant'],
    summary: 'An arm implant that cannot be felt needs ultrasound-guided removal by trained providers at a regional hospital.',
    sections: {
      escalation: [
        s('Failure to locate an implant in the arm by palpation: ultrasound-guided removal of deep implants must be done by specially trained providers at regional hospitals.'),
      ],
    },
  }),
  topic('icu-patient-safety', 'Patient safety in critical care', 'Critical care', 'Adult critical care', {
    aliases: ['patient safety incident', 'NPSIRL'],
    symptoms: [],
    keywords: ['patient identification', 'alarms', 'infection prevention'],
    summary: 'Six safety priorities, and report every incident on the national reporting system.',
    sections: {
      management: [
        s('Important patient safety issues in critical care: proper patient identification; timely response to critical tests; appropriate and safe use of clinical alarms; improved staff communication; appropriate and safe use of medicines; infection prevention and control.'),
        s('Report every patient safety incident on the South African National Patient Safety Incident Reporting and Learning (NPSIRL) system and act on it as the system requires.'),
      ],
    },
  }),
  topic('icu-medicines-poisoning', 'Medicines and suspected poisoning in critical care', 'Critical care', 'Adult critical care', {
    extra: ['tox'],
    abbreviations: ['PK', 'PD', 'TDM'], aliases: ['drug dosing in critical illness', 'pharmacokinetics in ICU', 'toxicology in ICU'],
    symptoms: ['altered level of consciousness'],
    keywords: ['loading dose', 'therapeutic drug monitoring', 'renal replacement therapy', 'toxicology screen', 'brain death'],
    summary: 'Critical illness changes how medicines behave: load, adjust to organ function, titrate and use drug levels. Think of poisoning in anyone with an altered level of consciousness.',
    sections: {
      assessment: [
        s('Consider poisoning in every patient with an altered level of consciousness. A thorough collateral history and a toxicology screen may help.', 'tox'),
        s('Toxicology screens, where available, vary in reliability: read them with a full clinical assessment, and consider whether a positive result is from sedatives or analgesics given in hospital.', 'tox'),
        s('A patient may fit one toxidrome, or give a history of one toxin, and still have taken more than one.', 'tox'),
      ],
      management: [
        s('Critical illness changes absorption, protein binding, volume of distribution, kidney and liver clearance and receptor binding, so doses can miss the target and adverse reactions and medication errors are more likely.'),
        s('Give a loading dose where a timely effect is needed, especially for medicines with a long half-life (e.g. phenytoin, beta-lactam antimicrobials, vancomycin). Adjust maintenance doses to the extent and trend of organ dysfunction and to the indication.'),
        s('Titrate medicines with a rapid onset, or whose effect shows in monitored vital signs, against clinical response.'),
        s('Use therapeutic drug monitoring where possible to guide doses.'),
        s('On renal replacement therapy, tailor doses to the changed volume of distribution and clearance.'),
        s('Polypharmacy may cause harm through drug interactions or toxicity.'),
      ],
      escalation: [
        u('Be cautious diagnosing brain death or neurological futility until poisoning has been excluded (Section 23.12).', 'tox'),
        s('Specific toxins: Chapter 19, Poisonings.', 'tox'),
      ],
    },
  }),
  topic('hbv-hcc-caregivers', 'Caregivers of patients with hepatitis B liver cancer', 'Palliative care', 'Medicines used in palliative care', {
    abbreviations: ['HBV', 'HBsAg', 'HBsAb'], aliases: ['hepatocellular carcinoma contacts', 'close contacts hepatitis B'],
    symptoms: [],
    keywords: ['screen caregivers', 'vaccinate', 'bodily fluids'],
    summary: 'Screen caregivers who handle body fluids for hepatitis B, vaccinate those not immune and link positive people to care.',
    sections: {
      management: [
        s('For hepatitis B related hepatocellular carcinoma where the patient is not on antiviral therapy (tenofovir, lamivudine or emtricitabine): screen caregivers who are or will be in contact with body fluids for HBsAg and HBsAb.'),
        s('Vaccinate non-immune individuals against hepatitis B (Section 9.2: Adult vaccination).'),
        s('Link individuals who test positive for HBsAg to care (Sections 1.2.4.1 to 1.2.4.3: Hepatitis B).'),
        s('Educate the rest of the family about the risk of infection from body fluids, and consult the most recent national hepatitis guidelines.'),
      ],
    },
  }),
];
