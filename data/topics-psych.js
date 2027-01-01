// DRAFT Mental health chapter (STG chapter 15). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Mental health', chapter: 'Mental health conditions and substance misuse', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const PSYCH_TOPICS = [
  topic('acute-agitation', 'Aggressive or disruptive behaviour', {
    abbreviations: ['MHCA'], aliases: ['rapid tranquillisation', 'agitated patient', 'violent patient', 'restraint'],
    symptoms: ['agitation', 'aggression', 'violence'],
    keywords: ['olanzapine', 'lorazepam', 'clonazepam', 'diazepam', 'midazolam'],
    summary: 'Safety and calm first; look for a medical cause; oral before IM.',
    sections: {
      assessment: [
        u('Get help (security). Do not assume it is psychiatric: look for delirium, head injury, seizures, hypoglycaemia, intoxication or withdrawal.'),
        u('Not alert or medically unstable: manage as delirium and admit medically.'),
      ],
      management: [
        u('De-escalate: calm, quiet area, do not argue or turn your back, never leave unobserved.'),
        u('Clearly psychotic or pregnant: olanzapine 5–10 mg oral or IM. Frail, elderly, unwell or breathing risk: 2.5–5 mg. May repeat after 30–60 minutes.'),
        u('Cause unclear in a fit non-pregnant adult: oral lorazepam 0.5–2 mg, clonazepam 0.5–2 mg, diazepam 5–10 mg or midazolam 7.5–15 mg.'),
        u('No response in 30–60 minutes or refuses: olanzapine 5–10 mg. If olanzapine not tolerated: IM lorazepam 0.5–2 mg, midazolam 7.5–15 mg or clonazepam 0.5–2 mg (12 hours between clonazepam doses).'),
        u('One prescription at a time; no depot for tranquillisation; airway equipment ready.'),
        s('Alcohol suspected: thiamine 300 mg daily for 14 days.'),
        s('After sedation: recovery position (pregnant: supported semi-seated or left lateral, not supine; monitor fetal heart rate too). Observations every 5–10 minutes for an hour, then 30-minutely until walking. Respiratory rate below 12 or saturation below 90%: oxygen, be ready to ventilate.'),
        s('Mechanical restraint only if essential, doctor prescribed, 15-minute checks, MHCA Form 48.'),
      ],
      escalation: [u('Uncontainable but medically stable: specialist psychiatric unit.')],
      followup: [s('Involuntary or assisted admission uses the MHCA forms (04, two 05s, 07) for 72-hour observation.')],
    },
  }),
  topic('alcohol-withdrawal', 'Alcohol withdrawal and delirium tremens', {
    extra: ['dt'],
    abbreviations: ['DT'], aliases: ['detox', 'delirium tremens', 'shakes'],
    symptoms: ['tremor', 'hallucinations', 'seizures after stopping drinking'],
    keywords: ['diazepam', 'thiamine', 'lorazepam', 'clonazepam', 'haloperidol'],
    summary: 'Thiamine and diazepam; delirium tremens needs titrated IV benzodiazepine.',
    sections: {
      assessment: [
        u('Delirium usually 2–3 days after stopping, peak about day 5. Look for infection, head injury and electrolyte problems.', 'dt'),
        s('Admit if previous fits, psychosis or delirium, suicidal, over 60, pregnant, major illness, cognitive impairment, no support or failed detox.'),
      ],
      management: [
        u('Delirium tremens: diazepam 10 mg slow IV (under 5 mg/min, not IM), repeat every 5–10 minutes up to 50 mg total; monitor ECG and saturation.', 'dt'),
        u('No IV access: lorazepam 1–4 mg IM every 30–60 minutes, or clonazepam 2 mg IM (repeat after 60 minutes). Then oral diazepam 5–20 mg to keep lightly sedated.', 'dt'),
        s('Page 15.33 also notes clonazepam accumulates (half-life 18–50 hours) and says to allow at least 12 hours between repeat doses; ask a doctor which interval applies.', 'dt'),
        u('Thiamine 300 mg daily, especially with glucose fluids. Avoid over-hydration.', 'dt'),
        u('Never IM olanzapine in alcohol withdrawal. Prefer more benzodiazepine to haloperidol (oral 0.75–2.5 mg 12-hourly, maximum 5 mg a day).', 'dt'),
        s('Uncomplicated: thiamine 300 mg for 14 days; diazepam 10 mg now, 5 mg 6-hourly 3 days, 12-hourly 2 days, daily 2 days.'),
      ],
      escalation: [u('Delirium tremens needs close or high care.', 'dt')],
      followup: [s('Refer to social services or rehabilitation.')],
    },
  }),
  topic('opioid-withdrawal', 'Opioid withdrawal', {
    abbreviations: ['OOWS'], aliases: ['heroin withdrawal', 'nyaope', 'whoonga', 'methadone'],
    symptoms: ['gooseflesh', 'cramps', 'diarrhoea', 'restlessness'],
    keywords: ['methadone', 'diazepam', 'loperamide', 'ibuprofen', 'tramadol'],
    summary: 'Score with OOWS; 4 or more: admit and titrate methadone, at most 30 mg a day without expert advice.',
    sections: {
      assessment: [u('Objective Opioid Withdrawal Scale: below 4 mild, 4 or more moderate to severe. Pregnancy or mixed sedative use: expert advice.')],
      management: [
        u('Day 1 once OOWS 4 or more: methadone 5–10 mg, repeat after 2–4 hours until below 4; at most 30 mg in 24 hours.'),
        s('Day 2: repeat the day 1 total; 5 mg top-ups to 30 mg. Then reduce 10–20% a day over 3–10 days.'),
        s('No methadone: tramadol 200 mg 12-hourly for 14 days.'),
        s('Symptoms: diazepam 5–20 mg a day (taper 5–7 days), hyoscine 20 mg 8-hourly, paracetamol, ibuprofen 400 mg 8-hourly, loperamide 4 mg then 2 mg (maximum 16 mg).'),
      ],
      escalation: [u('Needs over 30 mg methadone: consult someone experienced.')],
      followup: [u('Warn of overdose risk after discharge (tolerance falls). Offer substitution therapy referral and sterile injecting equipment.')],
    },
  }),
  topic('substance-withdrawal', 'Sedative and stimulant withdrawal', {
    routine: true, extra: ['stimulant', 'mandrax', 'cannabis', 'general'],
    abbreviations: [], aliases: ['benzodiazepine taper', 'tik', 'mandrax', 'cannabis withdrawal', 'diazepam equivalent'],
    symptoms: ['anxiety after stopping', 'insomnia', 'seizures'],
    keywords: ['diazepam'],
    summary: 'Convert benzodiazepines to diazepam and taper slowly (converter in Tools).',
    sections: {
      assessment: [
        s('Establish all benzodiazepines and doses taken.'),
        u('Stimulants: assess suicide risk and psychosis.', 'stimulant'),
      ],
      management: [
        u('Never stop benzodiazepines abruptly (seizures, delirium).'),
        s('Diazepam taper every 1–2 weeks: above 50 mg a day by 10 mg; 30–50 by 5 mg; 20–29 by 2.5 mg; below 20 by 1.25 mg. If symptoms return, raise by 2.5–5 mg a day, then reduce every 2–4 weeks. Supply one week at a time.'),
        u('Mandrax (can cause seizures): diazepam 5 mg 8-hourly, reduced over 3–5 days.', 'mandrax'),
        s('Stimulants: no substitute; severe anxiety: diazepam 5–10 mg 8-hourly 5–7 days.', 'stimulant'),
        s('Cannabis: rarely dangerous; look for mood disorder or psychosis.', 'cannabis'),
      ],
      escalation: [s('Combined alcohol and benzodiazepine dependence may need inpatient tapering.')],
      followup: [s('Screen, give brief intervention and refer to a substance programme.', 'general')],
    },
  }),
  topic('anxiety-trauma-insomnia', 'Anxiety, trauma and insomnia', {
    routine: true, extra: ['trauma', 'insomnia'],
    abbreviations: ['SSRI', 'PTSD', 'OCD'], aliases: ['panic attack', 'acute stress', 'sleeplessness'],
    symptoms: ['panic', 'worry', 'cannot sleep', 'flashbacks'],
    keywords: ['fluoxetine', 'citalopram', 'diazepam', 'clonazepam', 'oxazepam'],
    summary: 'Psychotherapy or SSRI; benzodiazepines only briefly.',
    sections: {
      assessment: [
        u('Ask about suicide; refer before starting an SSRI if present. Exclude thyroid, cardiac, lung and substance causes.'),
        s('Post-traumatic stress: symptoms beyond 4 weeks.', 'trauma'),
      ],
      management: [
        s('Anxiety: fluoxetine 20 mg alternate days 2 weeks, then daily, up to 40 mg. Or citalopram 10 mg, then 20, up to 40 (not over 65 or cardiac disease).'),
        s('Severe distress only: diazepam 2.5–5 mg, up to 8-hourly (maximum 30 mg a day), half in elderly, up to 2 weeks, then taper off to zero within 6 weeks. Avoid if at high risk of addiction (personality disorder, other substance misuse).'),
        s('Acute stress: clonazepam 0.5–2 mg a day in 3 divided doses, under a week. PTSD: citalopram or fluoxetine 20 mg, up to 40; trial 8–12 weeks. No routine debriefing.', 'trauma'),
        s('Insomnia: sleep hygiene and behavioural therapy first; oxazepam 7.5–30 mg at night, up to 14 days.', 'insomnia'),
        s('Pregnancy or breastfeeding: if stable on an SSRI, do not stop; discuss risk and benefit. Starting: citalopram rather than fluoxetine. Avoid benzodiazepines.'),
      ],
      escalation: [s('Refer high suicide risk, marked impairment, comorbidity or poor response.')],
      followup: [s('Review 2–4 weekly for 3 months, then 3–6 monthly. Treat at least 12 months; at least 3 years if previous episode, onset in adolescence, sudden onset, severe anxiety, suicide attempt or family history of bipolar; lifelong after 3 or more episodes.')],
    },
  }),
  topic('depression', 'Depression', {
    extra: ['ssri'],
    abbreviations: ['TCA', 'SSRI', 'ECT'], aliases: ['low mood', 'antidepressant', 'SSRI discontinuation'],
    symptoms: ['low mood', 'insomnia', 'hopelessness'],
    keywords: ['fluoxetine', 'citalopram', 'amitriptyline'],
    summary: 'Assess suicide risk; SSRI for at least 9 months.',
    sections: {
      assessment: [
        u('Assess suicide risk and psychotic features. Screen for bipolar disorder, substances, thyroid, anaemia, HIV, TB.'),
      ],
      management: [
        s('Fluoxetine 20 mg alternate days 2–4 weeks then daily; partial response at 4–6 weeks: 40 mg. If fluoxetine is poorly tolerated: citalopram 10 mg daily for 1 week, then 20 mg, up to 40 (not over 65 or cardiac).'),
        s('Pregnancy or breastfeeding: if stable on an SSRI, do not stop; discuss risk and benefit. Avoid fluoxetine (long half-life, high in breastmilk); consider citalopram.'),
        s('If sedation needed: amitriptyline 25 mg at night, up by 25 mg every 3–5 days, maximum 150 mg.'),
        u('Tricyclics are lethal in overdose; avoid in elderly, heart disease, retention, glaucoma, epilepsy. No antidepressant in bipolar disorder without advice. Watch for agitation and suicidality early.'),
      ],
      escalation: [u('Refer psychotic features, high suicide risk or inadequate response.')],
      followup: [
        s('At least 9 months; at least 1 year with generalised anxiety disorder; 3 years or more if recurrent, severe, suicide attempt, sudden onset or family history of bipolar; lifelong after 3 episodes.'),
        s('Taper SSRIs over at least 4 weeks; discontinuation symptoms: restart and taper more slowly.', 'ssri'),
      ],
    },
  }),
  topic('bipolar', 'Bipolar disorder and mania', {
    abbreviations: ['BD'], aliases: ['mania', 'lithium', 'mood stabiliser', 'manic episode'],
    symptoms: ['elevated mood', 'not sleeping', 'grandiosity'],
    keywords: ['lithium', 'valproate', 'olanzapine', 'quetiapine', 'risperidone', 'lamotrigine'],
    summary: 'Admit mania, stop antidepressants, start lithium with levels.',
    sections: {
      assessment: [
        u('Risk to self and others. Exclude medical causes, medicines and substances.'),
        s('Before lithium: eGFR, thyroid, calcium, ECG if cardiac risk; pregnancy.'),
      ],
      management: [
        u('Mania: admit under MHCA; stop antidepressants and stimulants.'),
        u('Sedation: lorazepam 2 mg 8-hourly or clonazepam 2 mg 12-hourly (oral or IM), and/or risperidone 2–6 mg at night.'),
        s('Lithium 400 mg at night (200 elderly or kidney risk), usual 200–600. Trough at least 12 hours after dose: after 5 days, 7 days after each dose change, then at 1 and 3 months. Mania 0.8–1; maintenance 0.6–0.8 (depression prevention 0.4–0.8) mmol/L.'),
        s('Alternatives: valproate 400–600 mg 12-hourly; olanzapine 5–20 mg. Depression: lamotrigine to 200 mg; if lamotrigine is poorly tolerated or not effective: quetiapine 100–300 mg at night (specialist).'),
        u('Valproate is contraindicated in women who could become pregnant. Lithium above 1.2 is toxic; diuretics, ACE inhibitors, NSAIDs and dehydration raise levels.'),
        s('Pregnancy on lithium: fetal anomaly scan at 18–22 weeks; levels monthly, then weekly after 36 weeks and postpartum; breastfeeding not recommended. Avoid benzodiazepines in pregnancy.'),
      ],
      escalation: [u('Manage with a psychiatrist.')],
      followup: [s('Lithium level and eGFR 6-monthly (3-monthly in elderly or medical comorbidity); TSH and calcium yearly. Taper over 4 weeks.')],
    },
  }),
  topic('psychosis', 'Psychosis and schizophrenia', {
    extra: ['acute'],
    abbreviations: [], aliases: ['schizophrenia', 'antipsychotic', 'clozapine', 'akathisia', 'depot'],
    symptoms: ['hallucinations', 'delusions', 'disorganised speech'],
    keywords: ['haloperidol', 'risperidone', 'chlorpromazine', 'olanzapine', 'clozapine', 'orphenadrine'],
    summary: 'Exclude medical and substance causes; low-dose haloperidol first unless high tardive dyskinesia risk.',
    sections: {
      assessment: [
        u('Risk to self and others. Exclude delirium, epilepsy, dementia and substances.', 'acute'),
        s('Tardive risk: over 50, female, mood symptoms, brain disorder, HIV: avoid haloperidol and antiparkinsonian medicines; use chlorpromazine, risperidone or olanzapine at the lowest effective dose.'),
      ],
      management: [
        s('Haloperidol 0.75–1.5 mg daily, up to 5 mg.'),
        s('Or risperidone 2–4 mg at night (maximum 6), or chlorpromazine 75–300 mg (up to 800 a day).'),
        s('Then olanzapine 5 mg at night, up to 10 mg (maximum 20 mg); then clozapine (specialist, preferably inpatient): check WCC and neutrophils are normal first; 12.5–25 mg at night, usual 200–450 mg a day in 2 doses, maximum 900 mg a day; monitor neutrophils regularly.'),
        s('Depot if good response to or tolerating haloperidol, or patient preference: flupentixol (flupenthixol) decanoate IM 10–40 mg (initial 10 mg) or zuclopenthixol decanoate IM 100–400 mg (initial 100 mg) every 4 weeks. Test dose first: half the initial dose (5 mg or 50 mg).'),
        u('Clozapine: stop if neutrophils below 1; watch for myocarditis, seizures, bowel obstruction.'),
        s('Parkinsonism: orphenadrine 50–150 mg a day. Akathisia: propranolol 20 mg daily, up to 80 mg 8-hourly. No routine anticholinergic.'),
      ],
      escalation: [u('Manage with a psychiatrist.')],
      followup: [s('Weight, blood pressure, glucose and movement effects 6-monthly.')],
    },
  }),
];
