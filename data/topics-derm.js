// DRAFT Dermatology chapter (STG chapter 4). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Dermatology', chapter: 'Dermatology', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const DERM_TOPICS = [
  topic('sjs-ten', 'Stevens-Johnson syndrome and TEN', {
    abbreviations: ['SJS', 'TEN'], aliases: ['toxic epidermal necrolysis', 'drug rash with blisters', 'erythema multiforme'],
    symptoms: ['skin peeling', 'blisters', 'mouth erosions'],
    keywords: ['nevirapine', 'sulfonamides', 'allopurinol', 'carbamazepine', 'lamotrigine'],
    summary: 'Stop the drug, high care, supportive nursing. No steroids, no routine antibiotics.',
    sections: {
      assessment: [
        u('Dusky rash, flaccid blisters, mucosal erosions. SJS under 10% of surface; TEN over 30%.'),
        s('Common causes: sulfonamides, nevirapine, antiepileptics, allopurinol. Erythema multiforme (target lesions, well patient) is usually infective.'),
      ],
      management: [
        u('Stop all potentially responsible medicines, including self and traditional medication; admit to high care or ICU.'),
        u('Fluids (oral preferred), non-adherent dressings, 2-hourly mouth and eye care, genital sitz baths 6-hourly.'),
        u('No silver sulfadiazine if a sulfonamide may be the cause.'),
        s('No systemic corticosteroids. Antibiotics only for proven or suspected infection.'),
        s('Analgesia at least 30 minutes before dressings.'),
      ],
      escalation: [u('Eye involvement: specialist immediately.'), s('Specialist before restarting any medicine.')],
      followup: [s('Allergy bracelet or necklace on discharge.')],
    },
  }),
  topic('skin-abscess-impetigo', 'Abscess, boils and impetigo', {
    extra: ['impetigo'],
    abbreviations: [], aliases: ['furuncle', 'boil', 'incision and drainage'],
    symptoms: ['painful swelling', 'honey crusts'],
    keywords: ['flucloxacillin', 'cefazolin', 'clindamycin', 'azithromycin'],
    summary: 'Drain large collections; antibiotics only with spread, fever or facial site.',
    sections: {
      assessment: [u('Recurrent boils: check glucose and HIV.'), s('Necrosis or pain out of proportion: think necrotising fasciitis (see cellulitis).')],
      management: [
        u('Large fluctuant abscess: incision and drainage (needle aspiration is not enough). Surgeon for perirectal, anterior or lateral neck, central face, or near nerves or vessels.'),
        s('Facial, tender nodes, fever or wide cellulitis: cefazolin 1 g IV 8-hourly, then when improving flucloxacillin 500 mg oral 6-hourly, 5–10 days in all. Severe penicillin allergy: clindamycin 600 mg IV 8-hourly, then when improving 450 mg oral 8-hourly.'),
        s('Small boils: warm compresses.'),
        s('Impetigo: soak off crusts; flucloxacillin 500 mg 6-hourly 5 days (allergy: azithromycin 500 mg 3 days).', 'impetigo'),
      ],
      escalation: [s('Immunocompromised or diabetic: watch for complications.')],
      followup: [s('Hygiene; watch for glomerulonephritis after impetigo.', 'impetigo')],
    },
  }),
  topic('eczema', 'Atopic eczema', {
    abbreviations: ['BSA'], aliases: ['dermatitis', 'eczema herpeticum'],
    symptoms: ['itchy weeping rash'],
    keywords: ['hydrocortisone', 'betamethasone', 'emulsifying ointment', 'aciclovir', 'chlorphenamine'],
    summary: 'Moisturise, topical steroid by severity; eczema herpeticum needs aciclovir at once.',
    sections: {
      assessment: [
        u('Eczema herpeticum: start aciclovir 400 mg 8-hourly 7 days at once (IV 5 mg/kg 8-hourly if unable to swallow).'),
        s('Mild under 5% of surface (patient’s hand = 1%); moderate 5–30%; severe over 30%. Acute changes or impact on life raise the grade.'),
      ],
      management: [
        s('Wash with aqueous cream; emulsifying ointment daily; avoid irritants.'),
        s('Mild: hydrocortisone 1% 12-hourly.'),
        s('Moderate or severe: betamethasone 0.1% daily for 7 days (sparingly on face, neck and flexures), then weakest steroid that holds remission, twice weekly.'),
        s('Infected: flucloxacillin 500 mg 6-hourly 5 days (allergy: clindamycin 450 mg 8-hourly). Itch: chlorphenamine 4 mg at night.'),
      ],
      escalation: [s('Refer severe or unresponsive; prednisone 0.5 mg/kg up to 2 weeks only on specialist initiation.')],
      followup: [s('Continue moisturiser when controlled.')],
    },
  }),
  topic('leg-ulcers', 'Complicated leg ulcers', {
    routine: true,
    abbreviations: [], aliases: ['venous ulcer', 'chronic wound'],
    symptoms: ['non-healing ulcer'],
    keywords: ['compression', 'amoxicillin/clavulanic acid', 'povidone-iodine'],
    summary: 'Treat the cause; compression only if arteries are normal; antibiotics only with cellulitis.',
    sections: {
      assessment: [s('Venous, arterial, neuropathic or other cause. Confirm arterial supply before compression.')],
      management: [
        s('Venous: elevate and compress. Arterial insufficiency: no compression over bony points or toes.'),
        s('Clean with saline, moist dressings; exudative infected wounds: povidone-iodine 5% daily.'),
        s('Surrounding cellulitis: amoxicillin/clavulanate 875/125 mg 12-hourly 7 days.'),
        s('Avoid topical irritants (neomycin, lanolin, antihistamine creams).'),
      ],
      escalation: [s('Surgery for slough, arterial disease, varicose veins or grafting.')],
      followup: [s('Foot care and walking; prevent recurrence.')],
    },
  }),
  topic('urticaria-psoriasis', 'Urticaria and psoriasis', {
    routine: true, extra: ['papular', 'psoriasis'],
    abbreviations: [], aliases: ['hives', 'insect bite reaction', 'plaque psoriasis'],
    symptoms: ['wheals', 'scaly plaques', 'itch'],
    keywords: ['cetirizine', 'betamethasone', 'coal tar'],
    summary: 'Antihistamine for urticaria; topical tar and steroid for psoriasis; avoid systemic steroids.',
    sections: {
      assessment: [s('A single wheal lasting over 48 hours: refer to exclude vasculitis.'), s('Anaphylaxis or airway swelling: see anaphylaxis.')],
      management: [
        s('Chronic urticaria: cetirizine 10 mg daily until quiet; avoid opioids, NSAIDs, alcohol and oral steroids.'),
        s('Papular urticaria: betamethasone 0.1% daily 5 days; control insects; exclude scabies.', 'papular'),
        s('Psoriasis plaques: coal tar 5% at night (not on face, flexures or genitalia); flares betamethasone 0.1% 12-hourly, step down to hydrocortisone 1%, then stop.', 'psoriasis'),
        s('Scalp: coal tar shampoo; flares betamethasone lotion daily.', 'psoriasis'),
      ],
      escalation: [s('Refer severe or joint disease, or poor response.', 'psoriasis')],
      followup: [s('Adherence is the main barrier.', 'psoriasis')],
    },
  }),
  topic('fungal-warts-acne', 'Fungal skin infection, warts and acne', {
    routine: true, extra: ['warts', 'acne'],
    abbreviations: [], aliases: ['ringworm', 'tinea', 'onychomycosis', 'genital warts'],
    symptoms: ['ring rash', 'warts', 'pimples'],
    keywords: ['clotrimazole', 'selenium sulfide', 'fluconazole', 'podophyllotoxin', 'cyproterone'],
    summary: 'Topical antifungal; oral for nails or extensive disease; screen STIs with genital warts.',
    sections: {
      assessment: [s('Anogenital warts: HIV and STI screen, cervical smear.', 'warts')],
      management: [
        s('Skin: clotrimazole 1% 8-hourly to 2 weeks after clearing.'),
        s('Pityriasis versicolor: selenium sulfide 2.5% weekly overnight, 3 weeks.'),
        s('Immunocompromised and extensive: fluconazole 200 mg weekly 6 weeks; nails 6 months.'),
        s('Anogenital warts: podophyllotoxin 0.5% 12-hourly for 3 days, up to 4 weekly courses. Not in pregnancy.', 'warts'),
        s('Inflammatory acne needing contraception: cyproterone 2 mg with ethinylestradiol 35 mcg daily (not if personal or family history of breast cancer or venous thrombosis).', 'acne'),
      ],
      escalation: [s('Discuss severe acne with dermatology.', 'acne'), s('Refer systemic or unresponsive fungal infection.')],
      followup: [s('Prevent re-exposure.')],
    },
  }),
];
