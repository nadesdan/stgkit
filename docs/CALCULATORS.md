# Calculator validation

37 adult calculators, 17 child calculators, 191 child doses by chapter and 43 dosing tables.

Every one was compared with the printed page by AI on 2026-12-31. No clinician has approved any of them. Open questions are in `CLINICAL_REVIEW.md` from row 42.

What the tests check (`test/calculators.test.js`, `test/calc.test.js`, `test/kid-calc.test.js`):

- Each calculator gives the answer worked by hand from the page. The answer comes from the page, not from the calculator.
- Each child dose, range and maximum appears in the words copied from the book.
- Zero, minus and implausible numbers give no answer. Blank ones give no answer, or only the lines that do not need that number.
- No dose is ever shown as 0 because of rounding.
- Doses hold at their maximum, and dosing bands hold at their edges.

## Adult calculators

| Calculator | Source shown in the app | Page checked | Hand-worked cases |
|---|---|---|---|
| Weight-based dose | Arithmetic: dose per kg × weight. | Arithmetic | 5 × 70 = 350 mg; 350 ÷ 50 = 7 mL<br>0.01 × 60 = 0.6 mg |
| Infusion rate | Arithmetic: dose per hour ÷ concentration. | Arithmetic | 5 ÷ 2 = 2.5 mL/hour |
| Fluid volume | Arithmetic: volume per kg × weight. | Arithmetic | 20 × 70 = 1400 mL |
| Burns fluid (adults) | STG 20.16: 4 mL × weight × % burn of sodium chloride 0.9% in 24 hours, half in the first 8 hours. For burns over 10% TBSA. | 20.29 | 4 × 70 × 20 = 5600; half ÷ 8 = 350; half ÷ 16 = 175<br>IV formula is for burns over 10% |
| Adrenaline infusion rate | Arithmetic for the STG dilution (chapter 20): adrenaline 10 mg in 1 L sodium chloride 0.9% (10 mcg/mL). | 20.12; 23.4 | 0.1 × 70 × 60 ÷ 10 mcg/mL = 42<br>1.5 × 70 × 60 ÷ 10 = 630; the range ends at 1 |
| Dobutamine infusion rate | Arithmetic for the STG dilution (20.12.3): dobutamine 250 mg made up to 50 mL (5 mg/mL). | 20.25 | printed rate table: 6.3<br>printed rate table: 14.4<br>printed rate table: 1.8 |
| Glyceryl trinitrate infusion rate | Arithmetic: dose per minute × 60 ÷ concentration. Dilutions as in STG 20.10. | 3.8 | printed rate table: 3<br>printed rate table: 9<br>printed rate table: 12 |
| TB tablets by weight | STG 27.1.1, Table 27.3 (10 December 2026): drug-sensitive TB, 12 years and older, by body weight. Adjust as weight changes. | 27.8 | the table starts at 25 kg<br>printed row 25 to under 30: 2 tablets<br>printed row 30 to under 40: 3 tablets<br>printed row 40 to under 65: 4 tablets<br>printed row 65 and over: 5 tablets |
| Flucytosine dose by weight | STG 10.2.4.2, Table 10.9: flucytosine by weight (cryptococcal meningitis). | 10.26 | printed row 30–39: 750 mg<br>printed row 60–69: 1500 mg |
| Pneumocystis cotrimoxazole dose | STG 10.2.9: cotrimoxazole for Pneumocystis pneumonia, 21 days. | 10.29 and 10.30 | under 60 kg: 3 tablets, or 240/1200 mg IV<br>60 kg and over: 4 tablets, or 320/1600 mg IV |
| Mean arterial pressure | Standard bedside estimate, (SBP + 2 × DBP) ÷ 3. Not from the STG. | Not STG | (120 + 160) ÷ 3 = 93.3 |
| Creatinine clearance (Cockcroft-Gault) | Cockcroft and Gault, Nephron 1976. Not from the STG, which uses CKD-EPI eGFR for dosing in kidney disease. | Not STG | 80 × 70 × 1.23 ÷ 100 = 68.9<br>80 × 70 × 1.04 ÷ 100 = 58.2 |
| Water deficit (hypernatraemia) | STG 7.2.3. Total body water factor: 0.6 men, 0.5 women and elderly men, 0.45 elderly women. Rise above 140 only; recheck sodium often. | 7.15 | 40 × (1 − 140 ÷ 160) = 5; half in a day at 10 mmol/L = 2.5; 2500 ÷ 24 + 30 = 134 |
| Anion gap | STG 8.6.2: Na − (Cl + HCO3). Normal about 12; above 20 in DKA. | 8.14 | 140 − 120 = 20 |
| Calculated osmolality | STG 8.6.2: 2 × (Na + K) + glucose + urea. HHS: above 320. | 8.14 | 2 × 145 + 30 + 10 = 330 |
| Sodium corrected for glucose | STG 8.6.2 (DKA and HHS) rough guide: sodium + glucose ÷ 3. Second figure: the common 0.3 per mmol/L formula (after Katz, 1973). | 8.14 | 130 + 35.5 ÷ 3 = 141.8; 130 + 0.3 × 30 = 139 |
| Calcium corrected for albumin | Common form of Payne et al., BMJ 1973. The STG refers to corrected calcium but gives no formula. | Not STG | 2 + 0.02 × 20 = 2.40 |
| Total IV iron dose | STG 2.1.1: 0.66 × weight × (100 − Hb × 100 ÷ 14.8). Use with a specialist; check the product leaflet. | 2.2 and 2.3 | 0.66 × 60 × (100 − 47.3) = 2087; ÷ 200 = 11 doses |
| Enoxaparin treatment dose | STG 2.8.2: treatment 1.5 mg/kg daily or 1 mg/kg 12-hourly; eGFR below 30: 1 mg/kg daily. Morbid obesity: ask a specialist. | 3.6 | 1.5 × 80 = 120; 1 × 80 = 80<br>1 × 80 = 80, once |
| SOFA score | STG 23.10, Table 23.6. The table prints 10–11 for 2 points on coma scale; 10–12 used here as in the original SOFA (Vincent, 1996). | 23.35 | 2 + 1 + 0 + 3 + 1 + 2 = 9 |
| CAM-ICU-7 delirium score | STG 23.6.3, Table 23.5 (CAM-ICU-7). | 23.24 | 2: no delirium<br>5: mild to moderate<br>6: severe |
| Benzodiazepine to diazepam | STG 15.8.6: approximate equivalents of diazepam 5 mg, and Table 15.1 reduction steps. Estimates only. | 15.38 | 0.25 mg = 5 mg, so 1 mg = 20 mg<br>0.25 to 1 mg = 5 mg, so 5 to 20 mg |
| Starting insulin in pregnancy | STG 6.2: starting doses; adjust daily to glucose profiles. Metformin is continued with the 0.1 units/kg regimen. | 6.4 | 9 units: a third = 3; 6 ÷ 3 = 2<br>45 units: two thirds = 30, a third = 15 |
| Methotrexate for ectopic pregnancy | STG 5.13: 50 mg/m², surface area = √(height × weight ÷ 3600). Check the eligibility criteria first. | 5.20 | √(160 × 90 ÷ 3600) = 2; 50 × 2 = 100 |
| Local anaesthetic maximum | STG 12.9: lidocaine 3 mg/kg, lidocaine with adrenaline 7 mg/kg, bupivacaine 2 mg/kg. Sick or elderly patients need less. | 12.16 | 3 × 70 = 210 mg ÷ 10 = 21 mL<br>210 ÷ 20 = 10.5 mL<br>7 × 70 = 490 ÷ 20 = 24.5 mL<br>2 × 70 = 140 ÷ 5 = 28 mL |
| Lipid emulsion rescue | STG 12.6.2: lipid emulsion 20% for local anaesthetic toxicity. | 12.11 | 1.5 × 70 = 105; 0.25 × 70 = 17.5; 0.5 × 70 = 35; 10 × 70 = 700 |
| Dantrolene (malignant hyperthermia) | STG 12.6.1: 2.5 mg/kg, repeated to effect. 20 mg vials assumed (the STG example: 175 mg = 9 vials). | 12.10 | printed example: 175 mg, 9 vials |
| PONV risk (Apfel) | STG 12.6.5.1, post-operative nausea and vomiting risk table. | 12.12 | printed row 3: 60%, high |
| Contrast kidney injury risk | STG 22.1: chance of a 25% creatinine rise after cardiac catheterisation with 200 mL non-ionic contrast. Other procedures and volumes differ. | 22.2 | printed row over 60: 7.5%<br>40 is in two rows (15% and 25%): higher used<br>20 ends one row (25%) and starts the next (55%): higher used |
| Oral morphine titration | STG 25.1.2: add the day’s breakthrough total divided by 6 to each 4-hourly dose. For cancer and serious-illness pain; check sedation and breathing first. | 25.5 and 25.6 | printed example: 30 ÷ 6 = 5; 10 + 5 = 15 |
| Cefazolin surgical prophylaxis | STG chapter 11, surgical antibiotic prophylaxis dosage recommendations. One dose before incision. | 11.2 | under 60 kg: 1 g<br>60 kg, BMI 20.8: 2 g<br>BMI 36.7, over 35: 3 g<br>120 kg: 3 g<br>pregnant, 60–100 kg: 2 g<br>pregnant, over 100 kg: 3 g |
| Acetylcysteine (paracetamol) | STG 19.5.1 (IV): 200 mg/kg in 500 mL dextrose 5% over 4 hours, then 100 mg/kg in 1000 mL over 16 hours. | 19.18 | 200 × 70 = 14 000; 100 × 70 = 7000 |
| Atropine infusion (organophosphate) | STG 19.18.2: after boluses achieve effect, infuse 10% of the total bolus dose per hour, up to 20%. Wean over at least 24 hours. | 19.39 | printed example: 62 mg gives 6 to 12 mg/hour<br>4 mg/hour ÷ 0.2 = 20 mL/hour |
| Ethanol antidote (toxic alcohols) | STG 19.17.2: ethanol 20% oral or nasogastric, never IV. | 19.34 | printed example: 240 mL, then 30 mL/hour<br>1 × 60 = 60 mL/hour |
| ABCD2 score (after TIA) | STG 14.1.2, Table 14.1. Score 4 or more is high risk. | 14.4 | 1 + 1 + 2 + 0 + 2 = 6; 4 or more is high<br>3: below the threshold |
| Alteplase dose (stroke) | STG 14.1.1: stroke within 3 hours, at a thrombolysis centre. 0.9 mg/kg, maximum 90 mg; 10% bolus, rest over 1 hour. | 14.1 | 0.9 × 70 = 63; 10% = 6.3; rest 56.7<br>99 stops at 90; 9 and 81 |
| Glasgow Coma Scale total | Teasdale and Jennett, Lancet 1974; severity bands as used in head injury. Not from the STG. | Not STG | 2 + 2 + 4 = 8 |

## Child calculators

| Calculator | Source shown in the app | Page checked | Hand-worked cases |
|---|---|---|---|
| Child resuscitation numbers | Paediatric STG 1.1, primary survey chart, page 1.4. | 1.4 | 4 × 3 + 7 = 19 kg; 4 ÷ 4 + 4 = 5 mm; 20 × 19; 0.1 × 19; 4 × 19; 2 × 19 |
| Child anaphylaxis adrenaline | Paediatric STG 1.1.3, pages 1.5 and 1.6. | 1.5 and 1.6 | 0.01 × 12; 20 × 12; 5 × 12; 0.25 and 0.5 × 12; 0.1 × 12<br>adrenaline stops at the printed 0.5 mL; the rest at the adult dose |
| Child acute asthma doses | Paediatric STG 15.4.1 charts, pages 15.24 and 15.25. Ages 11 and under. | 15.24 and 15.25 | 1 × 12; 4 × 12; no magnesium at 1 year<br>35 mg, under the 40 mg limit; 140 stops at 100; 50 × 35 |
| Child diarrhoea fluids | Paediatric STG 2.2.4, section starting page 2.9. | 2.11 and 2.12 | 10, 80, 5, 20 and 10 mL/kg |
| Child blood product volumes | Paediatric STG chapter 3, page 3.1. | 3.1 | 4 × 10 × 3 = 120; 5–10 × 10; 15 × 10; 1 unit per 10 kg |
| Child predicted peak flow | Paediatric STG Annexure 2, pages A2.1 and A2.2. The African column is based on African American data. | A2.1 | printed row 120 cm: 205; 80% = 164<br>printed row 150 cm: 371; 80% = 296.8 |
| Child peak flow variability (one day) | Paediatric STG Annexure 2, page A2.3: (highest − lowest) ÷ mean × 100, averaged over two weeks. | A2.3 | 50 ÷ 225 = 22.2% |
| Newborn maturity score to weeks | Paediatric STG chapter 19, Ballard assessment, page 19.1. | 19.1 | printed row 35: 38 weeks |
| Child burns fluids | Paediatric STG 1.2.1, pages 1.25 to 1.27. Time counts from the burn, after any shock is treated. | 1.25 to 1.27 | 4 × 20 × 20 = 1600, half = 800; maintenance 1500, a third = 500; (800 + 500) ÷ 8 = 163; (800 + 1000) ÷ 16 = 113 |
| Child maintenance fluids | Paediatric STG page 1.26 (printed with the burns fluids). | 1.26 | 1000 + 500 + 3 × 20 = 1560; ÷ 24 = 65<br>120 × 8 = 960; ÷ 24 = 40 |
| Child shock: fluids and inotropes | Paediatric STG 1.1.8, pages 1.16 to 1.18. | 1.16 to 1.18 | 20, 10 and 10 mL/kg; 5–15 and 0.05–1 mcg/kg/minute; 1–2 mg/kg |
| Child arrest and slow or fast pulse (clinic) | Primary care STG 21.1.2 to 21.1.4, pages 21.10 to 21.14. Atropine 0.02 mg/kg: page 21.13. | 21.10 to 21.14 | (4 + 4) × 2 = 16 kg; 0.1, 2–5 and 3–5 mL/kg; 0.02 mg/kg; 0.5–1 J/kg |
| Child shock (clinic) | Primary care STG 21.2.9, pages 21.26 and 21.27. | 21.26 and 21.27 | 10 mL/kg; printed ceftriaxone row over 9 to 11 kg: 750 mg |
| Child anaphylaxis (clinic) | Primary care STG 21.2.10, pages 21.29 and 21.30. | 21.29 and 21.30 | 0.01 and 20 mL/kg |
| Child seizure (clinic, under 12) | Primary care STG 21.2.11, pages 21.31 and 21.32. Stop any seizure lasting over 5 minutes. | 21.31 and 21.32 | 0.5 × 10 = 5 mg = 1 mL; rectal 5 mg; phenobarbital row over 7 to 11 kg: 180 mg |
| Child burns drip rate (clinic) | Primary care STG 21.3.2, Table 21.10, pages 21.46 and 21.47. | 21.46 and 21.47 | printed row over 17.5 to 25 kg, over 20 to 30%: 155 then 110 |
| Child dose by weight | Primary care STG, Appendix IV Standard Paediatric Dosing Tables, 18 August 2026: page numbers are from this file. The 1 December 2026 copy in the book prints the same doses. These are primary care regimens, not hospital ones. | AIV.2 | printed row over 7 to 11 kg: 375 mg |

## Child dosing tables (primary care, Appendix IV)

Rows were compared with the book by script, and the HIV chart by eye on the page images.

| Medicine | Use | Rows | Page |
|---|---|---|---|
| Aciclovir oral | Herpes simplex | 8 | 1 |
| Activated charcoal | Poisoning | 6 | 1 |
| Amoxicillin oral | Pneumonia, otitis media, SAM, measles | 8 | 1, 2 |
| Amoxicillin/clavulanic acid oral (14:1) | UTI, otitis media, bites | 9 | 2 |
| Atropine IV | Bradycardia, poisoning | 7 | 2 |
| Azithromycin oral | Listed infections (penicillin allergy and others) | 9 | 3 |
| Ceftriaxone IM, 80 mg/kg | UTI, severe pneumonia, fever, septic arthritis, SAM, shock | 9 | 3 |
| Ceftriaxone IM/IV, 100 mg/kg | Meningitis, dysentery, diarrhoea with listed signs | 9 | 3 |
| Cefalexin oral | Skin infection | 7 | 4 |
| Cetirizine oral (by age) | Itch, allergy | 3 | 4 |
| Chlorphenamine oral | Itch, allergy | 6 | 4 |
| Ciprofloxacin oral, cholera | Cholera | 5 | 5 |
| Ciprofloxacin oral, dysentery | Bacillary dysentery | 5 | 5 |
| Clarithromycin oral | Listed infections | 9 | 5 |
| Cotrimoxazole prophylaxis | HIV-exposed and HIV-infected children | 4 | 6 |
| Diazepam rectal | Convulsions | 5 | 6 |
| Adrenaline 1:1000 IM | Anaphylaxis, angioedema | 4 | 6 |
| Flucloxacillin oral | Skin infection | 4 | 6 |
| Fluconazole oral | Tinea capitis, oesophageal candida | 9 | 7 |
| Furosemide IV | Heart failure, kidney disease, pulmonary oedema | 9 | 7 |
| Hydrocortisone IM/IV, anaphylaxis | Anaphylaxis | 4 | 7 |
| Hydrocortisone IM/IV, asthma | Acute asthma | 6 | 7 |
| Ibuprofen oral | Pain | 6 | 7, 8 |
| Lactulose oral | Constipation | 7 | 8 |
| Metronidazole oral | Dental abscess, bites | 7 | 8 |
| Midazolam buccal | Convulsions | 5 | 9 |
| Morphine oral | Severe pain, breathlessness (before referral) | 7 | 9 |
| Paracetamol oral | Fever, pain | 10 | 9 |
| Phenobarbital by nasogastric tube | Seizures | 6 | 10 |
| Praziquantel oral | Schistosomiasis | 4 | 10 |
| Promethazine IM/slow IV | Anaphylaxis, over 2 years | 5 | 10 |
| Abacavir (ABC) | HIV in children | 8 | 11, 12 |
| Lamivudine (3TC) | HIV in children | 8 | 11, 12 |
| Abacavir + lamivudine | HIV in children | 8 | 11, 12 |
| Dolutegravir (DTG) | HIV in children | 8 | 11, 12 |
| Dolutegravir when on rifampicin | HIV in children | 8 | 11, 12 |
| Lopinavir/ritonavir (LPV/RTV) | HIV in children | 8 | 14, 15, 16 |
| Abacavir + lamivudine + lopinavir/ritonavir 4-in-1 | HIV in children | 8 | 14, 15, 16 |
| LPV/RTV on rifampicin: add ritonavir | HIV in children | 8 | 14, 15, 16 |
| LPV/RTV on rifampicin: double-dose tablets | HIV in children | 8 | 14, 15, 16 |
| Atazanavir + ritonavir | HIV in children | 8 | 14, 15, 16 |
| Efavirenz (EFV) | HIV in children | 8 | 14, 15, 16 |
| Zidovudine (AZT) | HIV in children | 8 | 14, 15, 16 |

## Child doses: Paediatric hospital STG

| Dose | Amount | Page | Size limit |
|---|---|---|---|
| Acute diarrhoea: shock and dehydration: Sodium chloride 0.9% | 10 mL/kg | 2.11 | volume |
| Acute diarrhoea: shock and dehydration: ORS | 80 mL/kg | 2.12 | volume |
| Acute liver failure: Low glucose: dextrose 10% | 5 mL/kg | 2.36 | volume |
| Acute liver failure: Lactulose | 1 g/kg | 2.35 | adult dose or note shown, no stop |
| Bleeding oesophageal varices: Octreotide bolus (specialist) | 1–2 mcg/kg | 2.29 | warning only: no maximum printed |
| Cholera: Severe: ciprofloxacin | 20 mg/kg | 2.5 | printed maximum 750 mg |
| Dysentery: Ciprofloxacin | 15 mg/kg | 2.24 | app limit: adult dose 500 mg (Adult STG 1.3.2, page 1.20) |
| Dysentery: No oral route: ceftriaxone | 100 mg/kg | 2.24 | adult dose or note shown, no stop |
| Dysentery: Proven amoeba: metronidazole | 15 mg/kg | 2.24 | app limit: adult dose 800 mg (Adult STG 1.3.5, page 1.22) |
| Gum disease and mouth ulcers: Paracetamol | 15 mg/kg | 2.1 | app limit: adult dose 1000 mg (Primary care STG 1.3.1, page 1.5) |
| Gum disease and mouth ulcers: Necrotising periodontitis: amoxicillin/clavulanate (amoxicillin part) | 45 mg/kg | 2.2 | adult dose or note shown, no stop |
| Persistent and chronic diarrhoea: Giardia: metronidazole | 7.5 mg/kg | 2.20 | adult dose or note shown, no stop |
| Severe acute malnutrition: first days: Danger signs: ampicillin | 50 mg/kg | 2.37 | warning only: no maximum printed |
| Severe acute malnutrition: first days: Danger signs: gentamicin | 6 mg/kg | 2.43 | warning only: no maximum printed |
| Severe acute malnutrition: first days: No danger signs: amoxicillin | 45 mg/kg | 2.42 | warning only: no maximum printed |
| Severe acute malnutrition: supplements and recovery: Packed cells | 5 mL/kg | 2.44 | volume |
| Haemophilia: Factor VIII, minor bleed | 20–40 units/kg | 3.17 | adults also by weight (Adult STG 2.4.1.1, page 2.18) |
| Haemophilia: Factor VIII, major bleed | 40–50 units/kg | 3.17 | adults also by weight (Adult STG 2.4.1.1, page 2.18) |
| Haemophilia: Factor IX, major bleed | 50–80 units/kg | 3.18 | adults also by weight (Adult STG 2.4.1.2, page 2.19) |
| Immune thrombocytopenia: Life-threatening: methylprednisolone | 30 mg/kg | 3.21 | printed maximum 1000 mg |
| Iron deficiency and chronic disease anaemia: Elemental iron | 3 mg/kg | 3.10 | app limit: adult dose 65 mg (Adult STG 2.1.1, page 2.2) |
| Sickle cell disease: Sequestration or aplastic crisis: red cells | 15 mL/kg | 3.7 | volume |
| Sickle cell disease: Fever: ceftriaxone | 50–80 mg/kg | 3.8 | warning only: no maximum printed |
| Sickle cell disease: Pain: paracetamol | 15 mg/kg | 3.8 | app limit: adult dose 1000 mg (Primary care STG 20.2, page 20.6) |
| Sickle cell disease: Pain: ibuprofen | 10 mg/kg | 3.8 | app limit: adult dose 400 mg (Primary care STG 20.2, page 20.5) |
| Venous thromboembolism: Enoxaparin | 1 mg/kg | 3.25 | adults also by weight (Adult STG 2.8.2, page 2.30) |
| Von Willebrand disease: Mucosal bleeding: tranexamic acid | 25 mg/kg | 3.19 | app limit: adult dose 1000 mg (Adult STG 2.4.2, page 2.20) |
| Acute heart failure with pulmonary oedema: Furosemide | 1 mg/kg | 4.21 | adult dose or note shown, no stop |
| Acute rheumatic fever: Arthritis: ibuprofen | 10 mg/kg | 4.14 | app limit: adult dose 400 mg (Adult STG 3.7, page 3.47) |
| Acute severe hypertension: Furosemide | 1–2 mg/kg | 4.35 | app limit: adult dose 80 mg (Adult STG 3.6.3, page 3.46) |
| Bradycardia and heart block: Adrenaline | 0.01 mg/kg | 4.5 | warning only: no maximum printed |
| Bradycardia and heart block: Vagal cause: atropine | 0.02 mg/kg | 4.5 | printed maximum 0.5 mg |
| Heart failure: maintenance: Furosemide | 1–2 mg/kg | 4.23 | adult dose or note shown, no stop |
| Hypercyanotic spell: Sodium chloride 0.9% | 20 mL/kg | 4.7 | volume |
| Hypercyanotic spell: Morphine | 0.1–0.2 mg/kg | 4.7 | adult dose or note shown, no stop |
| Hypertension in children: Amlodipine | 0.1–0.2 mg/kg | 4.38 | printed maximum 10 mg |
| Infective endocarditis: Benzylpenicillin | 50000 units/kg | 4.12 | app limit: adult dose 5000000 units (Adult STG 3.5, page 3.34) |
| Infective endocarditis: Cloxacillin | 50 mg/kg | 4.12 | app limit: adult dose 3000 mg (Adult STG 3.5, page 3.34) |
| Infective endocarditis: Before dental work: amoxicillin | 50 mg/kg | 4.13 | printed maximum 2000 mg |
| Tachyarrhythmia: Adenosine, first dose | 0.1 mg/kg | 4.4 | printed maximum 12 mg |
| Tachyarrhythmia: Amiodarone (cardiologist) | 5 mg/kg | 4.4 | adults also by weight (Adult STG 3.3.2.1, page 3.25) |
| Blistering skin disorders and scalded skin: Scalded skin: cloxacillin | 50 mg/kg | 5.1 | warning only: no maximum printed |
| Blistering skin disorders and scalded skin: Penicillin allergy: clindamycin | 6 mg/kg | 5.2 | warning only: no maximum printed |
| Cellulitis and erysipelas: Severe: cloxacillin | 50 mg/kg | 5.10 | warning only: no maximum printed |
| Cellulitis and erysipelas: Non-severe: cephalexin | 25 mg/kg | 5.10 | app limit: adult dose 500 mg (Adult STG 4.2, page 4.2) |
| Acute kidney injury: Overload: furosemide | 2–5 mg/kg | 6.19 | warning only: no maximum printed |
| Hyperkalaemia: Calcium gluconate 10% | 0.5 mL/kg | 6.18 | volume |
| Hyperkalaemia: Dextrose 10% | 5 mL/kg | 6.18 | volume |
| Nephrotic syndrome: Oedema: furosemide | 1 mg/kg | 6.10 | warning only: no maximum printed |
| Nephrotic syndrome: Prednisone | 2 mg/kg | 6.13 | printed maximum 60 mg |
| Nephrotic syndrome: Peritonitis: ceftriaxone | 50 mg/kg | 6.12 | adult dose or note shown, no stop |
| Post-streptococcal glomerulonephritis: Furosemide | 1–2 mg/kg | 6.3 | app limit: adult dose 80 mg (Adult STG 7.1.2, page 7.10) |
| Urinary tract infection: Oral amoxicillin/clavulanate (amoxicillin part) | 45 mg/kg | 6.7 | printed maximum 1500 mg |
| Urinary tract infection: IV amoxicillin/clavulanate | 25 mg/kg | 6.7 | adult dose or note shown, no stop |
| Acute adrenal insufficiency: Hydrocortisone, first dose | 2 mg/kg | 7.4 | app limit: adult dose 100 mg (Adult STG 8.2, page 8.2) |
| Acute adrenal insufficiency: Sodium chloride 0.9% | 20 mL/kg | 7.4 | volume |
| Cerebral oedema in ketoacidosis: Sodium chloride 5% | 2 mL/kg | 13.50 | volume |
| Diabetic ketoacidosis: Shock: sodium chloride 0.9% | 10–20 mL/kg | 7.20 | volume |
| Diabetic ketoacidosis: Insulin infusion | 0.05–0.1 units/kg | 7.22 | adults also by weight (Adult STG 8.6.2, page 8.16: usually 5–7 units an hour) |
| Hyperthyroidism and hypopituitarism: Carbimazole | 0.5 mg/kg | 7.39 | app limit: adult dose 40 mg (Adult STG 8.18.1, page 8.33) |
| Hypoglycaemia beyond the newborn period: Dextrose 10% | 2–5 mL/kg | 7.31 | volume |
| Hypoglycaemia in diabetes: Severe: dextrose 10% | 2–5 mL/kg | 7.25 | volume |
| Low calcium and low potassium: Calcium gluconate 10% | 1–2 mL/kg | 7.34 | printed maximum 10 mL |
| Bacterial meningitis: Ceftriaxone | 100 mg/kg | 8.21 | adult dose or note shown, no stop |
| Bacterial meningitis: Contacts under 12: ciprofloxacin | 10 mg/kg | 8.22 | app limit: adult dose 500 mg (the dose over 12 years, Paediatric STG 8.11, page 8.22) |
| Candidiasis: Vulvovaginitis: fluconazole | 12 mg/kg | 8.7 | printed maximum 150 mg |
| Chickenpox and shingles: Aciclovir by mouth | 20 mg/kg | 8.42 | printed maximum 800 mg |
| Diphtheria: Benzylpenicillin | 50000 units/kg | 8.10 | warning only: no maximum printed |
| Intestinal worms, larva migrans and hydatid: Amoebiasis: metronidazole | 15 mg/kg | 8.3 | app limit: adult dose 800 mg (Adult STG 1.3.5, page 1.22) |
| Pertussis and acute flaccid paralysis: Under 6 months: azithromycin | 10 mg/kg | 8.29 | newborn or infant dose |
| Schistosomiasis: Praziquantel | 40 mg/kg | 8.5 | adults also by weight (Adult STG 9.8, page 9.17) |
| Sepsis beyond the newborn period: Ceftriaxone | 100 mg/kg | 8.44 | app limit: adult dose 2000 mg (Adult STG 20.12.2.2, page 20.24) |
| Sepsis beyond the newborn period: Meningococcus: benzylpenicillin | 100000 units/kg | 8.45 | app limit: adult dose 4000000 units (Adult STG 14.8.1, page 14.37: 24 million units a day in 6 doses) |
| Septic arthritis and osteomyelitis: Cloxacillin | 50 mg/kg | 8.48 | warning only: no maximum printed |
| Severe malaria: Low glucose: dextrose 10% | 4 mL/kg | 8.15 | volume |
| Tetanus: Metronidazole | 7.5 mg/kg | 8.36 | app limit: adult dose 500 mg (Adult STG 9.9, page 9.18) |
| Tetanus: Spasms: diazepam | 0.1–0.2 mg/kg | 8.36 | printed maximum 10 mg |
| Typhoid and invasive Salmonella: Ceftriaxone | 100 mg/kg | 8.39 | printed maximum 2000 mg |
| Viral encephalitis: Aciclovir IV, up to 12 years | 20 mg/kg | 8.27 | adult dose or note shown, no stop |
| IgA vasculitis (Henoch-Schönlein purpura): Prednisone, complicated | 1–2 mg/kg | 12.2 | warning only: no maximum printed |
| Juvenile idiopathic arthritis: Ibuprofen | 10 mg/kg | 12.2 | app limit: adult dose 400 mg (Primary care STG 14.2, page 14.3) |
| Kawasaki disease: Aspirin while febrile | 20 mg/kg | 12.8 | warning only: no maximum printed |
| Neurocysticercosis: Albendazole | 7.5 mg/kg | 13.36 | printed maximum 400 mg |
| Raised intracranial pressure and lumbar puncture: Sodium chloride 5% | 2 mL/kg | 13.50 | volume |
| Status epilepticus, under 13 years: IV lorazepam | 0.1 mg/kg | 13.8 | printed maximum 4 mg |
| Status epilepticus, under 13 years: IV midazolam or diazepam | 0.25 mg/kg | 13.8 | printed maximum 10 mg |
| Status epilepticus, under 13 years: Buccal midazolam (not under 6 months) | 0.5 mg/kg | 13.8 | app limit: adult dose 10 mg (Adult STG 14.5.1, page 14.15) |
| Status epilepticus, under 13 years: Phenytoin, second line | 20 mg/kg | 13.9 | adults also by weight (Adult STG 14.5.1, page 14.16) |
| Status epilepticus, under 13 years: Phenobarbital, second line | 20 mg/kg | 13.9 | printed maximum 600 mg |
| Sedating an acutely disturbed child: Over 6 years: lorazepam | 0.05–0.1 mg/kg | 14.5 | app limit: adult dose 2 mg (Adult STG 15.1, page 15.6, by mouth) |
| Acute asthma, 11 years and under: Magnesium sulfate (consult paediatrician) | 50 mg/kg | 15.22 | printed maximum 2000 mg |
| Croup: Prednisone | 2 mg/kg | 15.40 | printed maximum 40 mg |
| Croup: Dexamethasone | 0.5 mg/kg | 15.40 | warning only: no maximum printed |
| Epiglottitis: Ceftriaxone, airway secure | 50 mg/kg | 15.39 | app limit: adult dose 1000 mg (Adult STG 17.1, page 17.1) |
| Pneumonia: Non-severe: amoxicillin | 45 mg/kg | 15.3 | adult dose or note shown, no stop |
| Pneumonia: Severe: amoxicillin/clavulanate IV (amoxicillin part) | 25 mg/kg | 15.3 | adult dose or note shown, no stop |
| Pneumonia: Atypical: azithromycin | 5 mg/kg | 15.4 | warning only: no maximum printed |
| Preseptal and orbital cellulitis: Ceftriaxone | 50 mg/kg | 16.11 | warning only: no maximum printed |
| Bacterial tracheitis: Ceftriaxone | 80 mg/kg | 17.4 | warning only: no maximum printed |
| Mastoiditis: Ceftriaxone | 100 mg/kg | 17.6 | adult dose or note shown, no stop |
| Otitis media and externa: Acute: amoxicillin | 45 mg/kg | 17.8 | printed maximum 1500 mg |
| Anticholinergic, stimulant and solvent poisoning: Agitation: diazepam | 0.1–0.2 mg/kg | 18.6 | printed maximum 10 mg |
| Opioid poisoning: Naloxone | 0.1 mg/kg | 18.17 | adult dose or note shown, no stop |
| Organophosphate and amitraz poisoning: Atropine, first dose | 0.05 mg/kg | 18.15 | app limit: adult dose 2 mg (Adult STG 19.18.2, page 19.38) |
| Paracetamol poisoning: Acetylcysteine, first bag | 200 mg/kg | 18.19 | adults also by weight (Adult STG 19.5.1, page 19.18) |
| Paracetamol poisoning: Acetylcysteine, second bag | 100 mg/kg | 18.20 | adults also by weight (Adult STG 19.5.1, page 19.18) |
| Poisoning: first approach: Activated charcoal, under 6 years | 1 g/kg | 18.4 | app limit: adult dose 50 g (Adult STG chapter 19, page 19.14) |
| Tricyclic antidepressant poisoning: Sodium bicarbonate 8.4% | 1–2 mmol/kg | 18.8 | adults also by weight (Adult STG 19.6.1, page 19.22) |
| Neonatal abstinence syndrome: Morphine for opioid withdrawal | 40 mcg/kg | 19.59 | newborn or infant dose |
| Neonatal apnoea: Caffeine citrate load (preterm) | 20 mg/kg | 19.27 | newborn or infant dose |
| Neonatal hypoglycaemia and infant of diabetic mother: Dextrose 10% bolus | 2.5 mL/kg | 19.53 | volume |
| Neonatal hypoglycaemia and infant of diabetic mother: Glucagon before referral | 0.2 mg/kg | 19.54 | newborn or infant dose |
| Neonatal seizures: Phenobarbital load | 20 mg/kg | 19.49 | newborn or infant dose |
| Newborn resuscitation: Adrenaline 1:10 000 | 0.1 mL/kg | 19.3 | volume |
| Newborn resuscitation: Hypovolaemia: sodium chloride 0.9% | 10–20 mL/kg | 19.3 | volume |
| Vitamin K deficiency bleeding: Plasma | 20 mL/kg | 19.56 | volume |
| Acute pain: medicines: Paracetamol (3 months to 12 years) | 15 mg/kg | 20.8 | printed maximum 1000 mg |
| Acute pain: medicines: Ibuprofen | 5–10 mg/kg | 20.9 | app limit: adult dose 400 mg (Primary care STG 20.2, page 20.5) |
| Acute pain: medicines: Oral morphine, over 12 months | 0.2–0.4 mg/kg | 20.9 | adult dose or note shown, no stop |
| Acute pain: medicines: IV morphine, 1–12 years | 0.1–0.2 mg/kg | 20.10 | app limit: adult dose 10 mg (Adult STG 3.2.1, page 3.8) |
| Procedural sedation and analgesia: Ketamine IV | 0.25–1 mg/kg | 20.18 | warning only: no maximum printed |
| Procedural sedation and analgesia: Midazolam by mouth | 0.25–0.5 mg/kg | 20.19 | printed maximum 15 mg |
| Palliative care: breathlessness, cough and secretions: Oral morphine, over 12 months | 100–200 mcg/kg | 21.9 | app limit: adult dose 5000 mcg (Primary care STG 22.4.1, page 22.9) |
| Palliative care: mouth, nausea and bowel: Ondansetron | 0.1–0.2 mg/kg | 21.5 | app limit: adult dose 8 mg (Adult STG 25.1.3, page 25.6) |
| Anaesthetic emergencies: Malignant hyperthermia: dantrolene, first dose | 2.5 mg/kg | 22.16 | adults also by weight (Adult STG 12.6.1, page 12.10) |
| Anaesthetic emergencies: Local anaesthetic toxicity: lipid 20% | 1.5 mL/kg | 22.17 | volume |
| Fasting and premedication: Midazolam premedication | 0.25–0.5 mg/kg | 22.5 | printed maximum 15 mg |
| Local and regional anaesthesia: Lidocaine maximum, plain | 3 mg/kg | 22.1 | adults also by weight (Adult STG 12.9, page 12.16) |
| Glucose control in ICU: Low glucose: dextrose 10% | 5 mL/kg | 23.21 | volume |
| ICU analgesia and sedation: Morphine infusion | 20–80 mcg/kg | 23.5 | warning only: no maximum printed |
| ICU analgesia and sedation: Midazolam infusion | 50–200 mcg/kg | 23.6 | adults also by weight (Adult STG 20.11.3, page 20.19) |
| Inotropes and vasopressors: Adrenaline infusion | 0.01–1 mcg/kg | 23.26 | adults also by weight (Adult STG 23.3.1, page 23.4) |
| Inotropes and vasopressors: Dobutamine or dopamine | 2–20 mcg/kg | 23.27 | adults also by weight (Adult STG 23.3.1, page 23.5) |
| Rapid sequence intubation: Ketamine | 1–2 mg/kg | 23.3 | adults also by weight (Adult STG 12.2.1, page 12.2) |
| Rapid sequence intubation: Rocuronium | 1 mg/kg | 23.3 | adults also by weight (Adult STG 12.3.3, page 12.4) |
| Rapid sequence intubation: Suxamethonium | 1–2 mg/kg | 23.3 | adults also by weight (Adult STG 12.3.1, page 12.3) |
| Clot prevention and treatment in ICU: Enoxaparin prophylaxis (over 2 months) | 0.5 mg/kg | 23.29 | adult dose or note shown, no stop |
| Traumatic brain injury: neuroprotection: Raised pressure: sodium chloride 5% | 3 mL/kg | 23.25 | volume |

## Child doses: Primary care STG

| Dose | Amount | Page | Size limit |
|---|---|---|---|
| Dental abscess and caries: Amoxicillin | 10–20 mg/kg | 1.2 | app limit: adult dose 500 mg (Primary care STG 1.1.1, page 1.2) |
| Dental abscess and caries: Metronidazole | 7.5 mg/kg | 1.6 | dosing table first |
| Acute diarrhoea and dehydration, child: Severe: Ringer's lactate or saline | 20 mL/kg | 2.12 | volume |
| Acute diarrhoea and dehydration, child: Some dehydration: ORS | 80 mL/kg | 2.12 | volume |
| Acute diarrhoea and dehydration, child: No dehydration: ORS after each stool | 10 mL/kg | 2.12 | volume |
| Cholera: Ciprofloxacin | 20 mg/kg | 2.9 | printed maximum 750 mg; dosing table first |
| Constipation: Over 12 months: lactulose | 0.5 mL/kg | 2.10 | dosing table first |
| Dysentery: 12 months or more: ciprofloxacin | 15 mg/kg | 2.19 | dosing table first |
| Dysentery: Under 12 months: ceftriaxone, then refer | 100 mg/kg | 2.19 | dosing table first |
| Anaemia and iron deficiency: Under 5 years: elemental iron | 1–2 mg/kg | 3.3 | newborn or infant dose |
| Acute rheumatic fever: Severe penicillin allergy: azithromycin | 10 mg/kg | 4.28 | printed maximum 500 mg; dosing table first |
| Heart failure, child: Furosemide, strongly suspected | 1 mg/kg | 4.15 | dosing table first |
| Valve and congenital heart disease: Before dental extraction: amoxicillin | 50 mg/kg | 4.30 | printed maximum 2000 mg |
| Boils, abscess and impetigo: Up to 7 years: cefalexin | 25 mg/kg | 5.6 | dosing table first |
| Boils, abscess and impetigo: Up to 7 years: flucloxacillin | 12–25 mg/kg | 5.6 | dosing table first |
| Dry and itchy skin: Chlorphenamine | 0.1 mg/kg | 5.4 | dosing table first |
| Urticaria, angioedema and drug eruptions: Airway obstruction: adrenaline 1:1000 | 0.01 mL/kg | 5.26 | printed maximum 0.3 mL |
| Labour and delivery: Pain: morphine | 0.1 mg/kg | 6.24 | printed maximum 10 mg |
| Newborn resuscitation: Adrenaline 1:10 000 | 0.1 mL/kg | 6.28 | volume |
| Newborn resuscitation: Naloxone | 0.1 mg/kg | 6.28 | newborn or infant dose |
| Sick or small newborn: Newborn low glucose: dextrose 10% | 2 mL/kg | 6.32 | volume |
| Sick or small newborn: Suspected infection: ceftriaxone | 80 mg/kg | 6.31 | dosing table first |
| Acute kidney injury and nephritic or nephrotic syndrome: High blood pressure: nifedipine | 0.25–0.5 mg/kg | 8.7 | printed doses by weight first |
| Chronic kidney disease: Overload: furosemide | 1 mg/kg | 8.5 | dosing table first |
| Urinary tract infection: Amoxicillin/clavulanate (amoxicillin part), up to 35 kg | 45 mg/kg | 8.11 | printed maximum 1500 mg; dosing table first; only up to 35 kg |
| Urinary tract infection: Awaiting transfer: ceftriaxone | 80 mg/kg | 8.11 | printed maximum 1000 mg; dosing table first |
| Hypoglycaemia in diabetes: Unconscious: dextrose 10% | 2–5 mL/kg | 9.15 | volume |
| Bilharzia: Praziquantel | 40 mg/kg | 10.17 | dosing table first |
| Chickenpox: Aciclovir (doctor prescribed) | 20 mg/kg | 10.4 | app limit: adult dose 800 mg (Primary care STG 10.2, page 10.4) |
| Fever: Under 2 months, serious signs: ceftriaxone, refer | 80 mg/kg | 10.6 | dosing table first |
| Malaria: Severe, under 20 kg: artesunate | 3 mg/kg | 10.10 | only under 20 kg |
| Tick bite fever: Under 45 kg: azithromycin | 10 mg/kg | 10.19 | dosing table first; only under 45 kg |
| Cryptococcal antigen and meningitis: LP delayed: fluconazole | 12 mg/kg | 11.21 | printed maximum 800 mg |
| HIV in a child under 10: Oesophageal thrush: fluconazole | 6 mg/kg | 11.51 | dosing table first |
| HIV-exposed infant: Nevirapine (not small newborns) | 4 mg/kg | 11.34 | newborn or infant dose |
| HIV-exposed infant: Zidovudine (not small newborns) | 4 mg/kg | 11.34 | newborn or infant dose |
| Joint pain: Paracetamol | 10–15 mg/kg | 14.2 | dosing table first |
| Septic arthritis: Infant 2 months or under: ceftriaxone | 80 mg/kg | 14.5 | dosing table first |
| Bell's palsy and peripheral neuropathy: Facial palsy: prednisone | 2 mg/kg | 15.56 | app limit: adult dose 60 mg (Primary care STG 15.10.2, page 15.56); adult dose or note shown, no stop |
| Epilepsy in children: 6 months and over: levetiracetam, starting dose | 10 mg/kg | 15.37 | app limit: adult dose 250 mg (Primary care STG 15.7.2, page 15.49) |
| Febrile seizures: Paracetamol for comfort | 15 mg/kg | 15.24 | dosing table first |
| Meningitis: Ceftriaxone | 100 mg/kg | 15.51 | printed maximum 2000 mg |
| Aggressive or disruptive behaviour: 6 years and over: midazolam | 0.1–0.15 mg/kg | 16.9 | app limit: adult dose 15 mg (Primary care STG 16.1.2, page 16.7) |
| Acute asthma, child under 12: Cannot take oral: hydrocortisone | 4 mg/kg | 17.12 | printed maximum 100 mg |
| Croup and stridor, child: Prednisone | 2 mg/kg | 17.43 | printed maximum 40 mg |
| Pneumonia, child: Not severe: amoxicillin | 45 mg/kg | 17.47 | dosing table first |
| Pneumonia, child: Severe: ceftriaxone, then transfer | 80 mg/kg | 17.47 | dosing table first |
| Conjunctivitis of the newborn: Pus: ceftriaxone | 50 mg/kg | 18.5 | newborn or infant dose |
| Acute otitis media: Amoxicillin | 45 mg/kg | 19.5 | dosing table first |
| Tonsillitis and pharyngitis: Amoxicillin | 50 mg/kg | 19.10 | adult dose or note shown, no stop |
| Acute pain: Paracetamol | 15 mg/kg | 20.5 | dosing table first |
| Acute pain: From 12 months, severe: oral morphine | 0.2–0.4 mg/kg | 20.6 | dosing table first |
| TB preventive therapy, child: Isoniazid | 10 mg/kg | 23.42 | printed maximum 300 mg; adult dose or note shown, no stop |

Generated by `node tools/calculator-inventory.mjs`; do not edit by hand.
