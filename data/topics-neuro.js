// DRAFT Neurology chapter (STG chapter 14). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Neurology', chapter: 'Neurological disorders', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const NEURO_TOPICS = [
  topic('tia', 'Transient ischaemic attack', {
    abbreviations: ['TIA', 'ABCD2', 'INR'], aliases: ['mini stroke', 'ABCD2 score'],
    symptoms: ['transient weakness', 'transient speech disturbance', 'transient visual loss'],
    keywords: ['aspirin', 'warfarin', 'simvastatin'],
    summary: 'ABCD2 of 4 or more is high risk: investigate and treat urgently. Stroke risk is highest in the first week.',
    sections: {
      assessment: [
        u('ABCD2: age 60 or more 1; BP 140/90 or more 1; unilateral weakness 2, or speech disturbance without weakness 1; diabetes 1; duration 10–59 minutes 1, 1 hour or more 2.'),
        u('Score 4 or more: urgent investigation and management (stroke risk within a week at least 4%). The Tools calculator adds it up.'),
        s('Consider hypoglycaemia, seizure and migraine.'),
      ],
      management: [
        u('Cardioembolic: warfarin 5 mg daily, INR after 48 hours then every 1–2 days until 2–3.'),
        u('Others: aspirin 150 mg daily.'),
        s('Simvastatin 40 mg at night (10–20 mg on amlodipine; atorvastatin 10 mg on a protease inhibitor). Muscle pain: reduce to 10 mg.'),
        s('Manage blood pressure.'),
      ],
      escalation: [s('Investigate for the source as for ischaemic stroke.')],
      followup: [s('Long-term secondary prevention.')],
    },
  }),
  topic('subarachnoid-haemorrhage', 'Subarachnoid haemorrhage', {
    abbreviations: ['SAH', 'CSF', 'LP'], aliases: ['thunderclap headache', 'aneurysm bleed'],
    symptoms: ['sudden severe headache', 'neck stiffness', 'collapse'],
    keywords: ['nimodipine', 'paracetamol', 'morphine'],
    summary: 'Imaging (or xanthochromia), no NSAIDs or aspirin, nimodipine with neurosurgical advice, transfer.',
    sections: {
      assessment: [u('Sudden severe headache: confirm with brain imaging; if not available, CSF xanthochromia.')],
      management: [
        u('Normal hydration and electrolytes; control blood pressure.'),
        u('Aneurysmal bleed awaiting transfer, in consultation with neurosurgery: nimodipine 60 mg 4-hourly for 21 days.'),
        u('Paracetamol if conscious level is normal; then morphine IV up to 10 mg total. No NSAIDs.'),
      ],
      escalation: [u('Refer all with little impairment of consciousness for angiography and neurosurgery.')],
      followup: [s('Those not suitable at first can be referred later if they improve.')],
    },
  }),
  topic('dementia-wernicke', 'Dementia, Wernicke and thiamine', {
    extra: ['dementia'],
    abbreviations: ['B12'], aliases: ['Wernicke encephalopathy', 'thiamine', 'memory loss', 'pellagra'],
    symptoms: ['confusion', 'memory loss', 'ataxia', 'eye signs'],
    keywords: ['thiamine', 'nicotinamide', 'haloperidol'],
    summary: 'Wernicke: thiamine 500 mg IM now, before glucose if possible. Dementia: look for reversible causes.',
    sections: {
      assessment: [
        s('Reversible causes: hypothyroidism, B12, pellagra, thiamine, alcohol, medicines, syphilis, HIV, subdural haematoma, normal pressure hydrocephalus, depression.', 'dementia'),
        s('Sudden worsening: dehydration, electrolytes, infection, medicine toxicity.', 'dementia'),
      ],
      management: [
        u('Wernicke: thiamine 500 mg IM at once and daily for 3–5 days, then 100 mg oral 8-hourly.'),
        u('Give thiamine before IV glucose if possible, but never delay dextrose in hypoglycaemia.'),
        s('At risk (alcohol, malnutrition): thiamine 200 mg IM daily or 100 mg oral 8-hourly for 14 days.'),
        s('Pellagra: nicotinamide 100 mg 8-hourly.'),
        s('Severe restlessness in dementia: haloperidol oral 0.75–1.5 mg 8-hourly (higher dose at night if needed), lowest dose, shortest time; stop if no improvement; reassess at least every 6 weeks; warn of higher mortality.', 'dementia'),
      ],
      escalation: [s('Early multidisciplinary and palliative planning.', 'dementia')],
      followup: [s('Family counselling; home care preferred where feasible.', 'dementia')],
    },
  }),
  topic('epilepsy', 'Epilepsy: long-term treatment', {
    routine: true, extra: ['definition'],
    abbreviations: ['ASM', 'ART', 'DTG'], aliases: ['antiseizure medicine', 'anticonvulsants', 'lamotrigine titration', 'valproate pregnancy'],
    symptoms: ['recurrent seizures'],
    keywords: ['lamotrigine', 'levetiracetam', 'carbamazepine', 'valproate', 'phenytoin'],
    summary: 'Lamotrigine first for most; levetiracetam if high risk. No valproate in women who could become pregnant.',
    sections: {
      assessment: [
        s('Epilepsy: 2 unprovoked seizures over 24 hours apart, 1 with 60% or more 10-year recurrence risk, or an epilepsy syndrome.', 'definition'),
        s('CT for new focal or new epilepsy (essential if immunocompromised); EEG not for at least a week after a convulsion; ECG if atypical.', 'definition'),
      ],
      management: [
        u('Valproate is contraindicated in pregnancy and women who could become pregnant (11% birth defects, up to 40% developmental harm).'),
        u('Pregnant on any ASM: do not stop it abruptly. Pregnant on valproate: switch to levetiracetam as early as possible, unless seizures are refractory to other ASMs.'),
        s('If valproate is the only option in a woman: review regularly, counsel on pregnancy risk, annual signed risk form, folic acid 5 mg daily.'),
        s('Lamotrigine monotherapy: 25 mg daily weeks 1–2, 50 mg daily weeks 3–4, then 100–200 mg, raising 50–100 mg every 1–2 weeks.'),
        s('Lamotrigine with valproate: 25 mg alternate days weeks 1–2, 25 mg daily weeks 3–4, then 100–200 mg, raising 25–50 mg every 1–2 weeks.'),
        s('Lamotrigine with enzyme inducers (phenytoin, carbamazepine, phenobarbital): 50 mg daily weeks 1–2, 100 mg in two doses weeks 3–4, then 200–400 mg in two doses, raising 100 mg every 1–2 weeks.'),
        u('Lamotrigine can cause Stevens-Johnson syndrome. Restart titration if stopped for over a week.'),
        s('Levetiracetam (high-risk patients): 250 mg 12-hourly to 500 mg, maximum 1500 mg 12-hourly.'),
        s('Myoclonic and absence in males or women who cannot conceive: valproate 200–300 mg 12-hourly (maximum 1200 mg 12-hourly); phenytoin and carbamazepine can worsen these. Myoclonic: confirm the diagnosis and discuss with a specialist.'),
        u('Any valproate use: signed risk acknowledgement form every year, even if not of child-bearing potential.'),
        s('Carbamazepine 100 mg 12-hourly, up weekly, usual maximum 600 mg 12-hourly. Phenytoin only if already well controlled (above 300 mg daily is potentially toxic).'),
        s('On ART: lamotrigine preferred; switch enzyme inducers. If unavoidable, double dolutegravir to 50 mg 12-hourly. Lamotrigine dose may need increasing with lopinavir/ritonavir, atazanavir/ritonavir or in pregnancy.'),
      ],
      escalation: [s('Refer after two failed single medicines, or unexplained neurological signs.')],
      followup: [
        s('Seizure diary; no driving, swimming, heights or machinery until seizure-free for a year.'),
        s('Poor control: check adherence, alcohol, interactions and diagnosis before changing therapy.'),
      ],
    },
  }),
  topic('headache', 'Headache syndromes', {
    routine: true, extra: ['cluster', 'tension', 'overuse'],
    abbreviations: [], aliases: ['migraine', 'cluster headache', 'tension headache', 'medication overuse headache'],
    symptoms: ['headache', 'photophobia', 'nausea'],
    keywords: ['paracetamol', 'ibuprofen', 'amitriptyline', 'propranolol', 'verapamil'],
    summary: 'Migraine: analgesic plus antiemetic; prophylaxis if frequent. Cluster: oxygen, prednisone, verapamil.',
    sections: {
      assessment: [u('Atypical pain or focal neurological signs suggest another diagnosis: refer. App advice, not in this section: sudden severe headache, neck stiffness or fever also need investigation.', 'tension')],
      management: [
        s('Migraine, started early: paracetamol 500 mg–1 g 4–6 hourly as needed (maximum 4 g in 24 hours; maximum 15 mg/kg a dose) or ibuprofen 400 mg at once, then 8 hourly with meals if needed; metoclopramide 10 mg 8-hourly for nausea.'),
        s('Migraine prophylaxis (more than 2–3 a month, severe or long): amitriptyline 10–25 mg at night, up-titrated to response (over 75 mg seldom needed).'),
        s('Poor response or contraindication to amitriptyline: propranolol 40 mg 12-hourly, titrated to a maximum of 120–240 mg daily.'),
        s('Cluster: oxygen may abort; prednisone 40 mg daily 5–10 days (no taper); prophylaxis verapamil 40–80 mg 12-hourly. Analgesics do not work.', 'cluster'),
        s('Tension: amitriptyline 10–75 mg at night.', 'tension'),
        s('Overuse (15 days a month for over 3 months): stop analgesics; amitriptyline 10 mg, up to 75 mg.', 'overuse'),
      ],
      escalation: [s('Refer: poor response, atypical pain or focal signs.', 'tension')],
      followup: [s('Identify triggers.')],
    },
  }),
  topic('intracranial-pressure', 'Brain swelling and raised intracranial pressure', {
    extra: ['trauma', 'iih'],
    abbreviations: ['ICP', 'IIH'], aliases: ['cerebral oedema', 'mannitol', 'head injury', 'idiopathic intracranial hypertension', 'pseudotumour'],
    symptoms: ['headache', 'vomiting', 'reduced consciousness', 'papilloedema'],
    keywords: ['dexamethasone', 'mannitol', 'acetazolamide'],
    summary: 'Tumour or inflammation: dexamethasone. Trauma: mannitol as a bridge, never steroids.',
    sections: {
      assessment: [s('Only swelling from tumours and inflammation responds to corticosteroids.')],
      management: [
        u('Tumour or inflammation: dexamethasone 4 mg IV 6-hourly (or betamethasone); stop if no response by 48 hours, taper otherwise.'),
        u('Trauma: head up, airway and ventilation, sedation, analgesia, control fever, pressure and seizures. No hyperventilation.', 'trauma'),
        u('Trauma awaiting surgery: mannitol 15–25%, 0.25–1 g/kg over 30–60 minutes; watch for low volume and low potassium.', 'trauma'),
        u('Do not give corticosteroids for traumatic brain swelling (harmful). Heparin prophylaxis may be contraindicated.', 'trauma'),
        s('Idiopathic (CT normal, opening pressure above 20 cm water): stop causative medicines (doxycycline, corticosteroids, combined oral contraceptives); weight loss, repeat LP. Discuss all cases with a specialist.', 'iih'),
        s('Idiopathic with visual involvement, persistent headache or severe papilloedema: acetazolamide 250 mg 12-hourly, up by 250 mg daily every week (maximum 4 g daily), or furosemide 40 mg daily.', 'iih'),
      ],
      escalation: [u('Neurosurgical opinion for trauma; ophthalmology for visual loss.', 'trauma')],
      followup: [s('Idiopathic: monitor visual fields.', 'iih')],
    },
  }),
  topic('tb-cryptococcal-meningitis', 'TB and cryptococcal meningitis', {
    extra: ['crypto', 'bacterial'],
    abbreviations: ['TBM', 'CSF', 'GCS'], aliases: ['tuberculous meningitis', 'cryptococcal meningitis HIV negative', 'chronic meningitis'],
    symptoms: ['headache', 'fever', 'confusion', 'cranial nerve palsy'],
    keywords: ['dexamethasone', 'prednisone', 'amphotericin B', 'fluconazole'],
    summary: 'TB meningitis: 9 months of treatment, steroids unless an adult with HIV and CD4 200 or less. HIV cryptococcus: see HIV section.',
    sections: {
      assessment: [
        s('TB: usually lymphocytes, protein above 1 g/L, low glucose, negative cryptococcal antigen. Image before LP if raised pressure is suspected. If unsure, repeat LP after 2–3 days on ceftriaxone.'),
        u('Falling consciousness or cranial nerve palsy: urgent imaging (hydrocephalus may need a shunt).', 'bacterial'),
        u('TB meningitis, rapid fall in consciousness: check serum sodium urgently (hyponatraemia) and consider repeat imaging (hydrocephalus, infarction).'),
      ],
      management: [
        u('TB suspected: start treatment without waiting for bacteriological proof.'),
        u('TB: standard treatment for 9 months (2 intensive, 7 continuation).'),
        u('Under 18 (any HIV status), HIV negative, or HIV with CD4 above 200, any grade: dexamethasone IV 0.3–0.4 mg/kg/day for 2 weeks, 0.2 week 3, 0.1 week 4, then 4 mg a day tapering by 1 mg weekly; or prednisone oral 60 mg for 2 weeks then taper over 6 weeks.'),
        s('Adults with HIV and CD4 200 or less: do not use steroids routinely.'),
        u('Cryptococcus, HIV negative: amphotericin B 1 mg/kg IV daily (keep well hydrated; monitor for toxicity) for 4 weeks if no neurological complications and CSF culture negative at 2 weeks, otherwise 6 weeks with a specialist; plus fluconazole 800 mg for 2 weeks, then 400 mg for 2 months.', 'crypto'),
        s('Then fluconazole 200 mg daily for at least a year. Consider therapeutic LP.', 'crypto'),
      ],
      escalation: [u('Refer if not responding, worsening or shunted.', 'bacterial')],
      followup: [s('Watch for relapse.', 'crypto')],
    },
  }),
  topic('encephalitis-neuro-infections', 'Encephalitis, brain abscess and neurosyphilis', {
    extra: ['abscess', 'syphilis', 'head'],
    abbreviations: ['HSV', 'CSF', 'RPR'], aliases: ['herpes simplex encephalitis', 'viral meningoencephalitis', 'brain abscess', 'neurosyphilis', 'penetrating head injury antibiotics'],
    symptoms: ['fever', 'behaviour change', 'seizures', 'focal signs'],
    keywords: ['aciclovir', 'ceftriaxone', 'metronidazole', 'benzylpenicillin'],
    summary: 'Possible herpes encephalitis: aciclovir at once. Abscess: ceftriaxone plus metronidazole and neurosurgery.',
    sections: {
      assessment: [
        u('Fever with behaviour change or seizures: treat as herpes encephalitis until excluded.'),
        s('A negative herpes PCR usually excludes it, except within 72 hours of onset.'),
        s('Neurosyphilis: negative serum TPHA or FTA excludes it; CSF VDRL is specific but often negative.', 'syphilis'),
      ],
      management: [
        u('Aciclovir 10 mg/kg IV 8-hourly for 14 days (21 if immunocompromised), before results.'),
        u('Brain abscess: ceftriaxone 2 g 12-hourly plus metronidazole 500 mg IV (or 400 mg oral) 8-hourly; adjust after drainage.', 'abscess'),
        s('Neurosyphilis: benzylpenicillin 20 MU daily in 4–6 doses for 10 days.', 'syphilis'),
        s('Penetrating brain injury: ceftriaxone 2 g 12-hourly 7 days. Basal skull fracture: no prophylaxis.', 'head'),
      ],
      escalation: [u('Brain abscess: urgent neurosurgery. Discuss all suspected herpes encephalitis.', 'abscess'), u('Encephalitis: refer for imaging if not responding or worsening (falling consciousness, cranial nerve palsies); refer patients with shunts.')],
      followup: [s('Neurosyphilis: 4-fold fall in RPR at 6 months predicts success. Severe penicillin allergy: refer for desensitisation.', 'syphilis')],
    },
  }),
  topic('neurocysticercosis', 'Neurocysticercosis', {
    routine: true,
    abbreviations: [], aliases: ['pork tapeworm brain', 'cysticercosis'],
    symptoms: ['seizures', 'focal deficit', 'cysts on CT'],
    keywords: ['albendazole', 'prednisone'],
    summary: 'Treat live cysts only: albendazole with prednisone for 8 days.',
    sections: {
      assessment: [s('Cysts on imaging; old calcified lesions are inactive and need no treatment.')],
      management: [
        s('Albendazole 12-hourly for 8 days: 400 mg if 60 kg or more; under 60 kg 7.5 mg/kg (maximum 800 mg a day). Not in pregnancy.'),
        s('With prednisone 60 mg daily for 8 days. Antiseizure medicine if needed.'),
      ],
      escalation: [s('Surgery for ventricular blockage, spinal or eye cysts; refer uncontrolled seizures.')],
      followup: [s('Health education.')],
    },
  }),
  topic('movement-disorders', 'Parkinsonism, dystonia, tremor and chorea', {
    extra: ['secondary', 'tremor', 'chorea'],
    abbreviations: [], aliases: ['Parkinson disease', 'acute dystonic reaction', 'oculogyric crisis', 'essential tremor', 'chorea'],
    symptoms: ['tremor', 'rigidity', 'muscle spasm after metoclopramide', 'involuntary movements'],
    keywords: ['biperiden', 'promethazine', 'levodopa', 'orphenadrine', 'propranolol'],
    summary: 'Acute dystonia: biperiden 2 mg IM or IV. Drug-induced parkinsonism: stop the cause.',
    sections: {
      assessment: [u('Dystonia after a dopamine blocker (metoclopramide, phenothiazine): treat at once.', 'secondary')],
      management: [
        u('Biperiden 2 mg IM or IV, repeated as needed; or promethazine 25–50 mg deep IM (25 mg in the elderly).', 'secondary'),
        s('Parkinson disease: carbidopa/levodopa 25/100 mg 8-hourly, increased with specialist advice (maximum 200/800 mg a day).'),
        s('Drug-induced: stop the cause; orphenadrine 50 mg 8-hourly (usual 150–250 mg daily, maximum 400 mg daily) with caution, or carbidopa/levodopa 25/100 mg 8-hourly.', 'secondary'),
        s('Parkinsonism needing treatment while on an antipsychotic: refer to psychiatry to review the antipsychotic.', 'secondary'),
        s('Essential tremor: propranolol 20 mg daily, up to 80 mg 8-hourly; watch pulse and pressure.', 'tremor'),
        s('Chorea: treat the cause (glucose, streptococcus, medicines, stroke); haloperidol 0.75–5 mg 8–12-hourly with specialist advice.', 'chorea'),
      ],
      escalation: [s('Refer: unclear diagnosis, poor control, on-off swings, dyskinesia; primary chorea for genetic counselling.')],
      followup: [s('Physiotherapy and occupational therapy.')],
    },
  }),
  topic('weakness-cord-myasthenia', 'Acute paraplegia, myasthenia and multiple sclerosis', {
    extra: ['ms', 'mg', 'injury'],
    abbreviations: ['MS'], aliases: ['myelopathy', 'cord compression', 'spinal cord injury', 'myasthenia gravis', 'multiple sclerosis'],
    symptoms: ['paraparesis', 'sensory level', 'incontinence', 'fatigable weakness', 'ptosis'],
    keywords: ['pyridostigmine', 'imaging'],
    summary: 'Sudden paraparesis with a sensory level: urgent imaging.',
    sections: {
      assessment: [
        u('Sudden paraparesis with sensory level or incontinence: spine and chest films before any LP, and urgent imaging.'),
        s('Fatigable eye, swallowing or limb weakness: think of myasthenia.', 'mg'),
      ],
      management: [
        s('Myasthenia: discuss diagnosis and treatment with a specialist; pyridostigmine 60 mg 5 times daily; steroids or azathioprine only with a specialist.', 'mg'),
        s('Cord injury: evidence does not support high-dose steroids; manage bladder, bowel, skin and spasticity.', 'injury'),
      ],
      escalation: [u('Refer all acute myelopathy for urgent imaging.'), s('Multiple sclerosis: refer all to a neurologist.', 'ms')],
      followup: [s('Rehabilitation, especially after cervical cord injury.', 'injury')],
    },
  }),
];
