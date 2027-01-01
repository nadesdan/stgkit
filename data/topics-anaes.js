// DRAFT Anaesthesia chapter (STG chapter 12). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Anaesthesia', chapter: 'Anaesthesiology and intensive care', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const ANAES_TOPICS = [
  topic('local-anaesthetic-toxicity', 'Local anaesthetic toxicity and dose limits', {
    extra: ['blocks', 'topical'],
    abbreviations: ['LAST'], aliases: ['lipid rescue', 'lignocaine overdose', 'maximum lidocaine dose', 'nerve block'],
    symptoms: ['seizure after local anaesthetic', 'collapse after block'],
    keywords: ['lipid emulsion', 'lidocaine', 'bupivacaine', 'diazepam'],
    summary: 'Oxygen, stop seizures, lipid emulsion 1.5 mL/kg then infusion.',
    sections: {
      assessment: [u('Seizure, arrhythmia or collapse after local anaesthetic: treat as toxicity.')],
      management: [
        u('Ventilate with 100% oxygen; seizures: diazepam 10 mg IV.'),
        u('Lipid emulsion 20%: 1.5 mL/kg over 1 minute, then 0.25 mL/kg/minute (Tools calculator).'),
        u('Persisting collapse: repeat bolus 1–2 times and double the rate. Upper limit about 10 mL/kg in 30 minutes.'),
        u('In resuscitation keep adrenaline doses below 1 mcg/kg.'),
        s('Maximum doses: lidocaine 3 mg/kg, with adrenaline 7 mg/kg, bupivacaine 2 mg/kg (not on mucosal areas: systemic toxicity). Nerve blocks: preservative-free only.', 'blocks'),
        s('No adrenaline-containing local on end arteries (finger, ear, penis).', 'blocks'),
        s('Catheter jelly 5–7 mL female, 10–15 mL male; lidocaine 4% spray maximum 160 mg.', 'topical'),
      ],
      escalation: [u('Continue the infusion at least 10 minutes after stability.')],
      followup: [s('Stay within the maximum doses.', 'blocks')],
    },
  }),
  topic('anaesthetic-crises', 'Malignant hyperthermia and anaesthetic blood pressure', {
    extra: ['hypotension', 'hypertension'],
    abbreviations: ['MH'], aliases: ['dantrolene', 'hypotension in theatre', 'post-operative hypertension'],
    symptoms: ['rising temperature under anaesthetic', 'muscle rigidity'],
    keywords: ['dantrolene', 'ephedrine', 'phenylephrine', 'labetalol', 'alfentanil'],
    summary: 'Dantrolene 2.5 mg/kg for malignant hyperthermia; treat cause of pressure change.',
    sections: {
      assessment: [u('Rigidity, tachycardia, rising CO2 and temperature suggest malignant hyperthermia (features not printed in the STG).')],
      management: [
        u('Dantrolene 2.5 mg/kg IV; repeat to effect (each vial in 60 mL water). Above 10 mg/kg, question the diagnosis.'),
        u('Hypotension: treat cause and fluids; ephedrine 3–5 mg boluses (maximum 30 mg) or phenylephrine 50–100 mcg then 60–180 mcg/minute (reflex bradycardia: treat only by stopping the phenylephrine). Dilute first.', 'hypotension'),
        s('Hypertension: treat light anaesthesia or pain; labetalol 5–10 mg IV over 2 minutes, repeated at least 5 minutes apart, maximum 200 mg.', 'hypertension'),
        s('Blunting intubation response (pre-eclampsia): alfentanil 7.5 mcg/kg with magnesium 30 mg/kg.', 'hypertension'),
      ],
      escalation: [u('Resuscitation drugs and equipment must be immediately available.')],
      followup: [s('Give further dantrolene until heart, breathing, muscle tone and temperature settle.')],
    },
  }),
  topic('induction-relaxants', 'Induction, rapid sequence intubation and relaxants', {
    extra: ['relaxants', 'rsi', 'reversal', 'premed', 'aspiration'],
    abbreviations: ['RSI', 'NDMR'], aliases: ['intubation drugs', 'premedication', 'reversal of paralysis'],
    symptoms: ['need to intubate'],
    keywords: ['propofol', 'etomidate', 'ketamine', 'suxamethonium', 'rocuronium', 'neostigmine'],
    summary: 'Trained practitioners only. Unstable: ketamine or etomidate. Check suxamethonium contraindications.',
    sections: {
      assessment: [
        u('Do not paralyse if a difficult intubation is expected.', 'relaxants'),
        u('Suxamethonium contraindicated: neuromuscular disease, over 3 days in ICU, muscle trauma, tumour or inflammation, disuse atrophy, burns, severe infection, high potassium, malignant hyperthermia.', 'relaxants'),
      ],
      management: [
        u('Induction: propofol 1.5–2.5 mg/kg (hypotension); unstable: etomidate 0.3 mg/kg or ketamine 1–2 mg/kg. Inject over 30 seconds (over 60 seconds in the elderly), titrate to effect, support ventilation.'),
        u('Rapid sequence: suxamethonium 1–1.5 mg/kg; if contraindicated rocuronium 0.9 mg/kg.', 'rsi'),
        s('Non-depolarising relaxant, intubation dose: cisatracurium 0.1–0.15 mg/kg (can be used in renal or liver impairment) or vecuronium 0.08–0.1 mg/kg (avoid in renal or liver impairment). Later doses about a fifth, guided by nerve stimulator.', 'relaxants'),
        s('Reverse after 2 twitches: neostigmine 50 mcg/kg with atropine 20 mcg/kg (maximum 1.2 mg) or glycopyrrolate 10 mcg/kg.', 'reversal'),
        s('Premedication: lorazepam 1–2 mg (half if elderly) or midazolam 5–7.5 mg if healthy and under 65.', 'premed'),
        s('Aspiration risk: sodium citrate 0.3 M 30 mL within 30 minutes of induction.', 'aspiration'),
      ],
      escalation: [u('Resuscitation drugs and equipment must be at hand.')],
      followup: [s('Give enough volatile agent to prevent awareness while paralysed.')],
    },
  }),
  topic('perioperative-pain', 'Perioperative and post-operative pain', {
    extra: ['recovery', 'ward'],
    abbreviations: ['PCA'], aliases: ['post-op analgesia', 'surgical pain'],
    symptoms: ['pain after surgery'],
    keywords: ['paracetamol', 'tramadol', 'ibuprofen', 'diclofenac', 'morphine', 'fentanyl'],
    summary: 'Multimodal, scored regularly, prescribed before the block wears off.',
    sections: {
      assessment: [u('Score pain with a numeric scale and watch respiratory rate and sedation with opioids.', 'ward')],
      management: [
        u('Severe pain in recovery: morphine IV to 10 mg total; monitor conscious level and oximetry continuously, and respiration, heart rate and BP every 5 minutes until at least 20 minutes after the last bolus.', 'recovery'),
        s('Morphine IV: 3–5 mg, then further boluses every 5–10 minutes; total maximum 10 mg.'),
        s('High risk of respiratory depression: tramadol IV 50–100 mg over 3 minutes (specialist prescribed) instead of morphine.', 'recovery'),
        s('Mild or moderate: paracetamol, ibuprofen 400 mg 8-hourly, tramadol 50–100 mg 6-hourly (maximum 400 mg; not in head injury or epilepsy).', 'ward'),
        s('Severe: morphine 0.1–0.2 mg/kg IM 4-hourly or PCA (1 mg every 6–10 minutes), plus paracetamol and ibuprofen.', 'ward'),
        s('Nil by mouth: diclofenac 75 mg deep IM 12-hourly, 2 days maximum.', 'ward'),
        u('No NSAID if at risk of hypovolaemia, kidney impairment or GI bleeding; avoid in asthma with NSAID bronchospasm.'),
        u('No NSAID in pregnancy or breastfeeding.', 'ward'),
      ],
      escalation: [s('Elderly or frail: reduce opioid dose and lengthen interval.', 'ward')],
      followup: [s('Record pain scores with routine observations.', 'ward')],
    },
  }),
  topic('ponv', 'Post-operative nausea and vomiting', {
    routine: true, extra: ['treat'],
    abbreviations: ['PONV'], aliases: ['anti-emetic', 'vomiting after anaesthetic', 'acute dystonia'],
    symptoms: ['nausea after surgery'],
    keywords: ['dexamethasone', 'ondansetron', 'promethazine', 'metoclopramide', 'biperiden'],
    summary: 'Score risk; high risk gets prophylaxis; treat with a different class.',
    sections: {
      assessment: [s('One point each: female, non-smoker, previous PONV or motion sickness, post-op opioids (Tools calculator).')],
      management: [
        s('Prophylaxis (score 2 or more): dexamethasone 4–8 mg IV at induction, ondansetron 4–8 mg slow IV/IM at induction, or promethazine 6.25–12.5 mg at end of surgery.'),
        u('Promethazine: IV via large-bore cannula, diluted to 20 mL, over 10–20 minutes, or deep IM. Intra-arterial injection causes gangrene; extravasation or subcutaneous injection causes skin necrosis.'),
        s('Treatment: metoclopramide 5 mg under 60 kg, 10 mg otherwise, 8-hourly; hydrate.', 'treat'),
        s('Acute dystonia: biperiden 2 mg IM or IV.', 'treat'),
      ],
      escalation: [s('Ensure hydration and correct hypotension.', 'treat')],
      followup: [s('Ondansetron prolongs QT; dexamethasone raises glucose.')],
    },
  }),
  topic('neuraxial-anticoagulants', 'Spinal and epidural blocks, and anticoagulants', {
    extra: ['anticoag', 'epidural'],
    abbreviations: ['LMWH'], aliases: ['spinal anaesthetic', 'epidural haematoma', 'when to stop clexane before spinal'],
    symptoms: ['new leg weakness after spinal'],
    keywords: ['bupivacaine', 'fentanyl', 'heparin', 'warfarin'],
    summary: 'Check anticoagulant timing; new weakness after a block is a haematoma until excluded.',
    sections: {
      assessment: [u('New or worsening neurology after a block: spinal haematoma; decompression needed within 8 hours.', 'anticoag')],
      management: [
        u('Before block: therapeutic LMWH 24 hours, prophylactic LMWH 12 hours, IV heparin 4–6 hours with PTT under 40. SC heparin under 10000 units a day may proceed; higher doses: check PTT. Warfarin and antiplatelets: ask a specialist.', 'anticoag'),
        s('After: prophylactic LMWH 4 hours after the block and once the epidural catheter is removed; therapeutic LMWH after more than 24 hours, with a specialist (assess surgical bleeding risk); IV heparin after 1 hour.', 'anticoag'),
        s('Spinal: bupivacaine 0.5% up to 3 mL; caesarean: heavy bupivacaine 1.8 mL with fentanyl 10 mcg. Preservative-free only.'),
        s('Epidural: test dose 2–3 mL, then 3–5 mL fractions; bupivacaine maximum 2 mg/kg.', 'epidural'),
      ],
      escalation: [u('Consult a specialist before any block in an anticoagulated patient.', 'anticoag')],
      followup: [s('Warfarin: page 12.14 prints restart after the block (do not delay) and once the epidural catheter is removed, and also daily INR with an indwelling catheter; ask a specialist about timing.', 'anticoag')],
    },
  }),
  topic('nutrition-support', 'Nutrition support and refeeding', {
    abbreviations: ['TPN'], aliases: ['refeeding syndrome', 'tube feeding', 'parenteral nutrition'],
    symptoms: ['unable to eat', 'weakness after starting feeds'],
    keywords: ['phosphate', 'magnesium', 'potassium'],
    summary: 'Feed by gut if possible; start slowly and replace phosphate, magnesium, potassium.',
    sections: {
      assessment: [u('Refeeding syndrome (usually within 4 days): low phosphate with heart or breathing failure, arrhythmia, seizures.')],
      management: [
        u('Start feeds slowly; replace magnesium, phosphate and potassium aggressively.'),
        s('Order of choice: oral, nasogastric (post-pyloric if upper gut unusable; gastrostomy if 4 weeks or more), parenteral only in exceptional cases.'),
        s('No glutamine.'),
      ],
      escalation: [s('Involve a dietician and nutrition team.')],
      followup: [s('Review daily; withdraw parenteral feeds stepwise.')],
    },
  }),
];
