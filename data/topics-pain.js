// DRAFT Pain chapter (STG chapter 25). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Pain', chapter: 'Pain', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const PAIN_TOPICS = [
  topic('cancer-pain', 'Cancer pain and morphine titration', {
    extra: ['noncancer', 'effects'],
    abbreviations: [], aliases: ['breakthrough pain', 'morphine syrup', 'mist morphine', 'palliative pain'],
    symptoms: ['severe pain', 'pain despite morphine'],
    keywords: ['morphine', 'sennosides', 'lactulose', 'metoclopramide'],
    summary: 'Titrate morphine with no ceiling; breakthrough dose equals the 4-hourly dose; always a laxative.',
    sections: {
      assessment: [u('Pain rising as the dose rises, with allodynia: opioid-induced hyperalgesia; ask a pain specialist.')],
      management: [
        u('Oral morphine 5–10 mg (maximum 0.2 mg/kg) 4-hourly; elderly or frail 2.5–5 mg (maximum 0.1 mg/kg). Longer interval in kidney or liver disease.', 'noncancer'),
        u('Breakthrough: extra dose equal to the 4-hourly dose; do not delay the next regular dose.'),
        s('Next day add (total breakthrough ÷ 6) to each 4-hourly dose (Tools calculator). No maximum in cancer pain.'),
        s('When stable: slow-release morphine 12-hourly for the same daily total; keep syrup for breakthrough.'),
        s('Laxative from the start: sennosides 13.5 mg, 1–2 tablets at night. Possible obstructive lesion: no sennosides; lactulose 10–20 mL 12–24-hourly.', 'effects'),
        s('Nausea: metoclopramide 10 mg 8-hourly, or promethazine 25 mg 8-hourly, or ondansetron 8 mg 12-hourly.', 'effects'),
      ],
      escalation: [s('Bone metastases: specialist advice on bisphosphonate.')],
      followup: [s('Fear of addiction must not limit relief in serious illness.')],
    },
  }),
  topic('chronic-pain', 'Chronic non-cancer pain', {
    routine: true,
    abbreviations: [], aliases: ['long-term pain', 'tramadol'],
    symptoms: ['pain over 3 months'],
    keywords: ['paracetamol', 'ibuprofen', 'tramadol', 'morphine', 'lansoprazole'],
    summary: 'Treat cause and function; opioids with caution and limits.',
    sections: {
      assessment: [s('Assess cause, mood, substance use, social stressors, beliefs; set goals.')],
      management: [
        s('Activity, physiotherapy, occupational therapy, mental health care.'),
        s('Paracetamol 500 mg–1 g 4–6-hourly (maximum 4 g a day, 15 mg/kg a dose) and/or ibuprofen 400 mg 8-hourly with meals (avoid long term; add lansoprazole 30 mg daily if over 65, past peptic ulcer, or on warfarin, aspirin or steroids).'),
        s('No NSAID in pregnancy or breastfeeding.'),
        s('Tramadol 50–100 mg 6-hourly (maximum 400 mg a day); no driving or machinery at first or after dose increases; review at 2 weeks then 4-weekly, taper and stop if no benefit; restart at 50 mg after a break.'),
        s('Morphine only with agreed plan: start morphine solution 5–10 mg (maximum 0.2 mg/kg) 4-hourly; elderly or frail 2.5–5 mg (maximum 0.1 mg/kg); longer interval in kidney or liver impairment. When stable, convert to slow-release 12-hourly, usually no more than 60 mg 12-hourly.'),
        u('Tramadol: breathing depression, seizures, serotonin syndrome; avoid with sedatives or addiction risk.'),
      ],
      escalation: [s('Refer to relevant specialist for the underlying cause.')],
      followup: [s('Measure pain and function.')],
    },
  }),
  topic('neuropathic-pain', 'Neuropathic pain and trigeminal neuralgia', {
    abbreviations: ['AIDP'], aliases: ['neuropathy', 'post-herpetic neuralgia', 'isoniazid neuropathy', 'Guillain-Barre'],
    symptoms: ['burning feet', 'stabbing face pain', 'rapid weakness'],
    keywords: ['amitriptyline', 'carbamazepine', 'pyridoxine'],
    summary: 'Treat the cause; amitriptyline first. Rapid weakness: admit and watch breathing.',
    sections: {
      assessment: [
        u('Rapidly progressive weakness (Guillain-Barré): admit, monitor vital capacity; may need ventilation.'),
        s('Causes: alcohol, diabetes, HIV, thiamine or B12 lack, medicines.'),
      ],
      management: [
        s('Amitriptyline 10 mg 2 hours before bed, up to 75 mg (maximum 150 mg); elderly 10–25 mg, up to 50–100 mg; 2–6 weeks for effect.'),
        s('No response to amitriptyline after 2–4 weeks: add carbamazepine 100 mg 12-hourly (use instead if amitriptyline is contraindicated), rising 2-weekly to 600 mg 12-hourly; check ART interactions.'),
        s('Isoniazid neuropathy: pyridoxine 75 mg 3 weeks, then 25–50 mg.'),
        s('Trigeminal neuralgia: carbamazepine 100 mg 12-hourly, up to 1200 mg a day.'),
      ],
      escalation: [s('Unresponsive pain: pain clinician.')],
      followup: [s('Prevent contractures and pressure sores.')],
    },
  }),
  topic('acute-medical-pain', 'Acute medical pain and colic', {
    extra: ['colic'],
    abbreviations: [], aliases: ['renal colic', 'sickle crisis', 'haemarthrosis'],
    symptoms: ['sudden severe pain', 'colicky abdominal pain'],
    keywords: ['morphine', 'hyoscine butylbromide'],
    summary: 'Treat as post-operative pain; monitor breathing and blood pressure with IV opioids.',
    sections: {
      assessment: [u('Find the cause (infarction, colic, sickle crisis, joint bleed) while relieving pain.')],
      management: [
        u('Severe: IV morphine in small boluses as for post-operative pain (Section 12.4.2: total maximum 10 mg; monitor breathing, pulse and BP every 5 minutes until 20 minutes after the last bolus). Patients on long-term opioids may need more.'),
        s('Gut colic: hyoscine butylbromide 10 mg IV or oral 8-hourly.', 'colic'),
      ],
      escalation: [u('Monitor for respiratory and cardiovascular depression with IV opioids.')],
      followup: [s('Patients already on opioids may be tolerant and need higher doses.')],
    },
  }),
];
