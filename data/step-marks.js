// Steps shown with a coloured background on the topic page. Each is chosen by hand and found by its opening words.
// 'warning' (red): a safety check that must not be missed. 'unclear' (amber): the STG is unclear or contradicts itself.
export const STEP_MARKS = {
  'diabetic-ketoacidosis': [
    ['warning', 'Check potassium before starting insulin'],
    ['unclear', 'Replace the estimated fluid deficit gradually'],
  ],
  'paed-burns': [['unclear', 'Exactly 10%: the STG is unclear']],
  hypertension: [['unclear', 'The STG flowchart (Figure 3.2) and its text differ']],
};
export const markOf = (id, step) => STEP_MARKS[id]?.find(([, start]) => step.t.startsWith(start))?.[0] || '';
