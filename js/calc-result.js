// Splits a calculator's answer into the amounts, the cautions about them and the page they came from.
const CAUTION = /^(Check\b|Stopped at|No maximum|No dose shown|No band|The dosing table prints more|The dosing table has no row|Outside|Under \d|Height outside|The STG says|In cardiogenic shock|The emergencies chapter|Fluid already given is not|Exactly 10%|Less than 2 hours|More than 24 hours|The first 8 hours have passed|10% or less|12 years and older|Tablet count not shown|The table prints|One 875\/125|This row has no lowest|The page prints fixed doses only|Pages disagree|Consult a clinician)|Check with a pharmacist|Ask a doctor which|Not recommended$/;
const SOURCE = /^(Paediatric STG|Primary care STG|Adult STG|Appendix IV page)/;

export function splitResult(text) {
  return String(text).split('\n').filter(Boolean).map((line) => ({ line, kind: CAUTION.test(line) ? 'caution' : SOURCE.test(line) ? 'source' : 'amount' }));
}
