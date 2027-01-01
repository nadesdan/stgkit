// DRAFT Eye chapter (STG chapter 18). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Eye', chapter: 'Eye disorders', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const EYE_TOPICS = [
  topic('acute-glaucoma', 'Acute angle-closure and open-angle glaucoma', {
    extra: ['open'],
    abbreviations: ['IOP'], aliases: ['raised eye pressure', 'open-angle glaucoma'],
    symptoms: ['painful red eye', 'haloes', 'vision loss', 'vomiting with headache'],
    keywords: ['acetazolamide', 'timolol', 'mannitol', 'latanoprost'],
    summary: 'Lower pressure at once, then refer immediately.',
    sections: {
      assessment: [u('Severe pain, hazy cornea, fixed semi-dilated pupil, hard eye.')],
      management: [
        u('Acetazolamide 500 mg now, then 250 mg 6-hourly, plus timolol 0.25–0.5% 12-hourly; treat pain and nausea.'),
        u('Failing that (short term): mannitol 20% 1.5–2 g/kg IV over 30–60 minutes, or oral glycerol 50% solution 1 g/kg as a single dose.'),
        s('Open-angle: timolol or betaxolol drops; latanoprost if beta-blocker contraindicated or insufficient; then brimonidine; pilocarpine only with a specialist if no response.', 'open'),
      ],
      escalation: [u('Refer immediately to ophthalmology.')],
      followup: [s('All glaucoma is managed through an eye unit.', 'open')],
    },
  }),
  topic('keratitis-endophthalmitis', 'Corneal ulcer and endophthalmitis', {
    extra: ['hsv', 'ulcer', 'gono'],
    abbreviations: [], aliases: ['keratitis', 'dendritic ulcer', 'gonococcal conjunctivitis'],
    symptoms: ['painful red eye', 'pus in eye', 'blurred vision'],
    keywords: ['ceftriaxone', 'ceftazidime', 'vancomycin', 'ciprofloxacin', 'natamycin', 'aciclovir'],
    summary: 'Sight-threatening: same-day ophthalmology.',
    sections: {
      assessment: [u('After eye surgery, penetrating injury or bacteraemia with pain and vision loss: endophthalmitis; blood or eye cultures.')],
      management: [
        u('Endophthalmitis: refer at once. Specialist: intravitreal ceftazidime 2.25 mg and vancomycin 1 mg in separate syringes (plus ceftriaxone 2 g IV daily for 7 days if blood-borne).'),
        u('Penetrating injury prophylaxis or soft tissue spread: ciprofloxacin 750 mg 12-hourly 7 days.'),
        u('Bacterial ulcer: ciprofloxacin 0.3% drops hourly for 3 days, then 3–4-hourly; fungal: natamycin 5% (specialist).', 'ulcer'),
        s('Herpes simplex: aciclovir 400 mg five times daily 10–14 days. No steroid drops on a dendritic ulcer.', 'hsv'),
        u('Hyperacute purulent conjunctivitis: ceftriaxone 250 mg IM and azithromycin 1 g.', 'gono'),
      ],
      escalation: [u('All with an ophthalmologist.')],
      followup: [s('Stop contact lenses.', 'ulcer')],
    },
  }),
  topic('zoster-ophthalmicus', 'Herpes zoster ophthalmicus', {
    abbreviations: ['HZO'], aliases: ['shingles of the eye'],
    symptoms: ['vesicles on forehead', 'nose tip vesicles'],
    keywords: ['aciclovir', 'amitriptyline'],
    summary: 'Aciclovir early; refer if the eye is threatened.',
    sections: {
      assessment: [u('Vesicle on nose tip, red eye, reduced vision, corneal staining or nerve palsy: eye involvement.'), s('Offer HIV test.')],
      management: [
        u('Aciclovir 800 mg five times a day 7–10 days, within 3 days (with HIV: whenever lesions are active).'),
        u('Cannot swallow, severely immunocompromised or complicated: IV 10 mg/kg 8-hourly 7–14 days (adjust for kidneys).'),
      ],
      escalation: [u('Refer for any eye or nerve involvement.')],
      followup: [s('Start amitriptyline early for post-herpetic pain.')],
    },
  }),
  topic('uveitis-cmv-retinitis', 'Uveitis and CMV retinitis', {
    extra: ['posterior', 'cmv', 'infectious'],
    abbreviations: ['CMV', 'VDRL', 'PCR'], aliases: ['iritis', 'cytomegalovirus eye', 'infectious uveitis'],
    symptoms: ['photophobia', 'floaters', 'visual loss in HIV'],
    keywords: ['atropine', 'dexamethasone', 'prednisone', 'valganciclovir', 'methotrexate'],
    summary: 'Exclude infection; refer all.',
    sections: {
      assessment: [u('CD4 under 100 with floaters or visual loss: CMV retinitis (loss is permanent).', 'cmv'), s('Investigate for infection, guided by the history and signs: chest X-ray for TB, VDRL for syphilis, and PCR for toxoplasma, HSV or HZV, and bartonella (cat-scratch).', 'infectious')],
      management: [
        s('Infectious uveitis: treat the eye as for the systemic infection. Once the infection is treated, residual inflammation can be treated with adjuvant anti-inflammatory therapy.', 'infectious'),
        u('Limited CMV retinitis: valganciclovir 900 mg 12-hourly 3 weeks, then daily until CD4 above 100 (at least 3 months); FBC weekly during induction, then monthly; avoid zidovudine; start ART at 2 weeks.', 'cmv'),
        s('Anterior uveitis: atropine 1% 12-hourly and dexamethasone 0.1% 4–6-hourly drops.'),
        s('Posterior or panuveitis (non-infective): atropine 1% drops 12-hourly plus prednisone 1 mg/kg daily (maximum 80 mg). Flare: 1 week, then taper over 3–6 weeks. Chronic: no longer than 1 month, then taper every 1–2 weeks. Specialist methotrexate with folic acid.', 'posterior'),
      ],
      escalation: [u('All to ophthalmology.'), s('Extensive or widespread CMV infection: infectious disease specialist.', 'cmv')],
      followup: [s('Monitor steroid harms.', 'posterior')],
    },
  }),
  topic('conjunctivitis-dry-eye', 'Conjunctivitis and dry eye', {
    routine: true, extra: ['bacterial', 'dry'],
    abbreviations: [], aliases: ['pink eye', 'red eye'],
    symptoms: ['gritty eyes', 'sticky eyes'],
    keywords: ['chloramphenicol', 'oxymetazoline', 'hypromellose'],
    summary: 'Viral is self-limiting; bacterial gets ointment.',
    sections: {
      assessment: [s('Normal cornea, pupil and acuity in simple conjunctivitis; otherwise think again.')],
      management: [
        s('Viral: saline washes; oxymetazoline 0.025% 6-hourly at most 7 days.'),
        s('Bacterial: irrigate; chloramphenicol 1% ointment 6-hourly 7 days (second line ciprofloxacin drops).', 'bacterial'),
        s('Dry eye: warm compresses; hypromellose drops 6-hourly.', 'dry'),
      ],
      escalation: [s('Refer if no response.', 'bacterial')],
      followup: [s('Hand washing; separate towels; no contact lenses.')],
    },
  }),
];
