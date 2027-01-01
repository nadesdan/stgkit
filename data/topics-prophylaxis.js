// DRAFT Surgical prophylaxis (STG chapter 11), vaccination and zoonoses (chapter 9). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, chapter, rest) => ({ id, title, specialty: 'Infectious disease', chapter, sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const PROPHYLAXIS_TOPICS = [
  topic('surgical-prophylaxis', 'Antibiotic prophylaxis before surgery', 'Surgical antibiotic prophylaxis', {
    routine: true,
    abbreviations: [], aliases: ['pre-op antibiotics', 'caesarean antibiotics', 'splenectomy vaccines'],
    symptoms: ['planned operation'],
    keywords: ['cefazolin', 'metronidazole', 'azithromycin', 'clindamycin', 'gentamicin'],
    summary: 'One dose of cefazolin within 1 hour before incision; add cover by site.',
    sections: {
      assessment: [
        s('Clean wounds usually need none (except implants and listed procedures). Contaminated or dirty wounds need treatment, not prophylaxis.'),
        s('Ask about anaphylaxis, bronchospasm, urticaria or angioedema after a beta-lactam; if any, avoid beta-lactams.'),
      ],
      management: [
        s('Cefazolin IV: under 60 kg 1 g; 60–120 kg and BMI 35 or less 2 g; 120 kg or more or BMI over 35, 3 g (Tools calculator).'),
        s('Pregnant: cefazolin under 60 kg 1 g; 60–100 kg 2 g; over 100 kg 3 g.'),
        s('Give the whole dose before any tourniquet is inflated.'),
        s('Add metronidazole 500 mg IV for colorectal, biliary, appendicectomy, manipulation of viscera, division of adhesions, exploratory laparotomy, lung resection, lower limb amputation (vascular surgery), clean-contaminated urology, oropharyngeal mucosa incision, hysterectomy, gynaecological laparotomy or vaginal repair.'),
        s('Caesarean: add azithromycin 500 mg.'),
        s('Beta-lactam allergy: clindamycin 600 mg; add gentamicin 6 mg/kg for GI, urology and gynaecology.'),
        s('Eye surgery: chloramphenicol 0.5% eye drops, 1 drop 2–4-hourly for 24 hours before surgery.'),
        s('Redose: cefazolin after 4 hours, clindamycin or gentamicin after 6, metronidazole after 8, or blood loss over 1500 mL.'),
        s('Do not continue after surgery (cardiac and some vascular: 24 hours).'),
      ],
      escalation: [s('Infected or perforated: treat as infection.')],
      followup: [
        s('Keep glucose below 11.1, keep warm.'),
        s('Splenectomy: vaccinate at least 14 days before elective surgery, or at least 14 days after if urgent or missed: pneumococcal PCV13, then PPS23 8 weeks later; Hib; meningococcal ACW135Y; influenza.'),
      ],
    },
  }),
  topic('adult-vaccination', 'Adult vaccination', 'Infections', {
    routine: true,
    abbreviations: [], aliases: ['influenza vaccine', 'hepatitis B vaccine', 'tetanus booster', 'pneumococcal'],
    symptoms: ['immunisation'],
    keywords: ['influenza', 'tetanus', 'pneumococcal'],
    summary: 'Influenza yearly for risk groups; tetanus booster for dirty wounds.',
    sections: {
      assessment: [s('Influenza: pregnancy, over 65, HIV, chronic heart or lung disease or cancer, and other risk groups. Severe egg allergy is not an absolute bar, but vaccinate where allergic reactions can be managed.')],
      management: [
        s('Influenza 0.5 mL IM yearly.'),
        s('Pneumococcal polysaccharide 0.5 mL for asplenia or CSF leak; booster after 5 years and at 65. Not in pregnancy.'),
        s('Hepatitis B 1 mL deep IM (deltoid) now, at 1 month and at 6 months, for high risk and sexual assault. Not if already immunised.'),
        s('Tetanus toxoid 0.5 mL for contaminated wounds (unless within 5 years) and in pregnancy.'),
      ],
      escalation: [s('Animal bite: rabies is notifiable; follow the primary care animal bite guidance.')],
      followup: [s('Check the latest national vaccine policy.')],
    },
  }),
  topic('brucellosis-hydatid', 'Brucellosis and hydatid disease', 'Infections', {
    routine: true, extra: ['hydatid'],
    abbreviations: ['PAIR'], aliases: ['echinococcus', 'liver cyst', 'undulant fever'],
    symptoms: ['prolonged fever', 'liver or lung cyst'],
    keywords: ['doxycycline', 'gentamicin', 'rifampicin', 'albendazole'],
    summary: 'Brucellosis: doxycycline plus gentamicin. Hydatid: refer for surgery or drainage.',
    sections: {
      assessment: [s('Brucellosis: unpasteurised milk or raw meat; notifiable.'), s('Hydatid: sheep-farming areas.', 'hydatid')],
      management: [
        s('Doxycycline 100 mg 12-hourly 6 weeks plus gentamicin 6 mg/kg IV daily 3 weeks (preferred with bone, joint or heart involvement); or replace gentamicin with rifampicin 7.5 mg/kg 12-hourly 6 weeks (exclude TB first).'),
        s('Hydatid: surgery or PAIR preferred; albendazole 15 mg/kg a day (maximum 400 mg 12-hourly) with meals: inoperable cysts 3–6 months by imaging response; with PAIR or surgery 14–28 days before and 28 days after; monthly liver tests and FBC.', 'hydatid'),
      ],
      escalation: [s('All hydatid cases to an experienced centre.', 'hydatid')],
      followup: [s('Follow with imaging.', 'hydatid')],
    },
  }),
];
