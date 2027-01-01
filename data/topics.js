// DRAFT clinical adaptations of the Adult Hospital Level STG/EML. Paraphrased, NOT clinically reviewed.
// Each step: {t, urgent?, src?}. src = key into topic.sources (default 'main').
// Every source: {section, page:null, update:null, verified:false} until checked against the PDF.
import { CARDIO_TOPICS } from './topics-cardio.js';
import { EMERGENCY_TOPICS } from './topics-emergency.js';
import { RESP_TOPICS } from './topics-resp.js';
import { INFECT_TOPICS } from './topics-infect.js';
import { HIV_TOPICS } from './topics-hiv.js';
import { ENDO_TOPICS } from './topics-endo.js';
import { RENAL_TOPICS } from './topics-renal.js';
import { NEURO_TOPICS } from './topics-neuro.js';
import { TOX_TOPICS } from './topics-tox.js';
import { BLOOD_TOPICS } from './topics-blood.js';
import { ICU_TOPICS } from './topics-icu.js';
import { GI_TOPICS } from './topics-gi.js';
import { PSYCH_TOPICS } from './topics-psych.js';
import { OBS_TOPICS } from './topics-obs.js';
import { GYN_TOPICS } from './topics-gyn.js';
import { ONC_TOPICS } from './topics-onc.js';
import { DERM_TOPICS } from './topics-derm.js';
import { ANAES_TOPICS } from './topics-anaes.js';
import { MSK_TOPICS } from './topics-msk.js';
import { ENT_TOPICS } from './topics-ent.js';
import { EYE_TOPICS } from './topics-eye.js';
import { CONTRAST_TOPICS } from './topics-contrast.js';
import { PALL_TOPICS } from './topics-pall.js';
import { PAIN_TOPICS } from './topics-pain.js';
import { STI_TOPICS } from './topics-sti.js';
import { PROPHYLAXIS_TOPICS } from './topics-prophylaxis.js';
import { EXTRA_TOPICS } from './topics-extra.js';
import { APPX_TOPICS } from './topics-appx.js';
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const src = (chapter, section) => ({ main: { chapter, section, page: null, update: null, verified: false } });

export const SECTION_LABELS = { assessment: 'Initial assessment', management: 'Management', escalation: 'Escalation', followup: 'Follow-up' };
export const SPECIALTIES = ['Emergency', 'Cardiology', 'Respiratory', 'Infectious disease', 'HIV', 'Endocrine', 'Renal', 'Haematology', 'Critical care', 'Gastroenterology', 'Neurology', 'Mental health', 'Obstetrics', 'Gynaecology', 'Oncology', 'Dermatology', 'Anaesthesia', 'Rheumatology', 'ENT', 'Eye', 'Palliative care', 'Pain', 'Toxicology'];

export const TOPICS = [
  {
    id: 'atrial-fibrillation', title: 'Atrial fibrillation', specialty: 'Cardiology',
    abbreviations: ['AF', 'AFib'], aliases: ['atrial fibrillation', 'irregular heart rhythm', 'fast AF', 'rapid ventricular response'],
    symptoms: ['palpitations', 'irregular pulse', 'racing heart', 'dizziness', 'breathlessness', 'syncope'],
    keywords: ['anticoagulation', 'rate control', 'cardioversion', 'warfarin', 'rivaroxaban', 'DOAC', 'CHA2DS2-VASc', 'HAS-BLED', 'stroke prevention'],
    summary: 'Irregularly irregular rhythm. Decide stability, then onset, rate control and stroke prevention (DOAC or warfarin).',
    chapter: 'Cardiovascular system',
    sources: { main: { section: 'AF' }, anticoag: { section: 'AF' } },
    flow: 'af',
    sections: {
      assessment: [
        s('Check for haemodynamic instability first: if present, see Management for synchronised DC cardioversion.'),
        s('ECG: no distinct P waves, irregular fibrillatory waves, irregularly irregular ventricular response.'),
        s('Establish onset: acute (<48 hours) or non-acute/chronic (>48 hours).'),
        s('Assess clinically for heart failure, mitral stenosis, thyrotoxicosis, hypertension, age and other conditions. Risk factors include diabetes, obesity, sleep apnoea, hyperthyroidism and inactivity.'),
        s('Stroke risk: CHA₂DS₂-VASc (non-valvular AF). Bleeding risk: HAS-BLED, repeated at every visit.', 'anticoag'),
      ],
      management: [
        u('Acute onset (<48 h) with haemodynamic instability: synchronised DC cardioversion.'),
        u('Non-acute/chronic (>48 h): no immediate DC cardioversion unless there is haemodynamic instability.'),
        s('Acute onset (<48 h), stable: assess clinically and consider anticoagulation with warfarin by CHA₂DS₂-VASc score.'),
        s('CHA₂DS₂-VASc ≥2, non-valvular AF: DOAC (e.g. rivaroxaban 20 mg daily with food; 15 mg daily if eGFR 30–50 mL/min) or warfarin.', 'anticoag'),
        s('Rheumatic mitral valve disease, prosthetic valve, eGFR <15 or DOAC hypersensitivity: warfarin 5 mg daily; INR at 48 h then every 1–2 days until 2–3; aim time in range >65%.', 'anticoag'),
        u('Rivaroxaban is contraindicated with protease inhibitors (e.g. ritonavir) and ketoconazole (bleeding), and rifampicin lowers its level (clotting): use warfarin with INR monitoring instead.', 'anticoag'),
        u('No DOAC with active bleeding, a recent stomach or bowel ulcer, malignant tumour, recent brain, spinal or eye surgery, recent bleeding in the head, oesophageal varices, a vascular aneurysm, severe liver disease or eGFR below 15.', 'anticoag'),
        s('Phenytoin or carbamazepine also lower rivaroxaban levels: refer to switch to a safer antiseizure medicine such as lamotrigine. If that is not possible, consider warfarin with INR monitoring.', 'anticoag'),
        s('Rate control: atenolol 50–100 mg daily (contraindicated in asthma and heart failure). In heart failure: carvedilol (see Chapter 3, Congestive cardiac failure).'),
        s('If rate control inadequate, add digoxin 0.125 mg daily; trough 0.6–1 nmol/L. Higher toxicity risk: elderly, renal dysfunction, hypokalaemia, low lean body mass.'),
        s('If beta-blockers are contraindicated (e.g. asthma): verapamil 40–120 mg 8-hourly. Avoid in heart failure due to LV dysfunction.'),
        s('Elective DC cardioversion in selected cases only after 4 weeks of effective warfarin.'),
        s('WPW with atrial fibrillation (broad, irregular, over 170 a minute or atypical): DC cardioversion, not medicines. Verapamil and digoxin may cause ventricular fibrillation.', 'wpw'),
      ],
      escalation: [
        s('Haemodynamic instability: DC cardioversion, then specialist advice.'),
        s('Refer: poor rate control; frequent or severe symptoms; symptomatic WPW (sinus-rhythm ECG shows delta waves) for ablation. Asymptomatic WPW pattern does not need referral.'),
        s('Rate not controlled on the above: refer to specialist for alternatives such as amiodarone, or AV-node ablation with pacemaker.'),
      ],
      followup: [
        s('Continue anticoagulation long term unless contraindicated. Use HAS-BLED to correct modifiable bleeding risks (BP, NSAIDs/aspirin, alcohol); a high score is not a contraindication.', 'anticoag'),
        s('Warfarin to DOAC switch (if no contraindication such as active bleeding, severe renal or hepatic disease): stop warfarin, monitor INR until ≤3, then start rivaroxaban 20 mg daily with food.', 'anticoag'),
        s('Review rate control and symptoms; check renal function periodically for dose.'),
      ],
    },
  },
  {
    id: 'chest-pain-acs', title: 'Chest pain / acute coronary syndrome', specialty: 'Cardiology',
    abbreviations: ['ACS', 'MI', 'STEMI', 'NSTEMI', 'UA'], aliases: ['myocardial infarction', 'heart attack', 'unstable angina', 'ischaemic chest pain'],
    symptoms: ['chest pain', 'chest tightness', 'crushing chest pain', 'pain radiating to arm', 'jaw pain', 'sweating'],
    keywords: ['troponin', 'ECG', 'aspirin', 'streptokinase', 'thrombolysis', 'clopidogrel', 'enoxaparin', 'angina'],
    summary: 'High-care monitoring. STEMI: thrombolysis within 6 hours, or later if pain is ongoing. NSTEMI/UA: antiplatelets plus anticoagulant, and refer if pain persists.',
    chapter: 'Cardiovascular system',
    sources: { main: { section: 'ACS' }, emerg: { section: 'ACS' } },
    sections: {
      assessment: [
        u('Manage in a high-care setting with continuous ECG and frequent BP monitoring.'),
        u('Do not delay treatment waiting for troponin. Repeat the ECG at 20–30 minute intervals if the first ECG is not diagnostic.'),
        s('STEMI: prolonged or ongoing ischaemic chest pain, or nausea, sweating, syncope, with persistent ST elevation or new/presumed new LBBB.'),
        s('NSTEMI: increasing or rest pain with raised biomarkers and ST depression, T inversion or normal ECG. Unstable angina: same pain without biomarker rise. Raised biomarkers without ECG change or compatible symptoms: consider heart failure, PE, CKD, sepsis, myopericarditis.'),
      ],
      management: [
        u('STEMI (ST elevation or LBBB) within 6 hours, or later with ongoing pain, and no contraindication: thrombolysis. Streptokinase 1.5 million units in 100 mL sodium chloride 0.9% over 30–60 minutes (no heparin with streptokinase); if unavailable, alteplase (maximum 100 mg).'),
        u('Streptokinase may drop blood pressure: slow the infusion, but still finish within 60 minutes. Do not give it again from 5 days to 12 months after the first dose.'),
        u('Aspirin 150 mg chewed or dissolved immediately, then 150 mg daily.'),
        u('STEMI: clopidogrel 75 mg daily for one month, with aspirin.'),
        s('Thrombolysis, absolute contraindications: streptokinase in the last year or previous allergy (alteplase: prior streptokinase is not a contraindication); confirmed CVA within 3 months; recent major trauma; bleeding within the last month; aneurysm; brain or spinal surgery or head injury within the last month; major surgery within 3 weeks; active bleeding or known bleeding disorder; aortic dissection.'),
        s('Thrombolysis, relative contraindications (consult a specialist): refractory hypertension, warfarin, recent retinal laser, subclavian central line, pregnancy, TIA within 6 months, traumatic resuscitation.'),
        s('More than 6 hours with ongoing pain: streptokinase is still indicated; for alteplase consult a specialist or treat as NSTEMI. More than 6 hours with no pain: no thrombolysis.'),
        s('Alteplase doses. Over 65 kg: 15 mg bolus, 50 mg over 30 minutes, then 35 mg over 60 minutes. 65 kg or less: 15 mg bolus, 0.75 mg/kg over 30 minutes, then 0.5 mg/kg over 60 minutes. Do not exceed 100 mg.'),
        s('STEMI after alteplase: enoxaparin 30 mg IV bolus then 1 mg/kg SC (cumulative loading dose not above 100 mg); age over 75: no bolus, 0.75 mg/kg SC. Then 1.5 mg/kg daily or 1 mg/kg 12-hourly until angiography or discharge, maximum 8 days. Not after streptokinase.'),
        s('STEMI not given thrombolysis: enoxaparin 1 mg/kg SC 12-hourly for at least 2 days, or unfractionated heparin 5000 units IV bolus then 1000–1200 units/hour by aPTT.'),
        s('Oxygen only if saturation <90% or shock (STEMI) or <94% (NSTEMI/UA). Do not give oxygen if not hypoxic.'),
        s('NSTEMI/UA: clopidogrel 300 mg then 75 mg daily for 3 months, with aspirin 150 mg, and enoxaparin 1 mg/kg SC 12-hourly for at least 2 days (or IV unfractionated heparin by aPTT).'),
        s('Pain: isosorbide dinitrate 5 mg SL (repeat at 5-minute intervals up to 3–4 doses); persistent pain: IV glyceryl trinitrate 5–200 mcg/minute, diluted and titrated with BP monitoring.'),
        s('Severe pain unresponsive to nitrates: discuss with a specialist for rescue PCI, then consider IV morphine to a total of 10 mg.'),
        s('When stable without heart failure, hypotension, bradyarrhythmia or asthma: atenolol 50 mg daily.'),
        s('All ACS: rosuvastatin 10 mg daily. LV dysfunction or heart failure: enalapril, target 10 mg 12-hourly (ACE-inhibitor intolerant: losartan 50–100 mg daily, specialist initiated). Angio-oedema: stop and do not re-challenge.'),
      ],
      escalation: [
        u('Refer urgently: ongoing ischaemic pain, or failed reperfusion (under 50% fall in ST elevation at 90 minutes after streptokinase or 60 minutes after alteplase).'),
        u('Contraindication to thrombolysis where a PCI facility is available: confirm with a cardiologist.'),
        s('High-risk NSTEMI/UA, including positive troponin: discuss with cardiology for angiography. Also refer post-infarct angina, sustained dysrhythmia, refractory heart failure or cardiogenic shock.'),
        s('STEMI: also refer refractory cardiogenic shock or pulmonary oedema, and haemodynamically compromising ventricular dysrhythmia.'),
        s('Refer also for MI-related mitral regurgitation or VSD, and new right bundle plus posterior fascicular block (pacemaker consideration). Defibrillator available during transfer.'),
      ],
      followup: [
        s('Chronic management of STEMI/NSTEMI/UA: see Section 3.2.3. Continue aspirin indefinitely unless contraindicated.'),
        s('Echo for LV function; risk-factor control; arrange outpatient review.'),
      ],
    },
  },
  {
    id: 'acute-wheeze', title: 'Acute wheeze / asthma exacerbation', specialty: 'Respiratory',
    abbreviations: ['PEF', 'PEFR', 'SOB', 'SABA'], aliases: ['asthma', 'acute asthma', 'bronchospasm', 'asthma attack', 'status asthmaticus'],
    symptoms: ['wheeze', 'shortness of breath', 'cough', 'chest tightness', 'difficulty breathing', 'chest indrawing'],
    keywords: ['salbutamol', 'ipratropium', 'prednisone', 'peak flow', 'nebulisation', 'magnesium'],
    summary: 'Grade severity (including PEFR), salbutamol early, steroid, ipratropium if poor response, magnesium if still poor.',
    chapter: 'Respiratory disorders', sources: { main: { section: 'asthma' }, emerg: { section: 'asthma' } },
    figures: ['wheeze-severity'],
    sections: {
      assessment: [
        u('Life-threatening: SpO₂ <90% on oxygen, unable to speak, drowsy or confused, feeble effort, silent chest, heart rate <60, PEFR <33% or unable to blow.'),
        s('Severe: SpO₂ <90% on room air, speaks only words, agitated, RR >30, HR >120, PEFR 33–60%. Mild to moderate: SpO₂ ≥90%, talks in phrases, RR ≤30, HR 100–120, PEFR ≥60%.'),
        s('Higher risk of death: past intubation, admission or emergency visit in the past year, current or recent oral steroids, no inhaled steroid or poor adherence, heavy reliever use, psychiatric or social problems, food allergy, pneumonia, diabetes or arrhythmia. Classify by the worst feature present.'),
        s('Patients with moderate-severe or life-threatening asthma should ideally be monitored in a high-care or intensive care unit.'),
        s('Pulmonary oedema from left heart failure can mimic asthma: if a patient over 50 presents with asthma for the first time, consider left ventricular failure.'),
      ],
      management: [
        u('Life-threatening: oxygen to keep SpO₂ 93–95%; salbutamol 10 mg (0.5% solution 2 mL) with ipratropium 0.5 mg nebulised with oxygen at 8 L/min every 15 minutes until no longer life-threatening; hydrocortisone 100 mg IM/slow IV 6-hourly; refer urgently for high care or ICU.'),
        u('Severe: oxygen to keep SpO₂ 93–95%; salbutamol 5 mg nebulised (1 mL of 0.5% made up to 4 mL with sodium chloride 0.9%), repeated every 20 minutes until PEF >60%, then every 2–4 hours. If no oxygen is needed: MDI 4–10 puffs by spacer.'),
        s('Poor response after the first salbutamol: add ipratropium 0.5 mg (2 mL) nebulised every 4 hours.'),
        s('Mild to moderate: salbutamol MDI 400–1000 mcg (4–10 puffs) by spacer, or 5 mg nebulised, repeated every 20 minutes in the first hour, then every 2–4 hours.'),
        s('Corticosteroid: prednisone 40 mg orally immediately, then 40 mg daily for 5 days (mild to moderate attack: only if known asthma or COPD). If unable to take oral or vomiting: hydrocortisone 100 mg IM/slow IV 6-hourly, then switch to prednisone.'),
        s('Poor response despite steroid: add magnesium sulfate IV 50 mg/kg (maximum 2 g) in 100 mL sodium chloride 0.9% over 20 minutes, single dose. Do not use IV aminophylline.'),
        s('Nebuliser cannot work (silent chest, mask intolerance, cyanosis): IV salbutamol only in high care or ICU after specialist advice.'),
        u('Avoid sedation of any kind.'),
        s('Antibiotics only if consolidation on chest X-ray (see pneumonia).'),
      ],
      escalation: [
        u('No response within 1 hour (no symptom improvement and PEF <60%): exclude upper airway obstruction, pneumothorax and anaphylaxis; discuss with a specialist; intubation and ventilation may be needed.'),
        s('Stabilise before transfer and use the appropriate level of transport; discuss with the receiving centre.'),
        s('Response: PEFR improves 20% or more, RR 20 or less, speech normal. Less than 20% improvement is no response.'),
      ],
      followup: [
        s('Complete 5 days of prednisone. Then treat chronic asthma with an inhaled corticosteroid and formoterol plan (see chronic asthma).'),
        s('Check inhaler and spacer technique (Appendix on respiratory devices); measure PEFR regularly.'),
      ],
    },
  },
  {
    id: 'copd-exacerbation', title: 'COPD exacerbation', specialty: 'Respiratory',
    abbreviations: ['COPD', 'AECOPD', 'NIV'], aliases: ['chronic obstructive pulmonary disease', 'acute exacerbation of COPD'],
    symptoms: ['increased breathlessness', 'increased sputum', 'purulent sputum', 'wheeze', 'cough'],
    keywords: ['controlled oxygen', 'hypercapnia', 'non-invasive ventilation', 'amoxicillin clavulanate'],
    summary: 'Controlled oxygen, nebulised salbutamol, 5 days of prednisone, antibiotics for purulent sputum or severe exacerbation.',
    chapter: 'Respiratory disorders', sources: { main: { section: 'COPD' } },
    figures: ['copd-o2'],
    sections: {
      assessment: [
        u('Admit if marked increase in dyspnoea, symptoms disturb eating or sleeping, change in mental status or poor social circumstances.'),
        s('Exacerbation: worse dyspnoea, increased cough, increased sputum or purulence, or unusual day-to-day variability. Consider heart failure, pulmonary embolus and pneumonia.'),
        s('Check blood gases for hypoxaemia and hypercapnia if available. Without gases, watch for increasing drowsiness, headache or confusion, which may come before coma.'),
        s('PEF is not a reliable measure in COPD (fixed airway disease).'),
      ],
      management: [
        u('Controlled oxygen only, starting with nasal cannula 1–2 L/min. If PaCO₂ does not rise, increase until PaO₂ 8 kPa or SpO₂ about 90%. Reduce or stop if hypercapnia worsens.'),
        s('Salbutamol 5 mg (1 mL of 0.5% made up to 4 mL with sodium chloride 0.9%) nebulised at 6–8 L/min, continuously (refill every 20 minutes). Once stable, repeat 4–6 hourly.'),
        s('Poor response: add ipratropium 0.5 mg with the first refill.'),
        s('Prednisone 40 mg orally immediately, then daily to complete 5 days. If unable to take oral: hydrocortisone 100 mg IV 6-hourly, then prednisone to complete 5 days.'),
        s('Antibiotics if increased sputum purulence AND (increased volume or dyspnoea), or a severe exacerbation (respiratory acidosis, severe dyspnoea or persistent hypoxaemia): amoxicillin/clavulanic acid 875/125 mg 12-hourly for 5 days. Severe penicillin allergy: azithromycin 500 mg daily for 3 days.'),
      ],
      escalation: [
        u('No response within 1 hour: discuss with a specialist. Worsening hypercapnia on oxygen may need non-invasive or mechanical ventilation.'),
        s('Refer for long-term home oxygen if PaO₂ <7.3 kPa and non-smoker for 3 months; recent respiratory failure or cor pulmonale.'),
      ],
      followup: [
        s('Spirometry to confirm and grade COPD; smoking cessation at every visit; check inhaler technique; annual influenza vaccine.'),
        s('Regular follow-up of lung function, symptoms, exacerbations and comorbidities.'),
      ],
    },
  },
  {
    id: 'acute-heart-failure', title: 'Acute heart failure / pulmonary oedema', specialty: 'Cardiology',
    abbreviations: ['AHF', 'CCF', 'LVF', 'APO'], aliases: ['pulmonary oedema', 'acute decompensated heart failure', 'congestive cardiac failure', 'flash pulmonary oedema'],
    symptoms: ['breathlessness', 'orthopnoea', 'frothy sputum', 'leg swelling', 'sweaty and restless'],
    keywords: ['furosemide', 'nitrate', 'glyceryl trinitrate', 'isosorbide', 'oxygen', 'NIV', 'diuretic'],
    summary: 'Sit up, oxygen, IV furosemide, then a nitrate if not hypotensive. Treat the precipitant.',
    chapter: 'Cardiovascular system', sources: { main: { section: 'CCF' }, emerg: { section: 'pulm' } },
    figures: ['ahf-profile'],
    sections: {
      assessment: [
        u('Extremely ill, restless, poorly perfused, sweaty, tachypnoeic, tachycardic, hypoxic, frothy sputum: life-threatening acute pulmonary oedema.'),
        s('Common causes: acute decompensation of chronic heart failure; acute renal failure (e.g. acute nephritis).', 'emerg'),
        s('Identify and treat the cause and precipitant: hypertension, ischaemia, valve disease, tachycardia, thyroid disease and others.'),
        s('Correct electrolyte disturbances; determine and correct dysrhythmias.', 'emerg'),
      ],
      management: [
        u('Sit in Fowler position (unless hypotensive or comatose). Maintain the airway; consider non-invasive positive pressure ventilation.', 'emerg'),
        u('Oxygen by face mask to deliver 40% at 6–8 L/min.', 'emerg'),
        s('Fluid overload: furosemide 40 mg slow IV. If response is adequate, repeat 40 mg in 2–4 hours; if no response in 20–30 minutes give 80 mg IV.', 'emerg'),
        s('Then a nitrate if not hypotensive: isosorbide dinitrate 5 mg SL every 5–10 minutes if needed, or glyceryl trinitrate IV 5–200 mcg/minute titrated (must be diluted; start low, increase by 5 mcg/minute every 5 minutes up to 20 mcg/minute, then by 20 mcg/minute until response; monitor BP).', 'emerg'),
        s('No fluid overload: nitrate first, then furosemide. Hypotensive: consider dobutamine 5–20 mcg/kg/minute.', 'emerg'),
        s('Chronic therapy for LV systolic dysfunction: ACE-inhibitor, beta-blocker and spironolactone reduce mortality; digoxin improves symptoms only. Mild overload with normal renal function: hydrochlorothiazide 25–50 mg daily.'),
        s('Spironolactone: not if eGFR below 30; potassium monitoring is essential with an ACE inhibitor or other potassium-sparing medicine, or in the elderly.'),
      ],
      escalation: [
        s('Consider ventilation (non-invasive or invasive) if respiratory failure persists.', 'emerg'),
      ],
      followup: [
        s('Education; daily weights; limit fluid to 1–1.5 L/day if overloaded despite diuretics; salt restriction; avoid NSAIDs; limit alcohol.'),
        s('Pregnancy can worsen heart failure; ACE-inhibitors, ARBs and spironolactone are contraindicated in pregnancy. Advise on contraception.'),
      ],
    },
  },
  {
    id: 'hypertensive-emergency', title: 'Hypertensive crisis / emergency', specialty: 'Cardiology',
    abbreviations: ['HTN', 'HTE'], aliases: ['hypertensive crisis', 'hypertensive urgency', 'malignant hypertension', 'severe hypertension'],
    symptoms: ['severe headache', 'visual disturbance', 'confusion', 'chest pain', 'breathlessness', 'seizure'],
    keywords: ['labetalol', 'glyceryl trinitrate', 'furosemide', 'enalapril', 'encephalopathy', 'retinopathy'],
    summary: 'Immediate BP lowering for organ damage, never more than 25% in the first 30 minutes to 2 hours. Specialist input.',
    chapter: 'Cardiovascular system', sources: { main: { section: 'HTE' }, severe: { section: 'HTE' }, urgency: { section: 'HTE' } },
    figures: ['hte-targets'],
    sections: {
      assessment: [
        u('Hypertensive emergency: life-threatening, needs immediate BP lowering, usually parenteral. Grade 3–4 retinopathy, renal impairment and proteinuria are usually present.'),
        s('Complications: hypertensive encephalopathy (severe headache, visual disturbance, confusion, seizures, coma); unstable angina or MI; acute LV failure with severe pulmonary oedema; eclampsia/severe pre-eclampsia; acute kidney failure with encephalopathy; acute aortic dissection.'),
        s('Severe hypertension (DBP ≥110 and/or SBP ≥180) without acute organ damage is asymptomatic severe hypertension: rest and repeat after 1 hour. Symptomatic or progressive organ damage without immediate neurological or cardiac complications is hypertensive urgency.', 'severe'),
        s('Acute stroke: do not lower BP unless SBP >220 or DBP >120 (see stroke topic).', 'urgency'),
      ],
      management: [
        u('Admit to a high care setting for IV therapy and close monitoring. Do not lower BP by more than 25% within 30 minutes to 2 hours; over the next 2–6 hours aim for 160/100 mmHg.'),
        u('Labetalol IV 2 mg/minute to a total of 1–2 mg/kg while achieving control with other agents. Caution in acute pulmonary oedema.'),
        s('Myocardial ischaemia with CCF: glyceryl trinitrate IV 5–10 mcg/minute plus furosemide IV 40–80 mg.'),
        s('Oral therapy: enalapril 2.5 mg test dose, increase to a maximum of 20 mg daily (monitor renal function). If ACE-inhibitor intolerant: losartan 50–100 mg daily (specialist initiated).'),
        s('Hypertensive urgency: two oral agents (e.g. long-acting calcium channel blocker, ACE-inhibitor, beta-blocker, spironolactone); lower DBP to 100 mmHg slowly over 48–72 hours; consult a specialist. Add furosemide for renal insufficiency or pulmonary congestion. Avoid an ACE-inhibitor if serum sodium is below 130.', 'urgency'),
      ],
      escalation: [
        u('The true emergency should preferably be treated by a specialist.'),
        s('Eclampsia or severe pre-eclampsia: see the obstetric section. Aortic dissection: urgent specialist referral.'),
      ],
      followup: [
        s('Asymptomatic severe hypertension after repeat BP still elevated: start two oral agents, one a low-dose hydrochlorothiazide with amlodipine or enalapril; follow up carefully.', 'severe'),
      ],
    },
  },
  {
    id: 'pulmonary-embolism', title: 'Pulmonary embolism / VTE', specialty: 'Cardiology',
    abbreviations: ['PE', 'DVT', 'VTE', 'DOAC', 'LMWH'], aliases: ['pulmonary embolus', 'deep vein thrombosis', 'venous thromboembolism', 'blood clot in lung'],
    symptoms: ['sudden breathlessness', 'pleuritic chest pain', 'haemoptysis', 'calf swelling', 'collapse'],
    keywords: ['rivaroxaban', 'enoxaparin', 'warfarin', 'heparin', 'anticoagulation', 'INR', 'HIT'],
    summary: 'Proximal DVT/PE: rivaroxaban 15 mg twice daily for 3 weeks, then 20 mg daily. Warfarin plus heparin when rivaroxaban is contraindicated.',
    chapter: 'Blood and blood-forming organs', sources: { main: { section: 'VTE tx' }, emerg: { section: 'shock' } },
    figures: ['pe-tx'],
    sections: {
      assessment: [
        u('Shock or collapse with suspected PE: urgent specialist consultation and referral after initial emergency measures.', 'emerg'),
        s('Proximal DVT and/or pulmonary embolism: treat with anticoagulation. Confirm the diagnosis with imaging where available.'),
        s('Check contraindications to rivaroxaban: hypersensitivity, rheumatic heart disease-associated AF, mechanical valves, triple-positive antiphospholipid syndrome (warfarin preferred in all antiphospholipid syndrome).'),
        s('Check renal function (creatinine clearance 15–50 mL/min needs dose care; eGFR <30 changes enoxaparin dose) and bleeding risk.'),
      ],
      management: [
        u('Rivaroxaban 15 mg orally twice daily with food for 3 weeks, then 20 mg once daily for 3 months. Creatinine clearance 15–50 mL/min with bleeding risk: reduce maintenance from 20 mg to 15 mg daily.'),
        u('Rivaroxaban is contraindicated with protease inhibitors (e.g. ritonavir) and ketoconazole, and rifampicin lowers its level: use warfarin with INR monitoring instead. Phenytoin or carbamazepine: refer to switch to a safer antiseizure medicine such as lamotrigine, or consider warfarin.'),
        s('High risk needing longer therapy (e.g. recurrent VTE): same loading, then 20 mg daily for 6 months or longer by individual risk; consider 10 mg daily after 6 months unless risk of recurrence remains high.'),
        s('If rivaroxaban is contraindicated: start unfractionated heparin or LMWH together with warfarin 5 mg daily. Enoxaparin 1 mg/kg SC 12-hourly (or 1.5 mg/kg daily). Overlap at least 5 days and until INR 2–3 for 24 hours.'),
        s('Warfarin: INR at 48 hours, then every 1–2 days until 2–3; continue 3 months if the cause has resolved. First unprovoked DVT: discuss duration with a specialist.'),
        s('Enoxaparin: morbid obesity needs specialist discussion; eGFR <30 mL/min: 1 mg/kg daily. Unfractionated heparin: PTT monitoring if morbid obesity and eGFR <30 (PTT 1.5–2.5 times control).'),
        s('Switching warfarin to rivaroxaban: stop warfarin, monitor INR until it falls to 2.5 or less, then start rivaroxaban 20 mg daily with food.'),
      ],
      escalation: [
        u('Confirmed early pulmonary embolism, still haemodynamically unstable: thrombolysis may be indicated. Discuss with a specialist now.'),
        u('Suspected heparin-induced thrombocytopenia (platelets fall by 50% within 5–10 days of heparin): stop heparin and discuss with a specialist.'),
        s('Pregnancy: see VTE during pregnancy and the puerperium (use enoxaparin, not rivaroxaban or warfarin). All women of reproductive age need contraception on warfarin.'),
      ],
      followup: [
        s('Educate on warfarin toxicity and diet changes (e.g. cruciferous vegetables). Before elective procedures with bleeding risk the INR should be <1.5.'),
        s('Review the precipitating cause and the planned duration of therapy.'),
      ],
    },
  },
  {
    id: 'anaphylaxis', title: 'Anaphylaxis', specialty: 'Respiratory',
    abbreviations: ['ANA'], aliases: ['severe allergic reaction', 'anaphylactic shock'],
    symptoms: ['urticaria', 'facial swelling', 'stridor', 'wheeze', 'hypotension', 'vomiting after exposure'],
    keywords: ['adrenaline', 'epinephrine', 'allergy'],
    summary: 'IM adrenaline immediately. Everything else is secondary.',
    chapter: 'Emergencies and injuries', sources: src('Emergencies and injuries', 'Anaphylaxis'),
    figures: ['ana-order'],
    sections: {
      assessment: [
        u('Acute hypersensitivity reaction within seconds to minutes of exposure: urticaria/angioedema, upper airway obstruction, bronchospasm, hypotension, shock. Do not wait for tests.'),
        s('Remove the inciting cause (e.g. stop the infusion of the medicine). Monitor pulse and BP closely.'),
        s('Reaction can be protracted or biphasic (recurs hours later).'),
        s('After vaccination: generalised signs involving more than 2 body systems, or serious signs (hypotension, respiratory distress, lip or tongue swelling) even in one system, are anaphylaxis. Brief loss of consciousness relieved by raising the legs suggests a vasovagal episode.'),
      ],
      management: [
        u('Adrenaline 1:1000, 0.5 mL IM into the anterolateral thigh immediately. Repeat every 5 minutes as required.'),
        u('Maintain the airway; intubate if necessary; CPR if required.'),
        s('Persistent hypotension or multiple repeat doses: adrenaline IV infusion, start 0.05 mcg/kg/minute and titrate (10 mg [10 ampoules of 1:1000] in 1 L sodium chloride 0.9%; use the STG rate table by weight).'),
        s('Hydrocortisone 200 mg IV/IM immediately as a single dose. Establish IV access with sodium chloride 0.9%.'),
        s('Bronchospasm: oxygen if saturation <94%; salbutamol 5 mg nebulised continuously (refill every 20 minutes, 6–8 L/min) plus ipratropium 0.5 mg added.'),
        s('Urticaria or itch: promethazine 25–50 mg IV once, or cetirizine 10 mg orally once.'),
        s('ACE-inhibitor angioedema with threatened airway: a definitive airway may be needed before medicines work; low threshold for surgical airway. Lyophilised plasma 2 units IV (or FFP 2 units if unavailable).'),
      ],
      escalation: [
        u('Airway compromise or refractory shock: senior and critical care help; definitive airway.'),
        s('Observe all cases until resolution.'),
      ],
      followup: [
        s('Counsel to prevent recurrence; alert bracelet at all times.'),
        s('After vaccination: observe 15 minutes (30 minutes if known severe allergy); keep an emergency tray at the vaccination point.'),
      ],
    },
  },
  {
    id: 'sepsis', title: 'Sepsis and septic shock', specialty: 'Infectious disease',
    abbreviations: ['qSOFA', 'SIRS'], aliases: ['septicaemia', 'severe infection'],
    symptoms: ['fever', 'rigors', 'confusion', 'low blood pressure', 'fast breathing', 'fast heart rate'],
    keywords: ['antibiotics', 'lactate', 'fluids', 'source control'],
    summary: 'Cultures then broad-spectrum IV antibiotic urgently; 500 mL saline boluses up to 30 mL/kg; adrenaline infusion if no response.',
    chapter: 'Infections and infestations', sources: src('Infections and infestations', 'Sepsis'),
    figures: ['sepsis-shock'],
    sections: {
      assessment: [
        u('Septic shock: confirmed or suspected infection with vasodilatation, increased capillary permeability and reduced cardiac contractility. Check airway, breathing and circulation.'),
        s('Take blood cultures (or other tissue or fluid cultures) before antibiotics, without delaying them.'),
      ],
      management: [
        u('Oxygen if saturation <94%.'),
        u('Broad-spectrum parenteral antibiotic urgently after cultures, e.g. ceftriaxone 2 g IV daily.'),
        u('Hypotension: fluid challenge with sodium chloride 0.9% 500 mL boluses over 30 minutes, monitoring clinical response, until 30 mL/kg has been given.'),
        s('Balanced solution (e.g. Ringer\'s lactate, same boluses) may suit hyponatraemia or previous renal replacement therapy.'),
        s('Avoid over-hydration: it can worsen hypoxia from ARDS.'),
      ],
      escalation: [
        u('No haemodynamic response to early aggressive fluids: adrenaline IV infusion 0.05 mcg/kg/minute, titrated (10 mg in 1 L sodium chloride 0.9%). Aim for MAP 65 mmHg and urine output 0.5 mL/kg/hour.'),
      ],
      followup: [
        s('Judge fluid response by urine output >0.5 mL/kg/hour and cerebral perfusion rather than a BP number.'),
      ],
    },
  },
  {
    id: 'community-acquired-pneumonia', title: 'Community-acquired pneumonia', specialty: 'Respiratory',
    abbreviations: ['CAP'], aliases: ['pneumonia', 'chest infection', 'lower respiratory tract infection'],
    symptoms: ['cough', 'fever', 'sputum', 'pleuritic chest pain', 'breathlessness'],
    keywords: ['ampicillin', 'ceftriaxone', 'amoxicillin clavulanate', 'azithromycin', 'moxifloxacin', 'chest X-ray', 'pneumocystis'],
    summary: 'Choose antibiotics by severity, age and comorbidity. HIV test and TB exclusion for everyone.',
    chapter: 'Respiratory disorders', sources: { main: { section: 'CAP' } },
    figures: ['cap-regimens'],
    sections: {
      assessment: [
        u('Severe pneumonia is 3 or more of (CURB-65): new confusion; urea >7 mmol/L; respiratory rate 30/min or more; systolic BP <90 or diastolic 60 mmHg or less; age 65 or older.'),
        u('Urea not available yet: treat as severe if the score is 2. Stop IV azithromycin if urea comes back 7 mmol/L or less.'),
        s('Cough, fever, tachypnoea and signs of consolidation; chest X-ray usually shows focal opacification.'),
        s('Offer an HIV test. Even in typical cases, exclude TB by sending sputum for Xpert MTB/RIF Ultra.'),
        s('HIV with bilateral diffuse interstitial infiltrates, dry cough <12 weeks and marked tachypnoea: treat as Pneumocystis pneumonia (exclude TB).'),
      ],
      management: [
        u('Oxygen if saturation <94%, aiming for 94–96%. Analgesia for pleuritic pain.'),
        u('Severe: ceftriaxone 2 g IV daily plus azithromycin 500 mg slow IV (at least 60 minutes) daily for 3 days. Severe penicillin allergy: moxifloxacin 400 mg IV daily. Mechanical ventilation may be needed (refer).'),
        s('Age >65 or comorbidity (COPD, HIV, cardiac failure, diabetes): ceftriaxone 2 g IV daily.'),
        s('Age <65, no comorbidity, not severe: ampicillin 1 g IV 6-hourly.'),
        s('Switch to oral when haemodynamically stable with RR <25/min and temperature <37.8 °C: amoxicillin 1 g 8-hourly (ampicillin group) or amoxicillin/clavulanic acid 875/125 mg 12-hourly (other groups), 5 days total including IV days. Severe penicillin allergy: moxifloxacin 400 mg daily for 5 days.'),
        s('Total duration 5–7 days (at least 7 days for MRSA or Pseudomonas); longer for non-susceptible organisms, empyema, abscess or necrotising pneumonia.'),
      ],
      escalation: [
        u('Severe pneumonia: ventilation may be required; refer to a centre if needed.'),
        s('Mild or moderate pneumonia may still need admission, for example for comorbidity or social circumstances.'),
        s('Poor response after 48 hours: exclude TB and consider atypical bacteria (add a macrolide). Prolonged fever: think unrecognised TB, empyema, wrong antibiotic, bronchial obstruction.'),
      ],
      followup: [
        s('Repeat chest X-ray 4–6 weeks after treatment if age >50 or symptoms persist; earlier only for suspected complications.'),
        s('Check for the azithromycin erratum (31 January 2025) when prescribing.'),
      ],
    },
  },
  {
    id: 'diabetic-ketoacidosis', title: 'Diabetic ketoacidosis', specialty: 'Endocrine',
    abbreviations: ['DKA'], aliases: ['ketoacidosis', 'hyperglycaemic crisis'],
    symptoms: ['thirst', 'polyuria', 'vomiting', 'abdominal pain', 'deep breathing', 'drowsiness'],
    keywords: ['insulin', 'potassium', 'ketones', 'fluids'],
    summary: 'Check potassium before insulin: below 3.5 mmol/L, get senior advice first. Saline 15–20 mL/kg in the first hour, potassium by level, insulin 0.1 unit/kg/hour until acidosis and ketosis resolve, heparin prophylaxis.',
    chapter: 'Endocrine system', sources: src('Endocrine system', 'Diabetic ketoacidosis'),
    figures: ['dka-k'],
    sections: {
      assessment: [
        u('DKA: glucose usually <40 mmol/L, ketones positive, acidosis, often vomiting, abdominal pain, acidotic breathing. HHS (elderly type 2, glucose >40, ketones low, osmolality >320, impaired consciousness) needs the same fluid-first care.'),
        s('Set up an IV line; protect the airway and insert a nasogastric tube if unconscious; monitor urine output.'),
        s('Monitor glucose, ketones, urine, electrolytes and venous blood gas. Look for the precipitant: infection, MI.'),
        s('Anion gap = Na − (Cl + HCO₃); normal up to 12, DKA above 20. Osmolarity = 2(Na + K) + glucose + urea.'),
      ],
      management: [
        u('Fluids: sodium chloride 0.9% IV 15–20 mL/kg in the first hour (under 20 years: 10–20 mL/kg); then 5–15 mL/kg/hour. First 4 hours must not exceed 50 mL/kg. Use central venous pressure monitoring if renal or cardiac disease.'),
        s('Replace the estimated fluid deficit gradually (average 6 L). The STG gives both 24 and 48 hours for this.'),
        u('Check potassium before starting insulin, because insulin lowers it. Below 3.5 mmol/L: get senior advice before starting insulin. The STG does not say whether to delay it.'),
        u('Potassium: K⁺ <3.5 mmol/L add 40 mmol to 1 L of fluid; 3.5–5.5 add 20 mmol; >5.5 add none. Maximum 40 mmol/hour. Monitor hourly, then 2-hourly. One 10 mL ampoule of potassium chloride 15% is 20 mmol: check the strength on the ampoule.'),
        s('If K⁺ result is not available: 20 mmol potassium chloride per 1 L once urine output is adequate.'),
        s('Insulin, after checking potassium (see the warning above): short-acting, IV infusion 50 units in 200 mL sodium chloride 0.9% (4 mL = 1 unit), 0.1 unit/kg/hour (usually 5–7 units/hour). If glucose does not fall by 3 mmol/L in the first hour, double the rate hourly until it falls by 3–4 mmol/L per hour. When glucose <14 mmol/L reduce to 1–2 units/hour and adjust by hourly capillary glucose.'),
        s('If an infusion cannot be given safely: 0.5 unit/kg loading (half IV, half IM), then 5–10 units IM hourly. For IM doses dilute 100 units to 10 mL with sodium chloride 0.9% (10 units/mL); do not use an insulin syringe and needle.'),
        s('Fluid change by sodium corrected for glucose: Na⁺ above 140 use sodium chloride 0.45%, 140 or below use 0.9%; if glucose <15 mmol/L with ketones still present use dextrose 5% or 10% in sodium chloride 0.9%. Corrected Na⁺ = Na + glucose/3.'),
        s('Do not give bicarbonate: no proven role and possible harm.'),
        s('Potassium falls on insulin: monitor and replace it, even if the first value is normal or high. If it falls below 3.5 mmol/L, get senior advice about the insulin: the STG does not cover this.'),
        s('Heparin for all patients: enoxaparin 40 mg SC daily, or unfractionated heparin 5000 units SC 12-hourly.'),
      ],
      escalation: [
        u('Manage in a high care ward with continuous infusion and monitoring where possible.'),
        s('Cerebral oedema can follow over-aggressive fluid replacement or rapid sodium change: reduction in osmolality must not exceed 3 mOsm/kg/hour.'),
      ],
      followup: [
        s('Once started, continue insulin until acidosis and ketosis have resolved and the patient can eat; then subcutaneous insulin (new diabetes 0.5–1 unit/kg/day in at least 2 doses, 2/3 morning and 1/3 night).'),
        s('Overlap infusion with subcutaneous insulin for 1–2 hours to avoid relapse. Ketones clear more slowly than glucose: do not focus on glucose alone.'),
      ],
    },
  },
  {
    id: 'hypoglycaemia', title: 'Hypoglycaemia', specialty: 'Endocrine',
    abbreviations: ['HGT'], aliases: ['low blood sugar', 'hypo'],
    symptoms: ['sweating', 'confusion', 'tremor', 'seizure', 'reduced consciousness'],
    keywords: ['dextrose', 'glucose', 'sulfonylurea'],
    summary: 'Dextrose 50% 50 mL IV immediately, then 10% dextrose infusion; observe for recurrence.',
    chapter: 'Endocrine system', sources: src('Endocrine system', 'Hypoglycaemia'),
    figures: ['hypo-steps'],
    sections: {
      assessment: [
        u('Act on the finger-prick glucose; confirm with a laboratory value if uncertain. Check glucose in anyone with altered consciousness or seizure.'),
        s('Features: sweating, hunger, behavioural change, anxiety, palpitations, tremor, headache, confusion, seizures, coma, tachycardia, bizarre neurological signs.'),
        s('Think of insulin or sulphonylurea excess, missed meals, alcohol, exercise, renal failure, hypoglycaemic unawareness, factitious insulin.'),
      ],
      management: [
        u('Start immediately: dextrose 50% 50 mL by rapid IV injection. Reassess clinically and by finger-prick over the next 5–10 minutes.'),
        u('Establish a large-bore IV line kept open with dextrose 10%. No clinical response: repeat dextrose 50% 50 mL IV.'),
        s('Awake and able to eat: this book gives only IV dextrose. The primary care STG (p. 21.22) gives sugar by mouth: sweets, sugar, glucose or milk; or 3 teaspoons (15 g) sugar in 200 mL water.'),
        s('To prevent recurrence: dextrose 10% infusion at about 1 L 6-hourly.'),
        s('Once glucose is normal and the patient is awake: check glucose hourly for several hours, check potassium, give a snack and admit for observation and education.'),
      ],
      escalation: [
        u('No return of consciousness 30 minutes after glucose is normal or high: look for other causes of coma.'),
        s('Sulphonylurea-induced: hospitalise with a prolonged IV glucose infusion and observe at least 12 hours after the infusion stops.'),
      ],
      followup: [
        s('Recurrent hypoglycaemia: review insulin or sulphonylurea dose, meal adherence, alcohol, exercise, new renal failure, the honeymoon period of type 1 diabetes and hypoglycaemic unawareness.'),
        s('Admit for observation and education to prevent further episodes.'),
      ],
    },
  },
  {
    id: 'hyperkalaemia', title: 'Hyperkalaemia', specialty: 'Renal',
    abbreviations: ['K+', 'HK'], aliases: ['high potassium', 'raised potassium'],
    symptoms: ['weakness', 'palpitations', 'paralysis', 'bradycardia'],
    keywords: ['calcium gluconate', 'insulin dextrose', 'ECG changes'],
    summary: 'K⁺ above 6.0: calcium gluconate, dextrose with insulin, nebulised salbutamol; dialyse or use resin.',
    chapter: 'Renal and urinary tract', sources: src('Renal and urinary tract', 'Hyperkalaemia'),
    sections: {
      assessment: [
        u('Serum K⁺ >6.0 mmol/L (STG definition for emergency measures). Check an ECG at once: peaked T waves, flat P, wide QRS, sine wave.'),
        u('ECG changes with potassium not known, or 6.0 or below: the STG gives no treatment for this. Get senior help now and ask whether to treat; do not wait for the result to call.'),
        s('Hyperkalaemia is managed within acute kidney injury (STG 7.1.4). Repeat an unexpected result in a well patient (haemolysis).'),
        s('Avoid nephrotoxic medicines (NSAIDs, aminoglycosides) and check all medicines for dose changes.', 'emerg'),
      ],
      management: [
        u('Calcium gluconate 10% 10 mL slow IV over 10 minutes. Repeat if ECG changes persist after 5 minutes or recur.', 'emerg'),
        u('Dextrose 50% 100 mL IV bolus followed by soluble insulin 10 units as a push over 5 minutes. Glucose hourly for up to 6 hours afterwards.', 'emerg'),
        u('Salbutamol 10–20 mg nebulised (5 mg/mL solution, 1 mL made up to 4 mL with sodium chloride 0.9% per 5 mg).', 'emerg'),
        s('These are short-term measures: dialyse; if not feasible, sodium polystyrene sulfonate 15 g orally with 15 mL lactulose 6-hourly, or 30–60 g rectally as an enema (wash out with a phosphate enema after 8 hours; rectal is less effective).', 'emerg'),
      ],
      escalation: [
        u('K⁺ >7 mmol/L refractory to medical therapy: acute dialysis. Discuss all cases with the referral centre.', 'emerg'),
        s('Other dialysis indications: refractory pulmonary oedema, pH <7.15 refractory, uraemic pericarditis, encephalopathy or bleeding, dialysable overdose.', 'emerg'),
      ],
      followup: [
        s('Treat the cause and avoid nephrotoxins; monitor creatinine, potassium and urine output.', 'emerg'),
      ],
    },
  },
  {
    id: 'acute-kidney-injury', title: 'Acute kidney injury', specialty: 'Renal',
    abbreviations: ['AKI', 'ARF'], aliases: ['acute renal failure', 'kidney injury'],
    symptoms: ['reduced urine output', 'oedema', 'nausea', 'confusion'],
    keywords: ['creatinine', 'nephrotoxic', 'obstruction', 'dialysis'],
    summary: 'Define by creatinine rise or low urine output; remove nephrotoxins, treat hyperkalaemia, discuss dialysis early.',
    chapter: 'Renal and urinary tract', sources: src('Renal and urinary tract', 'Acute kidney injury'),
    sections: {
      assessment: [
        u('Define AKI: creatinine rise ≥26.5 µmol/L within 48 hours, or ≥1.5 times baseline within 7 days, or urine <0.5 mL/kg/hour for 6 hours.'),
        s('Take a detailed history and examine for reversible causes. Ensure volume status, perfusion and oxygenation.'),
        s('Monitor creatinine, potassium and urine output.'),
      ],
      management: [
        u('Serum K⁺ >6.0: calcium gluconate 10% 10 mL IV over 10 minutes, dextrose 50% 100 mL then soluble insulin 10 units over 5 minutes, and salbutamol 10–20 mg nebulised (see hyperkalaemia).'),
        u('After insulin: check glucose hourly for up to 6 hours. Consider more calcium gluconate if ECG changes persist after 5 minutes or recur. These are short-term measures: dialyse, or if not feasible give sodium polystyrene sulfonate 15 g orally with lactulose 15 mL 6-hourly.'),
        s('Avoid nephrotoxins (NSAIDs, aminoglycosides) and check all medicines for dose adjustment. Radiocontrast: see the contrast agents section.'),
        s('Fluid overload with no immediate dialysis: a short trial of high-dose furosemide in consultation with a specialist.'),
        s('Close glycaemic control reduces the incidence and severity of AKI.'),
      ],
      escalation: [
        u('Discuss all cases of possible acute dialysis with the referral centre. Indications: refractory pulmonary oedema; pH <7.15 refractory; K⁺ >7 refractory; uraemic pericarditis, encephalopathy or bleeding; dialysable poison.'),
        s('HIV infection is not a contraindication to acute dialysis. Haemodialysis and peritoneal dialysis are both acceptable.'),
      ],
      followup: [
        s('Some patients do not recover kidney function: manage as chronic kidney disease.'),
      ],
    },
  },
  {
    id: 'upper-gi-bleed', title: 'Upper GI bleed (haematemesis / melaena)', specialty: 'Gastroenterology',
    abbreviations: ['UGIB', 'GI bleed'], aliases: ['haematemesis', 'melaena', 'variceal bleed', 'peptic ulcer bleeding'],
    symptoms: ['vomiting blood', 'black stools', 'dizziness', 'abdominal pain'],
    keywords: ['endoscopy', 'proton pump inhibitor', 'varices', 'transfusion'],
    summary: 'The STG has no stand-alone acute protocol: resuscitate as hypovolaemic shock, correct coagulopathy, refer for endoscopy; variceal bleeds need immediate referral.',
    chapter: 'Gastrointestinal system', sources: src('Gastrointestinal system', 'Upper GI bleeding'),
    figures: ['ugib-paths'],
    sections: {
      assessment: [
        s('Alarm symptoms: haematemesis, melaena, weight loss. Bleeding is a major non-traumatic cause of shock.', 'emerg'),
        s('Chronic liver disease, ascites or known varices suggest a variceal bleed.'),
      ],
      management: [
        u('Control obvious bleeding; insert one or two large-bore IV catheters. Non-trauma hypovolaemic shock: sodium chloride 0.9% 1–2 L IV, monitoring BP, pulse and response.', 'emerg'),
        u('Oxygen if saturation <94%. Send blood to the blood bank early for type and screen; notify of possible massive transfusion.', 'emerg'),
        u('Variceal bleeding: endoscopic variceal ligation and/or immediate referral for advanced management.', 'portal'),
        s('If bleeding, check INR and correct coagulopathy with FFP or lyophilised plasma.', 'portal'),
        s('Avoid vigorous paracentesis in cirrhosis. Avoid ulcerogenic medicines such as NSAIDs.', 'portal'),
      ],
      escalation: [
        s('Patients who have bled, perforated or have recurrent ulcers must be rescoped until the ulcer heals; refer failure of H. pylori eradication.', 'main'),
      ],
      followup: [
        s('Peptic ulcer: if H. pylori positive: amoxicillin 1 g 12-hourly plus metronidazole 400 mg 12-hourly plus pantoprazole 40 mg 12-hourly, all for 14 days (severe penicillin allergy: azithromycin 500 mg daily for 3 days replaces amoxicillin); then pantoprazole 40 mg daily for up to 2 weeks (duodenal) or 6 weeks (gastric).', 'main'),
        s('If H. pylori negative (usually NSAID related): stop the NSAID and give pantoprazole 40 mg daily for 4 weeks (duodenal) or 8 weeks (gastric).', 'main'),
        s('Oesophageal varices: propranolol 20–40 mg 12-hourly to a resting pulse of 50–60 to reduce bleeding risk; refer for variceal ligation, TIPS or transplant consideration.', 'portal'),
      ],
    },
  },
  {
    id: 'status-epilepticus', title: 'Status epilepticus', specialty: 'Neurology',
    abbreviations: ['SE'], aliases: ['prolonged seizure', 'continuous seizure', 'fitting'],
    symptoms: ['seizure', 'convulsion', 'unresponsive after seizure'],
    keywords: ['diazepam', 'phenytoin', 'benzodiazepine'],
    summary: 'Seizure over 5 minutes: airway, glucose, benzodiazepine, then second-line agent.',
    chapter: 'Nervous system', sources: src('Nervous system', 'Status epilepticus'),
    sections: {
      assessment: [
        u('Convulsive status: 5 minutes of continuous generalised tonic-clonic seizure, or 2 or more with incomplete recovery between. Treat at 5 minutes; irreversible brain injury is likely after 30 minutes.'),
        s('Follow the ABCDE approach. Check glucose and treat hypoglycaemia; check electrolytes (calcium, sodium, potassium, magnesium, urea).'),
        u('Safety: lateral position, nothing in the mouth, nil by mouth. Keep the airway open and give oxygen to keep SpO₂ 95% or more; intubate if it cannot be maintained.'),
        s('Look for the cause: meningitis or encephalitis, eclampsia, stroke or trauma, poisoning (e.g. isoniazid, theophylline, tricyclics, cocaine), alcohol or benzodiazepine withdrawal, missed antiseizure medicine.'),
        s('Non-convulsive status (subtle, confirmed on EEG) is treated the same way.'),
      ],
      management: [
        u('5–10 minutes, IV access: lorazepam 4 mg IV (not faster than 2 mg/minute), or midazolam 10 mg IV, or diazepam 10 mg IV over at least 5 minutes, or clonazepam 1 mg IV. Repeat the benzodiazepine once if the seizure continues after 5 minutes.'),
        u('No IV access: midazolam 10 mg IM or buccal while establishing IV access; if no midazolam: clonazepam 1 mg IM or diazepam rectal 0.2–0.5 mg/kg (maximum 20 mg).'),
        s('10–30 minutes (established), IV access and not drug- or toxin-induced: phenytoin 20 mg/kg in 200 mL sodium chloride 0.9% (no dextrose) at no more than 50 mg/minute, with cardiac monitoring. Slow or interrupt if arrhythmia or hypotension.'),
        u('Do not use phenytoin for suspected drug- or toxin-induced seizures, or suspected phenytoin toxicity: go to refractory treatment and address the poisoning.'),
        s('No IV access: levetiracetam 60 mg/kg (maximum 4500 mg) crushed via nasogastric tube.'),
        s('Refractory (30–60 minutes): propofol 1–2 mg/kg bolus then 1.2 mg/kg/hour infusion, or midazolam 0.1–0.2 mg/kg bolus then 0.05–0.5 mg/kg/hour. Continue 12–24 hours after the last seizure, then wean.'),
        u('Propofol: if needed raise by 0.3–0.6 mg/kg/hour every 5 minutes. Maximum 12 mg/kg/hour, and no more than 4 mg/kg/hour over 48 hours.'),
      ],
      escalation: [
        u('Benzodiazepines cause respiratory depression: monitor, bag-valve mask (1 breath every 3–5 seconds) if needed, and transfer to high care.'),
        s('Established status: prepare for intubation and ventilation and arrange referral. Refractory: admit to high or intensive care; low-normal PaCO₂ 4.0–4.5 kPa if ventilated.'),
      ],
      followup: [
        s('If seizures stopped after 1–2 benzodiazepine doses but recurrence risk is high (e.g. known epilepsy, defaulted treatment), load with an antiseizure medicine.'),
        s('Known epilepsy on treatment: take blood for antiseizure medicine levels. See the epilepsy section for maintenance therapy.'),
      ],
    },
  },
  {
    id: 'stroke', title: 'Acute stroke', specialty: 'Neurology',
    abbreviations: ['CVA', 'TIA', 'ICH'], aliases: ['cerebrovascular accident', 'brain attack'],
    symptoms: ['facial droop', 'arm weakness', 'speech difficulty', 'sudden visual loss', 'sudden severe headache'],
    keywords: ['thrombolysis', 'CT brain', 'aspirin', 'FAST'],
    summary: 'Within 3 hours: refer for alteplase, no aspirin. After 3 hours: aspirin 300 mg then 150 mg; no scan yet, get specialist advice first. Do not lower BP unless above 220/120.',
    chapter: 'Nervous system', sources: src('Nervous system', 'Stroke'),
    figures: ['stroke-windows'],
    sections: {
      assessment: [
        s('Do an ECG to exclude acute coronary event or atrial fibrillation as precipitants. Ensure swallowing is adequate (dietician, or a 10 mL water swallow test).'),
        s('Young adults (<45): consider embolic causes (rheumatic heart disease, AF, cardiomyopathy), vessel wall disease (syphilis, HIV, TB or bacterial meningitis, dissection) and hypercoagulable states; do syphilis and HIV serology, check lipids in ischaemic stroke.'),
        s('Symptoms suggestive of a subarachnoid bleed (headache, stiff neck): do not give aspirin.'),
      ],
      management: [
        u('Symptom onset within 3 hours: do not give aspirin. Refer immediately to a hospital that can give thrombolysis: alteplase IV 0.9 mg/kg (maximum 90 mg), 10% as a bolus and the rest over one hour.'),
        u('Onset more than 3 hours (and no signs of subarachnoid bleed): aspirin 300 mg orally immediately, then 150 mg daily (by nasogastric tube if unable to swallow).'),
        u('Aspirin before a scan: the STG does not ask for a CT first. UK guidance (NICE NG128) gives aspirin only once a scan has excluded bleeding. No scan yet: get specialist advice before giving aspirin.'),
        s('Optimise hydration and nutrition; nasogastric tube if unable to swallow; secure the airway if unconscious. Treat secondary pulmonary and urinary infections. DVT prophylaxis: see VTE section.'),
        u('Blood pressure: do not actively lower unless SBP >220 or DBP >120. If above 220/120, lower to about 180/110 within the first 24 hours (amlodipine 5 mg daily, or hydrochlorothiazide 12.5 mg daily if fluids adequate).'),
        s('Stop antihypertensives in acute stroke unless BP >220/120; reintroduce cautiously after 7 days.'),
      ],
      escalation: [
        u('Refer to a facility with CT: atypical presentation, or suspected ischaemic stroke that may benefit from specialist care.'),
        s('Also refer: aspirin intolerance, suspected posterior fossa haemorrhage, or history suggesting subarachnoid haemorrhage (including neck stiffness).'),
        s('Initiate a palliative approach if the patient is deteriorating or has a massive stroke.'),
      ],
      followup: [
        s('Secondary prevention (thrombotic stroke, not anticoagulated): aspirin 150 mg daily plus rosuvastatin 10 mg at night (atorvastatin 10 mg with protease inhibitors; simvastatin 10–20 mg with amlodipine).'),
        s('Cardioembolic stroke without haemorrhage on CT: start anticoagulation after about 7–14 days (up to 21 days depending on infarct size); no heparin bridging.'),
        s('Physiotherapy, good nursing care and rehabilitation for suitable patients.'),
      ],
    },
  },
  {
    id: 'bacterial-meningitis', title: 'Bacterial meningitis', specialty: 'Infectious disease',
    abbreviations: ['CNS infection', 'LP'], aliases: ['meningitis', 'meningococcal disease'],
    symptoms: ['fever', 'neck stiffness', 'headache', 'photophobia', 'confusion', 'rash'],
    keywords: ['lumbar puncture', 'ceftriaxone', 'dexamethasone', 'cryptococcal'],
    summary: 'Ceftriaxone 2 g IV 12-hourly for 10 days. CT before LP if focal signs, seizures, papilloedema or reduced consciousness. Steroids are not recommended.',
    chapter: 'Nervous system / Infections', sources: src('Nervous system / Infections', 'Meningitis'),
    sections: {
      assessment: [
        u('CT before lumbar puncture if focal neurological signs, new seizures, papilloedema or reduced level of consciousness.'),
        s('If the LP is delayed or cannot be done (e.g. bleeding tendency): take blood cultures and start empiric antibiotics, attempt LP later if possible.'),
        s('Monitor vital signs and neurological state closely; attend to hydration; quiet semi-dark surroundings. N. meningitidis, H. influenzae type B and listeriosis are notifiable.'),
      ],
      management: [
        u('Prompt antibiotics improve outcomes: ceftriaxone 2 g IV 12-hourly for 10 days until sensitivities are available.'),
        s('Adjunctive corticosteroids are not recommended (no benefit shown in low- and middle-income trials).'),
        s('Analgesia: paracetamol 500 mg–1 g 4–6-hourly (maximum 15 mg/kg a dose, 4 g/day), and/or ibuprofen 400 mg 8-hourly with meals; severe pain tramadol 50–100 mg 4–6-hourly (maximum 400 mg/day).'),
        s('Confirmed meningococcal disease: benzylpenicillin 20–24 MU IV daily in 4–6 divided doses for one week, then ciprofloxacin 500 mg once to clear carriage (not needed if ceftriaxone was given before referral). Severe penicillin allergy: meropenem 2 g IV 8-hourly for 7 days.'),
        s('Pneumococcus: penicillin-sensitive, benzylpenicillin 20–24 MU daily for 10 days; resistant, ceftriaxone 2 g 12-hourly for at least 10 days. H. influenzae: ceftriaxone for 10 days. Severe penicillin allergy: meropenem 2 g 8-hourly for 10 days.'),
        s('Listeria (not covered by ceftriaxone): ampicillin 3 g IV 6-hourly for 21 days plus gentamicin 5 mg/kg IV daily for 7 days (longer if poor response). Severe penicillin allergy: consult a specialist.'),
        s('Contacts: ciprofloxacin 500 mg once for close household contacts and health workers who resuscitated before appropriate treatment.'),
      ],
      escalation: [
        u('Refer for neuro-imaging if not responding or worse (falling consciousness, cranial nerve palsy), urgently in tuberculous meningitis (hydrocephalus, shunt).'),
        s('Refer patients with shunts.'),
        s('Repeated lumbar punctures do not help uncomplicated bacterial meningitis.'),
      ],
      followup: [
        s('Review antibiotics when CSF and sensitivities are available.'),
      ],
    },
  },
  {
    id: 'pyelonephritis', title: 'Acute pyelonephritis', specialty: 'Infectious disease',
    abbreviations: ['UTI', 'APN'], aliases: ['kidney infection', 'upper urinary tract infection'],
    symptoms: ['loin pain', 'fever', 'dysuria', 'vomiting', 'rigors'],
    keywords: ['ceftriaxone', 'urine culture', 'obstruction'],
    summary: 'Admit if vomiting, sepsis, diabetes or eGFR below 60. IV gentamicin (ceftriaxone if renal impairment), then oral ciprofloxacin.',
    chapter: 'Renal and urinary tract', sources: src('Renal and urinary tract', 'Pyelonephritis'),
    sections: {
      assessment: [
        u('Upper UTI features: flank pain or tenderness, temperature >38 °C, sepsis (tachypnoea, tachycardia, confusion, hypotension), nausea and vomiting.'),
        s('Send mid-stream urine for microscopy, culture and sensitivity in complicated, recurrent or upper UTI.'),
        s('Empirical treatment if leucocytes and nitrites positive, leucocytes or nitrites with symptoms, or systemic signs of upper UTI.'),
      ],
      management: [
        u('Admit all patients with vomiting, sepsis, diabetes or impaired renal function (eGFR <60). Ensure adequate hydration with IV fluids.'),
        u('Severe sepsis or vomiting, normal renal function: gentamicin 6 mg/kg IV daily; impaired renal function: ceftriaxone 1 g IV daily. Switch to oral when able to take fluids.'),
        u('Pregnancy: urgent referral; do not give gentamicin.'),
        s('Oral step-down: ciprofloxacin 500 mg 12-hourly for 7–10 days (50% dose if eGFR <10). Concomitant fluoroquinolone and ACE-inhibitor/ARB is contraindicated in moderate to severe renal impairment and in the elderly.'),
        s('Duration: fluoroquinolones 7 days, other antibiotics 14 days; complicated pyelonephritis 2–3 weeks. Adjust to sensitivities.'),
      ],
      escalation: [
        u('Urgent referral: pregnancy, vomiting, sepsis, diabetes, or obstruction on ultrasound. Poor response: urgent inpatient ultrasound.'),
        s('Non-urgent referral: no improvement within 72 hours; women past reproductive age; more than 3 uncomplicated UTIs or more than 1 complicated UTI in a year.'),
      ],
      followup: [
        s('Recurrent UTI: void after intercourse and before bed, do not postpone voiding, review diaphragm use.'),
      ],
    },
  },
  {
    id: 'cellulitis', title: 'Cellulitis', specialty: 'Infectious disease',
    abbreviations: ['SSTI'], aliases: ['skin and soft tissue infection', 'erysipelas'],
    symptoms: ['red hot swollen skin', 'fever', 'spreading redness', 'skin pain'],
    keywords: ['cloxacillin', 'necrotising fasciitis', 'abscess'],
    summary: 'Cefalexin or flucloxacillin for 5 days. Severe: cefazolin IV then flucloxacillin. Suspect necrotising fasciitis with pain out of proportion.',
    chapter: 'Skin / Infections', sources: src('Skin / Infections', 'Cellulitis'),
    sections: {
      assessment: [
        u('Necrosis, haemorrhage or pain out of proportion to the signs: suspect necrotising fasciitis (gangrene, gas in tissues, haemorrhagic bullae).'),
        s('Erysipelas has a raised demarcated border; cellulitis has an indistinct border. Look for lymphadenitis and a predisposing tinea pedis.'),
      ],
      management: [
        u('Necrotising fasciitis: aggressive surgical debridement and broad-spectrum antibiotics (e.g. amoxicillin/clavulanic acid).'),
        s('Non-severe: cefalexin 500 mg 6-hourly or flucloxacillin 500 mg 6-hourly for 5 days. Severe penicillin allergy: azithromycin 500 mg daily for 3 days.'),
        s('Severe: cefazolin 1 g IV 8-hourly; change to flucloxacillin 500 mg 6-hourly orally when improving. Severe penicillin allergy: clindamycin 600 mg IV 8-hourly, then 450 mg orally 8-hourly. IV is preferred when erythema is spreading rapidly.'),
        s('Extend treatment beyond 5 days if not improved. Elevate the limb and hydrate.'),
        s('Pain: ibuprofen 400 mg 8-hourly with meals, or paracetamol 500 mg–1 g 4–6-hourly (maximum 15 mg/kg a dose and 4 g/day).'),
      ],
      escalation: [
        u('Urgent: refer for debridement if necrotising fasciitis is suspected.'),
        s('Non-urgent: surgeon for non-response; investigate or biopsy if wounds were exposed to aquatic environments or there is no response.'),
      ],
      followup: [
        s('Bed-bound with lower-limb cellulitis: consider DVT prophylaxis. Treat tinea pedis if present.'),
      ],
    },
  },
  {
    id: 'paracetamol-overdose', title: 'Paracetamol overdose', specialty: 'Toxicology',
    abbreviations: ['NAC'], aliases: ['acetaminophen poisoning', 'paracetamol poisoning'],
    symptoms: ['intentional ingestion', 'nausea', 'right upper quadrant pain', 'often asymptomatic early'],
    keywords: ['N-acetylcysteine', 'liver failure', 'nomogram', 'poison centre'],
    summary: 'Toxic dose above 200 mg/kg or 10 g (whichever is less). Level at 4 hours or later on the nomogram; N-acetylcysteine IV 200 mg/kg over 4 hours then 100 mg/kg over 16 hours.',
    chapter: 'Poisoning', sources: src('Poisoning', 'Paracetamol'),
    figures: ['nac-regimen'],
    sections: {
      assessment: [
        u('Toxic dose: ingestion above 200 mg/kg or 10 g, whichever is less. Liver toxicity appears from 20–24 hours and peaks at 72–96 hours.'),
        s('High-risk patients (lower toxic threshold): chronic alcoholism, liver disease, enzyme-inducing medicines (carbamazepine, phenytoin, phenobarbital, efavirenz, rifampicin), malnutrition, AIDS, recent illness or dehydration.'),
        s('Under 8 hours: serum paracetamol level and ALT no earlier than 4 hours after ingestion; plot on the nomogram.'),
        s('Over 8 hours: send level, ALT and INR. Unknown time: manage as over 8 hours; the nomogram does not apply.'),
        s('Repeated supratherapeutic ingestion: >200 mg/kg or 10 g (whichever is less) in 24 hours, >300 mg/kg or 12 g (whichever is less) in 48 hours, or >60 mg/kg/day for over 48 hours with liver injury symptoms.'),
      ],
      management: [
        u('Within 8 hours with a toxic dose: if the level will not be available before 8 hours, do not delay N-acetylcysteine; stop it if the nomogram shows it is not needed.'),
        u('Over 8 hours: start N-acetylcysteine if a toxic dose was taken or there are signs of toxicity.'),
        s('N-acetylcysteine IV: 200 mg/kg in 500 mL dextrose 5% over 4 hours; then 100 mg/kg in 1000 mL dextrose 5% over 16 hours; further doses as the second infusion. Oral if IV unavailable: 140 mg/kg then 70 mg/kg 4-hourly up to 17 doses (do not give with charcoal).'),
        s('Activated charcoal if the patient presents within 1–2 hours.'),
        u('Activated charcoal 50 g in 100 mL water, only if the airway is protected (fully awake and cooperative, or intubated).', 'self'),
        s('Anaphylactoid reactions occur: give the loading dose in a monitored area; if stable slow the infusion under antihistamine cover; stop if bronchospasm.'),
        s('Continue the infusion if: level above the treatment line; level below the line but abnormal ALT; measurable level or abnormal ALT more than 24 hours after ingestion.'),
      ],
      escalation: [
        u('Liver failure: refer for further management and possible transplant.'),
        s('Renal function, clotting, glucose and acid-base only when clinically indicated.'),
      ],
      followup: [
        s('Intentional ingestion: ask about the circumstances, substance use and mental illness, examine the mental state and assess suicide risk.', 'self'),
      ],
    },
  },
  ...CARDIO_TOPICS,
  ...EXTRA_TOPICS,
  ...APPX_TOPICS,
  ...PROPHYLAXIS_TOPICS,
  ...STI_TOPICS,
  ...PAIN_TOPICS,
  ...PALL_TOPICS,
  ...CONTRAST_TOPICS,
  ...EYE_TOPICS,
  ...ENT_TOPICS,
  ...MSK_TOPICS,
  ...ANAES_TOPICS,
  ...DERM_TOPICS,
  ...ONC_TOPICS,
  ...GYN_TOPICS,
  ...OBS_TOPICS,
  ...PSYCH_TOPICS,
  ...GI_TOPICS,
  ...ICU_TOPICS,
  ...BLOOD_TOPICS,
  ...TOX_TOPICS,
  ...NEURO_TOPICS,
  ...RENAL_TOPICS,
  ...ENDO_TOPICS,
  ...HIV_TOPICS,
  ...INFECT_TOPICS,
  ...EMERGENCY_TOPICS,
  ...RESP_TOPICS,
];

export const byId = (id) => TOPICS.find((t) => t.id === id);

/** Urgent steps first within each section, order otherwise preserved. */
export function orderedSteps(steps) {
  return [...steps.filter((x) => x.urgent), ...steps.filter((x) => !x.urgent)];
}
export function urgentSteps(topic) {
  return Object.entries(topic.sections).flatMap(([sec, steps]) => steps.filter((x) => x.urgent).map((x) => ({ ...x, sec })));
}

// Real section/page locations from the downloaded PDF (see tools/build-citations.mjs).
import { CITATIONS } from './citations.js';
import { FLOWS } from './flows.js';
import { CHAPTERS, ERRATA } from './sources.js';
for (const t of TOPICS) {
  for (const [key, c] of Object.entries(CITATIONS[t.id] || {})) {
    const base = t.sources[key] || {};
    const appendix = /^A(\d)$/.exec(c.n); // appendices V to VIII are keyed A5 to A8 and sit in the consolidated PDF
    const chNo = appendix ? `Appendix ${['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][Number(appendix[1])]}` : Number(c.n.split('.')[0]);
    const ch = CHAPTERS[chNo];
    const errata = ERRATA.filter((e) => e.affects.includes(t.id));
    t.sources[key] = {
      ...base, chapterNo: chNo, chapter: ch?.title || base.chapter, chapterPdf: ch?.url, chapterVersion: ch?.version,
      errata: errata.map((e) => ({ title: e.title, url: e.url })),
      section: `${appendix ? '' : c.n + ' '}${c.title.charAt(0)}${c.title.slice(1).toLowerCase()}`,
      page: c.page, pdfPage: c.pdfPage, chapterUpdated: c.chapterUpdated, newer: c.file ? ch?.url : null, update: errata.length ? `${errata.length} erratum on record` : null,
      verified: true, // location confirmed against the PDF; wording check is tracked separately in CONTENT_CHECK
    };
  }
}
// Topics whose wording has been reconciled against the PDF text above. Everything else is still a paraphrase.
export const CONTENT_CHECK = { 'icu-shock': '23.3.1, chapter updated 26 March 2024', 'kidney-replacement-selection': '7.1.5, chapter updated 12 August 2026', 'androgen-bone': '8.3, 8.13, 8.14, chapter updated 12 August 2026', 'mers': '9.4.1, chapter updated 20 January 2025', 'surgical-prophylaxis': 'chapter 11 (no chapter date printed)', 'adult-vaccination': '9.2, chapter updated 20 January 2025', 'brucellosis-hydatid': '9.3, 9.6, chapter updated 20 January 2025', 'persistent-discharge': '26.1, 26.2, chapter updated 7 November 2024', 'persistent-ulcer-bubo': '26.3, 26.4, chapter updated 7 November 2024', 'cancer-pain': '25.1.2, 25.1.1, 25.1.3, chapter updated 7 November 2024', 'chronic-pain': '25.1.1, chapter updated 7 November 2024', 'neuropathic-pain': '25.1.4, chapter updated 7 November 2024', 'acute-medical-pain': '25.2.1, 25.2.2, chapter updated 7 November 2024', 'palliative-breathlessness': '24.4.1, 24.4.2, 24.7, chapter updated 7 November 2024', 'palliative-agitation': '24.2.2, 24.2.1, 24.5, chapter updated 7 November 2024', 'palliative-gi': '24.1.4, 24.1.2, 24.1.2.1, 24.1.1, chapter updated 7 November 2024', 'palliative-mood-wounds': '24.2.3, 24.2.4, 24.6, chapter updated 7 November 2024', 'contrast-media': '22.1, chapter updated 28 June 2024', 'acute-glaucoma': '18.3.2, 18.3.1, chapter updated 30 September 2024', 'keratitis-endophthalmitis': '18.2, 18.5.1, 18.5.2, 18.1.4, chapter updated 30 September 2024', 'zoster-ophthalmicus': '18.4, chapter updated 30 September 2024', 'uveitis-cmv-retinitis': '18.7.2, 18.7.3, 18.6, 18.7.1, chapter updated 30 September 2024', 'conjunctivitis-dry-eye': '18.1.1, 18.1.3, 18.9, chapter updated 30 September 2024', 'epiglottitis-quinsy': '17.1, 17.8, chapter updated 16 September 2024', 'complicated-sinusitis-mastoiditis': '17.3, 17.6, 17.7.1, chapter updated 16 September 2024', 'otitis-media': '17.4, 17.5, chapter updated 16 September 2024', 'rhinitis-vertigo': '17.2, 17.9, chapter updated 16 September 2024', 'septic-arthritis': '13.2, chapter updated 26 February 2026', 'gout': '13.4, chapter updated 26 February 2026', 'rheumatoid-arthritis': '13.1, chapter updated 26 February 2026', 'osteoarthritis-spondylo': '13.3, 13.5, 13.5.1, chapter updated 26 February 2026', 'lupus': '13.6, chapter updated 26 February 2026', 'local-anaesthetic-toxicity': '12.6.2, 12.9, 12.10, chapter updated 26 February 2026', 'anaesthetic-crises': '12.6.1, 12.6.3, 12.6.4, chapter updated 26 February 2026', 'induction-relaxants': '12.2.1, 12.3, 12.3.3, 12.3.4, 12.1, 12.6.6, chapter updated 26 February 2026', 'perioperative-pain': '12.4, 12.4.2, 12.4.3, chapter updated 26 February 2026', 'ponv': '12.6.5.1, 12.6.5.2, chapter updated 26 February 2026', 'neuraxial-anticoagulants': '12.7, 12.7.1, 12.8, chapter updated 26 February 2026', 'nutrition-support': '12.13.1, chapter updated 26 February 2026', 'sjs-ten': '4.6, chapter updated 7 November 2024', 'skin-abscess-impetigo': '4.4, 4.3, chapter updated 7 November 2024', 'eczema': '4.5, chapter updated 7 November 2024', 'leg-ulcers': '4.7, chapter updated 7 November 2024', 'urticaria-psoriasis': '4.9, 4.9.1, 4.8, chapter updated 7 November 2024', 'fungal-warts-acne': '4.10, 4.11.1, 4.1, chapter updated 7 November 2024', 'tumour-lysis': '21.1.1.3, chapter updated 28 June 2024', 'spinal-cord-compression': '21.1.3.1, chapter updated 28 June 2024', 'malignant-obstruction': '21.1.3.2, 21.1.3.3, 21.1.2.2, 21.1.1.2, chapter updated 28 June 2024', 'cancer-treatment-toxicity': '21.2.2, 21.3.1, 21.3.2, 21.3.3, 21.3.4, 21.3.5, chapter updated 28 June 2024', 'ectopic-pregnancy': '5.13, chapter updated 7 June 2024', 'miscarriage': '5.8, 5.8.1, 5.8.2, 5.8.4, chapter updated 7 June 2024', 'termination-of-pregnancy': '5.9, 5.9.1, 5.9.2, chapter updated 7 June 2024', 'pelvic-inflammatory-disease': '5.3, chapter updated 7 June 2024', 'abnormal-uterine-bleeding': '5.2, 5.14.3, 5.14.1, chapter updated 7 June 2024', 'sexual-assault-care': '5.10, chapter updated 7 June 2024', 'menstrual-fertility': '5.1, 5.4, 5.5, 5.7, 5.6, chapter updated 7 June 2024', 'menopause-incontinence': '5.12, 5.11.1, chapter updated 7 June 2024', 'preeclampsia': '6.4.1, 6.4, 6.4.3, chapter updated 26 March 2026', 'eclampsia': '6.4.2, chapter updated 26 March 2026', 'postpartum-haemorrhage': '6.17, chapter updated 26 March 2026', 'postpartum-fever': '6.16, chapter updated 26 March 2026', 'preterm-labour': '6.11.1, 6.11.2, 6.12, chapter updated 26 March 2026', 'labour-induction': '6.13, 6.14, 6.15, chapter updated 26 March 2026', 'gestational-diabetes': '6.2, chapter updated 26 March 2026', 'heart-disease-pregnancy': '6.3, chapter updated 26 March 2026', 'pregnancy-infections': '6.19.1, 6.19.2, 6.7, 6.8, 6.5, chapter updated 26 March 2026', 'antenatal-problems': '6.1, 6.10, 6.9, 6.18, 6.6, chapter updated 26 March 2026', 'acute-agitation': '15.1, chapter updated 2 April 2024', 'alcohol-withdrawal': '15.8.1, 15.8.1.1, chapter updated 2 April 2024', 'opioid-withdrawal': '15.8, chapter updated 2 April 2024', 'substance-withdrawal': '15.8.6, 15.8.3, 15.8.4, 15.8.5, 15.8, chapter updated 2 April 2024', 'anxiety-trauma-insomnia': '15.2, 15.4, 15.6, chapter updated 2 April 2024', 'depression': '15.3.1, 15.7, chapter updated 2 April 2024', 'bipolar': '15.3.2, chapter updated 2 April 2024', 'psychosis': '15.5.2, 15.5, chapter updated 2 April 2024', 'acute-pancreatitis': '1.1.6, 1.1.7, chapter updated 1 July 2024', 'acute-liver-failure': '1.2.2, 1.2.1, chapter updated 1 July 2024', 'cirrhosis-ascites': '1.2.3, 1.3.8, chapter updated 1 July 2024', 'hepatitis-b': '1.2.4.1, 1.2.4.2, chapter updated 1 July 2024', 'liver-biliary-sepsis': '1.2.5, 1.2.6, 1.2.7, 1.3.8, chapter updated 1 July 2024', 'infective-diarrhoea': '1.3.3, 1.3.1, 1.3.2, 1.3.5, 1.3.6, chapter updated 1 July 2024', 'c-difficile': '1.3.4, chapter updated 1 July 2024', 'dyspepsia-ulcer': '1.1.3, 1.1.8, chapter updated 1 July 2024', 'bowel-other': '1.1.2, 1.1.1, 1.1.5, chapter updated 1 July 2024', 'icu-sepsis': '23.10, 23.10.1, 23.10.2, 23.10.4, chapter updated 26 March 2024', 'icu-antibiotics': '23.10.3, chapter updated 26 March 2024', 'icu-aki-krt': '23.4, 23.4.1, chapter updated 26 March 2024', 'icu-transfusion': '23.5.2, 23.5.3, 23.5.4, 23.5.5, chapter updated 26 March 2024', 'massive-transfusion': '23.5.7, 23.5.6, chapter updated 26 March 2024', 'icu-analgesia-sedation': '23.6.1, 23.6.2, chapter updated 26 March 2024', 'icu-delirium': '23.6.3, chapter updated 26 March 2024', 'icu-daily-care': '23.7.1, 23.2, 23.5.1, 23.7.2, 23.7.3, 23.7.4, 23.8.3, 23.8.4, chapter updated 26 March 2024', 'icu-endocrine': '23.8.1, 23.8.1.3, 23.8.1.5, 23.8.2.2, chapter updated 26 March 2024', 'abdominal-compartment': '23.7.8, 23.7.7, chapter updated 26 March 2024', 'icu-end-of-life': '23.12, 23.11.2, chapter updated 26 March 2024', 'febrile-neutropenia': '2.2, chapter updated 30 July 2026', 'anaemia-iron': '2.1.1, 2.1, chapter updated 30 July 2026', 'anaemia-other': '2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.3, chapter updated 30 July 2026', 'sickle-cell': '2.1.6, chapter updated 30 July 2026', 'haemophilia': '2.4.1, 2.4.1.1, 2.4.1.2, 2.4.2, chapter updated 30 July 2026', 'thrombocytopenia-dic': '2.5, 2.6, 2.7.1, chapter updated 30 July 2026', 'vte-prophylaxis': '2.8, chapter updated 30 July 2026', 'vte-treatment': '2.8, chapter updated 30 July 2026', 'vte-pregnancy': '2.8.3, chapter updated 30 July 2026', 'snakebite': '19.2, 19.2.1, 19.2.2, 19.2.3, chapter updated 27 March 2025', 'scorpion-spider-sting': '19.1, 19.3, 19.4, chapter updated 27 March 2025', 'poisoning-approach': '19.4, chapter updated 27 March 2025', 'salicylate-iron-poisoning': '19.5.2, 19.7, chapter updated 27 March 2025', 'opioid-sedative-poisoning': '19.5, 19.9.1, 19.17.1, chapter updated 27 March 2025', 'tca-lithium-theophylline': '19.6, 19.9.2, 19.8, chapter updated 27 March 2025', 'cardiac-drug-inh-poisoning': '19.11, 19.10, chapter updated 27 March 2025', 'stimulant-poisoning': '19.14.1, 19.14.2, chapter updated 27 March 2025', 'household-chemical-poisoning': '19.15, 19.16, 19.20, 19.21, 19.22, chapter updated 27 March 2025', 'toxic-alcohols': '19.17.2, 19.17.3, chapter updated 27 March 2025', 'organophosphate-pesticide': '19.18.2, 19.18.1, 19.18.3, chapter updated 27 March 2025', 'anticoagulant-poisoning': '19.19, chapter updated 27 March 2025', 'tia': '14.1.2, chapter updated 22 November 2025', 'subarachnoid-haemorrhage': '14.1.3, chapter updated 22 November 2025', 'dementia-wernicke': '14.2, chapter updated 22 November 2025', 'epilepsy': '14.6.1, 14.6, chapter updated 22 November 2025', 'headache': '14.7.1, 14.7.2, 14.7.4, 14.7.5, chapter updated 22 November 2025', 'intracranial-pressure': '14.14.1, 14.14.2, 14.7.6, chapter updated 22 November 2025', 'tb-cryptococcal-meningitis': '27.9, chapter updated 10 December 2026; 14.8.1.2.2 and 14.8.1, chapter updated 22 November 2025', 'encephalitis-neuro-infections': '14.8.2, 14.8.4, 14.8.3, 14.8.5, chapter updated 22 November 2025', 'neurocysticercosis': '14.8.6, chapter updated 22 November 2025', 'movement-disorders': '14.9.1.1, 14.9.2, 14.9.3, 14.9.4, chapter updated 22 November 2025', 'weakness-cord-myasthenia': '14.11, 14.12, 14.13, 14.15, chapter updated 22 November 2025', 'ckd': '7.1.1, chapter updated 12 August 2026', 'ckd-complications': '7.1.1, chapter updated 12 August 2026', 'glomerular-nephrotic': '7.1.2, 7.1.3, chapter updated 12 August 2026', 'hypokalaemia': '7.2.2, chapter updated 12 August 2026', 'hypernatraemia': '7.2.3, chapter updated 12 August 2026', 'hyponatraemia': '7.2.4, chapter updated 12 August 2026', 'cystitis-recurrent-uti': '7.3.2, 7.3.3, chapter updated 12 August 2026', 'haematuria': '7.3.1, chapter updated 12 August 2026', 'prostate-bladder': '7.3.4, 7.3.5, 7.3.6, 7.3.7, chapter updated 12 August 2026', 'renal-calculi': '7.3.8, chapter updated 12 August 2026', 'adrenal-insufficiency': '8.2, chapter updated 12 August 2026', 'thyroid-crisis': '8.18.5, chapter updated 12 August 2026', 'hyperthyroidism': '8.18, 8.18.1, 8.18.3, 8.18.4, chapter updated 12 August 2026', 'hypothyroidism': '8.11, chapter updated 12 August 2026', 'diabetes-type2': '8.5.1, 8.5, chapter updated 12 August 2026', 'diabetes-type1': '8.5.2, chapter updated 12 August 2026', 'diabetic-foot-neuropathy': '8.7.3, 8.7.1, chapter updated 12 August 2026', 'dyslipidaemia': '8.8, chapter updated 12 August 2026', 'hypercalcaemia': '8.9, chapter updated 12 August 2026', 'hypocalcaemia': '8.10, chapter updated 12 August 2026', 'osteoporosis': '8.12, chapter updated 12 August 2026', 'pituitary-disorders': '8.15.1, 8.15.2, 8.15.3, 8.1, chapter updated 12 August 2026', 'adrenal-tumours': '8.16, 8.17, 8.4, chapter updated 12 August 2026', 'art-regimens': '10.1, chapter updated 26 Feb 2026', 'art-monitoring': '10.1, chapter updated 26 Feb 2026', 'art-side-effects': '10.1.1, 10.1, chapter updated 26 Feb 2026', 'iris': '10.1.2, chapter updated 26 Feb 2026', 'hiv-prophylaxis': '10.2.1, 10.2.2, chapter updated 26 Feb 2026', 'cryptococcosis': '10.2.4.2, 10.2.4.1, 10.2.4, chapter updated 26 Feb 2026', 'pneumocystis': '10.2.9, chapter updated 26 Feb 2026', 'toxoplasmosis': '10.2.10, chapter updated 26 Feb 2026', 'hiv-opportunistic-other': '10.2.3, 10.2.5, 10.2.6, 10.2.7, chapter updated 26 Feb 2026', 'kaposi-hiv-kidney': '10.4, 10.3, chapter updated 26 Feb 2026', 'pep-occupational': '10.5.1, 10.5.3, chapter updated 26 Feb 2026', 'sexual-assault': '10.5.2, chapter updated 26 Feb 2026', 'line-infection': '9.1.1, chapter updated 20 Jan 2025', 'hospital-acquired-pneumonia': '9.1.3, chapter updated 20 Jan 2025', 'wound-catheter-infection': '9.1.2, 9.1.4, chapter updated 20 Jan 2025', 'malaria-severe': '9.7.2, chapter updated 20 Jan 2025', 'tetanus': '9.9, chapter updated 20 Jan 2025', 'tick-bite-fever': '9.10, chapter updated 20 Jan 2025', 'typhoid': '9.11, chapter updated 20 Jan 2025', 'viral-haemorrhagic-fever': '9.5, chapter updated 20 Jan 2025', 'schistosomiasis': '9.8, chapter updated 20 Jan 2025', 'varicella-zoster': '9.12, 9.13, chapter updated 20 Jan 2025', 'covid-19': '9.4.2, chapter updated 20 Jan 2025', 'asthma-chronic': '16.2, chapter updated 16 Sep 2024', 'copd-chronic': '16.4, chapter updated 16 Sep 2024', 'bronchiectasis': '16.3, chapter updated 16 Sep 2024', 'lung-abscess-empyema': '16.5, 16.8, chapter updated 16 Sep 2024', 'aspiration-pneumonia': '16.7, chapter updated 16 Sep 2024', 'tuberculosis': '27.1.1 and 27.3, chapter updated 10 December 2026', 'tuberculosis-resistant': '27.10.1 and 27.10.2, chapter updated 10 December 2026', 'cardiac-arrest': '20.1, chapter updated 28 Jun 2024', 'post-cardiac-arrest': '20.2, chapter updated 28 Jun 2024', 'angioedema': '20.6, chapter updated 28 Jun 2024', 'delirium': '20.8, chapter updated 28 Jun 2024', 'rapid-sequence-intubation': '20.11, chapter updated 28 Jun 2024', 'shock-hypovolaemic': '20.12.1, chapter updated 28 Jun 2024', 'shock-cardiogenic-neurogenic': '20.12.2.1-20.12.4, chapter updated 28 Jun 2024', 'burns': '20.16, chapter updated 28 Jun 2024', 'svt-atrial-flutter': '3.3.1.2-3.3.1.3, PDF updated 14 Aug 2026', 'wide-complex-tachycardia': '3.3.2, PDF updated 14 Aug 2026', 'bradycardia-heart-block': '3.3.3-3.3.5, PDF updated 14 Aug 2026', 'infective-endocarditis': '3.5, PDF updated 14 Aug 2026', 'chronic-heart-failure': '3.4, PDF updated 14 Aug 2026', 'rheumatic-heart-disease': '3.7, PDF updated 14 Aug 2026', 'hypertension': '3.6, PDF updated 14 Aug 2026', 'stable-angina': '3.2.3-3.2.4, PDF updated 14 Aug 2026', 'cardiovascular-risk': '3.1, 3.2.5, PDF updated 14 Aug 2026', 'atrial-fibrillation': '3.3.1.1, PDF updated 14 Aug 2026', 'chest-pain-acs': '3.2.1-3.2.2, PDF updated 14 Aug 2026', 'acute-wheeze': '16.1, chapter updated 16 Sep 2024', 'copd-exacerbation': '16.4, chapter updated 16 Sep 2024', 'community-acquired-pneumonia': '16.6, chapter updated 10 December 2026', 'anaphylaxis': '20.7, chapter updated 28 Jun 2024', 'status-epilepticus': '14.5, chapter updated 22 Nov 2025', 'sepsis': '20.12.2.2', 'stroke': '14.1.1', 'bacterial-meningitis': '14.8.1', 'pyelonephritis': '7.3.2', 'cellulitis': '4.2', 'paracetamol-overdose': '19.5.1', 'upper-gi-bleed': '1.1.8, 1.2.3 and 20.12.1 (no stand-alone STG protocol)', 'acute-heart-failure': '3.4 and 20.10', 'hypertensive-emergency': '3.6.1-3.6.3, PDF updated 14 Aug 2026', 'pulmonary-embolism': '2.8.2, PDF updated 30 Jul 2026', 'diabetic-ketoacidosis': '8.6.2', 'hypoglycaemia': '8.6.1', 'hyperkalaemia': '7.1.4 (via 7.2.1)', 'acute-kidney-injury': '7.1.4', 'peak-flow-asthma-monitoring': 'Appendix V, 14 August 2026', 'inhaler-spacer-devices': 'Appendix VI, 14 August 2026', 'cv-risk-assessment-tools': 'Appendix VII, 14 August 2026', 'statin-ics-comparative-doses': 'Appendix VIII, 14 August 2026', 'inhalation-anaesthesia-fluids': '12.2.2, 12.5, chapter updated 26 February 2026', 'implant-not-found': '5.14.2, chapter updated 7 June 2024', 'icu-patient-safety': '23.11.1, chapter updated 26 March 2024', 'icu-medicines-poisoning': '23.1.1, 23.9, chapter updated 4 December 2026', 'hbv-hcc-caregivers': '24.1.5, chapter updated 7 November 2024' };
