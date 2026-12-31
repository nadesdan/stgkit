# NDoH source discrepancy register
Errors and conflicts in the Department of Health's own publications, kept apart from `CLINICAL_REVIEW.md`, which tracks what STGKit does about them.

- Found by AI comparison and read back against the cited page on 31 December 2026. No clinician or pharmacist has confirmed any entry.
- Nothing has been sent to the Department yet. When it is, record the date and any reply here.
- Spreadsheet: Master Health Product List / EML V3.0, 30 September 2026, sheet "EML V3.0". Row numbers are the sheet's own.
- Books: Adult hospital STG and Primary care (PHC) STG, 21 December 2026; Paediatric hospital STG, consolidated book with the newer chapters 1, 8, 10 and 15.
- The screen matched amounts and intervals to text near the medicine's name. It checked about 4,300 rows for amounts and 3,260 for intervals; rows without a readable amount or name match were not compared. A row not listed here is not proven right.

## A. Spreadsheet: rows filed under the wrong medicine
The medicine name looks copied down over the rows below it. The dose and condition belong to another medicine.

| Rows | Name in the spreadsheet | Dose in the row | Medicine in the STG | STG page |
|---|---|---|---|---|
| 602 | Hib booster vaccine | 15 mL/kg IV, sickle cell | Packed red cells | Paediatric 3.7 |
| 605–608 | Hib booster vaccine | 125 or 250 mg 12 hourly, oral | Phenoxymethylpenicillin | Paediatric 3.7 |
| 609, 610 | Hib booster vaccine | 2.5 or 5 mg daily, oral | Folic acid | Paediatric 3.5 |
| 611, 621 | Hib booster vaccine | A month, or 8 weeks, after PCV-13 | Pneumococcal polysaccharide vaccine | Paediatric 3.5 |
| 612 | Hib booster vaccine | 0.5 mL annually | Influenza vaccine | Paediatric 3.5 |
| 615, 616, 618, 619 | Hib booster vaccine | 125 or 250 mg 12 hourly, oral | Phenoxymethylpenicillin | Paediatric 3.5 |
| 617, 620 | Hib booster vaccine | 3-dose or 2-dose series | Pneumococcal conjugate vaccine | Paediatric 3.5 |
| 624, 625 | Hib booster vaccine | 2 mg/kg/day, oral | Prednisone | Paediatric 3.4 |
| 353, 354 | Cotrimoxazole | 10 mg/kg daily, Campylobacter | Azithromycin | Paediatric 2.21 |
| 361, 362 | Cotrimoxazole | 7.5 mg/kg 8 hourly, Giardia | Metronidazole | Paediatric 2.21 |
| 363 | Cotrimoxazole | 50 mg/kg 6 hourly IV, Y. enterocolitica | Cefotaxime | Paediatric 2.21 |
| 364 | Cotrimoxazole | 100 mg/kg daily IV, Y. enterocolitica | Ceftriaxone | Paediatric 2.21 |

Rows 603 and 604, 613 and 614, 622 and 623 are pairs that read the same, and rows 626 and 627 stand alone. The STG gives both the Hib and the meningococcal vaccine there, so one of each pair is probably meningococcal.

## B. Spreadsheet: wrong dose, unit or interval

| Row | Medicine and use | Spreadsheet | STG | STG page |
|---|---|---|---|---|
| 1657 | Alfacalcidol, child over 20 kg, hypoparathyroidism | 1 mcg/kg/day; the interval reads "confirm dose with Jane" | 1 mcg/day | Paediatric 7.35 |
| 1310 | Misoprostol, postpartum haemorrhage | 600 mg | 600 mcg | Adult 6.30 |
| 1458 | Magnesium sulfate IM, pre-eclampsia | 10 g every 4 hours | 10 g once (5 g in each buttock), then 5 g every 4 hours | PHC 6.15 |
| 2475 | Rifapentine, TB prevention | 900 mg daily for 3 months | 900 mg weekly for 3 months | PHC 11.19 |
| 2995 | Prednisone, neurocysticercosis | 60 mg 8 hourly | 60 mg daily for 8 days | Adult 14.43 |
| 2987 | Nimodipine, subarachnoid haemorrhage | 60 mg daily | 60 mg 4 hourly for 21 days | Adult 14.5 |
| 2213 | Liposomal amphotericin B, cryptococcal meningitis | 10 mg/kg daily | 10 mg/kg as a single dose | Adult 10.25 |
| 2448 | Metronidazole, child surgical prophylaxis | Maximum 2000 mg | Maximum 500 mg | Paediatric 11.2 |
| 974 | Gentamicin, septic miscarriage | 450 mg 8 hourly | 6 mg/kg daily, with clindamycin 600 mg 8 hourly | Adult 5.11 |
| 948 | Anti-D, 13 to 20 weeks | 0.1 mg/kg 4 hourly as needed (the morphine line above it) | 50 mcg as a single dose | Adult 5.15 |
| 949 | Anti-D, midtrimester miscarriage | 100 mcg | 50 mcg as a single dose | Adult 5.10 |
| 2077 | Piperacillin/tazobactam, wound infection | 4.5 mg | 4.5 g | Adult 9.4 |
| 3141 | Paracetamol, osteoarthrosis | 500 g | 500 mg | PHC 14.8 |
| 3835, 3836 | Paracetamol, spider bite, child | 15 ml/kg | 15 mg/kg | Paediatric 18.37 |
| 255, 256 | Ciprofloxacin, dysentery, child | 15 ml/kg | 15 mg/kg | Paediatric 2.24 |
| 1564 | Lactulose with sodium polystyrene, hyperkalaemia | 15 g | 15 mL | Adult 7.12 |
| 1408 | Sodium chloride 0.9%, nephrotic syndrome with shock | 10 mg/kg | 10 mL/kg | Paediatric 6.10 |
| 1309 | Misoprostol, induction of labour | 20 mcg as a single dose | 20 mcg 2 hourly until in labour, or up to 24 hours | Adult 6.26 |
| 11 | Amoxicillin/clavulanic acid IV, liver abscess | 12 hourly | 8 hourly | Adult 1.17 |
| 3207, 3630 | Adrenaline, croup | 1 mL with 1 mL sodium chloride | 2 mL with 2 mL sodium chloride | Paediatric 15.40, PHC 17.42 |
| 4505, 4507 | Amoxicillin/clavulanic acid, child, bites | 15–25 mg/kg 8 hourly | 45 mg/kg 12 hourly | PHC 21.36, 21.37 |
| 4270 | Fentanyl infusion, newborn | 200 mcg/kg, with no rate | 200 mcg/kg is the amount in 20 mL; the rate is 0.1 mL/hour (1 mcg/kg/hour) | Paediatric 20.10 |
| 2456 | Zidovudine/lamivudine | Name and dose read 300/15 mg daily | Probably 300/150 mg | The STG prints no strength |
| 2223 | Ciprofloxacin, cystoisosporiasis | 13 hourly | 12 hourly | Adult 10.28 |

Also in the spreadsheet: section numbers from older editions; no section number on 603 adult, 396 PHC, 9 paediatric and all 186 tertiary rows; the condition sits in the group column on tertiary rows; misspelt names such as "Probenacid" split a medicine from its other rows.

## C. The guidelines themselves

| Page | Issue |
|---|---|
| Paediatric 21.10 | Midazolam infusion 250–1500 mcg/kg/24 hours "equates to 10–60 mg/kg/hour". That is mcg/kg/hour, as page 21.22 prints. The spreadsheet copies the error (row 4451) |
| Paediatric 19.47, 19.50 | Lipid emulsion bolus printed as 1.5 mg/kg; probably mL/kg |
| Paediatric 22.17 | Lipid emulsion infusion 15 mg/kg/hour and maximum 12 mg/kg; probably mL/kg, as Adult 12.6.2 prints |
| PHC 6.31 | Newborn ceftriaxone: "if jaundice has been excluded" and "even if jaundiced" on the same page |
| PHC Appendix IV p. 8 | Metronidazole over 55 kg: the dose is 400 mg but the table gives two 400 mg tablets |
| Paediatric 15.21, 15.24, 15.25 | Ipratropium in life-threatening asthma: 0.5 mg in the text, 0.25 mg in both charts |
| Paediatric 15.3, 6.7 | Amoxicillin/clavulanate IV: the printed dose gives more clavulanate than the printed daily maximum of 10 mg/kg when a 1.2 g vial is used; chapter 6 uses 15 mg/kg |
| PHC 8.7 | Child nifedipine 0.25–0.5 mg/kg does not match the weight list beside it (20 kg: 5–10 mg by weight, 2.5 mg in the list) |
| PHC 21.13, Appendix IV p. 2 | Child atropine for bradycardia: 0.02 mg/kg in the section, 0.05 mg/kg in the table |
| PHC 8.11, Appendix IV p. 3 | Ceftriaxone for UTI: maximum 1 g in the section, up to 1500 mg in the table |
| PHC sections 15.5.2, 21.2.11 | IV diazepam: not above 5 mg/minute in one, not faster than 2 mg/minute in the other |
| PHC 15.56, 23.42 | Child prednisone and preventive isoniazid: the mg/kg dose and the weight table do not agree |
| PHC Appendix IV pp. 2, 7, 9 | One 875/125 mg capsule for doses of 720, 900 and 1200 mg; no lowest weight for hydrocortisone and morphine |
| PHC Appendix IV pp. 14, 15 | HIV chart, 20 to 24.9 kg: boxes for lopinavir/ritonavir with rifampicin, atazanavir and efavirenz are blank on page 15 |
| Paediatric 15.26, 15.37 | Peak flow limits differ between the text (20% and 13%) and the chart (15% and 10%) |
| Paediatric 1.26 | Burns fluids are for burns above 10%, but the worked example is exactly 10% |
| Adult 8.15 | DKA fluid deficit: 24 hours and 48 hours both given |
| Adult 8.15 to 8.17 | DKA with potassium below 3.5 mmol/L: does not say whether to hold insulin |
| Adult 14.17 | Propofol: a maximum total of 4 mg/kg/hour over 48 hours and a maximum rate of 12 mg/kg/hour are not reconciled |
| Adult 19.5; PHC 21.42; Paediatric 18.34 | Snakebite, swelling that calls for antivenom: over 5 cm an hour in the adult book, over 2.5 cm an hour in the other two |
| Paediatric 18.35; Adult 19.6 | Boomslang antivenom for a child: 10 mL, or 10–20 mL diluted, in the paediatric book; 20 mL "the same for adults and children" in the adult book |
| Paediatric 14.5 | Haloperidol IM printed as 0.025–0.05 mg/kg/day with a maximum of 0.15 mg/kg/day. The first figure may be meant per dose |
| Paediatric 13.8; PHC section 15.5.1 | Midazolam IM for a child's seizure: 0.1 mg/kg in one, 0.2 mg/kg in the other |
| Paediatric 19.47, 19.51 | Newborn magnesium sulfate 50%: 0.2 mL/kg in one section, 0.25 mL/kg in the other |
| PHC 21.61 | Metronidazole and ceftriaxone after sexual assault sit under "Children ≥45 kg", but the metronidazole doses start at 1 year, so they may be meant for smaller children too. The age bands also overlap at 3 and 7 years |
| PHC 9.17 | Child DKA fluids: the mL/kg rates stop at 40 kg but the rate table goes to 80 kg |
