// DRAFT Musculoskeletal chapter (STG chapter 13). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Rheumatology', chapter: 'Musculoskeletal conditions', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const MSK_TOPICS = [
  topic('septic-arthritis', 'Septic arthritis and osteomyelitis', {
    abbreviations: [], aliases: ['hot joint', 'bone infection'],
    symptoms: ['hot swollen joint', 'bone pain with fever'],
    keywords: ['cefazolin', 'flucloxacillin', 'clindamycin', 'ceftriaxone'],
    summary: 'Culture first, then cefazolin 2 g 8-hourly; get the joint drained.',
    sections: {
      assessment: [u('Blood, joint or bone cultures before antibiotics; baseline X-ray. Gout and haemarthrosis can mimic.'), s('Urethritis or PID: consider gonococcus.')],
      management: [
        u('Cefazolin 2 g IV 8-hourly; after 2 weeks with good response flucloxacillin 1 g orally 6-hourly, 4 weeks in total. Severe penicillin allergy: clindamycin 600 mg IV 8-hourly, then 450 mg orally 8-hourly to complete 4 weeks.'),
        u('Gonococcal: ceftriaxone 1 g IV daily 1 week plus azithromycin 1 g once. Severe penicillin allergy: refer.'),
        s('Rest, immobilise, ibuprofen or paracetamol.'),
      ],
      escalation: [u('Refer early for surgical drainage; persisting fever: look for a subperiosteal abscess.')],
      followup: [s('Refer chronic osteomyelitis or pathological fracture.')],
    },
  }),
  topic('gout', 'Gout', {
    abbreviations: ['ULT'], aliases: ['podagra', 'high urate'],
    symptoms: ['painful red big toe', 'acute single joint'],
    keywords: ['ibuprofen', 'prednisone', 'allopurinol', 'colchicine'],
    summary: 'Treat attacks early; allopurinol after the attack settles, with prophylaxis.',
    sections: {
      assessment: [u('Exclude septic arthritis; aspirate if unsure. Urate may be normal in an attack.')],
      management: [
        u('Acute: ibuprofen 400 mg 8-hourly (add PPI if high risk); if NSAID contraindicated prednisone 40 mg daily 5 days.'),
        s('Allopurinol if over 2 attacks a year, tophi, stones or nephropathy: 100 mg daily once the attack settles (about 2 weeks), raise by 100 mg monthly to urate below 0.35 mmol/L; split doses over 300 mg; maximum 900 mg a day.'),
        s('Elderly or eGFR 30–60: start 50 mg; eGFR below 10: specialist.'),
        u('Stop allopurinol at once for rash or fever. Renal impairment raises the risk of hypersensitivity.'),
        s('Prophylaxis when starting allopurinol, for 6 months: colchicine 0.5 mg 12-hourly (eGFR below 50: consult a specialist) or ibuprofen 400 mg 8-hourly with meals (monitor kidney function).'),
        s('Do not stop urate-lowering therapy during an attack.'),
      ],
      escalation: [s('Refer if not responding, secondary gout or persisting tophi.')],
      followup: [s('Fluids, avoid alcohol; review diuretics, aspirin, pyrazinamide, ethambutol.')],
    },
  }),
  topic('rheumatoid-arthritis', 'Rheumatoid arthritis', {
    abbreviations: ['RA', 'DMARD'], aliases: ['inflammatory arthritis'],
    symptoms: ['symmetrical joint swelling', 'morning stiffness'],
    keywords: ['methotrexate', 'folic acid', 'chloroquine', 'sulfasalazine', 'prednisone'],
    summary: 'Refer all; early methotrexate; steroids only as a bridge.',
    sections: {
      assessment: [
        u('Urgent: tendon rupture, scleritis, unstable cervical spine, vasculitis, hoarseness with stridor.'),
        s('Baseline FBC, creatinine, ALT, ESR or CRP; X-rays of hands and forefeet.'),
      ],
      management: [
        s('Methotrexate 7.5 mg once a week (maximum 25 mg), folic acid 5 mg weekly 24 hours later; FBC and ALT 12-weekly.'),
        s('Chloroquine 150 mg base 5 days a week (eye checks); sulfasalazine 500 mg 12-hourly with meals, rising over a month to 1 g 12-hourly (FBC and ALT monthly for 3 months, then 3–6-monthly). Add another after 3 months if poor response.'),
        s('Bridge or flare: prednisone 40 mg daily 2 weeks, taper to 7.5 mg, stop by 3–6 months.'),
        s('Pain: paracetamol, ibuprofen 400 mg 8-hourly with meals (PPI if high risk; lower dose in the elderly; relatively contraindicated if eGFR below 60).'),
        s('Adjunct: amitriptyline 10–25 mg at night (elderly: start 10 mg), maximum 75 mg; caution in angle-closure glaucoma, prostatic enlargement and the elderly.'),
        s('No NSAID in pregnancy or breastfeeding.'),
      ],
      escalation: [u('Specialist for diagnosis and uncontrolled disease.')],
      followup: [s('Swollen and tender joint count with ESR or CRP.')],
    },
  }),
  topic('osteoarthritis-spondylo', 'Osteoarthritis and spondyloarthritis', {
    routine: true, extra: ['spondylo', 'reactive'],
    abbreviations: ['OA'], aliases: ['ankylosing spondylitis', 'reactive arthritis', 'wear and tear'],
    symptoms: ['joint pain on effort', 'back stiffness'],
    keywords: ['paracetamol', 'ibuprofen', 'lansoprazole', 'amitriptyline'],
    summary: 'Weight, exercise, paracetamol; NSAID with care.',
    sections: {
      assessment: [s('Osteoarthritis: pain on effort, stiffness under 30 minutes.'), s('Spondyloarthritis: spine, asymmetrical leg joints, enthesitis, uveitis.', 'spondylo')],
      management: [
        s('Weight loss, exercise, walking stick, physiotherapy.'),
        s('Paracetamol; add ibuprofen 400 mg 8-hourly, with lansoprazole 30 mg if over 65, ulcer history, warfarin, aspirin or steroids.'),
        s('No NSAID in pregnancy or breastfeeding.'),
        s('Adjunct: amitriptyline 10–25 mg at night (maximum 75 mg).'),
        s('Reactive arthritis with urethritis: ceftriaxone 250 mg IM and azithromycin 1 g once.', 'reactive'),
      ],
      escalation: [s('Refer for joint replacement or nerve compression.'), s('Uveitis: ophthalmology.', 'spondylo')],
      followup: [s('Aspirin users: take aspirin 30 minutes before the morning NSAID.')],
    },
  }),
  topic('lupus', 'Systemic lupus erythematosus', {
    abbreviations: ['SLE', 'APS'], aliases: ['lupus nephritis', 'antiphospholipid syndrome', 'Raynaud'],
    symptoms: ['rash', 'joint pain', 'proteinuria'],
    keywords: ['chloroquine', 'prednisone', 'azathioprine', 'cyclophosphamide', 'amlodipine', 'aspirin', 'warfarin'],
    summary: 'Specialist care; steroids for organ or life-threatening disease.',
    sections: {
      assessment: [u('Look for organ threat: kidney (urine blood and protein), brain, low platelets.')],
      management: [
        u('Life or organ threatening: prednisone 2 mg/kg daily initially, then taper (specialist).'),
        s('Mild: paracetamol or ibuprofen (add lansoprazole 30 mg daily if over 65, peptic ulcer, or on warfarin, aspirin or steroids); chloroquine 150 mg base 5 days a week with eye checks.'),
        s('Specialist add-on (especially kidney or brain disease): azathioprine 1 mg/kg daily up to 3 mg/kg, or cyclophosphamide 100 mg daily up to 200 mg (or 1–3 mg/kg daily); regular FBC.'),
        s('Raynaud: amlodipine 5 mg. Antiphospholipid: aspirin 150 mg; previous thrombosis: lifelong warfarin, INR 3–4.'),
      ],
      escalation: [u('Refer flare, nephritis, neurological or persisting blood abnormalities.')],
      followup: [s('No smoking, sun protection, pregnancy planning (contraception: progestogen-only, low-dose oestrogen or non-hormonal); bone protection if steroids over 3 months.')],
    },
  }),
];
