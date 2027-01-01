// DRAFT Obstetrics chapter (STG chapter 6). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Obstetrics', chapter: 'Obstetrics', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const OBS_TOPICS = [
  topic('preeclampsia', 'Pre-eclampsia and hypertension in pregnancy', {
    extra: ['hdp', 'chronic'],
    abbreviations: ['HELLP', 'BP'], aliases: ['hypertensive pregnancy', 'severe hypertension in pregnancy', 'labetalol infusion'],
    symptoms: ['high blood pressure', 'headache', 'visual disturbance', 'epigastric pain'],
    keywords: ['nifedipine', 'labetalol', 'methyldopa', 'amlodipine', 'magnesium sulfate', 'aspirin'],
    summary: 'BP 160/110 or more is an emergency; magnesium for severe features.',
    sections: {
      assessment: [
        u('Severe features: BP 160/110 or more, platelets below 100000, ALT or AST above 40, creatinine 120 or more, upper abdominal pain, headache, visual symptoms, pulmonary oedema, HELLP.'),
        s('Monitor BP, urine output, renal and liver tests, platelets, protein and the fetus.', 'hdp'),
      ],
      management: [
        u('Severe BP: high care; nifedipine 10 mg swallowed, repeat after 30 minutes until below 160/110. Not sublingual.', 'hdp'),
        u('Oral not possible or inadequate: labetalol 200 mg in 200 mL (1 mg/mL), start 40 mL/h, maximum 160 mL/h, aim 140/100.', 'hdp'),
        u('Severe features: magnesium sulfate as for eclampsia, for 24 hours.'),
        s('Oral: methyldopa 250 mg 8-hourly (up to 750) and/or amlodipine 5–10 mg. No diuretics, ACE inhibitors or ARBs.', 'hdp'),
        u('After delivery oxytocin 10 units IM; no ergometrine. Careful fluids: risk of pulmonary oedema.', 'hdp'),
        s('Prevention if high risk: aspirin 150 mg from before 16 weeks to 36, and calcium 1 g daily (4 hours apart from iron).'),
      ],
      escalation: [u('Severe features: specialist care; deliver when maternal risk outweighs prematurity.')],
      followup: [s('Chronic hypertension: keep below 140/90; consider induction at 38 weeks or for compromise.', 'chronic')],
    },
  }),
  topic('eclampsia', 'Eclampsia', {
    abbreviations: ['MgSO4'], aliases: ['seizure in pregnancy', 'magnesium regimen', 'fits in pregnancy'],
    symptoms: ['convulsion in pregnancy', 'seizure after delivery'],
    keywords: ['magnesium sulfate', 'calcium gluconate', 'lorazepam', 'diazepam'],
    summary: 'Left lateral, airway, magnesium sulfate, control BP, deliver, refer.',
    sections: {
      assessment: [u('Seizure after 20 weeks or within 7 days of delivery with hypertension and proteinuria; exclude other causes.')],
      management: [
        u('Left lateral, clear airway, oxygen to keep saturation above 90%.'),
        u('Magnesium sulfate 4 g in 200 mL saline over 20 minutes.'),
        u('Then 5 g IM every 4 hours at different sites; or in high care 1 g/h IV; until 24 hours after delivery or the last fit.'),
        u('STOP if knee reflexes absent, urine below 100 mL in 4 hours, or respiratory rate below 16.'),
        u('Respiratory depression: calcium gluconate 10% 10 mL slowly (no faster than 5 mL/min).'),
        u('Another fit: magnesium 2 g over 10 minutes. Agitation: lorazepam 4 mg (maximum 8) or clonazepam 2 mg (maximum 4); else diazepam 10–20 mg, no faster than 2 mg/min.'),
        s('Tell the newborn resuscitator about magnesium or benzodiazepines.'),
      ],
      escalation: [u('Refer all to high or intensive care; deliver the baby; treat BP as for pre-eclampsia.')],
      followup: [s('Keep checking reflexes, breathing and urine while on magnesium.')],
    },
  }),
  topic('postpartum-haemorrhage', 'Postpartum haemorrhage', {
    abbreviations: ['PPH'], aliases: ['bleeding after delivery', 'atonic uterus'],
    symptoms: ['bleeding after birth', 'shock after delivery'],
    keywords: ['oxytocin', 'ergometrine', 'tranexamic acid', 'misoprostol'],
    summary: 'Resuscitate, compress the uterus, oxytocin infusion, tranexamic acid.',
    sections: {
      assessment: [
        u('Over 500 mL, or any loss with tachycardia or low BP. Check placenta complete, tears and uterine tone.'),
      ],
      management: [
        u('Two IV lines of crystalloid, cross-match; bimanual compression; BP and pulse every 15 minutes.'),
        u('Oxytocin 20 units in 1 L saline at 250 mL/h.'),
        u('Tranexamic acid 1 g IV over 10 minutes; repeat after 30 minutes if still bleeding.'),
        u('Still atonic: ergometrine 0.5 mg IM (or with oxytocin 5 units); repeat after 15 minutes. Avoid with hypertension or heart disease unless severe, with specialist.'),
        u('If no prophylactic oxytocin was given: misoprostol 600 mcg sublingual or rectal.'),
        s('Prevention: oxytocin 10 units IM, delayed cord clamping, controlled cord traction.'),
      ],
      escalation: [u('Balloon tamponade for transfer; massive transfusion protocol and theatre if ongoing.')],
      followup: [s('Check haemoglobin and give iron.')],
    },
  }),
  topic('postpartum-fever', 'Postpartum fever', {
    abbreviations: [], aliases: ['puerperal sepsis', 'endometritis'],
    symptoms: ['fever after delivery', 'offensive lochia'],
    keywords: ['amoxicillin/clavulanic acid'],
    summary: 'Find the source, empty the uterus, amoxicillin/clavulanate.',
    sections: {
      assessment: [u('Look for the source: uterus, wound, breast, urine, chest, deep vein thrombosis. Misoprostol over 600 mcg can cause fever.')],
      management: [
        u('Amoxicillin/clavulanate 1.2 g IV 8-hourly until afebrile 24 hours, then 875/125 mg 12-hourly.'),
        u('Evacuate retained products; severe uterine sepsis may need hysterectomy.'),
        s('Thromboprophylaxis; manage breast engorgement.'),
      ],
      escalation: [u('Refer septic shock or no response at 48 hours.')],
      followup: [s('Review temperature and uterus daily.')],
    },
  }),
  topic('preterm-labour', 'Preterm labour and ruptured membranes', {
    extra: ['prevent', 'distress'],
    abbreviations: ['PTL', 'PPROM'], aliases: ['premature labour', 'tocolysis', 'steroids for lung maturity', 'cerclage'],
    symptoms: ['contractions before 37 weeks', 'leaking fluid'],
    keywords: ['nifedipine', 'betamethasone', 'dexamethasone', 'ampicillin', 'salbutamol'],
    summary: 'Under 34 weeks: nifedipine, steroids, antibiotics. Deliver if chorioamnionitis.',
    sections: {
      assessment: [u('Confirm rupture by sterile speculum; gestation, fetal weight and wellbeing. Chorioamnionitis: deliver.')],
      management: [
        u('Under 34 weeks: saline 200 mL, then nifedipine 20 mg; 10 mg after 30 minutes, then 4-hourly up to 48 hours. Under 32 weeks if nifedipine not usable: indometacin (indomethacin) 50 mg then 25 mg 4-hourly.'),
        u('26–34 weeks: betamethasone 12 mg IM, 2 doses 24 hours apart (or dexamethasone 8 mg, 3 doses 8-hourly).'),
        u('Ampicillin 1 g 6-hourly 48 hours then amoxicillin 500 mg 8-hourly 5 days, plus azithromycin 1 g once. Severe allergy: clindamycin 600 mg IV then 450 mg oral 8-hourly.'),
        u('Fetal distress or awaiting caesarean: salbutamol 250 mcg slow IV (stop if pulse over 120; not with heart disease).', 'distress'),
        s('Prevention: previous early birth and cervix 25 mm or less at 16–24 weeks: progesterone 200 mg vaginally to 34 weeks, or cerclage.', 'prevent'),
      ],
      escalation: [u('Refer if under 32 weeks or below 1.5 kg, or mother very ill.')],
      followup: [s('Remove cerclage at 36 weeks.', 'prevent')],
    },
  }),
  topic('labour-induction', 'Induction of labour and labour analgesia', {
    routine: true, extra: ['pain', 'fluids'],
    abbreviations: ['IOL', 'CTG'], aliases: ['induction', 'oxytocin infusion', 'misoprostol induction', 'labour pain'],
    symptoms: ['post term', 'pain in labour'],
    keywords: ['dinoprostone', 'misoprostol', 'oxytocin', 'morphine'],
    summary: 'Bishop under 7: Foley plus prostaglandin. 7 or more: amniotomy then oxytocin.',
    sections: {
      assessment: [u('No prostaglandins with previous caesarean or grand multiparity; no oxytocin with previous caesarean or parity 5 or more.')],
      management: [
        s('Bishop under 7: Foley catheter (50 mL balloon) plus dinoprostone 1 mg vaginally, repeat at 6 hours (maximum 4 mg), or misoprostol 20 mcg oral 2-hourly up to 24 hours (experienced doctor).'),
        u('Never misoprostol and oxytocin together.'),
        s('Bishop 7 or more: amniotomy, then 2 hours later oxytocin 2 units in 200 mL at 12 mL/h (2 mU/min); up by 12 mL/h every 30 minutes to maximum 120 mL/h, until 3–5 contractions in 10 minutes.'),
        u('Over 5 contractions in 10 minutes: reduce or stop; persistent fetal heart abnormality: salbutamol.'),
        s('Pain: morphine 0.1 mg/kg IM 4-hourly (maximum 10 mg), nitrous oxide late first stage, epidural where available.', 'pain'),
        s('Dehydration: saline 250 mL/h, review hourly.', 'fluids'),
      ],
      escalation: [u('Uterine hyperstimulation or fetal distress may need emergency caesarean.')],
      followup: [s('CTG within an hour of dinoprostone; 4-hourly with misoprostol; continuous with oxytocin.')],
    },
  }),
  topic('gestational-diabetes', 'Diabetes in pregnancy', {
    routine: true,
    abbreviations: ['GDM', 'OGTT'], aliases: ['gestational diabetes', 'insulin in labour'],
    symptoms: ['glycosuria', 'large baby'],
    keywords: ['metformin', 'insulin'],
    summary: 'Diagnose at fasting 5.6 or 2-hour 7.8; targets: before meals below 5.3.',
    sections: {
      assessment: [
        s('Gestational diabetes: fasting 5.6 or more, or 2-hour 7.8 or more after 75 g glucose. Screen high-risk women at 24–28 weeks.'),
      ],
      management: [
        s('Fasting below 7: diet and exercise, review at 2 weeks. 7 or more or not responding: metformin 500 mg daily, 12-hourly after a week, up to 850 mg 8-hourly.'),
        s('Metformin: not with liver or kidney impairment. Not tolerated: change to insulin.'),
        s('Targets: before meals below 5.3; 1 hour below 7.8 or 2 hours below 6.4.'),
        s('Insulin: 0.1 units/kg/day (a third intermediate at bedtime, rest split before meals); or biphasic 0.5 units/kg/day (Tools calculator).'),
        u('Labour: 20 units short-acting insulin and 20 mmol KCl in 1 L dextrose 5% at 50 mL/h; stop insulin below 4; 100 mL/h above 7; glucose hourly.'),
      ],
      escalation: [u('Admit poor control. Refer BMI over 40, excess fetal growth or failure of insulin.')],
      followup: [s('Induce at 38 weeks (caesarean if estimated weight over 4 kg). Glucose tolerance test 6 weeks after birth. Watch the baby for hypoglycaemia.')],
    },
  }),
  topic('heart-disease-pregnancy', 'Heart disease in pregnancy', {
    abbreviations: ['NYHA'], aliases: ['mechanical valve pregnancy', 'anticoagulation in pregnancy', 'cardiac delivery'],
    symptoms: ['breathlessness in pregnancy', 'known valve disease'],
    keywords: ['enoxaparin', 'heparin', 'warfarin', 'hydralazine', 'furosemide'],
    summary: 'Refer all. No ACE inhibitors, ARBs or spironolactone; no ergometrine.',
    sections: {
      assessment: [u('Highest risk: mechanical valve, Eisenmenger, pulmonary hypertension. Look for anaemia, infection, thyrotoxicosis.')],
      management: [
        u('Valve disease with AF: first trimester and after 36 weeks enoxaparin 1 mg/kg 12-hourly (or heparin); second trimester to 36 weeks warfarin, INR 2–3.'),
        u('Stop heparin 6 hours before caesarean or in established labour; restart 6 hours after vaginal, 12 after caesarean birth.'),
        u('Mechanical valve: no LMWH unless anti-Xa can be checked weekly; tertiary care.'),
        s('Failure: hydralazine 25 mg 8-hourly (maximum 200) plus isosorbide dinitrate 20 mg 12-hourly (maximum 160).'),
        u('Labour: semi-upright, little IV fluid, analgesia, assisted second stage, endocarditis prophylaxis if indicated, no ergometrine. NYHA II or worse: furosemide 40 mg with delivery.'),
      ],
      escalation: [u('Specialist risk assessment for all.')],
      followup: [s('High care 24–48 hours after birth for pulmonary oedema; contraception.')],
    },
  }),
  topic('pregnancy-infections', 'Urine infection, syphilis and hepatitis B in pregnancy', {
    extra: ['pyelo', 'syphilis', 'hbv', 'covid'],
    abbreviations: ['UTI', 'HBV'], aliases: ['pyelonephritis in pregnancy', 'syphilis treatment', 'penicillin desensitisation'],
    symptoms: ['dysuria in pregnancy', 'fever and loin pain', 'positive syphilis test'],
    keywords: ['fosfomycin', 'nitrofurantoin', 'ceftriaxone', 'benzathine benzylpenicillin', 'tenofovir'],
    summary: 'Admit pyelonephritis; penicillin for syphilis.',
    sections: {
      assessment: [u('Pyelonephritis: 38 °C or more, loin tenderness or sepsis; risk of preterm labour.', 'pyelo')],
      management: [
        u('Pyelonephritis: admit, fluids, ceftriaxone 1 g daily or gentamicin 6 mg/kg, then amoxicillin/clavulanate 875/125 mg 12-hourly for 7 days.', 'pyelo'),
        s('Cystitis (nitrites and leukocytes): fosfomycin 3 g once, or nitrofurantoin 100 mg 6-hourly 5 days.'),
        s('Syphilis: benzathine penicillin 2.4 million units IM; once if early, weekly × 3 if late or unknown. Severe allergy: desensitise (protocol in the original pages).', 'syphilis'),
        s('Baby of untreated or partly treated mother, well: 50000 units/kg once; symptomatic: 10 days of procaine or benzylpenicillin.', 'syphilis'),
        s('Hepatitis B: tenofovir 300 mg from 28 weeks if viral load 200000 or more, HBeAg positive, or unknown.', 'hbv'),
        s('COVID-19: oxygen below 94%; thromboprophylaxis 10 days; dexamethasone 6 mg if on oxygen and not needed for fetal lungs.', 'covid'),
      ],
      escalation: [s('Refer cirrhosis, liver failure, kidney dysfunction, or resistant organisms.', 'hbv')],
      followup: [s('Two negative urine specimens after pyelonephritis.', 'pyelo')],
    },
  }),
  topic('antenatal-problems', 'Anaemia, vomiting, jaundice and rhesus in pregnancy', {
    routine: true, extra: ['vomit', 'jaundice', 'rh', 'hiv'],
    abbreviations: ['Rh', 'ART'], aliases: ['hyperemesis', 'anti-D', 'iron in pregnancy', 'HIV in pregnancy'],
    symptoms: ['persistent vomiting', 'jaundice in pregnancy', 'rhesus negative'],
    keywords: ['ferrous sulfate', 'promethazine', 'metoclopramide', 'ondansetron', 'anti-D immunoglobulin', 'dolutegravir'],
    summary: 'Refer all jaundice; anti-D within 72 hours; ART the same day.',
    sections: {
      assessment: [
        s('Anaemia: Hb below 11; check at booking, 30 and 38 weeks.'),
        u('Vomiting with ketosis: exclude molar pregnancy and thyrotoxicosis.', 'vomit'),
      ],
      management: [
        s('Hb below 10: ferrous sulfate 170 mg or fumarate 200 mg 12-hourly, 3–6 months after normal. IV iron sucrose 200 mg alternate days if no response.'),
        u('Hyperemesis: IV fluids and electrolytes, pyridoxine 25 mg, vitamin B complex, promethazine 25 mg 8-hourly; add metoclopramide 10–20 mg; refractory: dexamethasone and ondansetron.', 'vomit'),
        u('Rh negative without antibodies: anti-D within 72 hours of an event: 50 mcg (13–22 weeks or early loss), 100 mcg (22 weeks or more, or Rh-positive baby with negative Coombs).', 'rh'),
        s('Large fetomaternal bleed: 300 mcg per 30 mL (maximum 1200).', 'rh'),
        u('HIV: lifelong ART the same day (TDF, 3TC, DTG). Creatinine above 85: abacavir instead of tenofovir. With TB: extra DTG 50 mg.', 'hiv'),
      ],
      escalation: [u('Refer all jaundice in pregnancy.', 'jaundice'), s('Antibodies present: specialist.', 'rh')],
      followup: [s('Recheck haemoglobin: expect a rise of 1.5 g/dL in 2 weeks.')],
    },
  }),
];
