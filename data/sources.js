// Source register, taken from https://www.health.gov.za/nhi-edp-stgs-eml/ (Hospital Level - Adults tab), read 2026-12-30.
// Chapter-level links and errata are real. Section and page numbers are NOT yet recorded: they need the PDF text.
const W = 'https://www.health.gov.za/wp-content/uploads/';
export const SOURCE_PAGE = 'https://www.health.gov.za/nhi-edp-stgs-eml/';

export const EDITION = {
  id: 'ahl',
  title: 'Hospital Level Adult Standard Treatment Guidelines and Essential Medicines List',
  edition: '2025-2029 review cycle, updated 21 December 2026',
  updated: '2026-12-21',
  publisher: 'National Department of Health, South Africa',
  url: W + '2026/12/Hospital-Level-Adult-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf',
  page: SOURCE_PAGE,
  // Kept for the edition-level record. Per-topic errata are in ERRATA below.
  updates: [],
};

// Books the app was built from before, kept so the text can be compared. What changed: GUIDELINE_CHANGES.md.
export const PREVIOUS_EDITIONS = [
  { guide: 'adult', edition: '2024 Edition, updated 3 September 2026', replaced: '2026-12-30', url: W + '2026/09/Hospital-Level-Adult-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2024-Edition-Updated-3-September-2026.pdf' },
  { guide: 'phc', edition: '2024 Edition, updated 3 September 2026', replaced: '2026-12-30', url: W + '2026/09/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2024-Edition-Updated-3-September-2026.pdf' },
];

// Latest chapter files listed by NDoH (later review versions can post-date the consolidated edition).
export const CHAPTERS = {
  5: { title: 'Gynaecology', version: 'Version 1.0, 30 November 2026', url: W + '2026/11/Adult-Hospital-Chapter-5-Gynaecology-with-supporting-NEMLC-Report-2025-9-Version-1.0-30-November-2026.pdf' },
  27: { title: 'Tuberculosis', version: '2025-9 Review Version 1.2, 10 December 2026', url: W + '2026/12/Adult-Hospital-Chapter-27-Tuberculosis-with-support-NEMLC-Report-and-Reviews-2025-9-Review-Version-1.2-10-December-2026.pdf' },
  2: { title: 'Blood and Blood-Forming Organs', version: 'Version 1.0, 30 July 2026', url: W + '2026/09/Adult-Hospital-Chapter-2-Blood-and-Blood-Forming-Organs-with-supporting-NEMLC-Report-and-Review-2025-9-Review-Version-1.0-30-July-2026.pdf' },
  1: { title: 'Alimentary Tract', version: 'Version 1.1, 21 July 2025', url: W + '2025/07/Adult-Hospital-Chapter-1-Alimentary-Tract-with-supporting-NEMLC-report-and-review-2020-4-Version-1.1-21-July-2025.pdf' },
  3: { title: 'Cardiovascular System', version: '2025-9 Review Version 1.0, 14 August 2026', url: W + '2026/08/Adult-Hospital-Chapter-3-Cardiovascular-System-with-supporting-NEMLC-Report-2025-9-Review-Version-1.0-14-August-2026.pdf' },
  4: { title: 'Dermatology', version: 'Version 1.0, 7 November 2024', url: W + '2024/11/Adult-Hospital-Chapter-4_Dermatology-with-supporting-NEMLC-report-review-2020-4-review-Version-1.0-7-November-2024.pdf' },
  7: { title: 'Nephrological/Urological Disorders', version: 'Version 1.0, 12 August 2026', url: W + '2026/08/Adult-Hospital-Chapter-7-Nephrological_Urological-Disorders-with-supporting-NEMLC-Report-and-Review-2025-9-Version-1.0-12-August-2026.pdf' },
  8: { title: 'Endocrine Disorders', version: '21 July 2025', url: W + '2026/07/Adult-Hospital-Chapter-8-Endocrine-Disorders-with-supporting-NEMLC-report-21-July-2025.pdf' },
  9: { title: 'Systemic and Healthcare-Associated Infections', version: 'Version 1.2, 20 January 2025', url: W + '2025/02/Adult-Hospital-Chapter-9-Systemic-and-Healthcare-Associated-Infections-with-supporting-NEMLC-report-2020-4-review-Version-1.2-20-January-2025.pdf' },
  14: { title: 'Neurological Disorders', version: 'Version 3.0, 22 November 2025', url: W + '2025/12/Adult-Hospital-Chapter-14-Neurological-Disorders-with-supporting-NEMLC-report-2020-4-review-Version-3.0-22-November-2025.pdf' },
  16: { title: 'Respiratory Disorders', version: '2025-9 Review Version 1.3, 10 December 2026', url: W + '2026/12/Adult-Hospital-Chapter-16-Respiratory-Disorders-with-supporting-NEMLC-Report-and-Reviews-2025-9-Review-Version-1.3-10-December-2026.pdf' },
  19: { title: 'Poisoning', version: 'Version 2.0, 27 March 2025', url: W + '2025/04/Adult-Hospital-Chapter-19-Poisoning-with-supporting-NEMLC-report-2020-4-Version-2.0-27-March-2025.pdf' },
  20: { title: 'Emergencies and Injuries', version: 'Version 1.0, 28 June 2024', url: W + '2024/07/Adult-Hospital-Ch-20_Emerg-and-Injuries-and-supporting-NEMLC-report-and-reviews_2020-4_Version-1.0_28-June-2024.pdf' },
  6: { title: 'Obstetrics', version: '2025-9 Review Version 2.0, 26 March 2026', url: W + '2026/05/Adult-Hospital-Chapter-6-Obstetrics-with-supporting-NEMLC-report-review-2025-9-Version-2.0-26-March-2026.pdf' },
  10: { title: 'HIV and AIDS', version: '2025-9 Version 1.0, 26 February 2026', url: W + '2026/03/Adult-Hospital-Chapter-10-HIV-and-AIDS-with-supporting-NEMLC-Report-Reviews-2025-9-Version-1.0-26-February-2026.pdf' },
  11: { title: 'Surgical Prophylaxis', version: '21 July 2025', url: W + '2025/08/Adult-Hospital-Chapter-11-Surgical-Prophylaxis-with-supporting-NEMLC-repot-21-July-2025.pdf' },
  12: { title: 'Anaesthesiology and Intensive Care', version: '2025-9 Version 1.0, 26 February 2026', url: W + '2026/03/Adult-Hospital-Chapter-12-Anaesthesiology-and-Intensive-Care-with-supporting-NEMLC-Report-2025-9-Version-1.0-26-February-2026.pdf' },
  13: { title: 'Musculoskeletal Conditions', version: '21 July 2025', url: W + '2025/08/Adult-Hospital-Chapter-13-Musculoskeletal-Conditions-with-supporting-NEMLC-report-21-July-2025.pdf' },
  15: { title: 'Mental Health Conditions and Substance Misuse', version: '2020-3 review', url: W + '2024/04/Adult-Hospital-Chapter15_MentalHealthConditionsSubstanceMisuse-2020-3-wit-supporting-NEMLC-report-1.pdf' },
  17: { title: 'Ear, Nose and Throat Disorders', version: '21 July 2025', url: W + '2025/08/Adult-Hospital-Chapter-17-Ear-Nose-and-Throat-Disorders-with-supporting-NEMLC-report-21-July-2025.pdf' },
  18: { title: 'Eye Disorders', version: 'Version 2.0, 12 December 2025', url: W + '2025/12/Adult-Hospital-Chapter-18-Eye-Disorders-with-supporting-NEMLC-report-2020-4-review-Version-2.0-12-December-2025.pdf' },
  21: { title: 'Oncologic Emergencies', version: '21 July 2025', url: W + '2025/08/Adult-Hospital-Chapter-21-Oncologic-Emergencies-with-supporting-NEMLC-report-21-July-2025.pdf' },
  22: { title: 'Medicines Used for Diagnosis', version: '2025-9 review, 8 June 2026', url: W + '2026/06/Adult-Hospital-Chapter-22-Medicines-Used-for-Diagnosis-with-supporting-NEMLC-report-and-review-2025-9-review-8-June-2026.pdf' },
  23: { title: 'Adult Critical Care', version: '2020-3 review', url: W + '2024/04/Adult-Hospital-Chapter-23-Critical-Care_2020-3-with-supporting-NEMLC-report-1.pdf' },
  24: { title: 'Medicines Used in Palliative Care', version: 'Version 1.0, 7 November 2024', url: W + '2024/11/Adult-Hospital-Chapter-24_Medicines-Used-in-Palliative-C-with-supporting-NEMLC-report-review-2020-4-review-Version-1.0-7-November-2024.pdf' },
  25: { title: 'Pain', version: 'Version 1.0, 7 November 2024', url: W + '2024/11/Adult-Hospital-Chapter-25_Pain-with-supporting-NEMLC-report-2020-4-Version-1.0-7-November-2024.pdf' },
  26: { title: 'Sexually Transmitted Infections', version: '2017-2019 Review, Version 2.0', url: W + '2026/10/Adult-Hospital-Chapter-26-Sexually-Transmitted-Infections-with-supporting-NEMLC-Report-2017-2019-Review-Version-2.0.pdf' },
  // Appendices V to VIII have no chapter file of their own: they are in the consolidated book.
  'Appendix V': { title: 'Appendices', version: EDITION.edition, url: EDITION.url },
  'Appendix VI': { title: 'Appendices', version: EDITION.edition, url: EDITION.url },
  'Appendix VII': { title: 'Appendices', version: EDITION.edition, url: EDITION.url },
  'Appendix VIII': { title: 'Appendices', version: EDITION.edition, url: EDITION.url },
};


// All adult-hospital errata listed on the NDoH page were checked against every topic on 11 December 2026.
export const ERRATA = [
  { id: 'azithro-2025', title: 'PHC & Adult Hospital STG Erratum: Azithromycin (31 Jan 2025)', url: W + '2025/02/Primary-Healthcare-Adult-Hospital-STG-Erratum-Azithromycin-31-January-2025.pdf', affects: ['tick-bite-fever'] },
  { id: 'enox-rf-2023', title: 'AHL STG Errata: Enoxaparin in renal failure (14 Jul 2023)', url: W + '2024/02/Adult-Hospital-Level-STG-Errata_Enoxaparin-in-RF_14-July-2023_final-2.pdf', affects: ['pulmonary-embolism', 'chest-pain-acs', 'acute-kidney-injury', 'atrial-fibrillation', 'sickle-cell', 'vte-prophylaxis', 'vte-treatment', 'icu-daily-care', 'covid-19'] },
  { id: 'ch14-2025', title: 'AHL Erratum: Chapter 14 Neurological Disorders (9 Jun 2025)', url: W + '2025/06/Adult-Hospital-Level-Erratum-Chapter-14-Neurological-Disorders-_09-June2025_.pdf', affects: ['status-epilepticus', 'stroke', 'bacterial-meningitis', 'epilepsy'] },
  { id: 'methylpred-2026', title: 'AHL Erratum Chapter 2: Methylprednisolone ester (31 Mar 2026)', url: W + '2026/04/Erratum-to-the-Adult-Hospital-Level-STGs-and-EML-Chapter-2-BBFO-Methylprednisolone-Injection-Ester-31-March-2026.pdf', affects: ['thrombocytopenia-dic'] },
  { id: 'tdf-2025', title: 'PHC & AHL Erratum: eGFR monitoring on tenofovir (29 Jul 2025)', url: W + '2025/07/Primary-Healthcare-and-Adult-Hospital-Level-Errata-eGFR-monitoring-intervals-for-patients-on-tenofovir-disoproxil-fumarate-TDF-29-July-2025.pdf', affects: ['art-monitoring', 'hepatitis-b'] },
  { id: 'ethanol-2022', title: 'AHL STG Errata: Ethylene glycol poisoning (13 Apr 2022)', url: W + '2024/02/Adult-Hospital-Level-STG-Errata_Ethylene-Glycol-Poisoning_13April2022.pdf', affects: ['toxic-alcohols'] },
];

// Chapter each topic is expected in. Chapter is from the NDoH chapter titles; the exact section is confirmed against the PDF.
export const TOPIC_CHAPTER = {
  'atrial-fibrillation': 3, 'chest-pain-acs': 3, 'acute-heart-failure': 3, 'hypertensive-emergency': 3, 'pulmonary-embolism': 3,
  'acute-wheeze': 16, 'copd-exacerbation': 16, 'community-acquired-pneumonia': 16,
  'anaphylaxis': 20, 'sepsis': 9, 'bacterial-meningitis': 14,
  'diabetic-ketoacidosis': 8, 'hypoglycaemia': 8,
  'hyperkalaemia': 7, 'acute-kidney-injury': 7, 'pyelonephritis': 7,
  'upper-gi-bleed': 1, 'status-epilepticus': 14, 'stroke': 14,
  'cellulitis': 4, 'paracetamol-overdose': 19,
};

export const REUSE = [
  { item: 'Adult Hospital Level STG/EML text and pages', status: 'permitted-conditions', note: 'The 2024 Edition copyright page allows any part to be reproduced, copied or adapted to meet local needs without permission, provided it is distributed free of charge or at no cost, not for profit. Keep the citation. App text is still an author paraphrase; PDF excerpts are verbatim pages. Third-party figures inside the PDF may carry their own rights.' },
  { item: 'Adult Primary Care (APC) pages', status: 'pending', note: 'APC demo pathways are original summaries, not APC text. Confirm permission before embedding or adapting APC pages.' },
  { item: 'ECG strips / images', status: 'own-work', note: 'Schematic ECGs are drawn for this app. No third-party ECG images are embedded. Confirm permission before adding any.' },
  { item: 'Source tables / flowcharts', status: 'permitted-conditions', note: 'Covered by the same notice as the STG pages (free, not for profit). Reproduced only as whole-page PDF excerpts; check any figure credited to another publisher before reuse.' },
];
