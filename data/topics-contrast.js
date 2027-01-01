// DRAFT Diagnostic contrast chapter (STG chapter 22). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Renal', chapter: 'Medicines used for diagnosis', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const CONTRAST_TOPICS = [
  topic('contrast-media', 'Contrast reactions and contrast kidney injury', {
    abbreviations: ['CIN'], aliases: ['contrast allergy', 'contrast nephropathy', 'metformin and CT contrast'],
    symptoms: ['wheeze or hypotension after contrast', 'creatinine rise after contrast'],
    keywords: ['adrenaline', 'prednisone', 'iohexol', 'metformin'],
    summary: 'Treat severe reactions as anaphylaxis; weigh kidney risk and keep hydrated.',
    sections: {
      assessment: [
        u('Bronchospasm, stridor, hypotension or collapse during contrast: stop it.'),
        s('Kidney risk factors: diabetes, renal impairment, over 75, anaemia, heart failure, hypotension, large volume (Tools calculator).'),
      ],
      management: [
        u('Treat as anaphylaxis: adrenaline, oxygen, IV fluid, antihistamine.'),
        s('Previous reaction and the test is essential: prednisone 50 mg at 13, 7 and 1 hour before, with an antihistamine.'),
        s('Avoid dehydration; no medicine is proven protective for the kidneys.'),
        s('High risk on metformin: omit for 48 hours after, and monitor creatinine.'),
      ],
      escalation: [u('Cardiopulmonary collapse: resuscitate.')],
      followup: [s('Contrast kidney injury: creatinine up 25% or 50% from before contrast (definitions vary), or by more than 25 micromol/L.')],
    },
  }),
];
