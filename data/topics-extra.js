// DRAFT Sections left over after the chapter pass (STG 7.1.5, 8.3, 8.13, 8.14, 9.4.1, 23.3). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, specialty, chapter, rest) => ({ id, title, specialty, chapter, sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const EXTRA_TOPICS = [
  topic('icu-shock', 'Shock and vasoactive support in ICU', 'Critical care', 'Adult critical care', {
    abbreviations: ['MAP'], aliases: ['inotropes', 'vasopressor', 'adrenaline infusion'],
    symptoms: ['hypotension not responding to fluid'],
    keywords: ['adrenaline', 'dobutamine', 'balanced salt solution'],
    summary: 'Balanced fluid, then adrenaline infusion to MAP above 65 within 30 minutes.',
    sections: {
      assessment: [u('Continuous ECG and saturation, arterial pressure (invasive if possible), central venous pressure, urine output. Find the type of shock.')],
      management: [
        u('Balanced salt solution, guided by fluid responsiveness. No colloids in sepsis or kidney injury.'),
        u('Not fluid responsive: adrenaline 0.01–1 mcg/kg/min, target MAP above 65 within 30 minutes.'),
        u('Cardiogenic: dobutamine 5–20 mcg/kg/min.'),
      ],
      escalation: [u('Treat the cause; see the specific shock topics.')],
      followup: [s('Monitor ECG, saturation, blood pressure, central venous pressure and urine output.')],
    },
  }),
  topic('kidney-replacement-selection', 'Selection for long-term dialysis and transplant', 'Renal', 'Nephrological/urological disorders', {
    routine: true,
    abbreviations: ['KRT', 'ESKD'], aliases: ['chronic dialysis criteria', 'transplant eligibility'],
    symptoms: ['end-stage kidney disease'],
    keywords: ['dialysis', 'transplant'],
    summary: 'A multidisciplinary team decides, using standard criteria.',
    sections: {
      assessment: [s('Best candidate: uncomplicated stage 5 disease and suitable for transplant.')],
      management: [s('Units apply their own criteria (illnesses, age, BMI, psychosocial factors): get them from the referral centre.')],
      escalation: [s('Refer to the renal unit; follow the national dialysis guideline.')],
      followup: [s('Emergency dialysis indications are in the acute kidney injury topics.')],
    },
  }),
  topic('androgen-bone', 'Androgen deficiency, osteomalacia and Paget disease', 'Endocrine', 'Endocrine system', {
    routine: true, extra: ['osteomalacia', 'paget'],
    abbreviations: [], aliases: ['low testosterone', 'rickets', 'Paget'],
    symptoms: ['low libido', 'bone pain', 'high alkaline phosphatase'],
    keywords: ['testosterone', 'ibuprofen'],
    summary: 'Confirm and refer.',
    sections: {
      assessment: [
        s('Testosterone: morning (08:00–09:00) total level with LH, FSH and prolactin; repeat if borderline low; do not test during serious illness.'),
        s('Paget: isolated high alkaline phosphatase and typical X-ray.', 'paget'),
      ],
      management: [s('Paget: ibuprofen for arthritic pain; avoid high calcium diet when immobile.', 'paget')],
      escalation: [s('Refer all osteomalacia or rickets.', 'osteomalacia'), s('Refer all Paget disease.', 'paget')],
      followup: [s('Paget bone pain is often worse at night; tell it apart from arthritic pain in joints near deformed bone (e.g. hip, knee) and from fracture or osteosarcoma pain.', 'paget')],
    },
  }),
  topic('mers', 'MERS coronavirus', 'Infectious disease', 'Infections', {
    abbreviations: ['MERS'], aliases: ['Middle East respiratory syndrome'],
    symptoms: ['fever and cough after travel'],
    keywords: ['isolation'],
    summary: 'Isolate, notify, discuss with NICD.',
    sections: {
      assessment: [u('Fever, cough, breathlessness; may progress to ARDS and kidney failure. Notifiable.')],
      management: [
        u('Isolate at all times; hand hygiene; safe disposal.'),
        u('Standard plus droplet precautions; airborne precautions for aerosol-generating procedures.'),
        s('Disinfect with chloroxylenol, benzalkonium chloride or cetrimide; chlorhexidine is ineffective.'),
        s('Treatment is supportive; no antivirals or vaccines.'),
      ],
      escalation: [u('Discuss all suspected cases and contacts with the virologist or infectious disease specialist or NICD before any transfer.')],
      followup: [s('Record and follow up contacts; check current national guidance.')],
    },
  }),
];
