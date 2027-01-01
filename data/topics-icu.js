// DRAFT Critical care chapter (STG chapter 23). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Critical care', chapter: 'Adult critical care', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const ICU_TOPICS = [
  topic('icu-sepsis', 'Sepsis and septic shock in ICU', {
    extra: ['fluids', 'support', 'adjunct'],
    abbreviations: ['SOFA', 'MAP'], aliases: ['septic shock ICU', 'vasopressors', 'stress dose steroids'],
    symptoms: ['hypotension', 'high lactate', 'organ failure'],
    keywords: ['adrenaline', 'dobutamine', 'hydrocortisone', 'balanced salt solution'],
    summary: 'Antibiotics within 1 hour, 30 mL/kg balanced fluid, adrenaline to MAP 65.',
    sections: {
      assessment: [
        u('Sepsis: infection with a rise in SOFA of 2 or more (SOFA calculator in Tools). Septic shock: needs vasopressor for MAP 65 despite fluid, and lactate above 2.'),
        u('Take cultures before antibiotics, but do not delay antibiotics for them.'),
      ],
      management: [
        u('Antibiotics within 1 hour.'),
        u('Balanced salt solution 30 mL/kg over 3 hours; MAP above 65. Further boluses by fluid responsiveness, lactate clearance over 20% in 2 hours, or capillary refill under 3 seconds. Avoid colloids for shock resuscitation in sepsis with acute kidney injury.', 'fluids'),
        u('Adrenaline 0.01–1 mcg/kg/min, target MAP above 65 within 30 minutes. Above 1 is not advised unless a reversible cause is being treated.', 'support'),
        u('Poor left ventricle and no response: dobutamine 500 mg in 200 mL saline, start 5 mL/h, step 2.5 mL/h; over 20 mL/h seldom needed. No dopamine.', 'support'),
        u('Adrenaline 0.25 mcg/kg/min or more for over 4 hours: hydrocortisone 50 mg 6-hourly until shock resolves.', 'adjunct'),
        s('Glucose 6–10 mmol/L.', 'adjunct'),
      ],
      escalation: [u('Get source control as soon as possible, after a defined period of stabilisation.')],
      followup: [s('Review antibiotics against cultures daily and narrow.')],
    },
  }),
  topic('icu-antibiotics', 'ICU empiric antibiotics', {
    abbreviations: ['CRE', 'MRSA'], aliases: ['empiric antibiotic table', 'hospital acquired sepsis', 'extended infusion', 'ceftazidime-avibactam'],
    symptoms: ['new fever in ICU', 'sepsis source'],
    keywords: ['meropenem', 'piperacillin/tazobactam', 'amoxicillin/clavulanic acid', 'vancomycin', 'fluconazole', 'amphotericin B'],
    summary: 'Broad first, by site and resistance risk; narrow when cultures return.',
    sections: {
      assessment: [
        u('Health-care associated risk: in hospital over 48 hours, antibiotics or admission in last 3 months, long-term care, chronic wounds. Check local antibiograms.'),
      ],
      management: [
        u('Abdomen, urine or gynae: community amoxicillin/clavulanate (± gentamicin); hospital piperacillin/tazobactam (± amikacin); resistant: meropenem. Upper gut: add fluconazole in all three. Pelvic inflammatory disease: add metronidazole.'),
        u('Pneumonia: amoxicillin/clavulanate plus azithromycin; hospital piperacillin/tazobactam; resistant meropenem; vancomycin if MRSA risk. HIV with bilateral infiltrates: add cotrimoxazole and TB treatment.'),
        u('Meningitis: ceftriaxone; hospital or resistant meropenem. Skin: amoxicillin/clavulanate (clindamycin added for necrotising fasciitis).'),
        s('Beta-lactams may be extended: load over 30 minutes, then each dose over 4 hours (amoxicillin/clavulanate 1.2 g, piperacillin/tazobactam 4.5 g or meropenem 1 g, 6-hourly).'),
        s('Suspected fungus: amphotericin B 1 mg/kg daily, or fluconazole 800 mg then 400 mg daily.'),
        s('Do not reduce the first dose for kidney injury; adjust later doses.'),
      ],
      escalation: [u('Carbapenem-resistant organisms: strict isolation; microbiology or infectious diseases. CRE bacteraemia proven sensitive on culture: ceftazidime-avibactam 2.5 g IV 8-hourly (microbiologist or infectious diseases specialist initiated), at most 14 days; avoid if poor prognosis.')],
      followup: [s('May stop 48 hours after response, or procalcitonin below 0.5 or down 80% from peak.')],
    },
  }),
  topic('icu-aki-krt', 'Kidney injury and dialysis in ICU', {
    extra: ['krt'],
    abbreviations: ['AKI', 'KRT', 'CKRT'], aliases: ['AKI staging', 'KDIGO', 'indications for dialysis ICU'],
    symptoms: ['oliguria', 'rising creatinine'],
    keywords: ['balanced salt solution', 'heparin', 'dialysis'],
    summary: 'Fix perfusion, stop nephrotoxins; dialyse for refractory problems.',
    sections: {
      assessment: [
        s('Stage 1: creatinine 1.5–1.9 × baseline or up 26.5 µmol/L, or urine below 0.5 mL/kg/h for 6–12 hours. Stage 2: 2–2.9 × or the same urine rate for 12 hours. Stage 3: 3 ×, or 353.6 µmol/L or more, or below 0.3 mL/kg/h for 24 hours, or anuria 12 hours.'),
        u('Dialysis indications: stage 3 unlikely to recover soon, refractory overload or hyperkalaemia, uraemic features, life-threatening acidosis, dialysable poisons.', 'krt'),
      ],
      management: [
        u('Balanced fluid, adequate perfusion, no nephrotoxins; dose medicines to GFR; treat reversible causes.'),
        s('No diuretics (except overload), low-dose dopamine or acetylcysteine for AKI.'),
        s('Energy 20–30 kcal/kg/day; do not restrict protein to delay dialysis.'),
        s('Circuit: heparin 5000 units in 50 mL; 10–20 units/kg bolus then 5–10 units/kg/h, aPTT 45–55 s daily; or enoxaparin 40 mg daily. Saline flushes if bleeding risk.', 'krt'),
      ],
      escalation: [u('Continuous therapy preferred if unstable, brain injury, raised intracranial pressure or liver failure.', 'krt')],
      followup: [s('Watch urine output and creatinine.')],
    },
  }),
  topic('icu-transfusion', 'Transfusion thresholds in critical care', {
    extra: ['platelets', 'plasma', 'cryo'],
    abbreviations: ['FFP', 'FDP', 'HIT'], aliases: ['when to transfuse', 'platelet threshold', 'plasma dose', 'cryoprecipitate'],
    symptoms: ['low haemoglobin', 'low platelets', 'raised INR'],
    keywords: ['red cells', 'platelets', 'plasma', 'cryoprecipitate'],
    summary: 'Not bleeding: red cells below 7 g/dL, one unit at a time.',
    sections: {
      assessment: [
        s('Not bleeding: transfuse below Hb 7 g/dL (includes septic shock, upper GI bleed). May transfuse at 7–9 with acute coronary syndrome, head injury, stroke or cancer.'),
        u('Bleeding: decide on rate of loss, control and physiology, not one Hb.'),
      ],
      management: [
        s('Red cells one unit, then reassess. No IV iron or routine erythropoietin in ICU.'),
        u('Platelets: below 20 (below 10 if not septic, not bleeding and falling slowly); bleeding below 50; more than 4 units of red cells: give empirically. Before procedures: below 50; epidural placement or removal 75; neurosurgery, posterior eye surgery or brain bleed 100.', 'platelets'),
        u('Plasma 15 mL/kg for INR above 2 with bleeding or before a procedure.', 'plasma'),
        u('Cryoprecipitate 1 unit per 10 kg (or 1 pooled unit, Western Cape) for bleeding with fibrinogen below 2 g/L.', 'cryo'),
        u('Platelets fall over half 5–10 days into heparin: stop all heparin.', 'platelets'),
      ],
      escalation: [s('Consult for HIT, or platelet transfusion for platelet dysfunction.', 'platelets')],
      followup: [s('Repeat counts and clotting tests after each product.')],
    },
  }),
  topic('massive-transfusion', 'Major haemorrhage and massive transfusion', {
    extra: ['txa'],
    abbreviations: ['MTP', 'TXA'], aliases: ['massive transfusion protocol', 'major bleeding', 'tranexamic acid trauma'],
    symptoms: ['massive bleeding', 'trauma', 'postpartum haemorrhage'],
    keywords: ['red cells', 'plasma', 'platelets', 'tranexamic acid', 'calcium'],
    summary: 'Call the blood bank, give 1:1:1, tranexamic acid within 3 hours.',
    sections: {
      assessment: [
        u('Major haemorrhage: over 150 mL/min, half the blood volume in 3 hours, or the whole blood volume in 24 hours. Massive transfusion: more than 4 units of red cells in an hour.'),
        u('Activate if poor or short-lived response to resuscitation, or surgery needed at once.'),
      ],
      management: [
        u('Phone blood bank, send cross-match and clotting, large IV line, fluid warmer.'),
        u('Red cells : platelets : plasma 1:1:1; 10 units cryoprecipitate once 8 units of red cells are needed; watch and replace calcium.'),
        u('Trauma within 3 hours: tranexamic acid 1 g over 10 minutes, then 1 g in 100 mL over 8 hours.', 'txa'),
        u('Postpartum: 1 g over 10 minutes; if still bleeding after 30 minutes, 1 g over 8 hours.', 'txa'),
        u('Do not start tranexamic acid after 3 hours.', 'txa'),
      ],
      escalation: [u('Surgical or obstetric control of the source.')],
      followup: [s('Switch to test-guided products once coagulation results are available.')],
    },
  }),
  topic('icu-analgesia-sedation', 'ICU pain relief and sedation', {
    routine: true, extra: ['sedation'],
    abbreviations: ['RASS', 'BPS', 'PRIS'], aliases: ['behavioural pain scale', 'sedation score', 'Richmond'],
    symptoms: ['agitation on ventilator', 'pain in ventilated patient'],
    keywords: ['morphine', 'fentanyl', 'ketamine', 'propofol', 'midazolam', 'lorazepam'],
    summary: 'Treat pain first; keep sedation light (RASS −2 to 0).',
    sections: {
      assessment: [
        s('Behavioural Pain Scale: face, arms, ventilator compliance, each 1–4 (3 no pain, 12 worst).'),
        s('RASS: +4 combative, +3 very agitated, +2 agitated, +1 restless, 0 calm, −1 drowsy, −2 light (under 10 s eye contact), −3 moves to voice, −4 to touch only, −5 unrousable.', 'sedation'),
      ],
      management: [
        s('Morphine 2–10 mg then 2–5 mg/h; fentanyl 20–100 mcg then 50–100 mcg/h; ketamine 0.25–0.5 mg/kg then 0.05–0.4 mg/kg/h.'),
        s('Paracetamol 1 g 6-hourly; IV only if nil by mouth, specialist initiated, for 24 hours (longer needs specialist authorisation). Tramadol 50–100 mg 6-hourly.'),
        s('Sedate only if needed (severe respiratory failure, status epilepticus, raised ICP, status asthmaticus). Exclude delirium first.', 'sedation'),
        s('Propofol 5–50 mcg/kg/min; midazolam 1–5 mg then 1–5 mg/h; lorazepam 1–4 mg then 1–5 mg/h. Benzodiazepines raise delirium risk.', 'sedation'),
      ],
      escalation: [u('Before deepening sedation for agitation: treat pain first and exclude delirium. Also check oxygenation and tube position (app addition, not in the STG).', 'sedation')],
      followup: [s('Score pain and sedation routinely.')],
    },
  }),
  topic('icu-delirium', 'Delirium in critical care', {
    abbreviations: ['CAM-ICU'], aliases: ['ICU confusion', 'CAM-ICU-7'],
    symptoms: ['acute confusion', 'fluctuating consciousness', 'withdrawn patient'],
    keywords: ['screening', 'reorientation'],
    summary: 'Screen daily, find the cause, use non-drug measures.',
    sections: {
      assessment: [
        u('Screen daily, in the absence of sedative effects, with CAM-ICU-7 (calculator in Tools): 0–2 none, 3–5 mild to moderate, 6–7 severe. Quiet (hypoactive) delirium is easy to miss.'),
        u('Exclude alcohol withdrawal and psychiatric illness.'),
      ],
      management: [
        u('Find and correct precipitants: pain, sedatives, sleep loss, noise, restraints, catheters.'),
        s('Reorient, minimise sedation, mobilise, hydrate, glasses and hearing aids, day-night routine, family visits.'),
        s('Antipsychotics may calm agitation but do not treat delirium.'),
      ],
      escalation: [s('Severe agitation or perceptual disturbance: follow the emergency delirium and aggression sections.')],
      followup: [s('Explain symptoms to patient and family.')],
    },
  }),
  topic('icu-daily-care', 'ICU supportive care', {
    routine: true, extra: ['vent', 'vte', 'nutrition', 'ulcer', 'aspiration', 'diarrhoea', 'hypo', 'hyper'],
    abbreviations: ['SUP'], aliases: ['ventilation indications', 'stress ulcer prophylaxis', 'ICU thromboprophylaxis', 'ICU glucose target'],
    symptoms: ['ventilated patient', 'daily ICU review'],
    keywords: ['enoxaparin', 'pantoprazole', 'glucose', 'insulin'],
    summary: 'Daily: VTE prophylaxis, feeding, ulcer cover, head up, glucose 6–10.',
    sections: {
      assessment: [
        u('Ventilate for hypoxaemic failure, excessive or failing work of breathing, or brain protection.', 'vent'),
      ],
      management: [
        s('VTE: enoxaparin 40 mg daily (20 mg if eGFR below 30; adjust for increased body mass), else heparin 5000 units 12-hourly. Active bleeding, significant coagulopathy or high bleeding risk: pneumatic compression instead.', 'vte'),
        s('Feed as soon as safe.', 'nutrition'),
        s('Pantoprazole 40 mg IV daily; stop once tolerating enteral feeds.', 'ulcer'),
        s('Head up 30–45 degrees; confirm nasogastric tube position; mouth care.', 'aspiration'),
        s('Diarrhoea: send stool; consider C. difficile and feeds.', 'diarrhoea'),
        u('Glucose below 4: 20 g oral if alert; below 2.5 or obtunded: 50% dextrose 20 mL IV; recurrent, or no 50% dextrose: glucagon 1 mg SC. Check every 15 minutes.', 'hypo'),
        s('Glucose target 6–10 mmol/L; insulin infusion if needed.', 'hyper'),
      ],
      escalation: [s('Consult a dietitian as appropriate; liver failure: consult a specialist unit about transplant suitability.', 'nutrition')],
      followup: [s('Review each measure on the daily round.')],
    },
  }),
  topic('icu-endocrine', 'Thyroid and adrenal emergencies in ICU', {
    extra: ['crisis', 'myxoedema', 'addison'],
    abbreviations: ['TSH'], aliases: ['myxoedema coma', 'Addisonian crisis', 'thyroid storm ICU', 'sick euthyroid'],
    symptoms: ['hypothermia with drowsiness', 'unexplained shock', 'fever with tachycardia'],
    keywords: ['hydrocortisone', 'levothyroxine', 'atenolol'],
    summary: 'Hydrocortisone early; do not routinely test thyroid function in the critically ill.',
    sections: {
      assessment: [
        s('Illness alone alters thyroid tests; test only if the history suggests disease.'),
        u('Myxoedema: altered mind, hypothermia, organ dysfunction; coma need not be present.', 'myxoedema'),
        u('Adrenal crisis: think of steroid withdrawal, TB, fungus, haemorrhage.', 'addison'),
      ],
      management: [
        u('Adrenal crisis: hydrocortisone 100 mg IV 6-hourly; support organs; treat the trigger.', 'addison'),
        u('Myxoedema: hydrocortisone 100 mg 8-hourly, levothyroxine 200 mcg once (oral or tube) then 100 mcg daily; passive rewarming; watch glucose, sodium and airway.', 'myxoedema'),
        u('Thyroid crisis: balanced fluid, cooling, oxygen, atenolol 50 mg (up to 100), paracetamol; full regimen in the thyroid crisis topic.', 'crisis'),
      ],
      escalation: [u('These need ICU or high care.')],
      followup: [s('Abnormal thyroid tests in critical illness often return to normal within a few months of recovery; retest only if the clinical history suggests thyroid disease.')],
    },
  }),
  topic('abdominal-compartment', 'Abdominal compartment syndrome', {
    extra: ['chole'],
    abbreviations: ['ACS', 'IAP'], aliases: ['intra-abdominal hypertension', 'acalculous cholecystitis'],
    symptoms: ['tense abdomen', 'falling urine output', 'rising airway pressure'],
    keywords: ['decompression', 'nasogastric tube'],
    summary: 'Pressure above 20 mmHg with new organ failure: relieve urgently.',
    sections: {
      assessment: [u('Sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction.')],
      management: [
        u('Nasogastric tube, urinary catheter, drain collections, position, analgesia and sedation, paralysis if ventilated.'),
        s('Acalculous cholecystitis: organ support, antibiotics, surgery.', 'chole'),
      ],
      escalation: [u('Surgical consultation for decompression.')],
      followup: [s('Keep measuring pressure and organ function.')],
    },
  }),
  topic('icu-end-of-life', 'ICU transfer and end-of-life care', {
    routine: true, extra: ['transfer'],
    abbreviations: ['EOL', 'DNR'], aliases: ['withdrawal of care', 'surrogate decision maker', 'ICU handover'],
    symptoms: ['non-beneficial treatment', 'inter-hospital transfer'],
    keywords: ['family meeting', 'advance directive'],
    summary: 'Build consensus, document, keep the patient comfortable.',
    sections: {
      assessment: [
        s('Non-beneficial treatment may be withheld or withdrawn. Consider any advance directive.'),
        s('Surrogate order: spouse or partner, parent, grandparent, adult child, sibling.'),
      ],
      management: [
        s('Regular family meetings; agree a plan with the team and family and record it.'),
        s('Prevent and treat pain, breathlessness, anxiety, delirium, secretions and vomiting.'),
        u('Transfer: senior decision, teams have spoken, airway secured, patient stabilised, trained escort, oxygen, medicines and battery for the trip.', 'transfer'),
      ],
      escalation: [s('Disagreement: second opinion, peer review or ethics committee.')],
      followup: [s('Debrief the staff.')],
    },
  }),
];
