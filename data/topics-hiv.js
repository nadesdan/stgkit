// DRAFT HIV and AIDS chapter (STG chapter 10, updated 26 February 2026). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'HIV', chapter: 'HIV and AIDS', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const HIV_TOPICS = [
  topic('art-regimens', 'Starting and choosing ART', {
    routine: true,
    abbreviations: ['ART', 'TLD', 'TDF', '3TC', 'DTG', 'ABC', 'AZT', 'EFV'], aliases: ['antiretroviral therapy', 'first line regimen', 'HIV treatment', 'dolutegravir', 'rifampicin interaction'],
    symptoms: ['new HIV diagnosis'],
    keywords: ['tenofovir', 'lamivudine', 'dolutegravir', 'timing', 'interactions', 'metformin'],
    summary: 'Treat everyone. First line is TDF + 3TC + DTG, same day unless TB or cryptococcal meningitis.',
    sections: {
      assessment: [
        s('Eligible: all adults with confirmed HIV, any CD4 or stage; immediately in pregnancy and breastfeeding.'),
        s('Baseline: second HIV test, WHO stage, CD4, HBsAg, creatinine (if TDF), Hb, pregnancy, TB screen and sputum TB-NAAT, mental health, STIs, cervical screening.'),
        s('CD4 below 200: cryptococcal antigen (LP if positive) and cotrimoxazole; urine LAM if symptomatic or admitted.'),
        s('TB: start TB treatment first; ART within 2 weeks if CD4 below 50, otherwise at 8 weeks. TB meningitis: 8 weeks. Cryptococcal meningitis: 4–6 weeks after antifungals. Antigen positive with a normal LP: no delay.'),
      ],
      management: [
        s('First line, 30 kg or more: TDF 300 mg + 3TC 300 mg + DTG 50 mg daily (TLD).'),
        s('On rifampicin: add DTG 50 mg 12 hours after the TLD dose (or use TDF + FTC + EFV); continue the extra dose until 2 weeks after rifampicin stops.'),
        s('Cannot take DTG: TDF + 3TC or FTC + EFV. Neither DTG nor EFV: TDF + 3TC or FTC + ATV/r.'),
        s('eGFR below 50: no TDF. Hepatitis B with eGFR 30–50: TAF + FTC + DTG; otherwise ABC + 3TC + DTG. No TDF, TAF or ABC: AZT + 3TC + DTG.'),
        s('DTG with magnesium or aluminium antacids: take them 6 hours before or 2 hours after. Calcium and iron can be taken together with DTG if with food, at least 4 hours apart from each other.'),
        s('DTG and carbamazepine, phenytoin or phenobarbital: avoid if possible (valproate or lamotrigine); with carbamazepine give DTG 50 mg 12-hourly.'),
        s('DTG and metformin: keep metformin at 2 g a day or less; do not combine if eGFR is below 30.'),
        s('Protease inhibitors: many interactions, including most statins; avoid enzyme-inducing antiseizure medicines and, with ATV, proton pump inhibitors. Always check an interaction resource.'),
      ],
      escalation: [
        s('National HIV and TB health care worker hotline: 0800 212 506. Right to Care helpline: 082 352 6642.'),
        s('Rifampicin with LPV/r: double to 800/200 mg 12-hourly, titrated up over 1–2 weeks (e.g. 600/150 mg then 800/200 mg). Watch for ALT/AST rise and GI upset. Continue until 2 weeks after rifampicin stops.'),
        s('On ATV/r needing rifampicin: switch to LPV/r 800/200 mg 12-hourly (titrated as above); switch back to ATV/r 2 weeks after TB treatment ends.'),
        s('On atazanavir or darunavir, or double-dose LPV/r not tolerated: use rifabutin 150 mg daily instead of rifampicin (monthly FBC; stop for eye symptoms).'),
      ],
      followup: [s('Check hepatitis B surface antigen before ever stopping TDF: stopping it in hepatitis B can cause a fatal flare.'), s('Plan adherence, treat depression, address alcohol and substance use.')],
    },
  }),
  topic('art-monitoring', 'ART monitoring and treatment failure', {
    routine: true,
    abbreviations: ['VL', 'CD4'], aliases: ['viral load', 'virological failure', 'switching to dolutegravir', 'restarting ART', 'resistance'],
    symptoms: ['detectable viral load', 'missed treatment'],
    keywords: ['viral load', 'adherence', 'creatinine', 'third line'],
    summary: 'Viral load at 3 and 10 months, then yearly. Above 50: fix adherence and repeat; resistance testing is seldom needed on TLD.',
    sections: {
      assessment: [
        s('Viral load at 3 and 10 months, then every 12 months if suppressed. CD4 at 10 months; stop once above 200 and suppressed.'),
        s('On TDF: creatinine at months 3 and 10, then yearly. On AZT: FBC at 1 and 3 months. PI: cholesterol and triglycerides at 3 months. ALT if hepatitis symptoms.'),
      ],
      management: [
        s('VL above 50 on TLD: address adherence, side effects, interactions and social factors; repeat in 3 months.'),
        s('Still above 50: if on TLD under 2 years, low-level (50–999) or poor adherence, repeat in 6 months.'),
        s('On TLD over 2 years with 2 viral loads of 1000 or more (or 1 plus CD4 below 200 or an opportunistic infection): discuss with an HIV expert; usually no resistance test, intensify adherence.'),
        s('Switch to TLD regardless of viral load from efavirenz, nevirapine or AZT/3TC/DTG; from a PI regimen if on it under 2 years or latest VL below 1000. If DTG or TDF contraindicated, use the first-line alternative.'),
        s('PI over 2 years with 2 viral loads of 1000 or more: if adherence above 80% get an expert-authorised resistance test first; if below 80% switch to TLD.'),
        s('Returning after interruption: take a viral load, restart (previous regimen or TLD if due), repeat at 3 months.'),
      ],
      escalation: [s('DTG resistance on genotype: HIV expert; the third-line committee chooses the regimen (TLART@health.gov.za).')],
      followup: [s('If failing, ill or back more than 90 days after a missed visit, recheck CD4 for cotrimoxazole; every 6 months while VL stays 1000 or more.')],
    },
  }),
  topic('art-side-effects', 'ART side effects and liver injury', {
    extra: ['dosing'],
    abbreviations: ['ALT', 'ULN', 'DILI'], aliases: ['hepatitis on ART', 'lactic acidosis', 'efavirenz rash', 'anaemia on zidovudine', 'TB drug liver injury', 'rechallenge', 'renal dose'],
    symptoms: ['rash', 'jaundice', 'nausea', 'abdominal pain'],
    keywords: ['abacavir', 'zidovudine', 'efavirenz', 'rechallenge', 'lactate'],
    summary: 'ALT above 5 times normal, or symptoms: stop. Blistering, mucosal or febrile rash: stop for good.',
    sections: {
      assessment: [
        u('ALT: below 2.5 × normal repeat in 2 weeks; 2.5–5 repeat in 1 week; above 5 stop ART. Stop earlier if jaundice or hepatitis symptoms.'),
        u('Stopping TDF, 3TC or FTC can cause a life-threatening hepatitis B flare: test for hepatitis B.'),
        s('ALT above 5 ×, jaundice or symptoms: hepatitis A, B, C, full liver tests and INR; ultrasound if GGT, ALP or conjugated bilirubin are high.'),
        s('Lactate: check with nausea, abdominal pain, weight loss or malaise, especially on AZT.'),
      ],
      management: [
        u('Efavirenz rash with blistering, mucosal lesions or fever: stop permanently and admit if mucosal or significant blistering. Mild rash: continue and watch; stop if not better in a week.'),
        u('Abacavir hypersensitivity, or DTG hypersensitivity: stop permanently.'),
        u('Lactate above 5: stop ART temporarily, consult; high care if acidotic. Lactate 2.5–5: change to lower-risk NRTIs.'),
        u('Hepatitis on ART with TB treatment: stop ART, cotrimoxazole, isoniazid, rifampicin and pyrazinamide; give linezolid 600 mg daily (Hb below 8 g/dL: amikacin 15 mg/kg IV/IM daily, short term only), levofloxacin 750–1000 mg (or moxifloxacin 400 mg) and ethambutol 800–1200 mg daily.'),
        s('Rechallenge when ALT below 100 and bilirubin below twice normal: day 1 rifampicin 600 mg (450 mg if under 60 kg); day 4 add isoniazid 300 mg; day 8 stop the fluoroquinolone and linezolid (continue ethambutol). ALT on days 3, 7 and 10. Restart ART 2 weeks after.'),
        s('AZT: stop for symptomatic anaemia, Hb below 8 g/dL or neutrophils below 0.75 × 10⁹/L.'),
        s('LPV/r with triglycerides above 10, or cholesterol above 6 with high risk: change to ATV/r. Atorvastatin no more than 10 mg with a PI; no simvastatin.'),
        s('Renal doses: 3TC 150 mg daily at eGFR 10–30, 50 mg below 10; AZT 300 mg daily below 10; no TDF below 50. DTG, EFV, ABC and PIs need none.', 'dosing'),
        s('DTG raises serum creatinine slightly in the first weeks without lowering true filtration.', 'dosing'),
      ],
      escalation: [s('Failed rechallenge, severe hepatitis or lactic acidosis: specialist.')],
      followup: [s('After TB rechallenge ALT twice weekly for 3 weeks, then every 2 weeks for a month, then monthly to 3 months.'), s('After ART restart: ALT every 2 weeks for 2 months.')],
    },
  }),
  topic('iris', 'Immune reconstitution syndrome (IRIS)', {
    abbreviations: ['IRIS', 'KS'], aliases: ['paradoxical TB IRIS', 'unmasking'],
    symptoms: ['worse after starting ART', 'enlarging nodes', 'fever'],
    keywords: ['prednisone', 'TB', 'prophylaxis'],
    summary: 'Usually in the first 3 months of ART. Continue ART and infection treatment; prednisone if severe.',
    sections: {
      assessment: [
        s('More likely with CD4 below 100; median onset about 2 weeks. Exclude a new infection or drug resistance (check for resistant TB).'),
      ],
      management: [
        u('Continue ART and treatment of the opportunistic infection.'),
        u('Severe (compression by nodes, expanding tuberculomas, worsening meningitis): prednisone 1.5 mg/kg daily for 2 weeks, then 0.75 mg/kg for 2 weeks.'),
        s('Pain and fever: paracetamol or ibuprofen 400 mg 8-hourly with meals. Aspirate nodes or effusions.'),
        s('Prevent paradoxical TB IRIS if CD4 100 or less and under 30 days of TB treatment before ART: prednisone 40 mg daily for 2 weeks, then 20 mg daily for 2 weeks.'),
        u('No steroids in Kaposi sarcoma.'),
      ],
      escalation: [s('Not settling, or a new infection or resistance suspected: get specialist advice.')],
      followup: [s('Explain that IRIS does not mean ART has failed.')],
    },
  }),
  topic('hiv-prophylaxis', 'TB preventive therapy and cotrimoxazole', {
    routine: true, extra: ['cotrim'],
    abbreviations: ['TPT', 'CTX', 'PLHIV'], aliases: ['isoniazid prophylaxis', 'rifapentine', 'Bactrim prophylaxis'],
    symptoms: ['HIV without symptoms of TB'],
    keywords: ['isoniazid', 'cotrimoxazole', 'pyridoxine'],
    summary: 'Screen for TB, then isoniazid 300 mg for 12 months. Cotrimoxazole if stage III or IV or CD4 below 200.',
    sections: {
      assessment: [
        s('Before TB preventive therapy, any cough, fever, weight loss or night sweats means investigate for TB instead.'),
        s('Not for: suspected TB, painful neuropathy, liver disease, alcohol use disorder, previous MDR or XDR TB.'),
      ],
      management: [
        s('Isoniazid 300 mg daily for 12 months, ideally started with ART, plus pyridoxine 25 mg daily.'),
        s('Already suppressed on DTG: weekly isoniazid 900 mg and rifapentine 900 mg (over 30 kg) for 3 months may be preferred. Not with protease inhibitors or hormonal contraception.'),
        s('Pregnant, starting ART: CD4 above 200, defer until after delivery; 200 or less, give after excluding TB.'),
        s('Cotrimoxazole 160/800 mg daily for WHO stage III or IV, or CD4 below 200. Stop when CD4 is above 200 at the 1-year count; if started above 200 (e.g. TB), continue 6 months.', 'cotrim'),
      ],
      escalation: [s('Teach the signs of liver injury: nausea, vomiting, yellow eyes, dark urine, right upper pain.')],
      followup: [s('Monthly follow-up for the first 3 months of preventive therapy.')],
    },
  }),
  topic('cryptococcosis', 'Cryptococcal disease and meningitis', {
    extra: ['negative', 'algorithm'],
    abbreviations: ['CrAg', 'CM', 'LP', 'CSF'], aliases: ['cryptococcus', 'antigen positive', 'raised intracranial pressure'],
    symptoms: ['severe headache', 'confusion', 'neck stiffness'],
    keywords: ['amphotericin', 'flucytosine', 'fluconazole', 'lumbar puncture'],
    summary: 'LP all antigen-positive patients. Induction with amphotericin and flucytosine; drain CSF for pressure; ART at 4–6 weeks.',
    sections: {
      assessment: [
        u('Positive cryptococcal antigen: lumbar puncture even without symptoms; confirm meningitis with CSF antigen.', 'negative'),
        s('CD4 below 200 and ART-naive: test serum antigen (automatic only below 100).', 'negative'),
      ],
      management: [
        u('Raised pressure with symptoms: therapeutic LP with manometry, remove at most 30 mL to bring pressure to half the opening value but not below 20 cm H₂O. Repeat daily until better.'),
        u('Preferred induction: liposomal amphotericin B 10 mg/kg IV once over 2 hours, plus flucytosine 25 mg/kg 6-hourly and fluconazole 1200 mg daily for 14 days.'),
        u('No liposomal form: amphotericin B deoxycholate 1 mg/kg daily with flucytosine for 7 days, then fluconazole 1200 mg for 7 days. No flucytosine: amphotericin 1 mg/kg plus fluconazole 1200 mg for 14 days.'),
        s('Then fluconazole 800 mg daily for 8 weeks, then 200 mg daily for at least 1 year and until CD4 is above 200.'),
        u('Start ART 4–6 weeks after starting antifungal treatment. Do not give steroids.'),
        s('CSF antigen negative: fluconazole 1200 mg for 14 days, 800 mg for 8 weeks, then 200 mg; start ART at once.', 'negative'),
        s('Adjust flucytosine and fluconazole for kidney function; hydrate with amphotericin. Fluconazole may harm the fetus in the first trimester, but benefit likely outweighs risk.'),
      ],
      escalation: [u('Focal signs (CT needed), or pressure persistently high despite daily LP: refer.')],
      followup: [s('Pregnant under 20 weeks and exposed to fluconazole: anomaly ultrasound.', 'negative')],
    },
  }),
  topic('pneumocystis', 'Pneumocystis pneumonia', {
    abbreviations: ['PJP', 'PCP', 'CPAP'], aliases: ['Pneumocystis jirovecii', 'cotrimoxazole desensitisation'],
    symptoms: ['dry cough', 'breathlessness', 'low oxygen with HIV'],
    keywords: ['cotrimoxazole', 'prednisone', 'clindamycin', 'primaquine'],
    summary: 'Cotrimoxazole by weight 6-hourly for 21 days; prednisone if hypoxic.',
    sections: {
      assessment: [
        u('Hypoxic means PaO2 below 70 mmHg (9.33 kPa), A–a gradient above 35, or saturation below 92%.'),
      ],
      management: [
        u('Cotrimoxazole 80/400 mg tablets 6-hourly for 21 days: under 60 kg 3 tablets, 60 kg and over 4. Monitor FBC and potassium.'),
        u('Vomiting: IV cotrimoxazole 6-hourly: under 60 kg 240/1200 mg, 60 kg and over 320/1600 mg.'),
        u('Hypoxic: oxygen or CPAP, and prednisone 80 mg daily for 5 days then taper over 14 days.'),
        s('Intolerance (not life-threatening): desensitise (no antihistamines or steroids). Failing that: clindamycin 600 mg 8-hourly with primaquine 15 mg daily (exclude G6PD deficiency) for 21 days; if no primaquine, clindamycin with dapsone 100 mg daily for 21 days.'),
      ],
      escalation: [s('Intolerant of all regimens: refer.')],
      followup: [s('Secondary prophylaxis: cotrimoxazole 160/800 mg daily (or dapsone 100 mg) for at least 6 months and until CD4 above 200.')],
    },
  }),
  topic('toxoplasmosis', 'Cerebral toxoplasmosis', {
    abbreviations: ['IgG', 'SOL'], aliases: ['ring-enhancing lesion', 'toxo'],
    symptoms: ['focal weakness', 'seizure', 'headache', 'confusion'],
    keywords: ['cotrimoxazole', 'CT'],
    summary: 'Ring-enhancing lesions with CD4 below 200: high-dose cotrimoxazole; response in 7–14 days.',
    sections: {
      assessment: [
        s('Very unlikely if toxoplasma IgG is negative or CD4 above 200.'),
        s('Confirmed by response: clinical in 7–14 days, CT in 14–21 days.'),
      ],
      management: [
        u('Cotrimoxazole 160/800 mg, 2 tablets 12-hourly for 28 days, then 1 tablet 12-hourly for 3 months.'),
        s('Steroids only for life-threatening oedema, as they confuse the response.'),
      ],
      escalation: [s('Cotrimoxazole intolerance: desensitise first, then refer.')],
      followup: [s('Secondary prophylaxis: 2 tablets daily for at least 6 months and until CD4 above 200.')],
    },
  }),
  topic('hiv-opportunistic-other', 'Oesophageal candida, diarrhoea, CMV and MAC', {
    routine: true,
    extra: ['crypto', 'cmv', 'isospora', 'mac'],
    abbreviations: ['CMV', 'MAC', 'ORS'], aliases: ['thrush', 'painful swallowing', 'Cryptosporidium', 'Cystoisospora', 'cytomegalovirus retinitis', 'Mycobacterium avium'],
    symptoms: ['painful swallowing', 'chronic diarrhoea', 'blurred vision'],
    keywords: ['fluconazole', 'loperamide', 'valganciclovir', 'azithromycin'],
    summary: 'Painful swallowing: fluconazole 14 days. Chronic diarrhoea: rehydrate and start ART. CMV needs a specialist.',
    sections: {
      assessment: [
        s('Oesophageal candida: pain or difficulty swallowing, usually with oral thrush.'),
        s('CMV (CD4 below 100): diagnose by biopsy, CSF PCR or ophthalmologist; blood tests do not help.', 'cmv'),
        s('MAC: culture from blood, tissue or marrow; one sputum culture is not enough.', 'mac'),
      ],
      management: [
        s('Candida: fluconazole 200 mg daily for 14 days (IV if unable to swallow); early relapse 4 weeks. No routine prophylaxis.'),
        s('Cryptosporidium: no specific antimicrobial; ORS, ART, and loperamide 4 mg then 2 mg up to four times daily.', 'crypto'),
        s('Cystoisospora: cotrimoxazole 160/800 mg, 2 tablets 12-hourly for 10 days (if allergic to cotrimoxazole: ciprofloxacin 500 mg 12-hourly for 10 days). Then cotrimoxazole 160/800 mg 1 tablet daily for at least 6 months and until CD4 above 200 on ART.', 'isospora'),
        s('CMV gut, lung or CNS: valganciclovir 900 mg oral 12-hourly for 3 weeks; if unable to take oral, ganciclovir 5 mg/kg IV 12-hourly for 14 days; specialist initiated, monitor FBC, avoid zidovudine. Start ART soon.', 'cmv'),
        s('CMV CNS maintenance (only after relapse, with good response): valganciclovir 900 mg oral daily until CD4 above 100 on ART. Specialist initiated.', 'cmv'),
        s('MAC: azithromycin 500 mg and ethambutol 15–20 mg/kg daily, at least 12 months and until CD4 above 100.', 'mac'),
      ],
      escalation: [s('Candida not responding: send a fungal culture. All CMV: specialist.')],
      followup: [s('Start or optimise ART.')],
    },
  }),
  topic('kaposi-hiv-kidney', 'Kaposi sarcoma and HIV kidney disease', {
    routine: true, extra: ['kidney'],
    abbreviations: ['KS', 'HIVAN', 'UPCR'], aliases: ['purple skin lesions', 'HIV nephropathy'],
    symptoms: ['purple nodules', 'oedema', 'proteinuria'],
    keywords: ['ART', 'chemotherapy', 'proteinuria'],
    summary: 'Kaposi: ART and cotrimoxazole for all, refer if poor features. Screen urine and creatinine for kidney disease.',
    sections: {
      assessment: [
        s('Biopsy atypical lesions and before chemotherapy. Bacillary angiomatosis grows faster.'),
        s('Screen kidneys: urine dipstick (protein:creatinine ratio if positive), creatinine and eGFR.', 'kidney'),
        s('HIV nephropathy: heavy proteinuria, rapid decline, kidneys of normal size.', 'kidney'),
      ],
      management: [
        s('Kaposi: start ART and cotrimoxazole at any CD4. Limited disease often regresses on ART alone.'),
        s('Kidney: ART may slow progression; adjust medicine doses.', 'kidney'),
      ],
      escalation: [
        s('Chemotherapy referral: more than 25 skin lesions, rapid progression, visceral disease, extensive oedema, B symptoms, or failure on ART. Radiotherapy for symptomatic local lesions.'),
        s('Protein:creatinine ratio above 0.15 g/mmol: discuss with a specialist.', 'kidney'),
      ],
      followup: [s('Keep on ART and watch lymphoedema, a common complication of Kaposi sarcoma.')],
    },
  }),
  topic('pep-occupational', 'HIV and hepatitis B exposure (needlestick)', {
    extra: ['inadvertent'],
    abbreviations: ['PEP', 'HBIG', 'HBsAg', 'HCW'], aliases: ['needlestick', 'sharps injury', 'post-exposure prophylaxis', 'blood splash'],
    symptoms: ['needlestick', 'blood exposure'],
    keywords: ['TLD', 'hepatitis B immunoglobulin', 'source testing'],
    summary: 'Start PEP as soon as possible (within 72 hours): TLD for 4 weeks. Check hepatitis B status.',
    sections: {
      assessment: [
        u('No PEP for intact skin, a negative source (unless possible seroconversion), or vomit, urine, faeces or saliva without visible blood. An exposed worker who already has HIV needs assessment for ART, not PEP.'),
        u('Give PEP for a needlestick or other percutaneous injury, a mucosal splash or contact with non-intact skin when the source is HIV positive or unknown.'),
        u('Higher risk: deep injury, hollow needle from a vessel, visible blood, source viral load above 100000 or advanced disease.'),
        s('Test the source for HIV, hepatitis B and C and syphilis; document for compensation.'),
      ],
      management: [
        u('Start at once, without waiting for results: TDF 300 mg + 3TC 300 mg + DTG 50 mg daily for 4 weeks. Consider up to 72 hours (high risk, exceptionally up to 7 days).'),
        s('DTG not tolerated: TDF + FTC with atazanavir/ritonavir 300/100 mg daily or lopinavir/ritonavir 200/50 mg 2 tablets 12-hourly.'),
        s('eGFR 50 or less, or source failing a TDF regimen: zidovudine 300 mg 12-hourly + 3TC 150 mg 12-hourly plus the third drug.'),
        u('Hepatitis B, source positive or unknown: if the worker is unvaccinated, incompletely vaccinated, or vaccinated with antibody below 10 units/mL or unknown, give HBIG 500 units IM and vaccine (3 doses a month apart) at different sites. Do the same if the antibody result will take more than 7 days.'),
        s('Hepatitis B, vaccinated with antibody 10 units/mL or more: no treatment. Source negative and worker unvaccinated: start routine vaccination (0, 1 and 6 months).'),
      ],
      escalation: [s('Health care worker hotline: 0800 212 506 or 021 406 6782. Neither protease inhibitor tolerated: consult.')],
      followup: [
        s('Worker: HIV test at baseline, 6 weeks and 4 months; creatinine if on TDF, FBC if on zidovudine.'),
        s('Human bites need hepatitis B but not HIV prophylaxis; consensual or other exposures are managed like occupational ones if PEP is needed.', 'inadvertent'),
      ],
    },
  }),
  topic('sexual-assault', 'After sexual assault', {
    abbreviations: ['PEP', 'IUCD', 'PrEP', 'STI'], aliases: ['rape', 'emergency contraception', 'STI prophylaxis'],
    symptoms: ['sexual assault'],
    keywords: ['levonorgestrel', 'ceftriaxone', 'azithromycin', 'metronidazole'],
    summary: 'HIV PEP within 72 hours, emergency contraception within 5 days, STI treatment, counselling and forensic specimens.',
    sections: {
      assessment: [
        u('HIV test and pregnancy test. Collect forensic specimens and offer counselling.'),
      ],
      management: [
        u('Within 72 hours: HIV PEP as for occupational exposure. Later: no PEP; counsel, test now and at 4 months.'),
        u('Emergency contraception as soon as possible (preferably within 72 hours, not later than 5 days): copper IUCD, or levonorgestrel 1.5 mg once (repeat if vomiting within 2 hours).'),
        u('Children: pregnancy test and emergency contraception from breast Tanner stage III; if unsure of staging, any breast development (not menarche).'),
        u('On enzyme inducers (efavirenz, carbamazepine), over 80 kg or BMI 30 or more: prefer the IUCD, or double the levonorgestrel dose.'),
        u('STI prophylaxis: ceftriaxone 250 mg IM (in 0.9 mL lidocaine 1% without adrenaline), azithromycin 1 g and metronidazole 2 g, each once.'),
        s('Anti-emetic: metoclopramide 10 mg 8-hourly as needed.'),
      ],
      escalation: [s('HIV positive on testing: start ART.')],
      followup: [s('Period more than 7 days late: repeat pregnancy test. Ongoing high risk: PrEP after PEP, with an HIV test 4 weeks later.')],
    },
  }),
];
