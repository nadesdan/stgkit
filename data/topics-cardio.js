// DRAFT Cardiovascular chapter pilot (STG chapter 3, updated 14 August 2026). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Cardiology', chapter: 'Cardiovascular system', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

const STATIN_PAIN = 'Muscle pain: reduce to rosuvastatin 5 mg daily, or use simvastatin 10 mg at night, or consult a specialist. Simvastatin is contraindicated with protease inhibitors.';

export const CARDIO_TOPICS = [
  topic('svt-atrial-flutter', 'Atrial flutter and SVT', {
    extra: ['junctional'],
    abbreviations: ['SVT', 'AVNRT', 'AVRT', 'WPW'], aliases: ['supraventricular tachycardia', 'narrow complex tachycardia', 'atrial flutter', 'paroxysmal tachycardia'],
    symptoms: ['palpitations', 'racing heart', 'dizziness'],
    keywords: ['adenosine', 'vagal', 'Valsalva', 'cardioversion', 'verapamil', 'atenolol'],
    summary: 'Narrow complex tachycardia. Flutter: cardiovert, no adenosine, no verapamil. Junctional re-entry: vagal manoeuvres, then adenosine.',
    sections: {
      assessment: [
        s('Atrial flutter: atrial rate above 250 bpm with no flat baseline. With 2:1 block the ventricular rate is usually about 150 bpm and easy to miss; vagal stimulation may reveal it.'),
        s('AV junctional re-entry (AV nodal or WPW): usually paroxysmal, often young with a normal heart, P waves usually not visible.', 'junctional'),
        s('Exclude structural heart disease (echocardiogram where available).'),
      ],
      management: [
        u('Junctional re-entry: vagal manoeuvres first. Modified Valsalva: semi-recumbent, strain for 15 seconds, then lie flat with passive leg raising. Carotid sinus massage with the patient supine.', 'junctional'),
        u('If vagal manoeuvres fail: adenosine 6 mg rapid IV bolus, then 10 mL sodium chloride 0.9% flush. If it fails give 12 mg, and if that fails another 12 mg. Record the ECG for 1 minute after each dose.', 'junctional'),
        u('Hypotensive, or adenosine and vagal manoeuvres not effective: consider synchronised DC cardioversion.', 'junctional'),
        u('Atrial flutter: DC cardioversion is the most effective therapy, with midazolam 1–2.5 mg IV over 2–3 minutes. Do not give adenosine (risk of 1:1 conduction at 250–360 bpm) or verapamil (does not convert flutter and may cause serious hypotension).'),
        s('Flutter present for more than 48 hours: delay cardioversion until after 4 weeks of warfarin, unless severe symptoms or heart failure need urgent cardioversion.'),
        s('Flutter rate control and anticoagulation: as for atrial fibrillation.'),
        s('Adenosine reaching the heart causes flushing and sometimes chest pain, wheeze or anxiety. If none occur and the rhythm persists, the drug did not reach the heart.', 'junctional'),
      ],
      escalation: [
        s('Recurrent atrial flutter: refer, many are curable by catheter ablation.'),
        s('Continuing debilitating symptoms from junctional re-entry: refer for radiofrequency ablation.', 'junctional'),
      ],
      followup: [
        s('Teach vagal manoeuvres (Valsalva is the most effective).', 'junctional'),
        s('Infrequent, non-incapacitating symptoms: atenolol 50–100 mg daily. If asthmatic without heart failure: verapamil 40–120 mg 8-hourly.', 'junctional'),
        s('WPW syndrome: verapamil and digoxin are contraindicated.', 'junctional'),
      ],
    },
  }),
  topic('wide-complex-tachycardia', 'Ventricular and wide complex tachycardia', {
    abbreviations: ['VT', 'TdP'], aliases: ['ventricular tachycardia', 'broad complex tachycardia', 'wide QRS tachycardia', 'torsades de pointes'],
    symptoms: ['palpitations', 'collapse', 'syncope', 'hypotension'],
    keywords: ['amiodarone', 'lidocaine', 'magnesium', 'cardioversion', 'defibrillation'],
    summary: 'Regular wide QRS tachycardia is ventricular until proved otherwise. DC cardioversion first. Never IV verapamil or adenosine.',
    sections: {
      assessment: [
        u('Haemodynamic compromise or any doubt about the rhythm: DC cardioversion under IV sedation is the safest option.'),
        s('Wide QRS is more than 0.12 seconds; sustained is more than 30 seconds. Decide regular or irregular, sustained or not.'),
        s('Check serum potassium and correct if low. Non-sustained irregular runs are usually ventricular and common in acute myocardial infarction.'),
      ],
      management: [
        u('Cardiac arrest: CPR and defibrillation (not synchronised).'),
        u('Never give verapamil or adenosine IV in wide QRS tachycardia: they may precipitate ventricular fibrillation.'),
        u('Regular, not in arrest: DC cardioversion 200 J (360 J if it fails) after midazolam 1–2.5 mg IV over 2–3 minutes, repeated after 2–3 minutes if needed.'),
        u('Sustained irregular: typical bundle branch block with rate under 170 bpm, treat as atrial fibrillation. Rate over 170 bpm and/or atypical or variable complexes: likely WPW with AF, so cardiovert and do not treat with medication.'),
        u('Torsades de pointes: defibrillate as necessary, stop all QT-prolonging medicines, correct potassium, magnesium sulphate 2 g IV over 5–10 minutes. Recurrent: a further 2 g IV over 24 hours.'),
        s('Torsades with bradycardia: temporary pacing, or if unavailable an adrenaline infusion to raise heart rate above 100 bpm.'),
        s('Regular VT recurring after cardioversion or spontaneous termination: amiodarone 5 mg/kg IV over 30 minutes, then 200 mg oral 8-hourly for 7 days, 200 mg 12-hourly for 7 days, then 200 mg daily for the shortest time that controls it.'),
        s('Non-sustained irregular: amiodarone 5 mg/kg IV over 30 minutes, then 200 mg three times daily for 7 days, 200 mg 12-hourly for 7 days, then 200–400 mg daily.'),
        s('Alternative for non-sustained runs, only if haemodynamically stable: lidocaine 50–100 mg (1–2 mg/kg) IV over 2 minutes, repeated at 5-minute intervals to a total of 200–300 mg. For recurrent VT only: 1–3 mg/minute for 24–30 hours. May cause hypotension, heart block or convulsions. For emergency treatment of VT, cardioversion is first line even if stable.'),
        s('Without acute ischaemia or infarction, consider torsades from QT-prolonging medicines.'),
      ],
      escalation: [
        u('Refer all wide QRS tachycardias after resuscitation and stabilisation. No response to cardioversion: consult a specialist.'),
      ],
      followup: [
        s('Amiodarone beyond 1 week: consult a specialist first. Halve any warfarin dose and monitor INR; watch heart rate with digoxin; check thyroid function and eyes every 6 months.'),
      ],
    },
  }),
  topic('bradycardia-heart-block', 'Bradycardia and heart block', {
    abbreviations: ['CHB', 'AVB'], aliases: ['heart block', 'complete heart block', 'sinus bradycardia', 'sinus arrest', 'slow heart rate', 'bradyarrhythmia'],
    symptoms: ['syncope', 'dizziness', 'tiredness', 'poor effort tolerance', 'collapse'],
    keywords: ['atropine', 'pacing', 'pacemaker', 'adrenaline'],
    summary: 'Second or third degree block: pace and refer. Look for a treatable cause such as inferior MI, hyperkalaemia or medicines.',
    sections: {
      assessment: [
        s('Sinus bradycardia under 50 bpm or sinus arrest with slow escape, plus hypotension, suggests a treatable cause: acute inferior MI, hyperkalaemia, medicines (especially verapamil with a beta-blocker, or digoxin), hypothermia, hypoxia or hypothyroidism.'),
        s('Sinus bradycardia needs treatment only if it causes symptoms.'),
        s('Heart block may also follow metabolic or electrolyte disturbance and medicines.'),
      ],
      management: [
        u('Cardiopulmonary resuscitation if necessary.'),
        u('External pacing should be available in all secondary hospitals; give analgesia first: morphine 10–15 mg IM 3–6 hourly, with monitoring for response and toxicity.'),
        u('AV nodal block with a narrow QRS escape rhythm only: atropine 0.6–1.2 mg IV bolus, repeated as needed until a pacemaker is inserted. Use in inferior MI with hypotension and symptomatic second degree block.'),
        s('Asystole, with CPR: adrenaline 1:10000, 5 mL (0.5 mg) slow IV. The STG also lists it as temporary treatment of complete heart block when other medicines are not effective.'),
        s('Sinus bradycardia: treat the cause; consider atropine in inferior MI.'),
      ],
      escalation: [
        u('Refer after stabilisation: heart rate under 40 bpm, and every second or third degree block, even if reversible cause suspected or no symptoms. Atropine is only a bridge: refer urgently for a pacemaker.'),
        u('Sinus arrest: refer all urgently to a cardiologist.'),
      ],
      followup: [
        s('A permanent pacemaker is definitive (tertiary hospitals). Refer all symptomatic significant bradyarrhythmias.'),
      ],
    },
  }),
  topic('infective-endocarditis', 'Infective endocarditis', {
    abbreviations: ['IE', 'SBE'], aliases: ['endocarditis', 'bacterial endocarditis', 'prosthetic valve endocarditis'],
    symptoms: ['fever', 'new murmur', 'embolism', 'night sweats'],
    keywords: ['blood cultures', 'ampicillin', 'gentamicin', 'cloxacillin', 'cefazolin', 'vancomycin', 'rifampicin', 'prophylaxis'],
    summary: 'Three blood cultures before antibiotics. Empiric therapy only if fulminant or severe. Refer early for surgery.',
    sections: {
      assessment: [
        u('Take at least 3 blood cultures by separate venepunctures before antibiotics.'),
        s('Subacute and haemodynamically stable: wait for culture results before starting antibiotics.'),
      ],
      management: [
        u('Empiric therapy only for a rapidly fulminant course or severe disease.'),
        u('Native valve, empiric: ampicillin 2 g IV 6-hourly for 4 weeks, plus gentamicin 1.5 mg/kg IV 12-hourly for 2 weeks, plus cloxacillin 3 g IV 6-hourly or cefazolin 2 g IV 8-hourly.'),
        u('Prosthetic valve, empiric: vancomycin 15–20 mg/kg IV 12-hourly for 6 weeks, plus rifampicin 7.5 mg/kg oral 12-hourly for 6 weeks, plus gentamicin 1.5 mg/kg IV 12-hourly for 2 weeks. Refer all.'),
        s('Severe penicillin allergy or MRSA: vancomycin 15–20 mg/kg IV 12-hourly; check trough levels from after the third dose. Monitor gentamicin trough levels.'),
        s('Streptococcus, MIC 0.12 mg/L or less (native valve): ampicillin 2 g IV 6-hourly or benzylpenicillin 5 MU IV 6-hourly, 4 weeks.'),
        s('Streptococcus, MIC above 0.12 to 2 mg/L: the same, plus gentamicin 3 mg/kg IV daily for 2 weeks.'),
        s('Streptococcus, fully resistant (MIC 4 mg/L or more): vancomycin 15–20 mg/kg IV 12-hourly plus gentamicin 3 mg/kg IV daily, 6 weeks.'),
        s('Enterococcus, penicillin susceptible: ampicillin 2 g IV 6-hourly or benzylpenicillin 5 MU IV 6-hourly for 4–6 weeks, plus gentamicin 3 mg/kg IV daily for 2–6 weeks (check high level gentamicin susceptibility). 6 weeks may be needed if the history is over 3 months. The STG table also gives an alternative: ceftriaxone 2 g 12-hourly for 6 weeks. Its placing is unclear, so check the original table first.'),
        s('Enterococcus, penicillin resistant (MIC 4 mg/L or more) or significant beta-lactam allergy: refer.'),
        s('Staphylococcus, cloxacillin susceptible: cloxacillin 3 g IV 6-hourly or cefazolin 2 g IV 8-hourly, 4 weeks.'),
        s('Staphylococcus, cloxacillin resistant, or susceptible with significant beta-lactam allergy: vancomycin 15–20 mg/kg IV 12-hourly, 4 weeks.'),
        s('Bed rest. Treat complications such as heart failure without delaying referral. Durations are minimums.'),
      ],
      escalation: [
        u('Refer promptly for surgery: heart failure, embolism, large vegetations, heart block, persistent infection despite antibiotics, or renal impairment. Early surgery is often needed in fulminant and prosthetic valve disease.'),
        s('Prosthetic valve, directed therapy: usually at least 6 weeks; seek expert opinion early.'),
      ],
      followup: [
        s('High risk: acquired valve disease, prosthetic valve, structural congenital disease (not isolated ASD or fully repaired VSD or PDA), previous endocarditis.'),
        s('Prophylaxis for dental procedures involving gum or periapical tissue, not for gastrointestinal or genitourinary procedures: amoxicillin 2 g oral one hour before. Unable to take oral: ampicillin 2 g IV/IM. Severe penicillin allergy: clindamycin 600 mg oral or IV one hour before.'),
        s('Good dental health is the most important prevention; refer to a dental clinic.'),
      ],
    },
  }),
  topic('chronic-heart-failure', 'Chronic heart failure', {
    abbreviations: ['CCF', 'HFrEF'], aliases: ['congestive cardiac failure', 'congestive heart failure', 'LV systolic dysfunction', 'cardiac failure'],
    symptoms: ['breathlessness', 'ankle swelling', 'orthopnoea', 'fatigue'],
    keywords: ['enalapril', 'carvedilol', 'spironolactone', 'furosemide', 'digoxin', 'losartan', 'thiamine'],
    summary: 'Find the cause. In LV systolic dysfunction: ACE-inhibitor, beta-blocker and spironolactone reduce mortality.',
    sections: {
      assessment: [
        s('Identify and treat the cause and precipitant: hypertension, ischaemic or valvular heart disease, thyroid disease, thiamine deficiency, haemochromatosis, constrictive pericarditis, tachycardia.'),
        s('Medicine evidence applies to LV systolic dysfunction and may not apply to other causes.'),
      ],
      management: [
        u('Acute pulmonary oedema or severe breathlessness: see Acute heart failure.'),
        s('Mild overload, normal renal function: hydrochlorothiazide 25–50 mg daily (caution with gout, renal impairment, skin cancer history).'),
        s('Significant overload or abnormal renal or liver function: furosemide 40 mg daily to start, more if needed. Weigh daily.'),
        s('Unless clinically overloaded, reduce the diuretic dose before adding an ACE-inhibitor. Potassium supplements only short term for documented low potassium.'),
        s('Enalapril 2.5 mg 12-hourly, titrate to 10 mg 12-hourly. ACE-inhibitor cough or angio-oedema: losartan 50–100 mg daily (specialist initiated).'),
        s('Class III or IV: spironolactone 25–50 mg daily with an ACE-inhibitor and furosemide. Not if eGFR under 30. Monitor potassium.'),
        s('Carvedilol when stable, not overloaded and BP not low: 3.125 mg 12-hourly, double every 2 weeks to a maximum of 25 mg 12-hourly (50 mg if over 85 kg).'),
        s('Sinus rhythm, still symptomatic (specialist consultation): digoxin 0.125 mg daily; trough 0.6–1 nmol/L. Higher toxicity risk in the elderly, renal impairment, low potassium and low lean mass.'),
        s('Unexplained heart failure: trial of thiamine 100 mg oral or IM daily for 4 weeks.'),
        s('Admitted patients: heparin DVT prophylaxis unless contraindicated.'),
        s('Fluid 1–1.5 L/day if overloaded despite diuretics, salt restriction, alcohol at most 2 drinks a day, exercise within symptoms, avoid NSAIDs.'),
      ],
      escalation: [
        u('Refer: any audible murmur, a potentially reversible cause, or severe overload despite adequate diuretic.'),
        s('Left bundle branch block: discuss with a specialist (possible resynchronisation); ECG every 6 months.'),
      ],
      followup: [
        s('Pregnancy can worsen heart failure; ACE-inhibitors, ARBs and spironolactone are contraindicated. Advise on contraception.'),
        s('Annual influenza vaccine.'),
      ],
    },
  }),
  topic('rheumatic-heart-disease', 'Rheumatic fever and heart disease', {
    abbreviations: ['RHD', 'ARF'], aliases: ['acute rheumatic fever', 'rheumatic heart disease', 'rheumatic valve disease'],
    symptoms: ['arthritis', 'fever', 'murmur', 'breathlessness'],
    keywords: ['benzathine benzylpenicillin', 'secondary prophylaxis', 'azithromycin', 'amoxicillin'],
    summary: 'Eradicate streptococci, then long-term penicillin to prevent recurrence. Refer valve disease with overload.',
    sections: {
      assessment: [
        s('Chronic valve damage after rheumatic fever, usually left heart, with progression and complications.'),
      ],
      management: [
        u('Acute rheumatic fever: bed rest and supportive care.'),
        u('Eradication: benzathine benzylpenicillin 1.2 MU IM once, or amoxicillin 1 g oral 12-hourly for 10 days. Severe penicillin allergy: azithromycin 500 mg daily for 3 days.'),
        s('Arthritis and fever: ibuprofen 400 mg 8-hourly with meals.'),
        s('IM benzathine benzylpenicillin: dissolve 1.2 MU in 3.2 mL lidocaine 1% without adrenaline, or 3 mL water for injection.'),
      ],
      escalation: [
        u('Discuss and refer for possible surgery: valve disease needing significant diuretic, or any episode of pulmonary oedema.'),
        s('Pregnancy with symptomatic rheumatic valve disease: refer all for specialist consultation.'),
      ],
      followup: [
        s('No persistent valve disease: prophylaxis for 10 years or until age 21, whichever is longer. Persistent valve disease: lifelong.'),
        s('Preferred: benzathine benzylpenicillin 1.2 MU IM every 3–4 weeks. Or phenoxymethylpenicillin 250 mg 12-hourly, or amoxicillin 250 mg daily. Severe penicillin allergy: azithromycin 250 mg daily.'),
        s('Endocarditis prophylaxis: see Infective endocarditis.'),
      ],
    },
  }),
  topic('hypertension', 'Hypertension', {
    abbreviations: ['HPT', 'BP'], aliases: ['high blood pressure', 'chronic hypertension', 'essential hypertension'],
    symptoms: ['raised blood pressure'],
    keywords: ['hydrochlorothiazide', 'amlodipine', 'enalapril', 'losartan', 'spironolactone', 'atenolol'],
    summary: 'Target below 140/90. Stepwise: hydrochlorothiazide, then amlodipine or enalapril, then both, then spironolactone.',
    sections: {
      assessment: [
        u('SBP 180 or more and/or DBP 110 or more: severe. Look for symptoms and acute organ damage (see Hypertensive emergency).'),
        u('Severe but no symptoms or acute organ damage: keep in the facility and repeat BP after 1 hour of rest. Still as high: start two oral medicines together, low-dose hydrochlorothiazide plus amlodipine or enalapril; follow up closely.'),
        s('Office grades: normal below 130/85; high-normal 130–139/85–89; mild 140–159/90–99; moderate 160–179/100–109; severe from 180/110.'),
        s('Organ damage: LV hypertrophy, retinopathy, albuminuria, raised creatinine or eGFR under 60.'),
        s('At presentation: urine test strip, creatinine and eGFR, random cholesterol, ECG, HbA1c if diabetic. Weight and waist circumference.'),
      ],
      management: [
        s('140–159/90–99 with fewer than 3 risk factors and no organ damage or associated disease: lifestyle for 3–6 months, then one medicine.'),
        s('140–159/90–99 with 3 or more risk factors, organ damage or associated disease: start medicine now.'),
        s('160–179/100–109: start two medicines now.'),
        s('The STG flowchart (Figure 3.2) and its text differ on when to start two medicines: check the original pages.'),
        s('Step 1: hydrochlorothiazide 12.5 mg daily. Caution in gout and with a personal or family history of skin cancer; less effective in impaired kidney function. Advise sun protection.'),
        s('Step 2, after one month: add amlodipine 5 mg daily or enalapril 10 mg daily. ACE-inhibitor cough: losartan 50 mg daily (specialist initiated).'),
        s('Then raise one medicine each month to maximum: amlodipine 10 mg daily; enalapril 20 mg daily, or if on losartan 100 mg daily; hydrochlorothiazide 25 mg daily.'),
        s('Then add whichever of ACE-inhibitor or calcium channel blocker is not yet used; then spironolactone 25–50 mg daily; refractory: add atenolol 50 mg daily.'),
        s('Compelling indications: angina (beta-blocker, calcium channel blocker); after MI (beta-blocker, ACE-inhibitor); diabetes or kidney disease (ACE-inhibitor, usually with a diuretic); stroke or isolated systolic (hydrochlorothiazide, calcium channel blocker); heart failure (ACE-inhibitor, carvedilol, spironolactone, hydrochlorothiazide or furosemide); LV hypertrophy (ACE-inhibitor).'),
        s('Lower BP over a few days, control within 1–3 months. A sudden drop can be dangerous, especially in the elderly. Over 80 or frail: consider one medicine and watch for postural drop.'),
      ],
      escalation: [
        s('Refer: above 140/90 despite adherence to 3–4 classes including a diuretic, suspected secondary hypertension, or complicated urgency or emergency.'),
        s('Pregnancy: see the obstetric chapter.'),
      ],
      followup: [
        s('Review monthly until controlled, then every 3–6 months. Check adherence.'),
        s('Stop smoking, healthy weight, less salt, alcohol at most 2 drinks (men) or 1 (women) a day, 150 minutes of exercise a week.'),
      ],
    },
  }),
  topic('stable-angina', 'Stable angina and after ACS', {
    extra: ['chronic'],
    abbreviations: ['IHD', 'CAD'], aliases: ['angina pectoris', 'chronic coronary disease', 'secondary prevention after MI', 'stable angina'],
    symptoms: ['exertional chest pain', 'jaw pain on exercise'],
    keywords: ['aspirin', 'isosorbide', 'atenolol', 'amlodipine', 'rosuvastatin', 'nitrate'],
    summary: 'Aspirin, short acting nitrate, beta-blocker first, then add calcium channel blocker, then long acting nitrate, plus statin.',
    sections: {
      assessment: [
        u('Pain at rest, prolonged or new: manage as acute coronary syndrome (see Chest pain / ACS).'),
        s('Typical pain comes on with exercise and eases with rest; may be felt in shoulder or jaw.'),
      ],
      management: [
        s('Aspirin 150 mg at once (chewed or dissolved), then 150 mg daily indefinitely unless contraindicated.'),
        s('Relief: isosorbide dinitrate 5 mg sublingual, repeatable at 5-minute intervals for 3 or 4 doses; also before activity that provokes angina.'),
        s('Step 1: atenolol 50–100 mg daily to a resting heart rate of about 60. If not tolerated or contraindicated: long acting calcium channel blocker.'),
        s('Step 2: add amlodipine 5 mg daily, up to 10 mg.'),
        s('Step 3: add isosorbide mononitrate 10–20 mg twice daily or isosorbide dinitrate 20–30 mg twice daily, taken at 08:00 and 14:00.'),
        s('Rosuvastatin 10 mg daily (same dose with protease inhibitors).'),
        s(STATIN_PAIN),
        s('After STEMI, NSTEMI or unstable angina: continue oral therapy. If heart failure develops, replace atenolol with carvedilol.', 'chronic'),
      ],
      escalation: [
        s('Refer: diagnosis in doubt despite exercise testing, or failed medical therapy after considering another diagnosis.'),
      ],
      followup: [
        s('Lifestyle change, especially stopping smoking.'),
      ],
    },
  }),
  topic('cardiovascular-risk', 'Cardiovascular risk, statins and PAD', {
    extra: ['pad'],
    routine: true,
    abbreviations: ['CVD', 'PAD', 'PVD'], aliases: ['cardiovascular prevention', 'lipid lowering', 'dyslipidaemia', 'high cholesterol', 'peripheral arterial disease', 'claudication'],
    symptoms: ['claudication', 'absent foot pulses'],
    keywords: ['statin', 'rosuvastatin', 'simvastatin', 'atorvastatin', 'aspirin', 'protease inhibitor'],
    summary: 'Existing disease or high risk gets a statin even with normal cholesterol. Stopping smoking matters most.',
    sections: {
      assessment: [
        s('Risk factors: diabetes, hypertension, waist 102 cm or more (men) or 88 cm or more (women), smoking, total cholesterol above 5 or LDL above 3 or low HDL (under 1 men, 1.2 women), family history (men under 55, women under 65), age (men over 55, women over 65), stress.'),
        s('Others at possible risk: estimate 10-year risk (BMI based or Framingham). Under 10%: lifestyle, recheck in 5 years. 10–20%: lifestyle, recheck yearly. 20% or more: lifestyle and statin.'),
        s('Peripheral arterial disease: diagnose from history and pulses.', 'pad'),
      ],
      management: [
        s('Statin for: ischaemic heart disease, peripheral vascular disease, atherothrombotic stroke, type 2 diabetes over 40, diabetes for more than 10 years, diabetes with eGFR under 60.'),
        s('Primary prevention: simvastatin 10 mg at night. On protease inhibitors: atorvastatin 10 mg daily.'),
        s('Secondary prevention (existing disease): rosuvastatin 10 mg daily, also on protease inhibitors.'),
        s(STATIN_PAIN),
        s('Pregnancy or breastfeeding: no statin unless a specialist advises.'),
        s('Peripheral arterial disease: aspirin 150 mg daily plus rosuvastatin 10 mg daily. Stopping smoking is essential; exercise within tolerance.', 'pad'),
      ],
      escalation: [
        s('Refer: random cholesterol above 7.5 mmol/L or fasting triglycerides above 10 mmol/L.'),
        s('Refer peripheral arterial disease with ongoing vascular insufficiency that may be surgically reversible.', 'pad'),
      ],
      followup: [
        s('Stop smoking, BMI 18.5–25, alcohol at most 2 drinks (men) or 1 (women) a day, healthy diet, 150 minutes of exercise a week.'),
        s('Protease inhibitor dyslipidaemia: assess for switching to a dolutegravir regimen first. If a protease inhibitor is essential, check fasting lipids after 3 months. High risk on lopinavir/ritonavir and not eligible for dolutegravir: switch to atazanavir/ritonavir.'),
      ],
    },
  }),
];
