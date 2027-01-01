// DRAFT Respiratory chapter (STG chapter 16, updated 16 September 2024). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Respiratory', chapter: 'Respiratory disorders', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const RESP_TOPICS = [
  topic('asthma-chronic', 'Chronic asthma', {
    routine: true,
    abbreviations: ['ICS', 'LABA', 'PEF'], aliases: ['persistent asthma', 'asthma control', 'inhaler step-up'],
    symptoms: ['night cough', 'wheeze', 'breathlessness'],
    keywords: ['budesonide', 'salbutamol', 'salmeterol', 'fluticasone', 'formoterol', 'beclomethasone'],
    summary: 'Inhaled corticosteroid with formoterol as reliever, stepped up as needed. Check technique, adherence and triggers first.',
    sections: {
      assessment: [
        s('Asthma: onset usually under 20, allergy or family history, intermittent, worse at night, PEF rises 20% after a β2-agonist. COPD: usually over 40, slowly progressive, heavy smoking or past TB.'),
        s('Control over 4 weeks, one point each: day symptoms more than twice a week, any night waking, any activity limit, salbutamol-only reliever more than twice a week. 0 well, 1–2 partly, 3–4 uncontrolled.'),
        s('Before stepping up: inhaler technique, adherence (especially the steroid), spacer, triggers, medicines such as NSAIDs, heart disease, allergic rhinitis and reflux.'),
      ],
      management: [
        s('Symptoms under 5 days a week, no night waking, normal or mildly reduced lung function and no recent exacerbation (steps 1–2): budesonide/formoterol 160/4.5 mcg, one inhalation as needed (maximum 12 a day). No maintenance inhaler.'),
        s('Steps 1–2: return for review if maximum doses are needed for more than a week within a month.'),
        s('Symptoms most days or weekly night waking (step 3): budesonide/formoterol 160/4.5 mcg one inhalation 12-hourly, plus one as needed (maximum 12 a day in total).'),
        s('Daily symptoms with reduced lung function, or recent exacerbation (step 4): budesonide/formoterol 160/4.5 mcg two inhalations 12-hourly, plus one as needed (maximum 12 a day in total).'),
        s('On protease inhibitors use beclometasone, not budesonide, with salbutamol 200 mcg as needed. Step 1: beclometasone 200 mcg with each reliever. Step 2: 200 mcg 12-hourly. Step 3: 200 mcg 12-hourly plus formoterol 12 mcg 12-hourly. Step 4: 400 mcg 12-hourly plus formoterol 12 mcg 12-hourly.'),
        s('Salmeterol is not rapid acting and must not be used as a reliever. Formoterol as reliever only with an inhaled steroid.'),
        s('Stop smoking and reduce exposure to triggers.'),
      ],
      escalation: [
        s('Poorly controlled on step 4: refer, ideally within 4 weeks. Only as a bridge while waiting: continue current therapy and add prednisone 10 mg oral daily; not for long-term maintenance. Consider tapering if used for more than 2 weeks.'),
        s('Acute attack: follow the acute asthma topic.'),
      ],
      followup: [s('Check inhaler and spacer technique regularly. Dose may need adjusting with the seasons.')],
    },
  }),
  topic('copd-chronic', 'Chronic COPD', {
    routine: true,
    abbreviations: ['COPD', 'mMRC', 'GOLD', 'LAMA'], aliases: ['emphysema', 'chronic bronchitis', 'home oxygen', 'GOLD group'],
    symptoms: ['chronic cough', 'breathlessness', 'sputum'],
    keywords: ['spirometry', 'formoterol', 'salmeterol', 'theophylline', 'smoking'],
    summary: 'Confirm with spirometry (FEV1/FVC below 0.7). Stop smoking. Treat by GOLD group A, B or E.',
    sections: {
      assessment: [
        s('Diagnosis needs spirometry: post-bronchodilator FEV1/FVC below 0.7.'),
        s('mMRC: 0 breathless only with strenuous exercise; 1 hurrying or slight hill; 2 walks slower than peers; 3 stops after about 91 m or a few minutes; 4 too breathless to leave home or when dressing.'),
        s('Group A: mMRC 0–1 and fewer than 2 exacerbations, none admitted. Group B: mMRC 2 or more, same exacerbations. Group E: 2 or more exacerbations, or 1 admission, in the past year.'),
      ],
      management: [
        s('Stopping smoking and avoiding noxious particles is the mainstay: ask and advise at every visit.'),
        s('All groups: salbutamol 200 mcg 6-hourly as needed, with a large-volume spacer if technique is poor.'),
        s('Group B: add formoterol 12 mcg 12-hourly.'),
        s('Group E with eosinophils below 0.1 × 10⁹/L: add formoterol. With 0.1 or more: add salmeterol/fluticasone 50/250 mcg 12-hourly. Do not measure eosinophils while on oral steroids.'),
        s('On protease inhibitors: replace the combination with beclometasone 400 mcg plus formoterol 12 mcg 12-hourly.'),
        s('Still poorly controlled: theophylline slow release 200 mg at night with specialist advice, stopped if no benefit after 12 months. Oral steroids are not recommended for stable disease.'),
      ],
      escalation: [
        s('Refer for home oxygen: PaO2 below 7.3 kPa (55 mmHg) and not smoking for at least 3 months.'),
        s('Also refer: recent respiratory failure or cor pulmonale, symptoms out of proportion, onset under 40, little or no smoking, 2 or more exacerbations a year, or treatment failure.'),
      ],
      followup: [
        s('Annual influenza vaccine. Check inhaler technique and review lung function, symptoms, exacerbations and comorbidities.'),
        s('Before elective surgery optimise treatment; if needed prednisone 30 mg daily for no longer than 5 days, keep inhaled therapy, salbutamol 200 mcg 30 minutes before intubation.'),
      ],
    },
  }),
  topic('bronchiectasis', 'Bronchiectasis', {
    abbreviations: ['AFB', 'MCS'], aliases: ['infective exacerbation', 'chest physiotherapy'],
    symptoms: ['chronic purulent sputum', 'haemoptysis', 'cough'],
    keywords: ['amoxicillin/clavulanic acid', 'ceftriaxone', 'ciprofloxacin', 'Pseudomonas'],
    summary: 'Daily chest clearance. Antibiotics only for sepsis or more purulent or more plentiful sputum, guided by culture.',
    sections: {
      assessment: [
        u('Antibiotics only with signs of sepsis such as fever, or increasing sputum purulence or volume. Send sputum for microscopy and culture.'),
        s('Poor response: sputum AFB smear and culture (non-tuberculous mycobacteria are missed by Xpert); TB-NAAT if TB is possible.'),
      ],
      management: [
        u('More severely ill: admit; ceftriaxone 2 g IV daily until afebrile for 24 hours, then amoxicillin/clavulanic acid 875/125 mg 12-hourly.'),
        s('Stable, before culture: amoxicillin/clavulanic acid 875/125 mg 12-hourly for 10 days or longer. Severe penicillin allergy: azithromycin 500 mg daily for 10 days. Up to two weeks may be needed.'),
        s('Pseudomonas on culture: ciprofloxacin 750 mg 12-hourly for 7 days.'),
        s('Penicillin allergy and unable to take oral: discuss with a specialist; moxifloxacin 400 mg IV then oral, 7 days in total.'),
        s('Chest clearance 20 minutes morning and night, more during infection. Bronchodilators if obstructed. Inhaled steroids are not indicated unless there is asthma.'),
      ],
      escalation: [u('Refer for major haemoptysis, possible foreign body, or assessment for surgery. Consult for frequent severe exacerbations.')],
      followup: [s('Annual influenza vaccine. Seek care early for new infection.')],
    },
  }),
  topic('lung-abscess-empyema', 'Lung abscess and empyema', {
    extra: ['empyema'],
    abbreviations: ['ICD', 'MCS'], aliases: ['pus in pleura', 'intercostal drain', 'parapneumonic effusion', 'cavity'],
    symptoms: ['fever', 'foul sputum', 'pleuritic pain'],
    keywords: ['amoxicillin/clavulanic acid', 'moxifloxacin', 'drainage'],
    summary: 'Empyema needs early complete drainage. Abscess needs postural drainage and 4–6 weeks of antibiotics.',
    sections: {
      assessment: [
        u('Aspirate and analyse all pleural effusions. Tube drainage if pH below 7.2, bacteria seen, or pus.', 'empyema'),
        s('Empyema is secondary: pneumonia (especially aspiration), lung abscess, TB, bacteraemia, chest or oesophageal injury.', 'empyema'),
      ],
      management: [
        u('Empyema: early and complete drainage with an intercostal drain.', 'empyema'),
        u('Empyema from pneumonia: antibiotics as for community-acquired pneumonia, continued until drainage is complete.', 'empyema'),
        s('Empyema not from pneumonia: amoxicillin/clavulanic acid 1.2 g IV 8-hourly until afebrile 24 hours, then 875/125 mg 12-hourly until drainage complete. Severe penicillin allergy: moxifloxacin 400 mg daily.', 'empyema'),
        u('Lung abscess: amoxicillin/clavulanic acid 1.2 g IV 8-hourly until afebrile 24 hours, then 875/125 mg 12-hourly. Severe penicillin allergy: moxifloxacin 400 mg IV daily until afebrile 24 hours, then 400 mg oral daily.'),
        s('Abscess: usually 4–6 weeks of therapy. Postural drainage and chest clearance 20 minutes 6-hourly, and nutrition.'),
      ],
      escalation: [
        s('Abscess: refer if no response, X-ray not improving, empyema or severe haemoptysis.'),
        s('Empyema: refer if loculated or poorly drained, or chronic with pleural thickening (decortication).', 'empyema'),
      ],
      followup: [s('Abscess: repeat chest X-ray every 1–2 weeks until the fluid level goes and the cavity shrinks.')],
    },
  }),
  topic('aspiration-pneumonia', 'Aspiration pneumonia', {
    abbreviations: ['HAP'], aliases: ['aspiration pneumonitis', 'inhaled vomit'],
    symptoms: ['cough after choking', 'fever', 'reduced consciousness'],
    keywords: ['amoxicillin/clavulanic acid', 'moxifloxacin', 'swallow'],
    summary: 'Pneumonitis alone does not need antibiotics. Pneumonia: amoxicillin/clavulanic acid until sepsis settles.',
    sections: {
      assessment: [
        s('Suspect with reduced consciousness (alcohol, overdose, epilepsy, stroke) or swallowing problems.'),
        s('Pneumonitis within hours of aspirating gastric acid: antibiotics do not help unless there is infection.'),
      ],
      management: [
        u('Pneumonia: amoxicillin/clavulanic acid 1.2 g IV 8-hourly until afebrile and stable for 24 hours, then 875/125 mg oral 12-hourly. Continue until no features of sepsis.'),
        u('Severe penicillin allergy: moxifloxacin 400 mg IV daily until afebrile 24 hours, then oral.'),
        s('Developing more than 48 hours after admission: treat as hospital-acquired pneumonia.'),
      ],
      escalation: [u('Refer: low oxygen not corrected by face mask, suspected foreign body or chemical pneumonia, or not resolving.')],
      followup: [s('Watch for lung abscess and empyema, which are more frequent after aspiration.')],
    },
  }),
  topic('tuberculosis', 'Tuberculosis, drug-sensitive (lung and pleura)', {
    routine: true,
    extra: ['pleural'],
    abbreviations: ['TB', 'RHZE', 'RH', 'INH', 'LAM', 'PLHIV'], aliases: ['pulmonary TB', 'TB pleurisy', 'pleural effusion', 'TB treatment doses'],
    symptoms: ['cough', 'night sweats', 'weight loss', 'fever', 'haemoptysis'],
    keywords: ['rifampicin', 'isoniazid', 'pyrazinamide', 'ethambutol', 'pyridoxine', 'Xpert'],
    summary: '2 months RHZE then 4 months RH, by weight. Test for HIV, notify, check the latest national TB guideline.',
    sections: {
      assessment: [
        s('Diagnose by TB-NAAT on sputum. Xpert Ultra tests only rifampicin resistance. A negative result does not rule out TB in people with HIV: investigate further and consider empiric treatment.'),
        s('Treated for TB before (especially within 2 years): confirm a positive NAAT with culture.'),
        s('Urine LAM: all admitted patients with HIV being investigated for TB; outpatients with HIV and symptoms if CD4 200 or less, advanced disease or serious illness. Sputum induction with sodium chloride 5% if unable to produce.'),
        s('Pleural effusion: tap it. A lymphocytic exudate is enough to start treatment where TB is common, especially with HIV. Biopsy if over 50, possible malignancy or atypical.', 'pleural'),
      ],
      management: [
        s('Rifampicin-sensitive: RHZE (150/75/400/275 mg) for 2 months, then RH for 4 months.'),
        s('Daily RHZE tablets by current weight, age 12 and over (reweigh and adjust): 25 to under 30 kg 2; 30 to under 40 kg 3; 40 to under 65 kg 4; 65 kg and over 5.'),
        s('Continuation phase: the same number of RH 150/75 tablets (2, 3, 4 or 5). RH 300/150 instead: 1 tablet at 25 to under 30 kg, 2 at 40 to under 65 kg; not for the other bands.'),
        s('Age 12 to under 15 with non-severe TB: may qualify for 4 months in total (2 RHZE, 2 RH). If unsure, treat for 6 months.'),
        s('At high risk of neuropathy (HIV, diabetes, alcohol): pyridoxine 25 mg daily while on isoniazid.'),
        u('On dolutegravir: give it twice daily (12-hourly) with rifampicin, and until 2 weeks after rifampicin stops.'),
        s('eGFR below 30: ethambutol 15–25 mg/kg and pyrazinamide 20–30 mg/kg three times a week. Rifampicin and isoniazid need no change. The STG gives an example: RHZE Monday, Wednesday and Friday, RH on the other days.'),
        u('Jaundice, or nausea, malaise or right upper abdominal pain: check ALT and bilirubin. If jaundiced, or ALT cannot be done within 24 hours, withhold TB treatment and cotrimoxazole (if prescribed) while awaiting results; review other medicines. Consult an expert.'),
        u('Change in vision: stop ethambutol at once and refer to ophthalmology urgently.'),
        u('Erythematous rash with fever, blistering, mucosal involvement or hepatitis: stop all TB medicines urgently. Mild itchy rash only: treat symptoms.'),
        u('Petechial rash: check platelets. Thrombocytopenia: stop rifampicin and discuss with an expert.'),
        s('Peripheral neuropathy: start or increase pyridoxine to 50 mg daily (avoid doses above 100 mg daily). Worsening: discuss with an expert.'),
        s('Pleural TB is treated the same way. Large effusion with breathlessness: drain no more than 1 L at a time. TB empyema needs an intercostal drain.', 'pleural'),
      ],
      escalation: [
        s('Possible resistance (previous treatment, prisoner, health worker): test for isoniazid resistance if the NAAT does not.'),
        s('Pleural: refer if not improved on X-ray after 3 months or worse, loculated empyema, or bronchopleural fistula beyond 6 weeks.', 'pleural'),
      ],
      followup: [
        s('Send sputum AFB at diagnosis to monitor treatment (not NAAT). Test everyone for HIV; with HIV give cotrimoxazole prophylaxis.'),
        s('Sputum smear at 7 and 23 weeks to follow response.'),
        s('7 weeks negative: start continuation phase at the end of week 8. Positive: reassess, counsel on adherence, repeat TB-NAAT, culture and DST, continue RHZE one more month; if susceptible, repeat smear at 11 weeks and, if negative, start continuation phase at the end of week 12.'),
        s('23 weeks negative: stop at the end of week 24 (cured). Positive: treatment failure; stop TB treatment, repeat TB-NAAT, culture and DST; if susceptible restart with counselling and support.'),
        u('Drug resistance detected at either check: treat as drug-resistant TB.'),
        s('Notify. Screen contacts for TB: anyone who shared an enclosed space for a night or more, or for frequent or long daytime periods, while the patient was untreated or in the 3 months before treatment.'),
        s('Rifampicin weakens combined pills and implants: advise an intrauterine device or injectable contraception.'),
        s('Pleural TB on empiric treatment: symptoms should settle within 2 weeks and X-ray improve by 6 weeks.', 'pleural'),
      ],
    },
  }),
  topic('tuberculosis-resistant', 'Drug-resistant tuberculosis', {
    extra: ['rr'],
    abbreviations: ['MDR', 'RR-TB', 'XDR', 'INH'], aliases: ['MDR TB', 'isoniazid monoresistance', 'rifampicin resistance'],
    symptoms: ['persisting cough', 'failing TB treatment'],
    keywords: ['levofloxacin', 'bedaquiline', 'linezolid'],
    summary: 'Confirm resistance with a laboratory test. Watch the QTcF. Rifampicin-resistant TB follows the national drug-resistant TB guideline.',
    sections: {
      assessment: [
        s('Rifampicin resistance on Xpert Ultra is enough to start RR treatment while a second specimen goes for drug-resistance (reflex) testing.', 'rr'),
        s('Pre-XDR: rifampicin plus a fluoroquinolone. XDR: those plus bedaquiline or linezolid.', 'rr'),
      ],
      management: [
        s('Isoniazid monoresistance (fluoroquinolone sensitive): standard RHZE plus levofloxacin daily (24 to under 30 kg 500 mg; 30 to under 46 kg 750 mg; 46 kg and over 1000 mg) for at least 6 months. High risk of neuropathy: pyridoxine 25 mg daily.'),
        s('If isoniazid is contraindicated: rifampicin 10 mg/kg, ethambutol 15 mg/kg, pyrazinamide 25 mg/kg and levofloxacin by weight, daily.'),
        s('RR and pre-XDR TB, not pregnant, 15 or older, lung or non-severe extrapulmonary: BPaL-L for 24 weeks. Bedaquiline 400 mg daily for 2 weeks then 100 mg daily; pretomanid 200 mg daily; linezolid 600 mg daily (30–35 kg 300 mg); levofloxacin 750 mg (30–45 kg) or 1000 mg (46 kg and over), stopped if fluoroquinolone resistant.', 'rr'),
        s('Not eligible for BPaL-L: TB meningitis, bone or disseminated TB, resistance to these medicines, pregnancy, under 15. Follow the latest national drug-resistant TB guideline.', 'rr'),
        s('Linezolid: check blood counts, nerves and vision. Interrupt if Hb below 8 in the first 8 weeks; stop until recovery if platelets below 50 or neutrophils below 0.75, excluding other causes; discuss any interruption with NCAC or an expert.', 'rr'),
        s('Linezolid neuropathy interfering with daily activities: stop linezolid (before 8 weeks, discuss with an expert). Milder: treat symptoms, avoiding amitriptyline and carbamazepine.', 'rr'),
        u('Linezolid, falling visual acuity: withhold and refer to ophthalmology.', 'rr'),
        u('Hyperlactataemia or lactic acidosis: admit and stop linezolid immediately.', 'rr'),
        u('Severe rash (blistering, mucosal involvement, fever, unwell or hepatitis): stop treatment, admit and discuss with NCAC or an expert. Mild rash: continue.', 'rr'),
        u('QTcF 450 ms or more with symptoms (fainting, chest pain, palpitations, dizziness): admit and withhold all medicines that may prolong QT until the cause is assessed.', 'rr'),
        s('QTcF 450 to under 470 ms, no symptoms: continue monthly checks. Stop other QT-prolonging medicines where possible.', 'rr'),
        s('QTcF 470 to under 500 ms, no symptoms: repeat the ECG at rest the same day. If unchanged, repeat weekly until stable; check TSH, check and correct electrolytes, and stop other QT-prolonging medicines where possible.', 'rr'),
        u('QTcF 500 ms or more, no symptoms: repeat the ECG at rest the same day. If still 500 or more, withhold all QT-prolonging medicines and all TB medicines, check TSH, correct electrolytes and discuss with an expert.', 'rr'),
        u('Possible liver injury (nausea, vomiting, right upper abdominal pain, jaundice): check ALT. If jaundiced, or ALT cannot be done within 24 hours, stop treatment while awaiting results. Stop BPaL-L and all other liver-toxic medicines if ALT is over 5 times the upper limit, or over 3 times with symptoms.', 'rr'),
        u('Then start a background regimen of linezolid, clofazimine, terizidone and delamanid. When ALT is below 100 IU/L, rechallenge levofloxacin, then pretomanid, then bedaquiline, 5–7 days apart, checking liver function before each. Success: stop the background medicines and continue BPaL-L. Failed rechallenge: discuss with an expert.', 'rr'),
      ],
      escalation: [
        u('XDR-TB: discuss with the National Clinical Advisory Committee (NCAC@witshealth.co.za) and refer to a TB hospital.', 'rr'),
        s('Resistant to both isoniazid and a fluoroquinolone: discuss with an expert.'),
      ],
      followup: [s('Airborne infection control, and screen close contacts.', 'rr')],
    },
  }),
];
