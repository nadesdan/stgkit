// DRAFT Ear, nose and throat chapter (STG chapter 17). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'ENT', chapter: 'Ear, nose and throat disorders', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const ENT_TOPICS = [
  topic('epiglottitis-quinsy', 'Epiglottitis and peritonsillar abscess', {
    extra: ['quinsy'],
    abbreviations: [], aliases: ['quinsy', 'upper airway infection'],
    symptoms: ['stridor', 'drooling', 'trismus', 'muffled voice'],
    keywords: ['ceftriaxone', 'adrenaline', 'hydrocortisone', 'amoxicillin/clavulanic acid'],
    summary: 'Protect the airway first, then IV antibiotics; drain quinsy.',
    sections: {
      assessment: [u('Stridor or drooling: get airway expertise urgently.')],
      management: [
        u('Imminent obstruction: hydrocortisone 100 mg IV and nebulised adrenaline 1:1000 1 mL diluted to 5 mL, 4–6-hourly; humidified oxygen.'),
        u('Epiglottitis: ceftriaxone 1 g daily, then amoxicillin/clavulanate when swallowing and afebrile 24 hours; 10 days.'),
        u('Quinsy: drain; amoxicillin/clavulanate 1.2 g 8-hourly (allergy: clindamycin 600 mg), 10 days.', 'quinsy'),
      ],
      escalation: [u('Refer all quinsy; urgently if airway compromise or spread.', 'quinsy')],
      followup: [s('Hydration; ibuprofen for pain.', 'quinsy')],
    },
  }),
  topic('complicated-sinusitis-mastoiditis', 'Complicated sinusitis, mastoiditis and necrotising otitis', {
    extra: ['mastoid', 'neo'],
    abbreviations: [], aliases: ['orbital cellulitis', 'mucormycosis', 'malignant otitis externa'],
    symptoms: ['proptosis', 'painful eye movement', 'swelling behind the ear', 'severe ear pain'],
    keywords: ['ceftriaxone', 'ciprofloxacin'],
    summary: 'Start antibiotics and refer for CT and surgery.',
    sections: {
      assessment: [u('Eye signs, vision loss or neurology with sinusitis: orbital or intracranial spread. Diabetic or immunosuppressed with black mucosa: mucormycosis.')],
      management: [
        u('Complicated sinusitis: ceftriaxone 2 g 12-hourly and refer.'),
        u('Mastoiditis: ceftriaxone 2 g 12-hourly; refer for surgery.', 'mastoid'),
        u('Necrotising otitis externa (elderly diabetic): ciprofloxacin 750 mg 12-hourly, dry wick, refer.', 'neo'),
      ],
      escalation: [u('Urgent referral: proptosis, ophthalmoplegia, suspected mucormycosis, cranial nerve palsy.')],
      followup: [s('CT to assess extent.')],
    },
  }),
  topic('otitis-media', 'Otitis media', {
    routine: true, extra: ['chronic'],
    abbreviations: ['CSOM'], aliases: ['ear infection', 'discharging ear'],
    symptoms: ['earache', 'ear discharge'],
    keywords: ['amoxicillin', 'ciprofloxacin', 'acetic acid'],
    summary: 'Acute: amoxicillin. Chronic discharge: dry mopping; exclude TB and HIV.',
    sections: {
      assessment: [s('Discharge over 2 weeks is chronic; pain then suggests a complication.', 'chronic')],
      management: [
        s('Acute: amoxicillin 1 g 8-hourly 5 days; no response amoxicillin/clavulanate; allergy azithromycin.'),
        s('Chronic: dry mop until the wick is dry; acetic acid 2% drops 6-hourly 5 days; ciprofloxacin drops 8-hourly 7 days.', 'chronic'),
      ],
      escalation: [s('Refer mastoid tenderness, facial palsy, drowsiness, attic perforation, hearing loss, or no improvement at 4 weeks.', 'chronic')],
      followup: [s('Keep the ear dry.', 'chronic')],
    },
  }),
  topic('rhinitis-vertigo', 'Allergic rhinitis and acute vertigo', {
    routine: true, extra: ['vertigo'],
    abbreviations: ['BPPV'], aliases: ['hay fever', 'dizziness', 'Epley'],
    symptoms: ['sneezing', 'blocked nose', 'spinning'],
    keywords: ['fluticasone', 'beclomethasone', 'cetirizine', 'oxymetazoline', 'promethazine'],
    summary: 'Nasal steroid for rhinitis; in vertigo exclude a central cause.',
    sections: {
      assessment: [u('Vertigo with brainstem or cerebellar signs: image for stroke or mass.', 'vertigo')],
      management: [
        s('Rhinitis: fluticasone 100 mcg each nostril daily (on protease inhibitor: beclometasone 12-hourly); add cetirizine 10 mg; oxymetazoline at most 5 days.'),
        s('Positional vertigo: Epley manoeuvre.', 'vertigo'),
        s('Symptoms: promethazine 10–20 mg 8-hourly; stop as soon as settled.', 'vertigo'),
      ],
      escalation: [s('Persisting rhinitis: prednisone 30 mg 5 days. Refer unresponsive vertigo.')],
      followup: [s('Check spray technique.')],
    },
  }),
];
