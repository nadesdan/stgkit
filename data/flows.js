// Guided flows. Draft, not clinically reviewed. Step src keys refer to the topic's sources.
// Onset boundary: <48 h = 'early'; exactly 48 h and above = 'late'; unknown handled separately.
import { MORE_FLOWS } from './flows-more.js';
import { STG_FLOWS } from './flows-stg.js';
import { URGENT_FLOWS } from './flows-urgent.js';
import { CHILD_FLOWS } from './flows-child.js';
const t = (text, src, urgent) => ({ t: text, ...(src && { src }), ...(urgent && { urgent: true }) });

const a = (text, urgent) => ({ t: text, app: true, ...(urgent && { urgent: true }) }); // not printed in the STG; the page says so

export const FLOWS = {
  af: {
    id: 'af', topic: 'atrial-fibrillation', title: 'AF: guided flow', start: 'stability',
    nodes: {
      stability: {
        type: 'choice', title: 'Haemodynamic stability',
        prompt: 'The STG acts on haemodynamic instability but does not define it. These signs are used here. Any of: SBP <90 mmHg, acute pulmonary oedema, ongoing ischaemic chest pain, reduced consciousness?',
        options: [
          { id: 'yes', label: 'Yes, at least one present', next: 'unstable' },
          { id: 'no', label: 'No, none present', next: 'ecg' },
          { id: 'unsure', label: 'Unsure / cannot assess yet', next: 'unsure_stability' },
        ],
      },
      ecg: {
        type: 'choice', title: 'ECG findings',
        prompt: 'What does the 12-lead ECG / rhythm strip show?',
        options: [
          { id: 'irregular_narrow', label: 'Irregularly irregular, no P waves, narrow QRS', next: 'onset' },
          { id: 'preexcited', label: 'Irregular and broad / pre-excited (delta wave)', next: 'preexcitation' },
          { id: 'regular_narrow', label: 'Regular narrow-complex tachycardia', next: 'not_af_regular' },
          { id: 'regular_broad', label: 'Regular broad-complex tachycardia', next: 'broad_regular' },
          { id: 'unknown', label: 'No ECG yet / trace unclear', next: 'no_ecg' },
        ],
      },
      onset: {
        type: 'number', title: 'Onset', prompt: 'Hours since onset of the arrhythmia (if known).',
        unit: 'h', min: 0, max: 720,
        branches: [{ lt: 48, bucket: 'early', next: 'hf' }],
        else: { bucket: 'late', next: 'hf' },
        unknown: { bucket: 'unknown', next: 'hf' },
      },
      hf: {
        type: 'choice', title: 'Heart failure / LV dysfunction',
        prompt: 'Known or clinically evident heart failure, or reduced LV function?',
        options: [
          { id: 'yes', label: 'Yes', next: 'plan' },
          { id: 'no', label: 'No', next: 'plan' },
          { id: 'unsure', label: 'Unsure / not yet assessed', next: 'plan' },
        ],
      },
      unstable: {
        type: 'outcome', urgent: true, title: 'Unstable AF: act now',
        lead: 'Synchronised DC cardioversion now.',
        blocks: [{ steps: [
          t('Haemodynamic instability: synchronised DC cardioversion is occasionally necessary (acute onset <48 h).', 'main', true),
          a('Sedate first if conscious.', true),
          a('Call senior help; monitor, IV access.', true),
          t('Afterwards: anticoagulation by CHA₂DS₂-VASc (DOAC or warfarin) and rate control per the stable plan.', 'anticoag'),
        ] }],
      },
      unsure_stability: {
        type: 'outcome', urgent: true, title: 'Treat as unstable until assessed',
        lead: 'The STG does not cover this.',
        blocks: [{ steps: [
          a('Check BP, SpO₂, mental state, chest pain and lung fields now.', true),
          a('Monitor and prepare for cardioversion. Change the answer once assessed.', true),
        ] }],
      },
      preexcitation: {
        type: 'outcome', urgent: true, title: 'Pre-excited AF: avoid AV-nodal blockers',
        lead: 'DC cardioversion. Avoid AV-nodal blocking drugs such as verapamil and digoxin.',
        blocks: [{ steps: [
          t('WPW with atrial fibrillation (broad, irregular, over 170 a minute or atypical): DC cardioversion, not medicines. Verapamil and digoxin may cause ventricular fibrillation.', 'wpw', true),
          t('Symptomatic WPW (delta waves on sinus-rhythm ECG): refer for radiofrequency ablation. Synchronised cardioversion if unstable.', 'main'),
        ] }],
      },
      broad_regular: {
        type: 'outcome', urgent: true, title: 'Regular broad-complex tachycardia',
        lead: 'This is not AF. The STG says regular wide QRS supraventricular tachycardia is uncommon.',
        blocks: [{ steps: [
          t('DC cardioversion 200 J (360 J if it fails) after midazolam 1–2.5 mg IV over 2–3 minutes. This is first line even if stable.', 'wpw', true),
          t('Never give verapamil or adenosine IV: they may cause ventricular fibrillation. Refer after stabilisation.', 'wpw', true),
        ] }],
      },
      not_af_regular: {
        type: 'outcome', title: 'Not AF: regular narrow tachycardia',
        lead: 'Consider SVT, atrial flutter with fixed block or sinus tachycardia. Use the relevant guideline topic.',
        blocks: [{ steps: [
          a('Look for causes of sinus tachycardia (fever, sepsis, PE, hypovolaemia). For SVT, open the narrow tachycardia topic.'),
        ] }],
      },
      no_ecg: {
        type: 'outcome', urgent: true, title: 'Get a 12-lead ECG first',
        lead: 'The ECG decides the treatment.',
        blocks: [{ steps: [
          a('Record a 12-lead ECG now, or a rhythm strip if the 12-lead is not available.', true),
          t('WPW with atrial fibrillation (broad, irregular, over 170 a minute or atypical): DC cardioversion, not medicines. Verapamil and digoxin may cause ventricular fibrillation.', 'wpw', true),
          a('Treat as unstable if instability develops.'),
        ] }],
      },
      plan: {
        type: 'outcome', title: 'Stable AF: plan',
        lead: 'Rate control, decide on rhythm control by onset, then stroke prevention.',
        blocks: [
          { title: 'Rate control', when: { hf: 'no' }, steps: [t('Atenolol 50–100 mg daily; if asthma or beta-blocker contraindicated: verapamil 40–120 mg 8-hourly. If inadequate, add digoxin 0.125 mg daily.', 'main')] },
          { title: 'Rate control', when: { hf: 'yes' }, steps: [t('Heart failure: carvedilol (see Section 3.4). If inadequate, add digoxin 0.125 mg daily (trough 0.6–1 nmol/L). Avoid atenolol and verapamil.', 'main')] },
          { title: 'Rate control', when: { hf: 'unsure' }, steps: [t('Atenolol and verapamil are contraindicated in heart failure.', 'main', true), a('Assess for heart failure before choosing, then change the answer.', true)] },
          { title: 'Rhythm control (onset <48 h)', when: { onset: 'early' }, steps: [t('Acute onset (<48 h): assess clinically and consider anticoagulation by CHA₂DS₂-VASc. DC cardioversion only if haemodynamically unstable.', 'main')] },
          { title: 'Rhythm control (onset ≥48 h)', when: { onset: 'late' }, steps: [t('No immediate DC cardioversion unless unstable. Elective DC cardioversion only after 4 weeks of effective warfarin.', 'main')] },
          { title: 'Rhythm control (onset unknown)', when: { onset: 'unknown' }, steps: [t('Treat as >48 h: no immediate DC cardioversion unless unstable. Elective DC cardioversion only after 4 weeks of effective warfarin.', 'main', true)] },
          { title: 'Stroke prevention', steps: [t('CHA₂DS₂-VASc ≥2 (non-valvular): DOAC (rivaroxaban 20 mg daily with food; 15 mg if eGFR 30–50) or warfarin. Rheumatic mitral disease, prosthetic valve or eGFR <15: warfarin (INR 2–3).', 'anticoag')] },
        ],
      },
    },
  },
  ...MORE_FLOWS, ...STG_FLOWS, ...URGENT_FLOWS, ...CHILD_FLOWS,
};

export const flowForTopic = (topicId) => Object.values(FLOWS).find((f) => f.topic === topicId) || null;
