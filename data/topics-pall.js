// DRAFT Palliative care chapter (STG chapter 24). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Palliative care', chapter: 'Medicines used in palliative care', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const PALL_TOPICS = [
  topic('palliative-breathlessness', 'End of life: breathlessness and secretions', {
    extra: ['secretions', 'eol'],
    abbreviations: [], aliases: ['death rattle', 'terminal care', 'dying patient'],
    symptoms: ['breathlessness', 'noisy secretions'],
    keywords: ['morphine', 'oxygen', 'hyoscine butylbromide'],
    summary: 'Low-dose oral morphine for breathlessness; stop futile measures.',
    sections: {
      assessment: [u('Look for reversible causes (infection, embolism, effusion, bronchospasm, anxiety). Distress is not matched by saturation.')],
      management: [
        u('Morphine syrup 2.5–5 mg 4-hourly as needed (renal failure 1–2 mg); oxygen only if hypoxaemic; use a fan.'),
        s('Secretions: reposition, reassure family; hyoscine butylbromide 20 mg SC or IM, up to 120 mg.', 'secretions'),
        s('Dying: stop non-essential observations and medicines; no routine hydration; prescribe in advance for pain, nausea, secretions and agitation.', 'eol'),
      ],
      escalation: [s('App advice, not in the STG: consult palliative care for refractory symptoms.', 'eol')],
      followup: [s('Plan place of care and give family contacts.', 'eol')],
    },
  }),
  topic('palliative-agitation', 'Palliative delirium, anxiety and sedation', {
    extra: ['anxiety', 'sedation'],
    abbreviations: [], aliases: ['terminal restlessness', 'palliative sedation'],
    symptoms: ['agitation', 'confusion', 'anxiety'],
    keywords: ['olanzapine', 'lorazepam', 'midazolam', 'diazepam', 'haloperidol'],
    summary: 'Remove triggers; olanzapine for delirium; sedation only for refractory suffering with consent.',
    sections: {
      assessment: [u('Check pain, full bladder, constipation, thirst, medicines, hypoxia, calcium, infection.')],
      management: [
        u('Agitated delirium: olanzapine 2.5–5 mg dispersible tablet or IM, repeat at 30–60 minutes then 6-hourly (maximum 20 mg in 24 hours); monitor vital signs, watch for oversedation, neuroleptic malignant syndrome, acute dystonia.'),
        u('Hyperactive delirium, severe agitation or no response to olanzapine: add lorazepam 0.5–1 mg oral (may be crushed sublingually) 2–4 hourly as needed; cannot swallow: midazolam 0.5–5 mg SC or IV, titrated up slowly, lower doses in liver dysfunction.'),
        s('Acute anxiety: lorazepam 0.5–1 mg oral or sublingual, or diazepam 2.5–5 mg oral (repeat up to 12-hourly; avoid if liver function impaired). Half dose if frail, elderly or respiratory depression a concern; haloperidol instead if respiratory insufficiency. Oral is safest. Benzodiazepines can worsen delirium short term.', 'anxiety'),
        s('Palliative sedation (experienced clinician, consent): lorazepam 0.5 mg 4-hourly, or midazolam 1–5 mg SC or IV titrated.', 'sedation'),
      ],
      escalation: [u('Seek expert advice before palliative sedation. The aim is relief, not hastening death.', 'sedation')],
      followup: [s('Keep family informed.')],
    },
  }),
  topic('palliative-gi', 'Palliative nausea, constipation and appetite', {
    routine: true, extra: ['constipation', 'obstruction', 'anorexia'],
    abbreviations: [], aliases: ['malignant bowel obstruction', 'cachexia', 'opioid constipation'],
    symptoms: ['vomiting', 'constipation', 'loss of appetite'],
    keywords: ['metoclopramide', 'haloperidol', 'olanzapine', 'sennosides', 'lactulose', 'prednisone'],
    summary: 'Treat causes; laxative with every opioid.',
    sections: {
      assessment: [s('Check medicines, calcium, constipation, uraemia, infection.')],
      management: [
        s('Nausea: metoclopramide 10 mg 8-hourly, 30 minutes before a meal (renal impairment: start 5 mg 8-hourly).'),
        s('Metoclopramide ineffective or contraindicated (e.g. inoperable bowel obstruction): haloperidol 1.5–5 mg daily, or olanzapine 5 mg at night (2.5 mg if frail or elderly), up by 2.5 mg to a maximum of 10 mg daily. Watch for oversedation, neuroleptic malignant syndrome, acute dystonia.'),
        s('Haloperidol ineffective or inoperable bowel obstruction: promethazine 12.5–25 mg IM or IV 4–6 hourly.'),
        s('Constipation: sennosides 1 tablet at night (2 if resistant) and/or lactulose 15–30 mL 12–24-hourly; severe and cannot swallow: bisacodyl 10 mg suppository daily.', 'constipation'),
        u('Suspected obstruction: discuss with a surgeon and palliative care.', 'obstruction'),
        s('Appetite (short prognosis): prednisone 0.5 mg/kg; stop if no benefit at 1 week.', 'anorexia'),
      ],
      escalation: [s('Persisting vomiting: palliative care doctor.')],
      followup: [s('Start laxatives preventively with opioids.', 'constipation')],
    },
  }),
  topic('palliative-mood-wounds', 'Palliative depression, fatigue and fungating wounds', {
    routine: true, extra: ['fatigue', 'wounds'],
    abbreviations: [], aliases: ['malodorous wound', 'fungating tumour'],
    symptoms: ['low mood', 'tiredness', 'wound smell'],
    keywords: ['fluoxetine', 'citalopram', 'amitriptyline', 'metronidazole'],
    summary: 'Antidepressant if time allows; topical metronidazole for odour.',
    sections: {
      assessment: [u('Ask about hopelessness and suicidal thoughts.')],
      management: [
        s('Depression: fluoxetine 20 mg alternate days for 2 weeks, then daily after 2–4 weeks (delay if agitated or panicky); or citalopram 10 mg daily for 2 weeks, then 20 mg daily; effect takes 2–3 weeks. If sedation wanted: amitriptyline 25 mg at bedtime, up by 25 mg every 3–4 days to 75–150 mg daily.'),
        s('Fatigue with a short-term goal: prednisone 0.5 mg/kg for 1 week.', 'fatigue'),
        s('Wounds: irrigate with warmed saline; debride gently by gloved hand, not sharp instruments; metronidazole irrigation (13 crushed 400 mg tablets in 2 L saline; discard leftover after each use) or 400 mg tablet per 35 cm² twice daily; charcoal dressings; analgesia before dressing.', 'wounds'),
      ],
      escalation: [s('Surgical debridement if death is not imminent.', 'wounds')],
      followup: [s('No fluoxetine if eGFR below 10.')],
    },
  }),
];
