// Steps shown with a coloured background on the topic page. Each is chosen by hand and found by its opening words.
// 'warning' (red): a safety check that must not be missed. 'unclear' (amber): the STG is unclear, contradicts itself, or differs from other guidance.
export const STEP_MARKS = {
  'diabetic-ketoacidosis': [
    ['warning', 'Check potassium before starting insulin'],
    ['unclear', 'Replace the estimated fluid deficit gradually'],
  ],
  stroke: [['unclear', 'Aspirin before a scan:']],
  'phc-stroke': [['unclear', 'Aspirin before a scan:']],
  hyperkalaemia: [['unclear', 'ECG changes with potassium not known']],
  'phc-sick-neonate': [['unclear', 'Jaundiced: the STG says two things'], ['unclear', 'Not in the STG: SAHPRA']],
  ...Object.fromEntries(['phc-fever', 'phc-septic-arthritis', 'phc-newborn-eye', 'phc-diarrhoea-child', 'phc-dysentery', 'phc-shock'].map((id) => [id, [['unclear', 'Ceftriaxone in a jaundiced or premature newborn']]])),
  'paed-neonatal-seizures': [['unclear', 'No lipid dose is shown here']],
  'paed-anaesthetic-complications': [['unclear', 'Lipid infusion and maximum dose']],
  'paed-sedation': [['unclear', 'Haloperidol: the page prints']],
  'paed-snakebite': [['unclear', 'The books differ']],
  'phc-sexual-assault': [['unclear', 'The page lists metronidazole']],
  'phc-snakebite': [['unclear', 'The books differ']],
  snakebite: [['unclear', 'The books differ']],
  'paed-burns': [['unclear', 'Exactly 10%: the STG is unclear']],
  hypertension: [['unclear', 'The STG flowchart (Figure 3.2) and its text differ']],
};
export const markOf = (id, step) => STEP_MARKS[id]?.find(([, start]) => step.t.startsWith(start))?.[0] || '';
