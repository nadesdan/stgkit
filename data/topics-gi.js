// DRAFT Alimentary tract chapter (STG chapter 1). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Gastroenterology', chapter: 'Alimentary tract', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const GI_TOPICS = [
  topic('acute-pancreatitis', 'Acute and chronic pancreatitis', {
    extra: ['chronic'],
    abbreviations: [], aliases: ['pancreatitis', 'raised lipase'],
    symptoms: ['upper abdominal pain', 'vomiting'],
    keywords: ['fluids', 'calcium gluconate', 'magnesium sulfate', 'pancreatic enzymes'],
    summary: 'Two of: pain, amylase or lipase over 3 × normal, imaging. Fluids, analgesia, no prophylactic antibiotics.',
    sections: {
      assessment: [
        u('Needs 2 of 3: upper abdominal pain; amylase or lipase over 3 × upper limit; imaging.'),
        u('Check kidney function, electrolytes and calcium; watch for shock and DIC.'),
      ],
      management: [
        u('IV fluids; correct electrolytes. Enteral or nasogastric feeding before parenteral.'),
        u('Morphine IV titrated, total maximum 10 mg.'),
        u('Symptomatic low calcium: calcium gluconate 10% 10 mL over 10 minutes, then 60–120 mL in 1 L saline over 12–24 hours; check calcium at least 12-hourly.'),
        s('Magnesium below 0.5: magnesium sulfate 25–50 mmol over 12–24 hours.'),
        s('Infected necrosis only: amoxicillin/clavulanate 1.2 g IV 8-hourly for 10 days, depending on clinical response.'),
        s('Chronic: stop alcohol and smoking; lipase 30000 units a day with meals, titrated; watch for cancer and diabetes.', 'chronic'),
      ],
      escalation: [u('Refer necrosis, haemorrhage, systemic or infective complications.')],
      followup: [s('Refer pseudocyst or autoimmune pancreatitis.', 'chronic')],
    },
  }),
  topic('acute-liver-failure', 'Acute liver failure and hepatitis', {
    extra: ['hepatitis'],
    abbreviations: ['ALF', 'INR'], aliases: ['liver failure', 'drug induced liver injury', 'alcoholic hepatitis', 'autoimmune hepatitis'],
    symptoms: ['jaundice', 'confusion', 'bleeding'],
    keywords: ['lactulose', 'vitamin K', 'thiamine', 'prednisone', 'azathioprine'],
    summary: 'Encephalopathy with INR 1.5 or more and no cirrhosis: watch glucose, discuss all.',
    sections: {
      assessment: [
        u('Severe injury with encephalopathy and INR 1.5 or more, without prior liver disease. Check glucose often; exclude bleeding and infection.'),
      ],
      management: [
        u('Stop hepatotoxic medicines and alcohol; correct glucose and electrolytes.'),
        u('Lactulose 10–30 mL 8-hourly for 2–3 soft stools. Antibiotics only for sepsis.'),
        u('Jaundiced with INR above 2: vitamin K1 10 mg slow IV. Bleeding: plasma 15 mL/kg over 20–30 minutes.', 'hepatitis'),
        s('Alcoholic hepatitis: thiamine 300 mg daily.', 'hepatitis'),
        s('Autoimmune (with specialist): prednisone 0.5 mg/kg daily, then taper to maintenance; azathioprine 0.5 mg/kg daily, titrated up to 1 mg/kg daily by response and white cell count.', 'hepatitis'),
        s('Protein: step up by 20 g a day towards 1 g/kg as tolerated; avoid vigorous paracentesis.'),
      ],
      escalation: [u('Discuss all severe acute liver failure with a specialist.')],
      followup: [s('Refer unresolved or unexplained hepatitis early, for biopsy.', 'hepatitis')],
    },
  }),
  topic('cirrhosis-ascites', 'Cirrhosis, ascites and encephalopathy', {
    extra: ['peritonitis'],
    abbreviations: ['HE', 'SBP'], aliases: ['portal hypertension', 'hepatic encephalopathy', 'varices', 'spontaneous bacterial peritonitis'],
    symptoms: ['distended abdomen', 'confusion', 'haematemesis'],
    keywords: ['spironolactone', 'furosemide', 'albumin', 'lactulose', 'propranolol', 'ceftriaxone'],
    summary: 'Tap new ascites. Spironolactone with furosemide; albumin for drains of 5 L or more.',
    sections: {
      assessment: [
        u('Tap new or changed ascites. Neutrophils above 250/mm³ (0.25 × 10⁹/L) mean spontaneous bacterial peritonitis.', 'peritonitis'),
        u('Encephalopathy: look for sepsis, bleeding, protein load, over-diuresis, sedatives, hepatoma.'),
      ],
      management: [
        u('Variceal bleeding: banding or immediate referral.'),
        u('Spontaneous peritonitis: ceftriaxone 1 g daily; ciprofloxacin 500 mg 12-hourly to step down; 14 days total.', 'peritonitis'),
        u('Encephalopathy: lactulose 10–30 mL 8-hourly for 2 soft stools a day.'),
        s('Ascites: salt 2 g (88 mmol) a day; spironolactone 100 mg plus furosemide 40 mg, step by 100 and 40 every 3–5 days, maximum 400 and 160. No spironolactone if eGFR below 30.'),
        s('Weight loss at most 500 g a day (1 kg with oedema). Watch sodium, potassium, creatinine.'),
        u('Drain of 5 L or more, or kidney dysfunction: albumin 20% 40 g.'),
        s('Varices: propranolol 20–40 mg 12-hourly to pulse 50–60. No NSAIDs or ACE inhibitors.'),
      ],
      escalation: [u('Peritonitis not responding at 48 hours: consult.', 'peritonitis'), s('Specialist unit for shunt, banding or transplant.')],
      followup: [s('Refractory ascites: repeat large drains as an outpatient, usually no more than 2-weekly; check kidney function before each drain.')],
    },
  }),
  topic('hepatitis-b', 'Hepatitis B and needlestick exposure', {
    extra: ['chronic'],
    abbreviations: ['HBV', 'HBIG', 'TDF', 'TAF'], aliases: ['hepatitis B exposure', 'needlestick hepatitis', 'chronic hepatitis B'],
    symptoms: ['sharps injury', 'positive HBsAg', 'jaundice'],
    keywords: ['hepatitis B immunoglobulin', 'vaccine', 'tenofovir'],
    summary: 'Exposure: act on the worker’s antibody level. Chronic: treat raised ALT phases and all cirrhosis.',
    sections: {
      assessment: [
        u('After exposure check the worker’s vaccination and surface antibody. Antibody result delayed over 24 hours: manage as below 10.'),
        s('Chronic: HIV status, HBeAg, viral load, ALT, cirrhosis.', 'chronic'),
      ],
      management: [
        u('Unvaccinated, incomplete, or antibody below 10: source positive or unknown: immunoglobulin 500 units IM plus vaccine at another site (3 doses a month apart). Source negative: vaccinate (months 0, 1, 6).'),
        u('Vaccinated with antibody 10 or more: no treatment.'),
        s('Acute hepatitis B: no antivirals; metoclopramide 10 mg 8-hourly if needed; screen and vaccinate contacts.'),
        s('Treat: HBeAg-positive with viral load above 20000 and raised ALT; HBeAg-negative above 2000 with raised ALT; all cirrhosis.', 'chronic'),
        s('Also treat any phase not otherwise treated, including occult hepatitis B (HBsAg negative, core antibody positive), if on immunosuppressive therapy, to prevent flares.', 'chronic'),
        s('Tenofovir TDF 300 mg daily (eGFR above 50); TAF 25 mg if eGFR 15–50 or on dialysis.', 'chronic'),
      ],
      escalation: [s('Refer failure of, or contraindication to, tenofovir (TDF and TAF).', 'chronic')],
      followup: [s('On tenofovir: ALT and FBC at week 4 then 12-weekly; creatinine (TDF) months 3, 10, then yearly. Cirrhosis: lifelong.', 'chronic')],
    },
  }),
  topic('liver-biliary-sepsis', 'Liver abscess, cholangitis and peritonitis', {
    extra: ['amoebic', 'biliary', 'peritonitis'],
    abbreviations: [], aliases: ['liver abscess', 'cholecystitis', 'ascending cholangitis', 'secondary peritonitis'],
    symptoms: ['right upper quadrant pain', 'fever', 'rigid abdomen'],
    keywords: ['amoxicillin/clavulanic acid', 'metronidazole', 'drainage'],
    summary: 'Source control plus amoxicillin/clavulanate; metronidazole for amoebic abscess.',
    sections: {
      assessment: [u('Aspirate under ultrasound if pyogenic cannot be excluded; negative serology excludes amoebic.', 'amoebic')],
      management: [
        u('Surgical peritonitis: fluids, nasogastric suction, prompt surgery; amoxicillin/clavulanate 1.2 g IV 8-hourly, then 875/125 mg oral 12-hourly when able.', 'peritonitis'),
        u('Spontaneous bacterial peritonitis: ceftriaxone 1 g IV daily (no response at 48 hours: consult a specialist); switch to oral by culture or ciprofloxacin 500 mg 12-hourly; 14 days in total.', 'peritonitis'),
        u('Cholangitis, or cholecystitis with infection or risk (over 60, comorbidity, immunocompromise): amoxicillin/clavulanate 875/125 mg oral 12-hourly; if unable to take oral, 1.2 g IV 8-hourly.', 'biliary'),
        u('Pyogenic abscess: drain all (preferably percutaneous catheter under ultrasound); amoxicillin/clavulanate 875/125 mg oral 12-hourly (1.2 g IV 8-hourly if unable to take oral) until drained and CRP normal, up to 12 weeks if multiple.'),
        s('Amoebic abscess: metronidazole 800 mg 8-hourly 10 days; drain if over 10 cm, left lobe or superficial.', 'amoebic'),
      ],
      escalation: [u('Refer deterioration, fistula, perforation or complex surgery.', 'biliary')],
      followup: [s('Ultrasound is not useful to follow abscess response.')],
    },
  }),
  topic('infective-diarrhoea', 'Diarrhoea, dysentery and cholera', {
    extra: ['cholera', 'dysentery', 'amoebic', 'giardia'],
    abbreviations: ['ORS'], aliases: ['gastroenteritis', 'bloody diarrhoea', 'loperamide dose', 'giardiasis'],
    symptoms: ['watery stool', 'blood in stool', 'dehydration'],
    keywords: ['oral rehydration', 'ciprofloxacin', 'ceftriaxone', 'loperamide', 'metronidazole'],
    summary: 'Rehydrate. No loperamide if bloody.',
    sections: {
      assessment: [u('Blood or mucus: send stool culture. Cholera and some causes are notifiable.', 'dysentery')],
      management: [
        u('Oral rehydration by mouth or tube; if vomiting, shocked or stuporous, Ringer lactate (preferred) or saline. No dextrose water.', 'cholera'),
        u('No loperamide in dysentery or C. difficile (toxic megacolon).', 'dysentery'),
        s('Cholera: ciprofloxacin 1 g once, adjusted to outbreak sensitivity.', 'cholera'),
        u('Dysentery with sepsis, severe disease or significant underlying disease: ceftriaxone 1 g IV daily, then ciprofloxacin 500 mg oral 12-hourly when appropriate, ideally by culture and sensitivity.', 'dysentery'),
        s('Uncomplicated dysentery: ciprofloxacin 500 mg 12-hourly 3 days (7 with significant comorbidity).', 'dysentery'),
        s('Watery diarrhoea: loperamide 4 mg then 2 mg per loose stool; daily maximum 10 mg (34–39 kg), 12 (40–46), 14 (47–53), 16 (54 kg or more).'),
        s('Amoebic dysentery: metronidazole 800 mg 8-hourly 10 days. Giardia: 2 g daily 3 days.', 'amoebic'),
      ],
      escalation: [s('Bloody diarrhoea beyond 2 weeks: refer.', 'dysentery')],
      followup: [s('Recheck hydration and electrolytes.')],
    },
  }),
  topic('c-difficile', 'Clostridioides difficile diarrhoea', {
    abbreviations: ['CDI'], aliases: ['C diff', 'pseudomembranous colitis', 'antibiotic diarrhoea'],
    symptoms: ['diarrhoea after antibiotics', 'abdominal distension'],
    keywords: ['vancomycin', 'metronidazole'],
    summary: 'Stop antibiotics, isolate; oral vancomycin if severe.',
    sections: {
      assessment: [
        u('Test new unexplained diarrhoea (over 3 unformed stools in 24 hours); do not repeat within 7 days.'),
        u('Severe: WCC above 15, creatinine above 132, over 65, immunodeficient, ICU or serious comorbidity. Fulminant: ileus, megacolon or shock.'),
      ],
      management: [
        u('Stop the causative antibiotic; contact precautions until 48 hours after diarrhoea stops; soap and water (alcohol rub does not kill spores). No loperamide.'),
        s('Mild: metronidazole 400 mg 8-hourly 10 days if not settling off antibiotics.'),
        u('Severe: vancomycin 125 mg orally 6-hourly 10 days.'),
        u('Fulminant: oral vancomycin 125 mg 6-hourly plus metronidazole 500 mg IV 8-hourly, both for 10 days; switch metronidazole to oral when possible.'),
        s('Recurrence after metronidazole: vancomycin. After vancomycin: 6-hourly 10 days, 12-hourly 7, daily 7, then every 2–3 days for 2–8 weeks.'),
      ],
      escalation: [u('Surgical consult for perforation, vasopressors or sepsis; refer if no better after 5 days.')],
      followup: [s('Notifiable condition.')],
    },
  }),
  topic('dyspepsia-ulcer', 'Reflux, dyspepsia and peptic ulcer', {
    routine: true, extra: ['ulcer'],
    abbreviations: ['GORD', 'PPI'], aliases: ['heartburn', 'H pylori eradication', 'Barrett oesophagus', 'gastric ulcer', 'duodenal ulcer'],
    symptoms: ['epigastric pain', 'heartburn'],
    keywords: ['pantoprazole', 'amoxicillin', 'metronidazole', 'azithromycin'],
    summary: 'Alarm features need endoscopy; eradicate proven H. pylori only.',
    sections: {
      assessment: [
        u('Endoscopy for weight loss, bleeding, anaemia, dysphagia, persistent vomiting, chest pain, family GI cancer, or new dyspepsia over 60.'),
        s('All gastric ulcers need biopsy.', 'ulcer'),
      ],
      management: [
        s('New symptoms without alarms: pantoprazole 40 mg daily 4 weeks. Proven GORD: step down to 20 mg after 4 weeks unless severe or Barrett.'),
        s('H. pylori: amoxicillin 1 g 12-hourly (severe allergy: azithromycin 500 mg 3 days instead) plus metronidazole 400 mg 12-hourly plus pantoprazole 40 mg 12-hourly, 14 days.', 'ulcer'),
        s('Then pantoprazole 40 mg: duodenal up to 2 weeks, gastric up to 6. H. pylori negative: stop NSAIDs; 4 and 8 weeks.', 'ulcer'),
        s('Stop smoking and NSAIDs, limit alcohol, raise bed head, avoid late meals.'),
      ],
      escalation: [s('Refer eradication failure or inability to stop NSAIDs.', 'ulcer')],
      followup: [s('Rescope gastric and complicated ulcers until healed.', 'ulcer')],
    },
  }),
  topic('bowel-other', 'Diverticulitis, bowel disease and colonoscopy preparation', {
    routine: true, extra: ['prep', 'ibd'],
    abbreviations: ['IBD', 'PEG'], aliases: ['diverticulitis', 'Crohn disease', 'ulcerative colitis', 'bowel prep'],
    symptoms: ['left lower abdominal pain', 'rectal bleeding'],
    keywords: ['amoxicillin/clavulanic acid', 'polyethylene glycol'],
    summary: 'Diverticulitis may not need antibiotics; discuss all suspected inflammatory bowel disease.',
    sections: {
      assessment: [u('Complicated diverticulitis: obstruction, abscess, fistula or perforation.')],
      management: [
        s('If antibiotics needed: amoxicillin/clavulanate 875/125 mg 12-hourly (or 1.2 g IV 8-hourly), 10 days. Increase fibre.'),
        s('Colonoscopy: low-residue diet day before; PEG/sodium sulfate 2 L the night before and 2 L two hours before.', 'prep'),
      ],
      escalation: [u('Refer peritonitis, complicated disease, massive bleeding or failure to improve.'), s('Discuss all suspected Crohn disease or ulcerative colitis.', 'ibd')],
      followup: [s('Review symptoms after treatment.')],
    },
  }),
];
