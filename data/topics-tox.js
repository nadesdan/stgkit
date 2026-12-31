// DRAFT Poisoning and envenomation (STG chapter 19). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Toxicology', chapter: 'Poisoning', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

const HELPLINE = 'Poisons Information Helpline 0861 555 777 (24 hours).';
const NO_PHENYTOIN = 'Seizures: benzodiazepines. Avoid phenytoin.';

export const TOX_TOPICS = [
  topic('snakebite', 'Snakebite', {
    extra: ['antivenom', 'boomslang', 'eye'],
    abbreviations: ['SAVP', 'WBCT'], aliases: ['snake bite', 'antivenom', 'puff adder', 'mamba', 'cobra', 'boomslang', 'venom in eye'],
    symptoms: ['swelling', 'ptosis', 'weakness', 'bleeding', 'drooling'],
    keywords: ['polyvalent antivenom', 'adrenaline', 'monovalent'],
    summary: 'Observe 24 hours. Antivenom for neurotoxicity or severe progressive swelling, ready for anaphylaxis. No NSAIDs.',
    sections: {
      assessment: [
        u('Neurotoxic: paraesthesia, ptosis, drooling, dysphagia, weakness, respiratory failure (mambas, non-spitting cobras).'),
        u('Cytotoxic: pain, swelling, blisters, necrosis (puff and Gaboon adder, spitting cobras). Haemotoxic: bleeding, may be after 24 hours (boomslang, vine snake).'),
        u('Severe cytotoxicity: whole hand or foot swollen within 1 hour, to knee or elbow within 6 hours, whole limb within 12 hours, over 5 cm an hour, necrosis, threatened airway, shock, Hb below 8, platelets below 100, raised INR.', 'antivenom'),
        s('The books differ on swelling speed: over 5 cm an hour here (page 19.5), over 2.5 cm an hour in the primary care guide (page 21.42) and the paediatric guide (page 18.34). Phone the Poisons Information Helpline 0861 555 777 if unsure.', 'antivenom'),
        u('Suspected boomslang: 20-minute whole blood clotting test (5 mL in a dry glass tube), repeated over days; INR, fibrinogen.', 'boomslang'),
      ],
      management: [
        u('Polyvalent antivenom for any neurotoxicity, or severe progressive cytotoxicity (puff, Gaboon, Mozambique spitting cobra, rinkhals or unidentified). Most bites need none.', 'antivenom'),
        u('Never give antivenom unless ready to treat anaphylaxis: reactions are common (10–30%). Adults and children get the same dose. Give as soon as possible; it can still be considered 48–72 hours after the bite if the patient is getting worse.', 'antivenom'),
        u('Polyvalent antivenom does not work for night adder, berg adder, other small adders, boomslang or vine snake.', 'antivenom'),
        u('First adrenaline 0.25 mL of 1:1000 SC (not with heart disease, stroke, uncontrolled hypertension or tachyarrhythmia).', 'antivenom'),
        u('Dose in 200 mL saline over 30 minutes: unidentified cytotoxic 50 mL; puff adder 80 mL; Mozambique spitting cobra 100 mL; neurotoxic 80–100 mL (black mamba up to 200 mL). Repeat if still progressing.', 'antivenom'),
        u('Boomslang with haemotoxicity: monovalent antivenom 20 mL in 50–100 mL over 5–10 minutes; 10 mL more if still coagulopathic after 6 hours. Polyvalent does not work.', 'boomslang'),
        u('Ventilate for neurotoxic respiratory failure; blood products if bleeding.'),
        s('Clean with chlorhexidine; tetanus toxoid 0.5 mL IM if not immunised within 5 years, plus immunoglobulin 250 units IM if unimmunised or partly immunised; antibiotics only for infection (amoxicillin/clavulanic acid 875/125 mg 12-hourly 5 days).'),
        s('Paracetamol; morphine up to 10 mg only if severe (respiratory risk). No NSAIDs. Fasciotomy seldom needed.'),
        u('Venom in the eye: tetracaine, irrigate 15–20 minutes, chloramphenicol 1% ointment 8-hourly for 7 days and patch; refer to ophthalmology. No antivenom, in the eye or systemically.', 'eye'),
      ],
      escalation: [u('Antivenom from South African Vaccine Producers: (011) 386 6062, after hours 071 680 9897.', 'antivenom')],
      followup: [s('Monitor every bite for 24 hours.')],
    },
  }),
  topic('scorpion-spider-sting', 'Scorpion, spider and insect stings', {
    extra: ['scorpion', 'spider'],
    abbreviations: [], aliases: ['scorpion sting', 'button spider', 'widow spider', 'bee stings'],
    symptoms: ['severe local pain', 'muscle cramps', 'sweating', 'weakness', 'rigid abdomen'],
    keywords: ['antivenom', 'calcium gluconate', 'lidocaine'],
    summary: 'Antivenom only for systemic neurotoxicity. Observe thick-tailed scorpion 12 hours, neurotoxic spider 24 hours.',
    sections: {
      assessment: [
        u('Thick-tailed (Parabuthus) scorpion: fasciculations, cramps, sweating, salivation, bulbar palsy, respiratory failure.', 'scorpion'),
        u('Button spider: severe muscle pain, rigidity, board-like non-tender abdomen, sweating.', 'spider'),
        u('Multiple bee stings can cause delayed systemic toxicity; do not discharge early.'),
      ],
      management: [
        u('Anaphylaxis: treat as usual.'),
        u('Never give antivenom unless ready to treat anaphylaxis.', 'scorpion'),
        u('Scorpion with systemic neurotoxicity: antivenom 10 mL in 100 mL over 10 minutes; may need repeating.', 'scorpion'),
        u('Button spider with systemic neurotoxicity: antivenom 5–10 mL in 50–100 mL over 5–10 minutes.', 'spider'),
        s('Severe scorpion cramps: calcium gluconate 10% 10 mL IV over 10 minutes, may repeat once (effect lasts 20–30 minutes).', 'scorpion'),
        s('Local scorpion pain: ice, lidocaine 1–2% 2 mL infiltration. Opiates with caution.', 'scorpion'),
        s('Tetanus cover. Cytotoxic spider bites may need debridement; antibiotics only for infection.', 'spider'),
      ],
      escalation: [u('Ventilatory support if needed.', 'scorpion')],
      followup: [s('Cytotoxic spider lesions can take weeks to months to heal.', 'spider')],
    },
  }),
  topic('poisoning-approach', 'Poisoning: first approach and decontamination', {
    abbreviations: ['GI', 'WBI'], aliases: ['overdose', 'toxidromes', 'activated charcoal', 'gastric lavage', 'poisons centre', 'unknown poisoning'],
    symptoms: ['overdose', 'reduced consciousness', 'unexplained acidosis'],
    keywords: ['activated charcoal', 'antidote', 'dialysis'],
    summary: 'Stabilise, identify toxidrome and dose, charcoal only with a protected airway. ' + HELPLINE,
    sections: {
      assessment: [
        u('Airway, breathing, BP, temperature, glucose and neurological state first.'),
        u(HELPLINE + ' Afritox is free to public hospitals.'),
        s('Cholinergic: salivation, small pupils, bronchorrhoea, bradycardia. Anticholinergic: hot dry skin, big pupils, retention. Sympathomimetic: similar but sweating. Opioid: small pupils, slow breathing.'),
        s('Salicylate: fast breathing, acidosis with alkalosis. Toxic alcohols: raised anion and osmolar gaps.'),
        s('Establish that a toxic dose was taken before any harmful decontamination.'),
      ],
      management: [
        u('Activated charcoal 50 g in 100 mL water, best within 1 hour, only if awake and cooperative or intubated. Repeat 4-hourly for carbamazepine, dapsone, phenobarbital, quinine, theophylline.'),
        u('No charcoal for alcohols, hydrocarbons, iron, lithium, metals, acids or alkalis.'),
        s('Lavage only by experienced staff, within 60 minutes, airway protected; never for corrosives or paraffin.'),
        s('Whole bowel irrigation (iron, lithium, slow release, body packers), only if awake and cooperative or intubated: PEG solution 1500–2000 mL an hour by NGT until clear.'),
        s('Urine or serum alkalinisation only with specialist advice. Dialysis: salicylate, lithium, alcohols, theophylline.'),
        s('Remove clothes and wash skin; irrigate eyes 15–20 minutes. No phenytoin with cardiotoxic poisons.'),
      ],
      escalation: [s('Refer: needs organ support, tests or antidote not available, or dialysis.')],
      followup: [s('Once stable: assess suicide risk and substance use; refer to psychology, psychiatry or social services.')],
    },
  }),
  topic('salicylate-iron-poisoning', 'Salicylate and iron poisoning', {
    extra: ['iron'],
    abbreviations: [], aliases: ['aspirin overdose', 'oil of wintergreen', 'iron overdose', 'deferoxamine'],
    symptoms: ['tinnitus', 'fast breathing', 'vomiting', 'diarrhoea', 'GI bleeding'],
    keywords: ['sodium bicarbonate', 'deferoxamine', 'dextrose'],
    summary: 'Salicylate: dextrose fluids, potassium, bicarbonate. Iron: bowel irrigation and deferoxamine if severe.',
    sections: {
      assessment: [
        s('Salicylate (mmol/L): mild 2.2–4.3, moderate 4.3–5.8, severe above 5.8; repeat until falling.'),
        s('Iron: level at 4–6 hours then 6-hourly to peak. Apparent recovery at 6–36 hours can mislead.', 'iron'),
      ],
      management: [
        u('Salicylate, mild: rehydrate with 100 mL dextrose 50% replacing 100 mL in each litre of saline or balanced fluid; correct potassium early.'),
        u('Moderate to severe or acidotic: sodium bicarbonate 8.4% 1–2 mL/kg over 30 minutes, then 150 mL in 1 L dextrose 5% (150 mL removed) at 150–200 mL an hour; urine pH 7.5–8.5, blood 7.45–7.5.'),
        u('Iron above 60 mg/kg elemental or modified release: whole bowel irrigation; no charcoal.', 'iron'),
        u('Deferoxamine for severe symptoms, iron above 90, or peak above 60 with persistent gut symptoms: 15 mg/kg an hour to 80 mg/kg (about 6 hours); watch BP.', 'iron'),
        s('Elemental iron: ferrous sulphate 170 mg about 65 mg; gluconate 300 mg 35 mg; fumarate 200 mg about 65 mg.', 'iron'),
      ],
      escalation: [u('ICU for pulmonary or cerebral oedema; dialysis if acidosis does not respond.')],
      followup: [s('Below 54 µmol/L iron with no symptoms after 6 hours: no chelation.', 'iron')],
    },
  }),
  topic('opioid-sedative-poisoning', 'Opioid, benzodiazepine and ethanol poisoning', {
    extra: ['benzo', 'ethanol'],
    abbreviations: [], aliases: ['heroin overdose', 'naloxone', 'benzodiazepine overdose', 'alcohol intoxication'],
    symptoms: ['slow breathing', 'pinpoint pupils', 'coma'],
    keywords: ['naloxone', 'thiamine', 'flumazenil'],
    summary: 'Naloxone for respiratory depression. Never flumazenil.',
    sections: {
      assessment: [
        u('Opioid: depressed consciousness, slow breathing, small pupils; pulmonary oedema possible.'),
        u('Check glucose and look for head injury.', 'ethanol'),
      ],
      management: [
        u('Support breathing. Naloxone 0.4 mg IV (IM or SC if no access), then 0.8, 2, 4 mg every 2–3 minutes up to 10 mg; if it works, infuse 0.4 mg an hour.'),
        u('Opioid dependence: start with 0.04–0.1 mg to avoid withdrawal and aspiration.'),
        u('Benzodiazepine: supportive care; flumazenil is not recommended (seizures, arrhythmia).', 'benzo'),
        u('Ethanol: protect airway, correct glucose, temperature and potassium; thiamine 100 mg in 1 L dextrose 5%.', 'ethanol'),
        s('Body packers: conservative; surgery only for obstruction or perforation.'),
      ],
      escalation: [u('No response to 10 mg naloxone: reconsider the diagnosis.')],
      followup: [s('Monitor continuously after naloxone: it wears off before many opioids.')],
    },
  }),
  topic('tca-lithium-theophylline', 'Tricyclic, lithium and theophylline poisoning', {
    extra: ['lithium', 'theophylline'],
    abbreviations: ['TCA', 'QRS'], aliases: ['amitriptyline overdose', 'antidepressant overdose', 'lithium toxicity', 'theophylline toxicity'],
    symptoms: ['arrhythmia', 'seizures', 'tremor', 'ataxia', 'dry mouth'],
    keywords: ['sodium bicarbonate', 'dialysis', 'potassium'],
    summary: 'Tricyclic with QRS over 100 ms: bicarbonate. Lithium: saline and early dialysis. No phenytoin.',
    sections: {
      assessment: [
        u('Tricyclic: ECG in all. Wide QRS, ventricular arrhythmia, hypotension, seizures, coma; can deteriorate fast.'),
        s('Lithium: often chronic toxicity from dehydration, kidney injury, NSAIDs, diuretics, ACE inhibitors. Levels 6-hourly.', 'lithium'),
        s('Theophylline: tachyarrhythmia, vomiting, very low potassium, seizures.', 'theophylline'),
      ],
      management: [
        u('Tricyclic with arrhythmia, QRS above 100 ms, fluid-resistant hypotension or seizures: sodium bicarbonate 8.4% 1–2 mL/kg boluses (specialist), pH 7.45–7.55.'),
        u('Lithium: saline for urine 1–2 mL/kg an hour, avoiding high sodium.', 'lithium'),
        u('Theophylline: repeated charcoal; potassium chloride 20–40 mmol/L, at most 20 mmol an hour; metoclopramide.', 'theophylline'),
        u(NO_PHENYTOIN + ' No flumazenil in mixed overdose.'),
      ],
      escalation: [
        u('Lithium severe or kidney impairment: early dialysis.', 'lithium'),
        u('Theophylline above 555 µmol/L or severe features: dialysis.', 'theophylline'),
      ],
      followup: [s('Tricyclic: discharge only if well, or mild toxicity with a normal ECG for 24 hours.')],
    },
  }),
  topic('cardiac-drug-inh-poisoning', 'Beta-blocker, calcium blocker and isoniazid poisoning', {
    extra: ['inh'],
    abbreviations: ['HIET', 'INH'], aliases: ['calcium channel blocker overdose', 'beta blocker overdose', 'isoniazid overdose', 'pyridoxine'],
    symptoms: ['bradycardia', 'hypotension', 'seizures', 'acidosis'],
    keywords: ['atropine', 'calcium gluconate', 'pyridoxine', 'adrenaline'],
    summary: 'Cardiac drugs: atropine, fluid, calcium, inotropes, ICU. Isoniazid seizures: pyridoxine gram for gram.',
    sections: {
      assessment: [u('Monitor vitals, ECG and glucose; treat with specialist advice.')],
      management: [
        u('Bradycardia: atropine 0.5–1 mg every 2–3 minutes, maximum 3 mg.'),
        u('Hypotension: saline, then calcium gluconate 10% 30–60 mL over 15–30 minutes with ECG, up to 4 repeats; adrenaline infusion or dobutamine.'),
        s('High-dose insulin euglycaemic therapy is a mainstay (the STG gives no dose: get specialist advice). Decontaminate with caution.'),
        u('Isoniazid seizures: pyridoxine 1 g per gram taken (maximum 5 g), 5 g if unknown, crushed oral or NGT. No phenytoin.', 'inh'),
        u('Interim: lorazepam 4 mg, diazepam 10 mg, clonazepam 2 mg or midazolam 10 mg, repeated once after 5–10 minutes.', 'inh'),
      ],
      escalation: [u('High Care or ICU and immediate referral.'), s('Refer uncontrolled isoniazid seizures.', 'inh')],
      followup: [s('Assess self-harm risk once stable.')],
    },
  }),
  topic('stimulant-poisoning', 'Cocaine and amphetamine poisoning', {
    extra: ['amphetamine'],
    abbreviations: ['MDMA'], aliases: ['tik', 'ecstasy', 'methamphetamine', 'cocaine toxicity'],
    symptoms: ['agitation', 'hyperthermia', 'tachycardia', 'chest pain', 'seizures'],
    keywords: ['benzodiazepines', 'cooling'],
    summary: 'Benzodiazepines and cooling. No beta-blockers (except labetalol) with cocaine.',
    sections: {
      assessment: [u('Look for hyperthermia, rhabdomyolysis, infarction, stroke, acidosis, low sodium, high potassium.')],
      management: [
        u('Benzodiazepines for agitation, seizures and sympathetic features; cool; correct glucose, fluid and electrolytes.'),
        u('Cocaine: do not use beta-blockers other than labetalol.'),
        u(NO_PHENYTOIN, 'amphetamine'),
      ],
      escalation: [s('Dialysis may be needed for kidney failure.', 'amphetamine')],
      followup: [s('Substance use assessment and referral.')],
    },
  }),
  topic('household-chemical-poisoning', 'Paraffin, caustic, carbon monoxide and metal poisoning', {
    extra: ['caustic', 'co', 'metals', 'metHb'],
    abbreviations: ['CO'], aliases: ['paraffin ingestion', 'petrol', 'drain cleaner', 'carbon monoxide', 'methaemoglobinaemia', 'methylene blue', 'lead', 'mercury'],
    symptoms: ['cough', 'drooling', 'headache', 'cyanosis'],
    keywords: ['oxygen', 'methylene blue'],
    summary: 'No vomiting, lavage or charcoal for paraffin or caustics. CO: 100% oxygen. Methaemoglobin: methylene blue.',
    sections: {
      assessment: [
        u('Carbon monoxide: pulse oximetry and PaO2 do not show severity; ask for co-oximetry.', 'co'),
        u('Methaemoglobinaemia (nitrites, dapsone, mothballs): deep cyanosis, co-oximetry.', 'metHb'),
      ],
      management: [
        u('Paraffin and petroleum: wash skin; no emesis, lavage or charcoal; observe for pneumonitis; no prophylactic antibiotics.'),
        u('Caustics: rinse mouth, nil by mouth, IV access; no charcoal, emesis or lavage.', 'caustic'),
        u('Carbon monoxide: remove from source, 100% oxygen by positive pressure mask.', 'co'),
        u('Methaemoglobin above 30% or symptoms: methylene blue 1%, 1–2 mg/kg over 5 minutes; repeat in 1 hour then 4-hourly to 7 mg/kg.', 'metHb'),
        s('Heavy metals: discuss every case with the Poisons Information Helpline.', 'metals'),
      ],
      escalation: [u('Persistent vomiting, drooling or dysphagia after caustics: endoscopy within 24–48 hours.', 'caustic')],
      followup: [s('Carbon monoxide: follow up for lasting cognitive symptoms.', 'co')],
    },
  }),
  topic('toxic-alcohols', 'Ethylene glycol and methanol poisoning', {
    extra: ['methanol'],
    abbreviations: [], aliases: ['antifreeze', 'brake fluid', 'ethanol antidote'],
    symptoms: ['appears drunk', 'acidosis', 'visual loss', 'kidney failure'],
    keywords: ['ethanol', 'thiamine', 'pyridoxine', 'haemodialysis'],
    summary: 'Ethanol 20% by mouth: 4 mL/kg then 0.5–1 mL/kg an hour. Early dialysis.',
    sections: {
      assessment: [
        u('High anion gap acidosis. Methanol: visual symptoms after 12–24 hours. Glycol: oxalate crystals, kidney failure, low calcium, long QT.'),
        u('Ethanol antidote: ingestion plus two of pH below 7.3, bicarbonate below 20, oxalate crystals (glycol) or visual disturbance (methanol). Methanol: also start if acidotic or visual symptoms.', 'methanol'),
      ],
      management: [
        u('Make ethanol 20%: 1 part 96% with 4 parts water or juice, or 1 part spirits (40–43%) with 1 part water.'),
        u('Load 4 mL/kg over 15–30 minutes, then 0.5 mL/kg an hour (chronic drinker 1 mL/kg), oral or NGT. Never IV. The Tools calculator does this.'),
        u('Aim for ethanol 1–1.3 g/L, or titrate to the acidosis; increase during dialysis.'),
        s('Thiamine 100 mg and pyridoxine 100 mg daily. Acidosis: sodium bicarbonate 8.4% 50–100 mmol/L over 30–45 minutes. Correct calcium and glucose.'),
      ],
      escalation: [u('Severe acidosis or methanol with visual loss: urgent dialysis. ' + HELPLINE)],
      followup: [s('Several days of treatment may be needed.')],
    },
  }),
  topic('organophosphate-pesticide', 'Organophosphate, amitraz and paraquat poisoning', {
    extra: ['amitraz', 'paraquat'],
    abbreviations: ['OPP'], aliases: ['organophosphate', 'cholinergic crisis', 'pesticide', 'tick dip', 'rat poison', 'atropine infusion'],
    symptoms: ['salivation', 'pinpoint pupils', 'bronchorrhoea', 'fasciculations', 'drowsiness'],
    keywords: ['atropine', 'diazepam', 'charcoal'],
    summary: 'Atropine 2 mg, doubling every 3–5 minutes until chest dry, then infuse 10–20% of the total per hour.',
    sections: {
      assessment: [
        u('Staff protection: gloves, gown, eye cover. Resuscitate before washing the patient.'),
        u('Organophosphate: bronchorrhoea, bradycardia, small pupils, weakness, fasciculations; low pseudocholinesterase.'),
        s('Amitraz: coma, bradycardia, small pupils but no sweating, salivation or fasciculation.', 'amitraz'),
      ],
      management: [
        u('Atropine 2 mg IV; double every 3–5 minutes (4, 8, 16 mg) until secretions dry, skin dry, pulse and BP up. Fast pulse and big pupils do not stop resuscitation dosing. Check ampoule strength.'),
        u('Then infuse 10% of the total bolus dose per hour, titrating up to 20%; wean over at least 24 hours. Recurrence: further boluses from 2 mg.'),
        s('Agitation: diazepam 5–10 mg. Charcoal once stable. Avoid suxamethonium if possible.'),
        s('Amitraz: supportive, keep warm, atropine for severe bradycardia, charcoal.', 'amitraz'),
        u('Paraquat: oxygen only if truly hypoxic (worsens lung injury); charcoal; mainly palliative.', 'paraquat'),
      ],
      escalation: [u('Refer if ventilation is not available. Watch for weakness 1–4 days after recovery (intermediate syndrome).')],
      followup: [s('Pesticide poisoning is notifiable.')],
    },
  }),
  topic('anticoagulant-poisoning', 'Warfarin overdose and rat poison anticoagulants', {
    abbreviations: ['INR', 'FFP'], aliases: ['warfarin toxicity', 'high INR', 'superwarfarin', 'vitamin K', 'warfarin reversal'],
    symptoms: ['bleeding', 'raised INR'],
    keywords: ['vitamin K', 'fresh frozen plasma', 'lyophilised plasma'],
    summary: 'Bleeding: plasma plus vitamin K IV. No bleeding: vitamin K only if INR over 4 (dose depends on warfarin use).',
    sections: {
      assessment: [
        u('Look for hidden bleeding; INR at baseline and 48 hours (effect can be delayed).'),
        s('Unknown rat poison: also consider organophosphate and amitraz.'),
      ],
      management: [
        u('Active bleeding: lyophilised or fresh frozen plasma 15 mL/kg plus vitamin K1 10 mg slow IV (5 mg if on long-term warfarin).'),
        s('No prophylactic vitamin K.'),
        s('Not on warfarin, INR above 4: vitamin K1 10–20 mg oral; INR 12 hours later, then 4–6-hourly until stable.'),
        s('On warfarin, INR 5–8: hold. Above 8: vitamin K1 0.5–1 mg oral, repeat after 12–24 hours if still 8 or more.'),
      ],
      escalation: [u('Prosthetic valves and long-term anticoagulation: manage with a haematologist.')],
      followup: [s('Superwarfarins may need months of vitamin K. Restart warfarin when in range, if still indicated; notifiable if rodenticide.')],
    },
  }),
];
