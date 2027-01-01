# Overnight run (started 2026-12-10, ends Fri 2026-12-11 06:00 or ~99% usage)

Rules agreed with the user: chapter by chapter; add calculators and reference tables where the STG gives them (note the source for anything else, South African first); keep token use low; **11 December 2026: newer chapters and errata applied.** Gynaecology (30 Nov 2026): anti-D 50 mcg. Respiratory v1.2 (29 Sep 2026): acute and chronic asthma rewritten. New chapter 27 Tuberculosis (29 Sep 2026): U-LAM rule, smear monitoring, contraception, BPaL-L, steroids in TB meningitis. All seven errata checked; app already matched except naming methylprednisolone succinate. Excerpts, section search and Guideline tab use the newer chapter files. For a doctor to check: the new asthma and TB wording.

**no deploying**; each chapter finished with tests passing before the next.

## Per chapter
1. Topics in `data/topics-<name>.js` (pattern: `data/topics-cardio.js`); spread into `data/topics.js` with CONTENT_CHECK entries.
2. MAP entries in `tools/build-citations.mjs`; run `node tools/build-citations.mjs`, `node tools/build-excerpts.mjs && python -P tools/build-excerpts.py`.
3. SHORT names in `app.js`, drug names in `js/highlight.js` as needed.
4. Number check against cited pages, `node --test test/*.test.js`, `node tools/build-sw.mjs`.

## Order
Emergencies, respiratory, infections, endocrine, neurology, renal, then the rest. Cardiovascular is done.

## Done
- Chapter 20 Emergencies: `data/topics-emergency.js` (8 topics), calculators burnsFluid, adrenaline, dobutamine, gtn. 117 tests pass; pages render.

- Chapter 16 Respiratory: `data/topics-resp.js` (7 topics), calculator tbDose. 118 tests pass. Scratch helper chapter.sh <Specialty> rebuilds and checks.

- Chapter 9 Infections: `data/topics-infect.js` (11 topics). 118 tests pass. Scratch helper add.mjs <spec.json> wires a new topic file. Next: chapter 10 HIV.

- Chapter 10 HIV: `data/topics-hiv.js` (12 topics, new specialty HIV), calculators flucytosine, pcp. Next: endocrine ch 8.

- Chapter 8 Endocrine: `data/topics-endo.js` (13 topics), calculators anionGap, osmolality. Next: neurology ch 14, renal ch 7.

- Chapter 7 Renal: `data/topics-renal.js` (10 topics), calculator waterDeficit; 121 tests pass. Next: neurology ch 14.

- Chapter 14 Neurology: `data/topics-neuro.js` (11 topics), calculators abcd2, alteplase; 122 tests pass. Next: poisoning ch 19, then 1, 2, 23, 15, 5, 6, 4, 12, 13, 17, 18, 21, 24, 25, 26.

- Chapter 19 Poisoning: `data/topics-tox.js` (12 topics), calculators nac, atropineOp, ethanolAntidote; 123 tests pass. Helpline and antivenom phone numbers copied from STG p19.1 (confirm they still work).

- Browser check at 375 px after chapter 19: all 114 topics render, no bad text; fixed one wide table (CAP) and 5 calculators hidden by missing group names; new calculators give expected results; 124 tests pass. Repeat for later chapters. Next: blood ch 2.

- Chapter 2 Blood: `data/topics-blood.js` (9 topics), calculators ivIron, enoxaparin; specialty Haematology; 125 tests pass; browser-checked at 375 px. Next: critical care ch 23, then 1, 15, 5, 6, 4, 12, 13, 17, 18, 21, 24, 25, 26.

## For a doctor to check
Each point below now shows on its topic page as "Waiting for a doctor's decision" and is listed in `docs/DECISIONS.md` (1 January 2027).
- Surgical prophylaxis table (ch 11): the plastic and reconstructive surgery row lists 'Craniotomy procedures', which looks wrong; left out of the app.
- Lupus (13.6): prednisone 2 mg/kg daily initial dose is higher than usual; antiphospholipid warfarin target INR 3 to 4 is higher than usual. Reproduced as written.
- Perioperative morphine (12.4): total maximum 10 mg IV; reproduced as written.
- Abnormal uterine bleeding (5.2): norethisterone 15 mg 8-hourly days 5-26 is very high; left out of the app, please confirm the intended dose.
- Labetalol infusion (6.4): text says 2 mg/min but the rate given (40 mL/h of 1 mg/mL) is about 0.7 mg/min; app shows the mL/h rates.
- Eclampsia (6.4.2): IM maintenance regimen has no IM loading dose, only 4 g IV.
- Iron prophylaxis in pregnancy: 6.1 says ferrous sulfate twice daily, 2.1.1 says daily.
- Opioid withdrawal (15.8.2): tramadol 200 mg 12-hourly for 14 days is a high dose; reproduced as written.
- Pancreatitis (1.1.6): morphine total maximum of 10 mg seems low for ongoing pain; reproduced as written.
- ICU (23): SOFA coma row prints 10-11 (12 missing; 10-12 used); bilirubin column unit label looks swapped; extended-infusion meropenem listed 6-hourly (table 23.7); fentanyl/ketamine rows in table 23.2 are garbled, very-low-dose note left out.
- STG 2.8.2 gives the warfarin-to-rivaroxaban INR threshold with a unit (mmol/L); written without unit.
- STG 19.11: high-dose insulin therapy called a mainstay but no dose given.
- STG 19.18.2 atropine infusion sentence is garbled ('10 to %'); worked example gives 10-20% per hour, used.
- Metformin with eGFR below 60: STG 8.5.1 and 7.1.1 disagree on the maximum dose.
- STG 7.2.4 caution says 'each increase in TBW of 1 mmol raises sodium 1 mmol/L' (garbled; left out).
- STG 8.10: calcium gluconate '15 mg/kg = weight × 1.7 mL' only works if 15 mg/kg means elemental calcium.
- STG Table 10.2: DTG creatinine rise written as under 30 mmol/L (probably µmol/L).
- Tick bite fever in pregnancy: STG gives doxycycline for 2 days before azithromycin.
- STG 20.12.3 dobutamine table: row labelled 2 mcg/kg/min has the values for 2.5 mcg/kg/min.
- Burns: STG does not say when the first 8 hours start.
- HTN: flowchart and text differ on starting two medicines; severe written 180/110 and 180/100.
- Endocarditis: placing of ceftriaxone for enterococcus unclear.
- Morphine 10–15 mg IM for pacing and adrenaline 0.5 mg IV for heart block look high (as written in STG).

## How to continue (helpers in the scratchpad: C:/Users/nades/AppData/Local/Temp/claude/s/701796458757/scratchpad)
- Extract pages: `PYTHONIOENCODING=utf-8 python -P <scratch>/ext.py <from> <to> > <scratch>/chN.txt` then Read (skips reference pages).
- Topic file pattern: data/topics-endo.js. Every topic needs all four sections non-empty, an urgent step unless `routine: true`.
- Wire: write <scratch>/<name>.json (file, constName, updated, cites, short, drugs; see endo.json) then `node <scratch>/add.mjs <scratch>/<name>.json`.
- Check: `bash <scratch>/chapter.sh <Specialty>` (exit 1 with no flagged lines means the number check is clean).
- New calculators go in js/calc.js with a test in test/calc.test.js and a SHORT name in app.js.
- Next: neurology ch 14 (pdf 454-503; stroke, status epilepticus, meningitis topics already exist), renal ch 7 (pdf 262-290; AKI, hyperkalaemia, pyelonephritis exist), then chapters 1, 2, 19, 23, 15, 5, 6, 4, 12, 13, 17, 18, 21, 24, 25, 26.
- Chapter 23 Critical care: `data/topics-icu.js` (11 topics), calculators sofa, camIcu; 126 tests pass.
- Chapter 1 Alimentary: `data/topics-gi.js` (9 topics); 126 tests pass; browser-checked.
- Chapter 15 Mental health: `data/topics-psych.js` (8 topics), calculator benzoEquiv; 127 tests pass. Next: ch 5, 6, 4, 12, 13, 17, 18, 21, 22, 24, 25, 26.
- Chapter 6 Obstetrics: `data/topics-obs.js` (10 topics), calculator gdmInsulin; 128 tests pass. Next: ch 5, 4, 12, 13, 17, 18, 21, 22, 24, 25, 26.
- Chapter 5 Gynaecology: `data/topics-gyn.js` (8 topics), calculator mtxEctopic; 129 tests pass; browser-checked. Next: ch 4, 12, 13, 17, 18, 21, 22, 24, 25, 26.

- Chapter 21 Oncology: `data/topics-onc.js` (4 topics). Next: ch 4, 12, 13, 17, 18, 22, 24, 25, 26.

- Chapter 4 Dermatology: `data/topics-derm.js` (6 topics); 129 tests pass. Next: ch 12, 13, 17, 18, 22, 24, 25, 26.

- Chapter 12 Anaesthesia: `data/topics-anaes.js` (7 topics), calculators laMax, lipidRescue, dantrolene, apfel; 130 tests pass. Next: ch 13, 17, 18, 22, 24, 25, 26.

- Chapter 13 Musculoskeletal: `data/topics-msk.js` (5 topics). Next: ch 17, 18, 22, 24, 25, 26.

- Chapter 17 ENT: `data/topics-ent.js` (4 topics). Next: ch 18, 22, 24, 25, 26.

- Chapter 18 Eye: `data/topics-eye.js` (5 topics). Next: ch 22, 24, 25, 26.

- Chapter 22 Diagnostic contrast: `data/topics-contrast.js` (1 topic, Renal), calculator cinRisk. Next: ch 24, 25, 26.

- Chapter 24 Palliative care: `data/topics-pall.js` (4 topics). Next: ch 25, 26.

- Chapter 25 Pain: `data/topics-pain.js` (4 topics), calculator morphineTitrate.
- Chapter 26 STIs: `data/topics-sti.js` (2 topics). All STG chapters 1-26 now covered. Next: browser check, completeness check, report.

- Chapter 11 Surgical prophylaxis (had been missing from the list), adult vaccination, brucellosis and hydatid: `data/topics-prophylaxis.js` (3 topics), calculator cefazolin; 214 topics, 133 tests pass. Next: fill remaining uncited sections, browser check, report.

- 01:35 Dec 11: all STG chapters 1-26 done. 218 topics, 37 calculators, reference tables ref-neuraxial, ref-surgical-abx, ref-pid-stages, ref-urine-sodium added; Tools wording fixed. 133 tests pass; all topics checked at 375 px.
- Now: audit for steps I added that are NOT in the STG (user rule: anything not from the guidelines must note its source). Remove or reword them (low word overlap with cited pages flags them; script: <scratch>/overlap.py). Then morning report.

- RUN COMPLETE 01:40 Dec 11: unsupported lines replaced; 133 tests pass. Nothing deployed. Report given to user.

- User decision 11 Dec: treat STG reuse permission as not needed (app must stay free, not for profit).

- 11 Dec: 16 guided flows added (data/flows-stg.js), 37 in total; 165 tests pass; case paths clicked through at 375 px. Deployed to preview 11 Dec.
- For a doctor to check (flows): branch order in all 16; app notes where the STG has no rule (potassium below 3 without symptoms; tranexamic acid more than 3 hours after injury; unclear rhythm or agent routes).

- 11 Dec: emergency topics listed and marked (not deployed). NDoH page shows chapters newer than the 3 Sep 2026 edition used: Ch 5 Gynaecology (30 Nov 2026), Ch 16 Respiratory (29 Sep 2026), Ch 27 Tuberculosis (29 Sep 2026). Not yet compared. PHC and paediatric STGs: not started.

## State at 22:50 on 10 Dec
- 173 topics, 30 calculators, 129 tests pass. All checked at 375 px except the 4 oncology topics (do that on resume). Nothing deployed.
- Paused at 92% of the 5-hour limit; resume after the 01:10 reset.
- When adding a topic id, first check it is not already used (a duplicate overwrote a citation once: sexual-assault).

## Time and tokens (counted from the session log)

| | Overnight run (10 Dec 22:17 to 11 Dec 01:35 SAST) | Whole project (9 Dec to 11 Dec 06:55) |
|---|---|---|
| Output tokens | 0.27 million | 0.90 million |
| Cache write | 1.24 million | 4.3 million |
| Cache read | 42 million | 187 million |
| Total | about 44 million | about 193 million |

Overnight run: about 3 h 20 min, 30 to 218 topics.
