// DRAFT Infections chapter (STG chapter 9, updated 20 January 2025). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Infectious disease', chapter: 'Infections', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const INFECT_TOPICS = [
  topic('line-infection', 'Intravascular catheter infection', {
    abbreviations: ['CVC', 'MRSA'], aliases: ['drip site infection', 'central line sepsis', 'candidaemia', 'thrombophlebitis'],
    symptoms: ['red drip site', 'fever with central line'],
    keywords: ['vancomycin', 'clindamycin', 'amphotericin', 'fluconazole'],
    summary: 'Remove the line. Culture before antibiotics. Always treat Candida in blood.',
    sections: {
      assessment: [
        u('Take cultures before antibiotics: peripheral blood, blood from the central line before removal, and the tip.'),
        s('Usual organisms: coagulase-negative staphylococci and S. aureus.'),
      ],
      management: [
        u('Always remove the infected line. A small local red area usually settles without antibiotics.'),
        u('Spreading redness and tenderness but systemically well: clindamycin 450 mg oral 8-hourly for 5 days. Systemically unwell: treat as central line bloodstream infection.'),
        u('S. aureus: vancomycin 25–30 mg/kg IV loading, then 15–20 mg/kg 12-hourly, with level monitoring; tailor to susceptibility.'),
        u('Candidaemia: amphotericin B 0.7 mg/kg IV daily with good hydration; once better and sensitive, fluconazole 400 mg daily.'),
        s('Positive peripheral culture: antibiotics by culture until 48–72 hours after fever resolves. S. aureus or Candida: 2 weeks after the first negative culture.'),
        s('Central line culture positive but peripheral negative: watch and repeat cultures; if S. aureus, treat 5–7 days.'),
      ],
      escalation: [
        s('S. aureus endocarditis: refer.'),
        s('Resistant Candida, or amphotericin cannot be used (kidney impairment): echinocandin by specialist motivation.'),
      ],
      followup: [s('S. aureus or Candida: blood cultures every 2–3 days until 2 consecutive negatives.')],
    },
  }),
  topic('hospital-acquired-pneumonia', 'Hospital and ventilator pneumonia', {
    abbreviations: ['HAP', 'VAP'], aliases: ['nosocomial pneumonia', 'ventilator-associated pneumonia'],
    symptoms: ['new fever in hospital', 'new infiltrate', 'purulent sputum'],
    keywords: ['piperacillin/tazobactam', 'amikacin', 'cefepime', 'meropenem', 'imipenem'],
    summary: 'New infiltrate after 48 hours. Culture first, treat early using local susceptibility, 7 days.',
    sections: {
      assessment: [
        u('New infiltrate with evidence of infection more than 48 hours after admission (VAP: more than 48 hours after intubation).'),
        u('Blood culture and sputum or tracheal aspirate before antibiotics.'),
        s('Resistant organisms are more likely after IV antibiotics in the last 90 days and with VAP. Neutropenic: follow febrile neutropenia.'),
      ],
      management: [
        u('Piperacillin/tazobactam 4.5 g IV 8-hourly plus amikacin 15 mg/kg IV daily (level monitoring); or cefepime 2 g IV 12-hourly alone (adjust for kidney function: see Appendix II).'),
        u('High local resistance to those: imipenem/cilastatin 1000/1000 mg IV 8-hourly, or meropenem 2 g IV 8-hourly, alone.'),
        s('Choose by local susceptibility, de-escalate when culture is back, treat for 7 days.'),
      ],
      escalation: [s('Severe penicillin allergy: consult an infectious diseases specialist or microbiologist.')],
      followup: [s('Review the hospital antibiotic policy against local resistance regularly.')],
    },
  }),
  topic('wound-catheter-infection', 'Surgical wound and catheter urine infection', {
    extra: ['urine'],
    abbreviations: ['SSI', 'CAUTI', 'MRSA', 'CSU'], aliases: ['wound sepsis', 'post-operative infection', 'catheter UTI'],
    symptoms: ['red wound', 'pus', 'fever with urinary catheter'],
    keywords: ['cefazolin', 'ceftriaxone', 'metronidazole', 'amikacin', 'ciprofloxacin'],
    summary: 'Wound: open and drain; antibiotics only if spreading or systemic. Catheter bacteria alone are not treated.',
    sections: {
      assessment: [
        s('Wound with wide redness or systemic features: deep swab, pus or tissue (not superficial swab) and blood culture.'),
        s('Long-term catheter: bacteria in urine are usually colonisation. Treat only with sepsis or pyelonephritis.', 'urine'),
      ],
      management: [
        u('Remove sutures, incise and drain.'),
        u('Cellulitis or sepsis, not gut or female genital surgery: cefazolin 1 g IV 8-hourly (Gram negative: switch to piperacillin/tazobactam 4.5 g 8-hourly); oral flucloxacillin 500 mg 6-hourly once afebrile 24 hours.'),
        u('Severe penicillin allergy: clindamycin 600 mg IV 8-hourly (Gram negative: add ertapenem 1 g daily), then clindamycin 450 mg oral 8-hourly.'),
        u('After gut or female urogenital surgery: ceftriaxone 2 g IV daily plus metronidazole 500 mg IV 8-hourly.'),
        u('MRSA: vancomycin 25–30 mg/kg IV loading, then 15–20 mg/kg 12-hourly.'),
        s('Total wound antibiotic course no longer than 7 days.'),
        u('Catheter infection: remove the catheter; amikacin 15 mg/kg IV daily for 7 days, or ciprofloxacin 500 mg 12-hourly for 7 days if sensitive.', 'urine'),
      ],
      escalation: [s('Resistant organisms: liaise with microbiology.')],
      followup: [s('Adjust to culture results.')],
    },
  }),
  topic('malaria-severe', 'Severe malaria', {
    abbreviations: ['ARDS', 'AL'], aliases: ['falciparum malaria', 'cerebral malaria', 'complicated malaria'],
    symptoms: ['fever after travel', 'confusion', 'jaundice', 'dark urine'],
    keywords: ['artesunate', 'artemether/lumefantrine', 'smear'],
    summary: 'Artesunate IV at 0, 12 and 24 hours, then daily; finish with artemether/lumefantrine. Notify.',
    sections: {
      assessment: [
        u('Severe if any of: prostration, reduced consciousness, convulsions, kidney dysfunction, repeated vomiting or severe diarrhoea, Hb below 6 g/dL, bleeding, haemoglobinuria, jaundice, acidosis (bicarbonate below 15), hypoglycaemia, shock, ARDS, parasitaemia 5% or more.'),
        s('Think of added bacteraemia, especially with neutrophilia.'),
      ],
      management: [
        u('Artesunate 2.4 mg/kg IV at 0, 12 and 24 hours, then daily until oral is tolerated; at least 3 IV doses before switching.'),
        u('Maintain hydration but avoid fluid overload (ARDS). Transfuse if Hb below 6 g/dL. Check glucose.'),
        s('Then artemether/lumefantrine 20/120 mg, 4 tablets per dose with fatty food or full cream milk: at once, after 8 hours, then 12-hourly for 2 more days (6 doses, 24 tablets).'),
      ],
      escalation: [u('Refer if ventilation or dialysis is needed and not available.')],
      followup: [s('Regular smears: parasitaemia may rise in the first 24 hours but should fall after 48. Gametocytes alone for up to 2 weeks are not failure.'), s('Notify.')],
    },
  }),
  topic('tetanus', 'Tetanus', {
    abbreviations: ['TIG'], aliases: ['lockjaw', 'Clostridium tetani'],
    symptoms: ['jaw spasm', 'muscle rigidity', 'spasms after wound'],
    keywords: ['diazepam', 'immunoglobulin', 'metronidazole', 'toxoid'],
    summary: 'High care with ventilation. Diazepam for spasms, immunoglobulin, metronidazole, debride, vaccinate.',
    sections: {
      assessment: [
        s('Painful spasms and rigidity, often starting in the jaw; incubation 3–21 days. The wound may be trivial or healed.'),
      ],
      management: [
        u('High care where ventilation is available. Protect the airway, monitor ECG and BP.'),
        u('Diazepam 10 mg IV 4-hourly for 24 hours, titrated; as much as 50–100 mg 2-hourly may be needed, watching for respiratory depression. Consider oral after 24 hours.'),
        u('Tetanus immunoglobulin 3000 units IM once.'),
        u('Metronidazole 500 mg IV 8-hourly for 10 days. Debride and remove foreign material.'),
        s('Tetanus toxoid 0.5 mL IM at a different site: on admission, at 4 weeks and at 6 months.'),
        s('Pain: paracetamol, and IV morphine to a total maximum of 10 mg. IV fluids and DVT prophylaxis. Use muscle relaxants sparingly (autonomic instability).'),
      ],
      escalation: [u('All cases to a facility with mechanical ventilation.')],
      followup: [s('Complete the vaccine course. Notify.')],
    },
  }),
  topic('tick-bite-fever', 'Tick bite fever', {
    abbreviations: ['TBF'], aliases: ['rickettsia', 'eschar'],
    symptoms: ['fever', 'headache', 'rash', 'black scab'],
    keywords: ['doxycycline', 'azithromycin', 'ciprofloxacin'],
    summary: 'Eschar, headache, fever. Doxycycline; fever beyond 48 hours means think again.',
    sections: {
      assessment: [s('Eschar (black spot about 5 mm with red halo), headache, rash around day 3 that may involve palms and soles.')],
      management: [
        u('Doxycycline 100 mg oral 12-hourly for 7 days, or until at least 3 days after fever settles.'),
        s('Pregnant: doxycycline 100 mg 12-hourly for 2 days, then azithromycin 500 mg daily for 3 days.'),
        s('Cannot take oral: ciprofloxacin 400 mg IV 8-hourly (less effective); change to doxycycline as soon as possible.'),
      ],
      escalation: [s('Fever beyond 48 hours of treatment: consider another or additional diagnosis.')],
      followup: [s('Usually responds quickly.')],
    },
  }),
  topic('typhoid', 'Typhoid fever', {
    abbreviations: ['MCS'], aliases: ['enteric fever', 'Salmonella Typhi'],
    symptoms: ['fever', 'abdominal pain', 'headache', 'diarrhoea'],
    keywords: ['ceftriaxone', 'ciprofloxacin', 'stool culture'],
    summary: 'Culture first. Ceftriaxone 2 g 12-hourly, 10 days in total. Clear the carrier state. Notify.',
    sections: {
      assessment: [u('Send cultures before antibiotics: blood in the first week, stool later. Ciprofloxacin resistance is increasing.')],
      management: [
        u('Ceftriaxone 2 g IV 12-hourly; when swallowing and afebrile 24 hours, ciprofloxacin 500 mg 12-hourly if sensitive. 10 days in total.'),
        u('Replace fluid and electrolytes; transfuse for severe bleeding. Contact isolation while acutely ill.'),
        s('Chronic carrier: ciprofloxacin 500 mg 12-hourly for 6 weeks if sensitive.'),
      ],
      escalation: [u('Surgical consult for bleeding, threatened perforation, peritonitis or abscess. Resistant organism: consult microbiology.')],
      followup: [s('Weekly stool cultures after recovery until 2 consecutive negatives; essential for food handlers before return to work.'), s('Notify.')],
    },
  }),
  topic('viral-haemorrhagic-fever', 'Haemorrhagic fever syndrome', {
    abbreviations: ['VHF', 'CCHF', 'DIC', 'NICD'], aliases: ['Congo fever', 'Rift Valley fever', 'bleeding fever'],
    symptoms: ['fever', 'bleeding', 'travel'],
    keywords: ['isolation', 'ceftriaxone', 'NICD'],
    summary: 'Isolate, protect staff, give ceftriaxone, call NICD before sending specimens.',
    sections: {
      assessment: [
        u('Fever with bleeding or DIC. Also consider meningococcus, tick bite fever, falciparum malaria, fulminant hepatitis, leptospirosis.'),
        s('Detailed travel and clinical history. Endemic: Crimean-Congo and Rift Valley fever.'),
      ],
      management: [
        u('Single room. Gown, apron if bleeding, double gloves, mask with visor (or goggles), boots or double overshoes.'),
        u('Ceftriaxone 2 g IV daily in every case until the diagnosis is confirmed.'),
        s('Support with red cells and fresh frozen plasma as needed. Arrange testing with NICD before sending specimens.'),
      ],
      escalation: [u('Discuss with the regional virologist or ID consultant. NICD Special Pathogens Unit 011 386 6000, outbreak hotline 082 883 9920. Transfer only once exposure precautions are arranged.')],
      followup: [s('Record and follow up all contacts. Notify.')],
    },
  }),
  topic('schistosomiasis', 'Schistosomiasis, acute', {
    abbreviations: ['CNS'], aliases: ['bilharzia', 'Katayama fever'],
    symptoms: ['fever after river water', 'urticaria', 'cough', 'haematuria'],
    keywords: ['praziquantel', 'prednisone', 'eosinophilia'],
    summary: 'Acute syndrome: steroid first, praziquantel 4–6 weeks later. Early praziquantel can be dangerous.',
    sections: {
      assessment: [
        s('Freshwater exposure 3–7 weeks earlier, fever, urticaria, aches, cough, marked eosinophilia. Serology confirms; eggs are seldom seen early.'),
      ],
      management: [
        u('Acute syndrome: prednisone 40 mg daily for 5 days. Do not give praziquantel now: it may cause life-threatening deterioration.'),
        s('4–6 weeks later, after symptoms resolve: praziquantel 40 mg/kg once, with prednisone 40 mg daily for 5 days.'),
        s('Eosinophilia and high titres 4–6 weeks after that: repeat praziquantel 40 mg/kg.'),
      ],
      escalation: [s('Rare complications: pulmonary hypertension and myelopathy.')],
      followup: [s('Chronic disease: manage as in the primary health care guideline. Notify.')],
    },
  }),
  topic('varicella-zoster', 'Chickenpox and shingles', {
    extra: ['zoster'],
    abbreviations: ['VZV', 'VZIG', 'HZO'], aliases: ['varicella', 'herpes zoster', 'post-herpetic neuralgia'],
    symptoms: ['vesicular rash', 'dermatomal pain', 'blisters'],
    keywords: ['aciclovir', 'amitriptyline', 'immunoglobulin'],
    summary: 'Aciclovir IV for complicated disease. Shingles: treat within 72 hours, or any time while new lesions form if immunocompromised.',
    sections: {
      assessment: [
        s('Complicated chickenpox: pneumonia, pregnancy, neurological involvement, immunocompromise.'),
        s('Shingles: offer HIV testing, especially under 50. Nose-tip lesions make eye involvement much more likely.', 'zoster'),
      ],
      management: [
        u('Complicated chickenpox: aciclovir 10 mg/kg IV over 1 hour, 8-hourly for 7 days. Without neurological involvement, finish orally once better: 800 mg five times daily.'),
        u('Shingles within 72 hours, or immunocompromised with new lesions: aciclovir 800 mg five times daily for 7 days.', 'zoster'),
        u('Disseminated, neurological or complicated eye zoster: aciclovir 10 mg/kg IV 8-hourly for 7 days (may finish orally); adjust for kidney function.', 'zoster'),
        s('Bacterial infection of lesions: flucloxacillin or cefalexin 500 mg 6-hourly for 5 days. It is over-diagnosed in shingles.'),
        s('Pain: paracetamol, add tramadol 50–100 mg 6-hourly if needed. Post-herpetic neuralgia: amitriptyline 10 mg at night, titrated to a maximum of 150 mg.', 'zoster'),
        s('Exposed (household or same ward), severely immunocompromised and non-immune: VZIG 125 units per 10 kg IM, maximum 600 units, within 96 hours.'),
      ],
      escalation: [s('Eye involvement: ophthalmologist. Complications such as myelitis: refer.', 'zoster')],
      followup: [s('Isolate from immunocompromised and non-immune pregnant people.', 'zoster')],
    },
  }),
  topic('covid-19', 'COVID-19', {
    abbreviations: ['ARDS', 'LMWH', 'CPAP', 'HFNC'], aliases: ['coronavirus', 'SARS-CoV-2'],
    symptoms: ['cough', 'breathlessness', 'fever', 'loss of smell'],
    keywords: ['dexamethasone', 'enoxaparin', 'oxygen', 'prone'],
    summary: 'Oxygen to SpO2 90% or more (94% in pregnancy), dexamethasone if on oxygen, thromboprophylaxis for all admitted.',
    sections: {
      assessment: [
        s('Nasopharyngeal swab for PCR. Check the latest NICD guidance, which may be newer than the STG.'),
        s('Isolate; droplet and contact precautions, airborne for aerosol-generating procedures.'),
      ],
      management: [
        u('Oxygen to SpO2 90% or more (pregnant 94%): nasal cannula 1–5 L/min, mask 6–10 L/min, reservoir mask 10–15 L/min. Consider awake prone positioning.'),
        u('Not pregnant, needing oxygen: dexamethasone 6 mg IV daily for up to 10 days or until discharge.'),
        u('Pregnant, needing oxygen: if steroids are also needed for fetal lung maturity, follow preterm labour. If not: dexamethasone 6 mg IV daily; if concerned about fetal steroid exposure, prednisone 40 mg oral daily or hydrocortisone 80 mg IV 12-hourly. Each for up to 10 days or until discharge.'),
        u('All admitted without contraindication: enoxaparin 40 mg SC daily (20 mg if eGFR below 30), or unfractionated heparin 5000 units 12-hourly.'),
        u('D-dimer above 1.5 mg/L or needing a non-rebreather or more: consider therapeutic anticoagulation, enoxaparin 1 mg/kg 12-hourly or 1.5 mg/kg daily (eGFR below 30: 1 mg/kg daily).'),
        u('Morbid obesity: dose LMWH with a specialist. Morbid obesity with eGFR below 30: unfractionated heparin with PTT kept at 1.5–2.5 × control (PTT 4 hours after the SC dose).'),
        s('No antibiotics unless there is clear coinfection.'),
      ],
      escalation: [u('Failing on maximal mask oxygen: consider high-flow oxygen, CPAP or ventilation.')],
      followup: [s('Notify.')],
    },
  }),
];
