// DRAFT Sexually transmitted infections chapter (STG chapter 26). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Infectious disease', chapter: 'Sexually transmitted infections', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const STI_TOPICS = [
  topic('persistent-discharge', 'Persistent urethral or vaginal discharge', {
    routine: true, extra: ['vaginal'],
    abbreviations: ['MUS', 'VDS'], aliases: ['resistant gonorrhoea', 'urethritis', 'cervicitis'],
    symptoms: ['discharge after treatment'],
    keywords: ['ceftriaxone', 'azithromycin', 'gentamicin', 'metronidazole'],
    summary: 'Culture for resistant gonorrhoea, then ceftriaxone 1 g and azithromycin 2 g.',
    sections: {
      assessment: [
        s('Persisting 7 days after first-line therapy: swab in Amies medium for gonococcal culture and a second swab for PCR (NICD) before treating. Write your contact details on the form.'),
        s('Vaginal discharge: speculum, endocervical swabs and a vaginal swab for bacterial vaginosis and Candida.', 'vaginal'),
      ],
      management: [
        s('Ceftriaxone 1 g IM and azithromycin 2 g once (severe penicillin allergy: gentamicin 6 mg/kg IM instead of ceftriaxone).'),
        s('Cervicitis: add metronidazole 2 g if not yet given.', 'vaginal'),
      ],
      escalation: [s('Treat according to results.')],
      followup: [s('Return in 2 weeks; partner management.')],
    },
  }),
  topic('persistent-ulcer-bubo', 'Persistent genital ulcer or bubo', {
    routine: true, extra: ['bubo'],
    abbreviations: ['GUS', 'LGV'], aliases: ['genital herpes', 'chancroid', 'lymphogranuloma', 'syphilis ulcer'],
    symptoms: ['genital ulcer', 'groin swelling'],
    keywords: ['benzathine benzylpenicillin', 'aciclovir', 'doxycycline'],
    summary: 'Swab for PCR and microscopy, check syphilis serology; doxycycline 21 days for bubo.',
    sections: {
      assessment: [
        s('Ulcer base swab and smear to NICD; syphilis serology.'),
        s('Bubo without ulcer: aspirate pus for PCR and culture.', 'bubo'),
      ],
      management: [
        s('Syphilis on PCR after doxycycline at primary care: benzathine penicillin 2.4 MU once.'),
        s('Herpes 4 or more recurrences a year: aciclovir 400 mg 12-hourly, review yearly.'),
        s('Bubo: doxycycline 100 mg 12-hourly 21 days (confirmed LGV may need longer than 21 days); aspirate fluctuant nodes (review every 72 hours); follow up until complete resolution.', 'bubo'),
      ],
      escalation: [s('Persisting ulcer with inconclusive tests: biopsy to exclude cancer.')],
      followup: [s('Return in 2 weeks.')],
    },
  }),
];
