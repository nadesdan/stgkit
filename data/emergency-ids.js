// Topics that the STG Emergencies chapter (20) covers or points to but that live under another specialty,
// and topics listed under the Emergency button.
export const EMERGENCY_ELSEWHERE = [
  'chest-pain-acs', 'acute-heart-failure', 'atrial-fibrillation', 'svt-atrial-flutter', 'wide-complex-tachycardia',
  'bradycardia-heart-block', 'pulmonary-embolism', 'acute-wheeze', 'anaphylaxis', 'diabetic-ketoacidosis', 'hypoglycaemia',
  'sepsis', 'status-epilepticus', 'acute-kidney-injury', 'upper-gi-bleed', 'poisoning-approach', 'snakebite',
  'scorpion-spider-sting', 'pep-occupational', 'hyperkalaemia', 'stroke',
];

export const isEmergency = (t) => t.specialty === 'Emergency' || EMERGENCY_ELSEWHERE.includes(t.id);
