// DRAFT Blood chapter (STG chapter 2). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Haematology', chapter: 'Blood and blood-forming organs', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const BLOOD_TOPICS = [
  topic('febrile-neutropenia', 'Febrile neutropenia', {
    abbreviations: ['ANC'], aliases: ['neutropenic sepsis', 'neutropenic fever'],
    symptoms: ['fever', 'neutropenia', 'on chemotherapy'],
    keywords: ['ceftriaxone', 'gentamicin', 'meropenem', 'piperacillin/tazobactam'],
    summary: 'Medical emergency: cultures, then antibiotics at once.',
    sections: {
      assessment: [
        u('Neutrophils below 0.5 × 10⁹/L with temperature above 38 °C for over an hour, or one of 38.3 °C. Investigate any septic neutropenic patient.'),
        u('Take cultures before antibiotics, without delaying them.'),
      ],
      management: [
        u('Within 48 hours of admission: ceftriaxone 1 g daily plus gentamicin 6 mg/kg daily.'),
        u('Line or skin infection suspected: add vancomycin 25–30 mg/kg load, then 15–20 mg/kg 12-hourly.'),
        u('After 48 hours in hospital (follow local sensitivities): meropenem 1 g 8-hourly or imipenem/cilastatin 1 g 8-hourly; or piperacillin/tazobactam 4.5 g 6-hourly plus amikacin 15 mg/kg daily; or cefepime 2 g 12-hourly.'),
        u('No response after 5–7 days, with a haematologist or infectious disease specialist: add amphotericin B 1 mg/kg IV daily in dextrose 5% over 4 hours; keep well hydrated (nephrotoxic).'),
        s('Stop medicines that cause neutropenia (carbimazole, clozapine, cotrimoxazole, penicillins, carbamazepine, valproate); consider removing central lines.'),
      ],
      escalation: [u('Consult haematology or oncology in all cases.')],
      followup: [s('Neutrophils above 0.5: continue 2 days after fever settles. Still 0.5 or less: 7 days after fever settles.')],
    },
  }),
  topic('anaemia-iron', 'Anaemia and iron deficiency', {
    routine: true, extra: ['general'],
    abbreviations: ['MCV', 'MCH', 'Hb'], aliases: ['iron deficiency', 'IV iron', 'iron sucrose', 'low haemoglobin'],
    symptoms: ['pallor', 'fatigue', 'breathlessness'],
    keywords: ['ferrous sulfate', 'ferrous fumarate', 'iron sucrose', 'transfusion'],
    summary: 'Confirm with ferritin, find the source, oral iron until 3 months after Hb is normal.',
    sections: {
      assessment: [
        s('Hb reference: men 13–17 g/dL, women 12–15. MCV below 80 microcytic, above 100 macrocytic.', 'general'),
        s('Low ferritin confirms. Consider upper and lower endoscopy in all men, postmenopausal women and non-responders.'),
      ],
      management: [
        u('Transfuse for heart failure or severe breathlessness, active bleeding, or before urgent surgery.'),
        s('Ferrous sulfate 170 mg or fumarate 200 mg 12-hourly on an empty stomach (with meals if gastrointestinal side effects); not with tea, antacids, calcium or milk. Poorly tolerated: alternate days with meals.'),
        s('IV iron, with a specialist, only if oral fails (3 months), not tolerated, not expected to work, or from 36 weeks pregnant: iron sucrose 200 mg in 200 mL sodium chloride 0.9% over 30 minutes, up to 3 times a week. Too-fast infusion can cause hypotension. Have anaphylaxis equipment ready.'),
        s('Total IV dose (mg) = 0.66 × weight × (100 − Hb × 100 ÷ 14.8); the Tools calculator does this.'),
      ],
      escalation: [s('Refer if still anaemic despite adherence and optimal therapy.')],
      followup: [s('Hb should rise at least 2 g/dL in a month. Continue 3 months after normal.')],
    },
  }),
  topic('anaemia-other', 'Megaloblastic, haemolytic and aplastic anaemia', {
    extra: ['chronic', 'haemolytic', 'aplastic', 'mds'],
    abbreviations: ['B12', 'G6PD', 'MDS'], aliases: ['vitamin B12', 'folate deficiency', 'autoimmune haemolysis', 'pancytopenia', 'anaemia of chronic disease'],
    symptoms: ['macrocytosis', 'jaundice', 'neuropathy', 'bruising with infection'],
    keywords: ['folic acid', 'vitamin B12', 'prednisone'],
    summary: 'Give B12 with folate until levels are known. Haemolysis or pancytopenia: specialist early.',
    sections: {
      assessment: [
        s('Take B12 and red cell folate before treating. Hydroxycarbamide, methotrexate, zidovudine, azathioprine, valproate and phenytoin can cause macrocytosis without deficiency; long-term metformin can cause B12 deficiency.'),
        s('Haemolysis: reticulocytes, LDH, unconjugated bilirubin, low haptoglobin, smear, Coombs test, HIV.', 'haemolytic'),
        s('Anaemia of chronic disease: normocytic; transferrin saturation below 20% suggests added iron lack.', 'chronic'),
      ],
      management: [
        u('Never folate alone before B12 is known (can cause permanent neurological damage).'),
        s('Folate 5 mg daily. Uncomplicated: B12 1 mg IM alternate days for 1–2 weeks, weekly until count normal, then monthly for life. Serious complications: B12 1 mg IM daily for 1 week, weekly for 1 month, then monthly for life. Watch potassium.'),
        u('Life-threatening haemolysis: transfuse the most compatible unit and get specialist advice urgently; warm blood for cold agglutinins.', 'haemolytic'),
        s('Autoimmune haemolysis (specialist): prednisone 1 mg/kg until Hb above 10, then taper slowly. Folate 5 mg.', 'haemolytic'),
        s('G6PD deficiency: avoid aspirin, sulphonamides, cotrimoxazole, dapsone, methylene blue, primaquine.', 'haemolytic'),
        s('Chronic disease: treat the cause; iron or vitamins only for proven deficiency.', 'chronic'),
      ],
      escalation: [
        u('Suspected aplastic anaemia: discuss all; support with blood products for transfer.', 'aplastic'),
        s('Refer myelodysplasia (leucodepleted blood).', 'mds'),
      ],
      followup: [s('Total gastrectomy or ileal resection: B12 1 mg every second month for life.')],
    },
  }),
  topic('sickle-cell', 'Sickle cell crisis', {
    abbreviations: ['SCD'], aliases: ['vaso-occlusive crisis', 'sickle cell disease'],
    symptoms: ['bone pain', 'chest pain', 'anaemia'],
    keywords: ['oxygen', 'enoxaparin', 'folic acid', 'hydroxyurea'],
    summary: 'Fluids, oxygen, strong analgesia, VTE prophylaxis; specialist advice.',
    sections: {
      assessment: [u('Look for triggers (dehydration, infection) and severe events: acute chest syndrome, stroke, severe anaemia.')],
      management: [
        u('IV fluids, oxygen to maintain saturation, adequate analgesia.'),
        u('Enoxaparin 40 mg SC daily (20 mg if eGFR below 30; morbid obesity: dose with a specialist) or heparin 5000 units SC 12-hourly.'),
        s('Transfuse only for severe anaemia, with specialist advice.'),
        s('Long term: folic acid 5 mg; pneumococcal and Haemophilus vaccines; hydroxycarbamide (hydroxyurea) for severe disease (specialist).'),
      ],
      escalation: [u('Manage crises with a specialist.')],
      followup: [s('Refer all to a specialised centre.')],
    },
  }),
  topic('haemophilia', 'Haemophilia and von Willebrand disease', {
    extra: ['haemA', 'haemB', 'vwd'],
    abbreviations: ['FVIII', 'FIX', 'VWD'], aliases: ['bleeding disorder', 'factor VIII', 'factor IX', 'haemarthrosis'],
    symptoms: ['joint bleed', 'bleeding after trauma', 'nosebleeds'],
    keywords: ['factor VIII', 'tranexamic acid', 'plasma'],
    summary: 'Give factor first. No IM injections or NSAIDs. Call the Haemophilia Treatment Centre.',
    sections: {
      assessment: [
        u('Joint pain or tingling in a known patient means bleeding. Major: head, neck or throat, gut, severe injury, muscle compartment (e.g. forearm, calf), advanced joint or soft tissue, hip or iliopsoas.'),
        s('Prolonged aPTT with normal INR. Mild above 5 to below 40%, moderate 1–5%, severe below 1%.'),
      ],
      management: [
        u('Haemophilia A: factor VIII IV minor bleed 20–40 units/kg (still bleeding after 12 hours: consult the centre); major 40–50 units/kg; head bleed 40–50 units/kg 6-hourly.', 'haemA'),
        u('Joint bleed: give factor until pain-free with normal range of movement; haemophilia A major bleeds 12-hourly, minor bleeds may be daily.'),
        u('Haemophilia B: factor IX minor 40 units/kg; major 60 units/kg.', 'haemB'),
        u('Serious bleed with no factor: lyophilised or fresh frozen plasma 15 mL/kg over 20–30 minutes.'),
        u('No NSAIDs or aspirin, IM injections, joint aspiration, femoral stabs, arterial samples, or central lines unless life-saving.'),
        s('Joint: ice 5 minutes on, 10 off; rest, splint (no full cast). Mucosal bleed: tranexamic acid 1–1.5 g 6–8-hourly.'),
        s('Von Willebrand: mild bleeding tranexamic acid 1 g 6–8-hourly; more severe mucosal bleeding: consult the centre; surgery or major trauma: factor VIII containing von Willebrand factor 30 IU/kg IV 12-hourly for 48–72 hours (major surgery 7–10 days).', 'vwd'),
      ],
      escalation: [u('All major bleeds are admitted and discussed promptly with the Haemophilia Treatment Centre.')],
      followup: [s('Severe disease: prophylaxis 25 units/kg twice weekly; yearly centre review; alert bracelet.', 'haemA')],
    },
  }),
  topic('thrombocytopenia-dic', 'Low platelets: ITP, TTP and DIC', {
    extra: ['ttp', 'dic'],
    abbreviations: ['ITP', 'TTP', 'HUS', 'DIC'], aliases: ['thrombocytopenia', 'microangiopathic haemolysis', 'disseminated intravascular coagulation'],
    symptoms: ['petechiae', 'bleeding', 'confusion with anaemia'],
    keywords: ['prednisone', 'plasma', 'platelets', 'cryoprecipitate'],
    summary: 'Look at the smear. Fragments with low platelets is TTP until proven otherwise: plasma urgently.',
    sections: {
      assessment: [
        u('Fragments plus low platelets is enough to consider TTP-HUS; test HIV.', 'ttp'),
        s('ITP: other counts and clotting normal; exclude medicines, SLE, HIV.'),
        u('DIC: long INR and PTT, low platelets and fibrinogen, raised D-dimer.', 'dic'),
      ],
      management: [
        u('TTP: lyophilised or fresh frozen plasma 30 mL/kg/day in 3–4 doses; urgent ART if HIV. Platelets only after specialist advice.', 'ttp'),
        s('ITP: prednisone 1 mg/kg daily until platelets normal, then taper slowly. HIV-associated: also fast-track ART. No treatment needed if no symptoms and above 30.'),
        u('ITP with life-threatening bleeding: platelets 1 unit and methylprednisolone succinate (not acetate) 1 g IV daily for 3 days.'),
        u('DIC: treat the cause. Platelets if below 20 or bleeding; cryoprecipitate 1 unit per 10 kg for low fibrinogen; plasma 15 mL/kg, repeated 8-hourly as needed.', 'dic'),
      ],
      escalation: [u('Discuss all TTP with a haematologist urgently.', 'ttp'), s('ITP not responding to steroids: haematology.')],
      followup: [s('Avoid NSAIDs and IM injections; alert bracelet.')],
    },
  }),
  topic('vte-prophylaxis', 'VTE prophylaxis in hospital', {
    routine: true,
    abbreviations: ['VTE', 'DOAC', 'LMWH'], aliases: ['DVT prophylaxis', 'thromboprophylaxis', 'rivaroxaban interactions'],
    symptoms: ['immobile patient', 'before surgery'],
    keywords: ['rivaroxaban', 'enoxaparin', 'heparin', 'aspirin'],
    summary: 'Assess every admission. Medical high risk: rivaroxaban 10 mg, or enoxaparin 40 mg.',
    sections: {
      assessment: [
        s('Patient risk: previous VTE, cancer, HIV, TB treatment, age over 60, BMI over 30, heart failure, oestrogen, nephrotic.'),
        s('Medical high risk: stroke with paralysis, ventilated COPD, sepsis, ICU, debilitating illness.'),
        u('Check bleeding risk: active or high risk of bleeding (severe liver disease, peptic ulcer, tumour at high risk of bleeding, lung cavity with recent haemoptysis), coagulopathy, uncontrolled hypertension, eye, brain or spinal surgery, other anticoagulant or antiplatelet.'),
      ],
      management: [
        s('Medical: rivaroxaban 10 mg daily with food while admitted; if rivaroxaban is contraindicated, enoxaparin 40 mg SC daily (20 mg if eGFR below 30) or heparin 5000 units SC 12-hourly.'),
        s('Hip replacement: rivaroxaban from 6–10 hours, up to 10 days, then aspirin 150 mg for 28 days. Knee: rivaroxaban 2–7 days then aspirin, 14 days total.'),
        s('Fracture surgery, low-moderate risk: aspirin 150 mg daily from more than 12 hours after surgery, for 14 days or until mobile; high risk: enoxaparin 40 mg SC daily. Non-operative pelvic or acetabular fracture: up to 35 days.'),
        s('Other major surgery, or orthopaedic patients who cannot take aspirin or rivaroxaban: enoxaparin 40 mg SC daily (20 mg if eGFR below 30) or heparin 5000 units SC 12-hourly while admitted.'),
        u('Neuraxial or LP: wait 24 hours after rivaroxaban or therapeutic enoxaparin, 12 after prophylactic enoxaparin.'),
        s('Rivaroxaban: not with ketoconazole or ritonavir; use warfarin with rifampicin; switch enzyme-inducing antiseizure medicines or use warfarin. Not below eGFR 15.'),
      ],
      escalation: [s('Morbid obesity: individualise with a specialist.')],
      followup: [s('Avoid dehydration; mobilise early; mechanical measures.')],
    },
  }),
  topic('vte-treatment', 'Deep vein thrombosis and anticoagulation', {
    extra: ['general'],
    abbreviations: ['DVT', 'PE', 'HIT', 'INR'], aliases: ['venous thrombosis', 'rivaroxaban dose', 'enoxaparin dose', 'warfarin start', 'heparin induced thrombocytopenia'],
    symptoms: ['swollen leg', 'calf pain'],
    keywords: ['rivaroxaban', 'enoxaparin', 'warfarin'],
    summary: 'Rivaroxaban 15 mg twice daily for 3 weeks then 20 mg. Heparin plus warfarin if rivaroxaban cannot be used.',
    sections: {
      assessment: [
        s('Confirm with imaging (duplex). Consider cellulitis, ruptured Baker cyst, muscle tear.', 'general'),
        u('Haemodynamically unstable pulmonary embolism: discuss thrombolysis.', 'general'),
      ],
      management: [
        u('Rivaroxaban 15 mg twice daily with food 3 weeks, then 20 mg daily for 3 months (6 months or more if high risk; after 6 months consider 10 mg daily unless still at high risk of recurrence).'),
        u('No rivaroxaban with ketoconazole or protease inhibitors such as ritonavir: use warfarin with INR monitoring. Rifampicin: warfarin for the duration of TB treatment. Phenytoin or carbamazepine: switch the antiseizure medicine (e.g. lamotrigine), or warfarin if not possible.'),
        u('Pregnancy: enoxaparin 1 mg/kg SC 12-hourly, not rivaroxaban; no warfarin except valve disease or AF (see VTE in pregnancy).'),
        s('Creatinine clearance 15–50: maintenance 15 mg if bleeding risk. eGFR below 15: rivaroxaban not recommended.'),
        u('No rivaroxaban with mechanical valve, rheumatic AF or triple-positive antiphospholipid syndrome; warfarin is preferred in any antiphospholipid syndrome.'),
        u('Alternative: enoxaparin 1.5 mg/kg daily or 1 mg/kg 12-hourly (eGFR below 30: 1 mg/kg daily) with warfarin 5 mg; overlap at least 5 days and until INR 2–3 for 24 hours.'),
        s('Warfarin: INR at 48 hours, then every 1–2 days until 2–3; continue 3 months if the cause has resolved. Morbid obesity: individualise enoxaparin with a specialist.'),
        u('Platelets fall by half 5–10 days into heparin: HIT. Stop heparin and discuss.'),
        s('Warfarin to rivaroxaban: stop warfarin; start 20 mg once INR is 2.5 or less.'),
      ],
      escalation: [s('First unprovoked DVT: discuss duration with a specialist.')],
      followup: [s('Contraception on warfarin or rivaroxaban; INR below 1.5 before major procedures.')],
    },
  }),
  topic('vte-pregnancy', 'VTE in pregnancy and after delivery', {
    abbreviations: ['VTE', 'LMWH', 'PPH'], aliases: ['pregnancy DVT', 'postpartum thromboprophylaxis'],
    symptoms: ['swollen leg in pregnancy', 'breathless after delivery'],
    keywords: ['enoxaparin', 'rivaroxaban', 'warfarin'],
    summary: 'Enoxaparin: treatment 1 mg/kg 12-hourly; prophylaxis 40 mg (60 mg at 100 kg or more).',
    sections: {
      assessment: [
        s('Reassess risk early in pregnancy, on any admission, at delivery and after.'),
        s('Previous VTE: prophylaxis through pregnancy to 6 weeks after. Emergency caesarean, BMI over 40, long stay or IV drug use: at least 5 days after delivery. Two or more intermediate factors: same.'),
      ],
      management: [
        u('Acute VTE: enoxaparin 1 mg/kg 12-hourly; stop 24 hours before planned delivery; continue 6 weeks after and at least 3 months.'),
        s('Prophylaxis: enoxaparin 40 mg daily (100 kg or more: 60 mg), from 6–12 hours after delivery.'),
        u('Stop injections if vaginal bleeding or labour starts; avoid spinal for 12 hours after a prophylactic dose.'),
        s('Puerperium, treating VTE: LMWH preferred; rivaroxaban 20 mg daily may replace it from day 5 to complete 3 months if injections are a barrier. Warfarin is safe in breastfeeding but has more complications; keep treatment-dose LMWH until INR is 2–3.'),
        s('No warfarin in pregnancy except valve disease or AF.'),
      ],
      escalation: [u('Consult: HIT, thrombophilia, heart or lung disease, SLE, cancer, inflammatory conditions, nephrotic syndrome, sickle cell, antiphospholipid syndrome.')],
      followup: [s('Contraception on warfarin or rivaroxaban.')],
    },
  }),
];
