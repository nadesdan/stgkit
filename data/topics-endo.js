// DRAFT Endocrine chapter (STG chapter 8). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Endocrine', chapter: 'Endocrine disorders', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const ENDO_TOPICS = [
  topic('adrenal-insufficiency', 'Adrenal insufficiency and crisis', {
    abbreviations: ['ACTH'], aliases: ['Addison disease', 'adrenal crisis', 'hypoadrenalism', 'steroid stress dose', 'sick day rules'],
    symptoms: ['hypotension', 'weakness', 'vomiting', 'pigmentation', 'hypoglycaemia'],
    keywords: ['hydrocortisone', 'fludrocortisone', 'cortisol', 'hyponatraemia', 'hyperkalaemia'],
    summary: 'Suspected crisis: hydrocortisone 100 mg IV 6-hourly and saline now. Never wait for results.',
    sections: {
      assessment: [
        u('Think of it in a thin, hypotensive, hypoglycaemic patient or during stress such as sepsis; low sodium with high potassium suggests it.'),
        u('Take blood for cortisol and ACTH before hydrocortisone if feasible, without delaying treatment.'),
        s('08:00 cortisol: above 500 nmol/L (above 450 on newer assays) excludes it; 100–450 is indeterminate: ACTH 1 mg IM, normal if cortisol at 60 minutes is above 550 or doubles.'),
      ],
      management: [
        u('Hydrocortisone 100 mg IV 6-hourly; change to oral once stable.'),
        u('Sodium chloride 0.9% guided by BP (deficit often several litres); monitor glucose often and give dextrose 50% boluses if needed. Beware of fluid overload with sodium chloride 0.9%/dextrose 5%.'),
        s('Maintenance: hydrocortisone 10 mg morning and 5 mg night, up to 20 mg and 10 mg; or prednisone 5 mg daily, up to 7.5 mg.'),
        s('Mineralocorticoid symptoms (potassium, postural drop): fludrocortisone 50–100 mcg daily, titrated with a specialist.'),
        u('Severe stress (acute illness, surgery, trauma): hydrocortisone 100 mg IV 6-hourly.'),
        s('Minor illness (influenza, diarrhoea, chest infection, dental work): double the hydrocortisone dose for its duration, then taper back.'),
      ],
      escalation: [s('Refer all suspected cases for full evaluation before long-term treatment.')],
      followup: [s('Monitor fatigue and gut symptoms, BP without postural drop, sodium and potassium.')],
    },
  }),
  topic('thyroid-crisis', 'Thyroid crisis', {
    abbreviations: ['ICU'], aliases: ['thyroid storm', 'thyrotoxic crisis'],
    symptoms: ['fever', 'tachycardia', 'agitation', 'heart failure with goitre'],
    keywords: ['carbimazole', 'Lugol iodine', 'atenolol', 'hydrocortisone'],
    summary: 'Carbimazole first, iodine 30 minutes later, beta-blocker; hydrocortisone if life-threatening.',
    sections: {
      assessment: [u('Treat as crisis any thyrotoxicosis with another acute life-threatening problem such as heart failure.')],
      management: [
        u('Carbimazole 40–60 mg oral 6-hourly until controlled.'),
        u('30 minutes after the first carbimazole dose: Lugol iodine 10 drops in milk 8-hourly.'),
        u('Atenolol 50 mg daily, titrated up to 100 mg.'),
        u('Life-threatening: add hydrocortisone 100 mg IV 8-hourly.'),
        u('IV fluids as needed; treat the precipitating illness and infection.'),
      ],
      escalation: [u('ICU admission is desirable. Refer all once stable.')],
      followup: [s('Continue as for hyperthyroidism once stable.')],
    },
  }),
  topic('hyperthyroidism', 'Hyperthyroidism', {
    routine: true, extra: ['graves', 'nodule', 'thyroiditis'],
    abbreviations: ['TSH', 'RAI'], aliases: ['thyrotoxicosis', 'Graves disease', 'toxic goitre', 'thyroiditis'],
    symptoms: ['palpitations', 'weight loss', 'tremor', 'heat intolerance', 'goitre'],
    keywords: ['carbimazole', 'atenolol', 'radioactive iodine', 'agranulocytosis'],
    summary: 'TSH and free T4. Graves: carbimazole 12–18 months. Sore throat on carbimazole: stop and check white count.',
    sections: {
      assessment: [
        s('TSH and free T4 (free T3 if T4 is normal with low TSH), TSH receptor antibodies. Unclear cause: uptake scan.'),
      ],
      management: [
        u('Thyrotoxicosis with heart failure or another acute life-threatening illness: manage as thyroid crisis.'),
        s('Graves: carbimazole 20–40 mg daily, titrated to T4, for 12–18 months (over 12 with a specialist).', 'graves'),
        s('Atenolol 50 mg daily (up to 100 mg) for symptoms until T4 normalises.', 'graves'),
        u('Infection or sore throat on carbimazole: stop it and do a white count with differential (agranulocytosis).', 'graves'),
        s('Toxic nodular goitre: radioactive iodine is first choice; surgery for obstruction or large nodules.', 'nodule'),
        s('Single toxic nodule: atenolol 50 mg daily (up to 100 mg) for 2–4 weeks for symptoms.', 'nodule'),
        s('Thyroiditis (toxic phase up to 3 months): atenolol; painful subacute: ibuprofen 400 mg 8-hourly and prednisone 40 mg with specialist advice.', 'thyroiditis'),
      ],
      escalation: [s('Consult in all cases; refer for eye disease, pregnancy, or radioiodine or surgery.')],
      followup: [s('T4 every 6–8 weeks (TSH may stay low for months). After radioiodine: TSH and T4 at 6 weeks, 3, 6, 9, 12 months, then yearly.', 'graves')],
    },
  }),
  topic('hypothyroidism', 'Hypothyroidism', {
    routine: true,
    abbreviations: ['TSH', 'T4'], aliases: ['underactive thyroid', 'levothyroxine'],
    symptoms: ['fatigue', 'weight gain', 'cold intolerance'],
    keywords: ['levothyroxine', 'pregnancy'],
    summary: 'Levothyroxine 100 mcg daily; start low with heart disease risk. Replace cortisol first if pituitary.',
    sections: {
      assessment: [
        s('TSH and T4: high TSH with low T4 is primary.'),
        u('Normal or slightly high TSH with low T4 suggests pituitary disease: take cortisol and ACTH and give hydrocortisone before levothyroxine.'),
      ],
      management: [
        s('Levothyroxine 100 mcg daily. Risk of ischaemic heart disease: start 25 mcg and increase by 25 mcg every 4 weeks.'),
        s('Pregnancy with borderline control (TSH above 1.2): increase the pre-pregnancy dose by 30%, check TSH monthly; return to the old dose after delivery.'),
      ],
      escalation: [s('Suspected pituitary cause: investigate for hypopituitarism.')],
      followup: [s('TSH and T4 after 2–3 months, then yearly once stable.')],
    },
  }),
  topic('diabetes-type2', 'Type 2 diabetes', {
    routine: true, extra: ['general'],
    abbreviations: ['HbA1c', 'FPG', 'ACR', 'eGFR'], aliases: ['diabetes mellitus', 'insulin initiation', 'oral hypoglycaemics', 'glycaemic targets'],
    symptoms: ['thirst', 'polyuria', 'weight loss'],
    keywords: ['metformin', 'glimepiride', 'glibenclamide', 'insulin', 'enalapril'],
    summary: 'Lifestyle and metformin, then sulphonylurea, then basal insulin. Individualise the HbA1c target.',
    sections: {
      assessment: [
        s('Diagnose: with symptoms, random glucose 11.1 or more, fasting 7.0 or more, or 2-hour 75 g test 11.1 or more. Without symptoms, repeat fasting or 2-hour test within 2 weeks.', 'general'),
        s('HbA1c target: below 6.5% young low-risk or new; below 7% most; below 7.5% elderly or high-risk. Fasting 4.0–7.0. BP 140/90 or less and at least 120/70; BMI 25 or less.', 'general'),
        s('Every visit: glucose, weight, waist, BP. Yearly: creatinine and eGFR, urine protein or ACR, eyes, feet, neuropathy, mouth, vascular assessment, ECG.', 'general'),
      ],
      management: [
        s('Metformin 500 mg twice daily with meals, up to 850 mg 8-hourly.'),
        s('Metformin and eGFR: 45–60 standard dose, check 3–6 monthly; 30–45 maximum 1 g daily; below 30 stop. Also avoid in uncontrolled heart failure, severe liver or lung disease, around surgery. Note: the kidney chapter (7.1.1) instead limits it to 500 mg 12-hourly below 60.'),
        s('Add glimepiride 1 mg daily, up by 1 mg weekly to 6 mg (usual 4 mg, maximum 8 mg daily), or glibenclamide 2.5 mg 30 minutes before breakfast up to 15 mg, split in two (larger dose in the morning) from 7.5 mg (avoid if elderly or eGFR below 60).'),
        s('Add basal insulin: 10 units (or 0.3 units/kg) in the evening before 22:00, increasing by 2–4 units every 3–7 days to fasting target. Keep metformin.'),
        s('Kidney impairment: insulin needs fall; check glucose at least daily and reduce the dose to avoid hypoglycaemia.'),
        s('Premixed substitution (with a specialist): 0.3 units/kg a day, two thirds 30 minutes before breakfast and one third 30 minutes before supper, increasing 4 units weekly; stop sulphonylurea.'),
        s('Urine ACR above 2.5 mg/mmol (men) or 3.5 mg/mmol (women): enalapril 5 mg 12-hourly up to 20 mg 12-hourly.'),
      ],
      escalation: [s('Refer: targets not met, complications not manageable on site (eyes), recurrent severe hypoglycaemia.', 'general')],
      followup: [s('HbA1c 6-monthly if at target, 3-monthly otherwise. Watch sulphonylurea dose with rifampicin, and when rifampicin stops.')],
    },
  }),
  topic('diabetes-type1', 'Type 1 diabetes and insulin', {
    routine: true,
    abbreviations: ['TDD', 'NPH'], aliases: ['basal bolus', 'insulin doses', 'insulin types'],
    symptoms: ['weight loss', 'thirst', 'ketosis'],
    keywords: ['insulin', 'glucagon', 'biphasic'],
    summary: 'Basal-bolus, starting 0.6 units/kg a day, 40–50% basal. No oral agents.',
    sections: {
      assessment: [s('Patients on basal-bolus should check glucose 3–4 times a day; review the record at each visit.')],
      management: [
        s('Start 0.6 units/kg a day: 40–50% intermediate at bedtime (not after 22:00), the rest short-acting split equally before meals.'),
        s('Short-acting: onset 30 minutes, peak 2–5 hours, lasts 5–8. Intermediate: onset 1–3 hours, peak 6–12, lasts 16–24.'),
        s('Twice-daily premix only if frequent monitoring is not possible, with at least daily glucose checks; control is seldom optimal.'),
        u('Recurrent hypoglycaemia: give a glucagon kit and train the patient and family.'),
      ],
      escalation: [s('Oral agents are not used in type 1 diabetes.')],
      followup: [s('Visually impaired: prefilled syringes.')],
    },
  }),
  topic('diabetic-foot-neuropathy', 'Diabetic foot and neuropathy', {
    extra: ['neuropathy'],
    abbreviations: ['SSTI'], aliases: ['foot ulcer', 'diabetic foot infection', 'gastroparesis'],
    symptoms: ['foot ulcer', 'numb feet', 'vomiting'],
    keywords: ['amoxicillin/clavulanic acid', 'debridement', 'metoclopramide'],
    summary: 'Off-load, debride, treat infection. Deep infection needs urgent surgery.',
    sections: {
      assessment: [
        u('Deep or limb-threatening infection: X-ray and urgent surgical referral for drainage and removal of dead tissue and infected bone.'),
        s('Neuropathy: also exclude alcohol, B12 deficiency, uraemia and HIV.', 'neuropathy'),
      ],
      management: [
        u('Superficial ulcer with extensive infection: debride; amoxicillin/clavulanic acid 875/125 mg 12-hourly for 10 days or longer.'),
        u('Severe infection: amoxicillin/clavulanic acid 1.2 g IV 8-hourly. Severe penicillin allergy: clindamycin 150–450 mg oral 8-hourly plus gentamicin 6 mg/kg IV daily.'),
        s('Non-weight-bearing is essential; stop smoking; control glucose; weekly debridement; absorbent non-occlusive dressings; no topical antibiotics.'),
        s('Gastroparesis: metoclopramide 10 mg 8-hourly before meals. Neuropathic pain: see the pain chapter.', 'neuropathy'),
      ],
      escalation: [s('Refer for revascularisation if needed.')],
      followup: [s('Foot care education and examination at least yearly.')],
    },
  }),
  topic('dyslipidaemia', 'Dyslipidaemia and statins', {
    routine: true,
    abbreviations: ['LDL', 'CVD', 'PI'], aliases: ['high cholesterol', 'triglycerides', 'lipids'],
    symptoms: ['raised cholesterol', 'tendon xanthoma'],
    keywords: ['simvastatin', 'atorvastatin', 'bezafibrate', 'aspirin'],
    summary: 'Statin by risk: simvastatin 10 mg primary, 40 mg secondary prevention; atorvastatin 10 mg with protease inhibitors.',
    sections: {
      assessment: [
        s('Look for secondary causes (alcohol, hypothyroidism) and other risk factors.'),
        s('Treat: established vascular disease; type 2 diabetes over 40; any diabetes for over 10 years; type 1 with microalbuminuria; diabetes with eGFR below 60; 10-year risk 20% or more.'),
      ],
      management: [
        s('Primary prevention: simvastatin 10 mg at night. Secondary: 40 mg. On amlodipine: 10–20 mg. On a protease inhibitor: atorvastatin 10 mg.'),
        s('Muscle pain: reduce to simvastatin 10 mg or consult.'),
        s('Triglycerides above 10: bezafibrate slow release 400 mg daily (pancreatitis risk); discuss with a lipid specialist.'),
        s('Diabetes with existing cardiovascular disease: aspirin 150 mg daily.'),
        s('Diet, activity, weight and stopping smoking always continue with medicines.'),
      ],
      escalation: [s('Refer: cholesterol above 7.5 or xanthomata (familial), or severe familial dyslipidaemia.')],
      followup: [s('Reinforce the goals of treatment.')],
    },
  }),
  topic('hypercalcaemia', 'Hypercalcaemia', {
    abbreviations: ['PTH'], aliases: ['high calcium', 'hyperparathyroidism'],
    symptoms: ['confusion', 'constipation', 'thirst', 'abdominal pain'],
    keywords: ['saline', 'zoledronic acid', 'prednisone'],
    summary: 'Rehydrate with 4–6 L saline in 24 hours; bisphosphonate if above 3 mmol/L or still symptomatic.',
    sections: {
      assessment: [
        s('Use albumin-corrected calcium. In hospital the commonest cause is malignancy.'),
        s('With calcium: PTH, phosphate, magnesium, albumin, creatinine, sodium, potassium, vitamin D.'),
      ],
      management: [
        u('Symptomatic: sodium chloride 0.9% 4–6 L over 24 hours, watching urine output.'),
        u('Calcium above 3 mmol/L, or symptoms after 24 hours of hydration: zoledronic acid 4 mg IV over 15 minutes (specialist; adjust at eGFR 35–60, not below 35).'),
        s('Avoid thiazides. Furosemide has not shown benefit.'),
        s('Granulomatous disease or blood cancers: prednisone 40 mg daily by response.'),
      ],
      escalation: [s('Refer confirmed hyperparathyroidism or unclear cause.')],
      followup: [s('Treat the cause.')],
    },
  }),
  topic('hypocalcaemia', 'Hypocalcaemia', {
    abbreviations: ['QT', 'PTH'], aliases: ['low calcium', 'tetany', 'hypoparathyroidism'],
    symptoms: ['cramps', 'tingling', 'seizures', 'carpopedal spasm'],
    keywords: ['calcium gluconate', 'alfacalcidol', 'magnesium'],
    summary: 'Neurological signs or long QT: calcium gluconate with ECG monitoring, then an infusion. Correct magnesium.',
    sections: {
      assessment: [
        s('Use albumin-corrected calcium. Causes: kidney failure, hypoparathyroidism, vitamin D, low magnesium, malabsorption.'),
      ],
      management: [
        u('Acute with neurological problems and long QT: calcium gluconate 10% 20 mL in 100 mL dextrose 5% over 20 minutes with ECG monitoring.'),
        u('And then: calcium gluconate 10%, weight (kg) × 1.7 mL (written in the STG as 15 mg/kg), in 1000 mL sodium chloride 0.9% over 4 hours.'),
        u('Correct magnesium deficiency.'),
        s('Hypoparathyroidism: alfacalcidol 1–3 mcg daily plus elemental calcium 500–1500 mg daily in divided doses.'),
      ],
      escalation: [s('Refer if the cause is uncertain or hypoparathyroidism is suspected.')],
      followup: [s('Kidney failure: manage as chronic kidney disease.')],
    },
  }),
  topic('osteoporosis', 'Osteoporosis', {
    routine: true,
    abbreviations: ['BMD'], aliases: ['fragility fracture', 'steroid bone protection'],
    symptoms: ['fracture after minor fall'],
    keywords: ['alendronic acid', 'calcium', 'vitamin D'],
    summary: 'Alendronate weekly for fracture with severe osteoporosis or long-term steroids, with calcium and vitamin D.',
    sections: {
      assessment: [s('Risk: long-term steroids (over 3 months at 5 mg a day or more), previous fragility fracture, falls, alcohol, smoking.')],
      management: [
        s('Alendronic acid 70 mg weekly, at most 5 years: for steroid-induced disease, or T-score of −2.5 with a fracture. Full glass of water 30 minutes before breakfast, stay upright.'),
        s('With bisphosphonate: elemental calcium 1000 mg and vitamin D 800 units daily.'),
        s('Frail institutionalised elderly: calcium and vitamin D may reduce hip fracture; not routine for others (small heart and stroke risk).'),
        s('Dietary calcium, weight-bearing exercise, stop smoking, limit alcohol, prevent falls.'),
      ],
      escalation: [s('Refer for initiation and bone density monitoring, fractures, intolerance, or eGFR below 30.')],
      followup: [s('Bone density every 18–24 months where needed.')],
    },
  }),
  topic('pituitary-disorders', 'Pituitary disorders and diabetes insipidus', {
    extra: ['hypopit', 'di', 'acromegaly'],
    abbreviations: ['DI', 'ADH'], aliases: ['prolactinoma', 'hypopituitarism', 'diabetes insipidus', 'pituitary apoplexy', 'acromegaly'],
    symptoms: ['visual loss', 'galactorrhoea', 'large urine volumes'],
    keywords: ['desmopressin', 'bromocriptine', 'hydrocortisone'],
    summary: 'Visual symptoms or apoplexy: urgent referral. Pituitary crisis is treated as adrenal crisis.',
    sections: {
      assessment: [
        u('Visual disturbance or pituitary apoplexy: urgent referral.'),
        s('Prolactin: exclude pregnancy, medicines, hypothyroidism and kidney failure; prolactinoma usually 4 times normal or more.'),
        s('Diabetes insipidus: dilute urine, usually over 2.5 L a day.', 'di'),
      ],
      management: [
        u('Anterior pituitary crisis: treat as adrenal crisis; replace cortisol before thyroxine.', 'hypopit'),
        s('Prolactinoma: bromocriptine 1.25 mg at night, increase to 2.5 mg 12-hourly with food; refer if 10 mg daily fails.'),
        s('Diabetes insipidus, acute: rehydrate; desmopressin 2–4 mcg IV or SC daily (or nasal 10–40 mcg), adjusted to hydration and sodium.', 'di'),
        s('Maintenance: desmopressin nasal 10–40 mcg daily or oral 0.1–0.8 mg daily (maximum 1.2 mg).', 'di'),
        s('Men with hypogonadism from pituitary disease: testosterone cypionate 200–300 mg IM every 3–4 weeks.', 'hypopit'),
        s('Page 8.28 refers to Section 8.3 (androgen deficiency, page 8.4), which prints: screen for prostate cancer and do baseline tests first; monitor haematocrit and stop if 54% or more; every 2–4 weeks. Ask a doctor which interval applies.', 'hypopit'),
      ],
      escalation: [s('Refer all new pituitary disease; acromegaly to a centre with endocrinology and neurosurgery.', 'acromegaly')],
      followup: [s('Medical alert bracelet for hypopituitarism.', 'hypopit')],
    },
  }),
  topic('adrenal-tumours', 'Phaeochromocytoma, aldosteronism and Cushing', {
    routine: true, extra: ['aldo', 'cushing'],
    abbreviations: ['VMA', 'NMA', 'ARB'], aliases: ['phaeochromocytoma', 'Conn syndrome', 'primary aldosteronism', 'Cushing syndrome', 'dexamethasone suppression'],
    symptoms: ['paroxysmal sweating and headache', 'resistant hypertension', 'low potassium', 'central obesity'],
    keywords: ['doxazosin', 'spironolactone', 'dexamethasone'],
    summary: 'Screen and refer. Phaeochromocytoma: alpha-blocker first, never beta-blocker alone.',
    sections: {
      assessment: [
        s('Phaeochromocytoma: young or paroxysmal hypertension, headache, sweating, tachycardia, family syndrome or adrenal mass. 24-hour urine acidified with HCl for normetanephrine and VMA, at least twice normal; at least 2 samples, ideally during a paroxysm.'),
        s('Aldosteronism: resistant hypertension or low potassium; aldosterone/renin ratio. Stop ACE inhibitors, ARBs and diuretics 2 weeks before, spironolactone 6 weeks.', 'aldo'),
        s('Cushing: dexamethasone 1 mg at 23:00, cortisol at 8:00 next morning; refer if above 50 nmol/L. Check BP, glucose and potassium.', 'cushing'),
      ],
      management: [
        u('Phaeochromocytoma confirmed: doxazosin 4 mg daily (may need over 8 mg), amlodipine 5–10 mg may be added, and refer at once.'),
        u('Beta-blockers only with great caution after full alpha blockade; no diuretics unless pulmonary oedema.'),
        s('Bilateral adrenal hyperplasia: spironolactone 100–200 mg daily; adenoma: surgery.', 'aldo'),
      ],
      escalation: [s('Refer all patients.')],
      followup: [s('Treat blood pressure and glucose while awaiting specialist care.', 'cushing')],
    },
  }),
];
