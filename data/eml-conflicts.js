// EML spreadsheet rows that do not match the current STG, or where the STG itself says two things. Read by row number.
// The page shows the STG wording and never the spreadsheet's dose. Each row was compared with the STG page named here
// on 31 December 2026 (an AI source check, not a clinical review). `name` and `was` must match the spreadsheet: if a new
// edition moves or corrects a row, a test fails and the entry has to be looked at again.
export const EML_CONFLICTS = {
  974: { name: 'Gentamicin', was: '450mg 8 hourly', about: 'Septic miscarriage, severe penicillin allergy', stg: 'Gentamicin, IV, 6 mg/kg daily, with clindamycin, IV, 600 mg 8 hourly.', at: 'Adult hospital STG 5.8.4, page 5.11' },
  3207: { name: 'Adrenaline (epinephrine)', was: '1 mL diluted in 1 mL sodium chloride 0.9%) every 15-30 minutes', about: 'Croup, grade 2 or more', stg: 'Adrenaline 1:1000, 2 mL diluted with 2 mL sodium chloride 0.9%, nebulised with oxygen every 15–30 minutes until expiratory stridor is abolished.', at: 'Paediatric hospital STG 15.5.2, page 15.40' },
  3630: { name: 'Adrenaline (epinephrine)', was: '1ml every 15-30 minutes', about: 'Croup in children', stg: 'Adrenaline 1:1000, 2 mL diluted with 2 mL sodium chloride 0.9%, nebulised. Repeat every 15 to 30 minutes until expiratory stridor disappears.', at: 'Primary care STG 17.2.1, page 17.42' },
  4505: { name: 'Amoxicillin/clavulanic acid', was: '15-25mg/kg 8 hourly', about: 'Animal bites, children 35 kg or less', stg: '45 mg/kg/dose of the amoxicillin component, oral, 12 hourly for 5 days (14:1 ratio). Maximum 1.5 g of the amoxicillin component 12 hourly.', at: 'Primary care STG 21.3.1.1, page 21.36' },
  4507: { name: 'Amoxicillin/clavulanic acid', was: '15-25mg/kg 8 hourly', about: 'Human bites, children 35 kg or less', stg: '45 mg/kg/dose of the amoxicillin component, oral, 12 hourly for 5 days (14:1 ratio). Maximum 1.5 g of the amoxicillin component 12 hourly.', at: 'Primary care STG 21.3.1.2, page 21.37' },
  // Here the spreadsheet repeats one of two instructions on the same STG page. The page quotes both and picks neither:
  // a neonatal specialist and a pharmacist still have to settle it (CLINICAL_REVIEW.md row 27).
  1477: { name: 'Ceftriaxone', was: '80 mg/kg/dose Stat', about: 'Sick or small newborn, infection suspected', stg: 'The STG says two things on this page. Treatment line: “If infection is suspected and jaundice has been excluded”, ceftriaxone, IM, 80 mg/kg/dose as a single dose. Caution box: give ceftriaxone “even if jaundiced”. Not in the STG: for a jaundiced or premature newborn, get neonatal specialist advice before giving it.', at: 'Primary care STG 6.6.3, page 6.31' },
};

// Rows filed under the wrong medicine: the spreadsheet's name cell looks copied down over the rows below it, while the
// dose, interval and condition still belong to another medicine. The page leaves them out of the medicine's conditions
// and lists them under "Source details". `was` must match the spreadsheet, as above. Vaccine rows that could be Hib
// or meningococcal (603, 604, 613, 614, 622, 623, 626, 627) stay, because the STG does give the Hib vaccine there.
const HIB = 'Haemophilus influenzae, type B (Hib) booster vaccine';
const COTRI = 'Trimethoprim/sulfamethoxazole (cotrimoxazole)';
const wrong = (name, at, meant, rows) => Object.entries(rows).map(([row, was]) => [row, { name, was, meant, at: `Paediatric hospital STG ${at}` }]);
export const EML_MISNAMED = Object.fromEntries([
  ...wrong(HIB, '3.2.2, page 3.7', 'packed red cells', { 602: '15 mL/kg' }),
  ...wrong(HIB, '3.2.2, page 3.7', 'phenoxymethylpenicillin', { 605: '125 mg 12 hourly', 606: '125 mg 12 hourly', 607: '250 mg 12 hourly', 608: '250 mg 12 hourly' }),
  ...wrong(HIB, '3.2, page 3.5', 'folic acid', { 609: '2.5 mg daily (under 6 months) Daily', 610: '5 mg daily (>5kg or 6 months to 5 years) Daily' }),
  ...wrong(HIB, '3.2, page 3.5', 'pneumococcal polysaccharide vaccine', { 611: 'a month after Pneumococcus conjugate vaccine (PCV-13)', 621: '0.5 mL 8 weeks after Pneumococcus conjugate vaccine (PCV-13)' }),
  ...wrong(HIB, '3.2, page 3.5', 'influenza vaccine', { 612: '0.5 mL annually' }),
  ...wrong(HIB, '3.2, page 3.5', 'phenoxymethylpenicillin', { 615: '125 mg 12 hourly', 616: '125 mg 12 hourly', 618: '250 mg 12 hourly', 619: '250 mg 12 hourly' }),
  ...wrong(HIB, '3.2, page 3.5', 'pneumococcal conjugate vaccine', { 617: '3-dose series', 620: '2-dose series (8 weeks apart)' }),
  ...wrong(HIB, '3.2, page 3.4', 'prednisone', { 624: '2 mg/kg/day Daily', 625: '2 mg/kg/day Daily' }),
  ...wrong(COTRI, '2.2.5, page 2.21', 'azithromycin', { 353: '10mg/kg Daily', 354: '10mg/kg Daily' }),
  ...wrong(COTRI, '2.2.5, page 2.21', 'metronidazole', { 361: '7.5mg/kg/dose 8 hourly', 362: '7.5mg/kg/dose 8 hourly' }),
  ...wrong(COTRI, '2.2.5, page 2.21', 'cefotaxime', { 363: '50mg/kg/dose 6 hourly' }),
  ...wrong(COTRI, '2.2.5, page 2.21', 'ceftriaxone', { 364: '100mg/kg/dose Daily' }),
]);
