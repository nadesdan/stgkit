// DRAFT Kidney and urology chapter (STG chapter 7). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Renal', chapter: 'Nephrology and urological disorders', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const RENAL_TOPICS = [
  topic('ckd', 'Chronic kidney disease', {
    routine: true,
    abbreviations: ['CKD', 'eGFR', 'UPCR', 'UACR', 'ACE'], aliases: ['chronic renal failure', 'proteinuria', 'CKD staging'],
    symptoms: ['raised creatinine', 'protein on dipstick', 'oedema', 'fatigue'],
    keywords: ['enalapril', 'losartan', 'furosemide', 'dialysis'],
    summary: 'ACE inhibitor for proteinuria, BP below 130/80, stop nephrotoxins, adjust every medicine to eGFR.',
    sections: {
      assessment: [
        s('Kidney damage or eGFR below 60 for more than 3 months.'),
        s('Stages by eGFR: G1 90 or more, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 below 15. Albuminuria (ACR mg/mmol): A1 below 3, A2 3–30, A3 above 30.'),
        s('Dipstick 1+ or more: repeat on a midstream specimen; if persistent, spot protein-creatinine ratio (significant above 0.015 g/mmol). Dipstick negative: ACR.'),
      ],
      management: [
        s('Proteinuria: check potassium before starting; enalapril 5 mg 12-hourly up to 20 mg 12-hourly. Check creatinine and potassium at 2 weeks (eGFR below 60) or 4 weeks, and monitor potassium on treatment.'),
        s('Creatinine up more than 20% from baseline: stop the ACE inhibitor and consult.'),
        s('Cough on ACE inhibitor: losartan 50 mg daily, up to 100 mg if tolerated (specialist initiated). An ARB can still cause angioedema.'),
        s('BP target below 140/90; below 130/80 with confirmed CKD and/or diabetes.'),
        s('Fluid overload with eGFR below 60: furosemide 40 mg a day in divided doses (08:00 and 14:00), titrated to a maximum of 500 mg. Ineffective if anuric on dialysis.'),
        s('Diabetes with eGFR below 60: insulin is safer; stop glibenclamide; metformin at most 500 mg 12-hourly; stop metformin below 30.'),
        s('Salt restriction, exercise, BMI below 25; avoid NSAIDs, aminoglycosides and contrast.'),
      ],
      escalation: [
        s('Consult: unknown cause, rapid decline, resistant hypertension, persistent proteinuria, nephrotic range (UPCR above 0.35).'),
        s('Refer stage 3 and above, and anyone who may qualify for long-term dialysis. Acidosis or high potassium: consult for kidney replacement.'),
      ],
      followup: [s('Early disease (up to stage 3) can be followed in primary care once cause and plan are set.')],
    },
  }),
  topic('ckd-complications', 'Anaemia and bone disease in kidney disease', {
    routine: true,
    abbreviations: ['ESA', 'PTH', 'TSAT'], aliases: ['renal anaemia', 'erythropoietin', 'phosphate binder', 'renal bone disease'],
    symptoms: ['anaemia on dialysis', 'high phosphate'],
    keywords: ['erythropoietin', 'iron sucrose', 'calcium carbonate', 'aluminium hydroxide', 'calcitriol'],
    summary: 'Replete iron before erythropoietin; calcium with meals for phosphate; keep calcium × phosphate below 4.4.',
    sections: {
      assessment: [
        s('Monitor calcium, phosphate and PTH in candidates for kidney replacement; keep calcium × phosphate below 4.4.'),
        s('On dialysis: check iron before and during erythropoietin; withhold iron if transferrin saturation is 40% or more.'),
      ],
      management: [
        s('High phosphate and/or low calcium (stage 3–5, not on dialysis), calcium × phosphate below 4.4: elemental calcium 500 mg 8-hourly with meals, up to about 1 g 8-hourly with meals if phosphate stays high.'),
        s('Calcium × phosphate above 4.4: aluminium hydroxide 300 mg/5 mL, 10 mL 8-hourly with meals for 2 weeks only, then calcium carbonate. Specialist use never beyond 3 months.'),
        s('Low calcium with low or normal phosphate: elemental calcium (calcium carbonate) 500 mg 8-hourly two hours after meals, up to about 1 g 8-hourly between meals.'),
        s('PTH above twice normal (specialist): calciferol 50000 IU weekly or calcitriol 0.25–4 mcg daily.'),
        s('Iron sucrose 200 mg in 200 mL saline over 30 minutes (oral iron if IV not possible).'),
        s('Haemodialysis: erythropoietin 40–50 IU/kg IV or SC 2–3 times weekly, reviewed 4-weekly, increase by 25 IU/kg if needed.'),
        u('Haemoglobin above 11.5 g/dL raises the risk of cardiovascular and clotting events.'),
        s('Peritoneal dialysis: monthly methoxy polyethylene glycol-epoetin beta (specialist). Previous weekly epoetin below 8000 units: 120 mcg; 8000–16000: 200; above 16000: 360.'),
      ],
      escalation: [s('Poor response: look for iron deficiency, blood loss, infection or inflammation (HIV, TB), poor dialysis adequacy or water quality.')],
      followup: [s('After starting monthly ESA, check haemoglobin monthly for at least the first 3–6 months.'), s('Review at one month: Hb rise under 1 g/dL, increase by 30–50 mcg; rise over 2 g/dL or Hb above 12 g/dL, decrease by 30–50 mcg.'), s('Hb above 13 g/dL: interrupt until below 13, then restart at about half the previous dose.')],
    },
  }),
  topic('glomerular-nephrotic', 'Glomerulonephritis and nephrotic syndrome', {
    extra: ['nephrotic'],
    abbreviations: ['UPCR'], aliases: ['nephritic syndrome', 'acute glomerulonephritis', 'nephrotic syndrome'],
    symptoms: ['haematuria', 'oedema', 'frothy urine', 'hypertension'],
    keywords: ['furosemide', 'amlodipine', 'kidney biopsy'],
    summary: 'Treat overload and pressure, avoid nephrotoxins, discuss every case with a specialist.',
    sections: {
      assessment: [
        s('Nephritic: haematuria, proteinuria, falling eGFR, fluid retention or hypertension.'),
        s('Nephrotic: UPCR above 0.35 g/mmol with oedema, low albumin and high lipids; the cause needs biopsy.', 'nephrotic'),
      ],
      management: [
        u('Breathless or pulmonary oedema: oxygen, sit semi-upright, furosemide 80 mg slow IV; avoid unnecessary IV fluids.'),
        u('BP above 150 systolic or 100 diastolic: amlodipine 5 mg plus furosemide 40–80 mg (eGFR below 30) or hydrochlorothiazide 25 mg (eGFR 30 or more).'),
        s('Watch weight and electrolytes; restrict salt, protein, potassium and phosphate if kidney function is very poor.'),
        s('Nephrotic: control salt and fluid, check postural drop and potassium on diuretics or ACE inhibitors.', 'nephrotic'),
      ],
      escalation: [u('Early specialist consultation for all (nephrotic syndrome from diabetes excepted).')],
      followup: [s('Nephrotic: protein-creatinine ratio weekly at first, then monthly until stable.', 'nephrotic')],
    },
  }),
  topic('hypokalaemia', 'Hypokalaemia', {
    abbreviations: ['ECG', 'QT'], aliases: ['low potassium', 'potassium replacement'],
    symptoms: ['weakness', 'cramps', 'paralysis', 'arrhythmia'],
    keywords: ['potassium chloride', 'magnesium'],
    summary: 'Severe or symptomatic: 40 mmol in 1 L saline, at most 20 mmol/hour. Never give ampoules undiluted.',
    sections: {
      assessment: [
        s('Potassium below 3.5. Severe: rhabdomyolysis, paralysis, arrhythmia, diaphragm weakness; ECG for long QT or bradycardia.'),
        s('Find the cause: usually diarrhoea, vomiting, diuretics or aldosteronism.'),
      ],
      management: [
        u('Severe or symptomatic: potassium chloride 40 mmol in 1 L sodium chloride 0.9% or 0.45%, mixed well, over 3 hours (maximum 20 mmol/hour). Watch for overload.'),
        u('Ampoules must always be diluted. One 15% 10 mL ampoule is 20 mmol. Daily maximum 3 mmol/kg (or 400 mmol).'),
        u('Check potassium after each replacement; check magnesium if not responding.'),
        s('Mild to moderate (3–3.4), not vomiting: potassium chloride 1200 mg (2 tablets) 8-hourly; maximum 6 g daily. Each 600 mg tablet is 8 mmol.'),
        s('Chronic, no symptoms: 1–2 tablets 8-hourly and review in 4 weeks.'),
      ],
      escalation: [s('Low potassium despite ACE inhibitor or potassium-sparing diuretic: consider primary aldosteronism.')],
      followup: [s('Continue until persistently above 3.5 and symptoms resolved. Routine supplements with diuretics are usually inappropriate.')],
    },
  }),
  topic('hypernatraemia', 'Hypernatraemia', {
    abbreviations: ['TBW', 'NGT'], aliases: ['high sodium', 'water deficit'],
    symptoms: ['lethargy', 'irritability', 'convulsions', 'coma'],
    keywords: ['dextrose 5%', 'free water'],
    summary: 'Replace water by mouth or dextrose 5%; fall in sodium slower than 10 mmol/L a day.',
    sections: {
      assessment: [
        s('Sodium above 145. Community: water loss or no access to water; in hospital often too much sodium-containing fluid.'),
        s('Water deficit = total body water × (1 − 140 ÷ sodium). Total body water = weight × 0.6 (men), 0.5 (women, elderly men), 0.45 (elderly women). The Tools calculator does this.'),
      ],
      management: [
        u('Oral or nasogastric water; if not possible, dextrose 5% IV and watch glucose.'),
        u('Correct slower than 10 mmol/L over 24 hours (cerebral oedema, demyelination).'),
        s('First 24 hours: deficit × 10 ÷ (sodium − 140). Hourly rate = that ÷ 24, plus 30 mL/hour for ongoing losses.'),
        s('Treat the cause.'),
      ],
      escalation: [s('Large urine volumes: consider diabetes insipidus.')],
      followup: [s('Recheck sodium often and adjust the rate.')],
    },
  }),
  topic('hyponatraemia', 'Hyponatraemia', {
    abbreviations: ['SIADH'], aliases: ['low sodium', 'hypertonic saline', 'water intoxication'],
    symptoms: ['headache', 'confusion', 'seizures', 'coma'],
    keywords: ['hypertonic saline', 'sodium chloride', 'furosemide'],
    summary: 'Severe symptoms below 120: 5% saline 60 mL over 15 minutes. Never rise more than 8 mmol/L in 24 hours.',
    sections: {
      assessment: [
        u('Severe symptoms: seizures, reduced consciousness, respiratory arrest.'),
        s('Sodium below 135. Exclude pseudohyponatraemia (high glucose, lipids or protein).'),
        s('Assess hydration and urine sodium. Overloaded: below 20 liver, heart failure or nephrotic; above 20 kidney failure or steroids. Normal: below 20 water intoxication; above 20 SIADH. Dry: below 20 vomiting, diarrhoea, sweating, burns; above 20 kidney loss, diuretics, Addison disease.'),
      ],
      management: [
        u('Below 120 with severe symptoms, or acute water intoxication: sodium chloride 5%, 60 mL IV over 15 minutes; aim 4–6 mmol/L rise at once. Consult if not improving.'),
        u('Below 120 with mild to moderate symptoms, or chronic: sodium chloride 5%, 30 mL IV over 15 minutes.'),
        u('Total rise no more than 8 mmol/L in the first 24 hours (osmotic demyelination, often irreversible).'),
        s('Above 120, dehydrated: sodium chloride 0.9% 1 L 8-hourly.'),
        s('Fluid overload: furosemide 40 mg oral twice daily, increased as needed; restrict water and salt.'),
      ],
      escalation: [u('Consult a specialist before IV sodium chloride when there is no overload, and to calculate infusion rates.')],
      followup: [s('Monitor sodium frequently and treat the cause.')],
    },
  }),
  topic('cystitis-recurrent-uti', 'Cystitis and recurrent UTI', {
    routine: true, extra: ['recurrent'],
    abbreviations: ['UTI', 'MC&S'], aliases: ['bladder infection', 'lower UTI', 'recurrent urine infection'],
    symptoms: ['dysuria', 'frequency', 'urgency'],
    keywords: ['fosfomycin', 'nitrofurantoin', 'ciprofloxacin', 'cotrimoxazole', 'gentamicin'],
    summary: 'Fosfomycin 3 g once or nitrofurantoin 5 days; complicated cystitis ciprofloxacin 7 days.',
    sections: {
      assessment: [
        s('Treat only with leucocytes and nitrites, either one with symptoms, or systemic upper-tract signs.'),
        u('Flank pain, temperature above 38 °C, vomiting or sepsis: treat as pyelonephritis.'),
        s('Uncomplicated means non-pregnant, premenopausal woman with normal tract; all others are complicated. Send urine for culture if complicated, recurrent or upper.'),
      ],
      management: [
        s('Uncomplicated: fosfomycin 3 g once, or gentamicin 5 mg/kg IM once (not in kidney impairment or pregnancy), or nitrofurantoin 100 mg 6-hourly 5 days.'),
        s('Complicated, non-pregnant woman: ciprofloxacin 500 mg 12-hourly 7 days.'),
        s('Fluoroquinolone with ACE inhibitor or ARB: avoid at eGFR 30 or less and in the elderly (kidney injury).'),
        s('Pregnant: fosfomycin 3 g once, or nitrofurantoin 100 mg 6-hourly 5 days.'),
        s('Recurrent (3 a year or 2 in 6 months), more than 3 a year: cotrimoxazole 80/400 mg at night for 6 months.', 'recurrent'),
        s('Void after intercourse and before bed; treat atrophic vaginitis in the elderly. No urine alkalinisers.', 'recurrent'),
      ],
      escalation: [s('Refer: prophylaxis fails, uncertain diagnosis, complicated recurrent infection, sexually transmitted organisms.', 'recurrent')],
      followup: [s('Treat recurrences by culture result.', 'recurrent')],
    },
  }),
  topic('haematuria', 'Haematuria', {
    routine: true,
    abbreviations: ['TB'], aliases: ['blood in urine'],
    symptoms: ['blood in urine', 'renal colic'],
    keywords: ['praziquantel', 'cytology'],
    summary: 'Confirm, look at red cell shape, then follow infection, stone, glomerular or painless (cancer, TB) paths.',
    sections: {
      assessment: [
        s('Confirm haemoglobin on centrifuged urine; exclude menstruation.'),
        s('Normal-shaped red cells: urinary tract. Dysmorphic cells: glomerular.'),
        s('Painless: bleeding disorder, malignancy, structural disease; urine cytology, auramine and TB culture.'),
        s('Excessive long-term analgesic use suggests analgesic nephropathy: refer for consideration of kidney biopsy.'),
      ],
      management: [
        s('Leucocytes or nitrites with symptoms: treat as UTI. Colic: pyelonephritis or stone.'),
        s('Schistosomiasis is a common cause: praziquantel 40 mg/kg once.'),
      ],
      escalation: [s('Refer suspected glomerular disease.')],
      followup: [s('Recheck whether it persists.')],
    },
  }),
  topic('prostate-bladder', 'Prostate and bladder conditions', {
    extra: ['bph', 'oab', 'ed'],
    abbreviations: ['BPH', 'STI'], aliases: ['prostatitis', 'benign prostatic hyperplasia', 'urinary retention', 'overactive bladder', 'erectile dysfunction'],
    symptoms: ['perineal pain', 'weak stream', 'retention', 'urgency'],
    keywords: ['ciprofloxacin', 'doxazosin', 'oxybutynin', 'catheter'],
    summary: 'Acute prostatitis: ciprofloxacin 14 days (STI regimen if urethritis). Retention: catheterise.',
    sections: {
      assessment: [
        s('Prostatitis: fever, pelvic or perineal pain, dysuria, very tender prostate.'),
        u('Palpate the bladder: retention can occur without severe symptoms.', 'bph'),
      ],
      management: [
        u('Retention: urethral catheter; stop anticholinergics and other aggravating medicines.', 'bph'),
        u('Acute prostatitis with urethritis: ceftriaxone 250 mg IM plus azithromycin 1 g, once. Without: ciprofloxacin 500 mg 12-hourly 14 days.'),
        s('Chronic or relapsing prostatitis: ciprofloxacin 500 mg 12-hourly 28 days.'),
        s('Benign prostatic hyperplasia: doxazosin 1 mg daily, up by 1 mg every 2 weeks, usually 4 mg.', 'bph'),
        s('Overactive bladder: exclude UTI, cut caffeine and alcohol, pelvic floor training for 15–20 weeks; oxybutynin 2.5–5 mg 8-hourly (specialist).', 'oab'),
        s('Erectile dysfunction: review medicines and cardiovascular risk; testosterone only if deficiency proven (specialist).', 'ed'),
      ],
      escalation: [s('Urology: no response, retention, chronic prostatitis.')],
      followup: [s('Prostatic hyperplasia: yearly review.', 'bph')],
    },
  }),
  topic('renal-calculi', 'Kidney stones and renal colic', {
    abbreviations: ['NSAID'], aliases: ['urolithiasis', 'ureteric colic', 'nephrolithiasis'],
    symptoms: ['flank pain', 'pain to groin', 'vomiting', 'blood in urine'],
    keywords: ['ibuprofen', 'diclofenac', 'tramadol', 'morphine', 'metoclopramide'],
    summary: 'Analgesia (NSAID unless kidneys impaired), fluids, refer if obstructed or infected.',
    sections: {
      assessment: [
        u('Look for obstruction and urinary sepsis.'),
        s('Sudden colicky flank pain, restless, haematuria on dipstick.'),
      ],
      management: [
        u('Ibuprofen 400 mg 8-hourly with meals; vomiting: diclofenac 75 mg IM once. Avoid NSAIDs if kidney impairment is present or suspected.'),
        u('And/or tramadol 50–100 mg 6-hourly (maximum 400 mg a day), or morphine IV up to 10 mg total.'),
        s('Vomiting: metoclopramide 10 mg IM 8-hourly. Hydrate; hyoscine is not supported by evidence.'),
      ],
      escalation: [u('Refer: obstruction, ongoing pain, infection, recurrence.')],
      followup: [s('Avoid dehydration; send passed stones for analysis.')],
    },
  }),
];
