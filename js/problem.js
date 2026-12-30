// The first field whose typed number is outside its believable range [low, high], if any.
export const outOfRange = (fields, values) => fields.find(([n, , , , range]) => range && values[n] !== '' && values[n] !== undefined && values[n] !== null && (Number(values[n]) < range[0] || Number(values[n]) > range[1]));

// Says which input stops a calculator from answering.
export function explain(fields, values) {
  const low = fields.find(([n, , , choices]) => !choices && values[n] !== '' && Number(values[n]) < 0);
  if (low) return `${low[1]} cannot be below 0`;
  const far = outOfRange(fields, values);
  if (far) return `${far[1]} ${values[far[0]]} is outside this calculator’s range (${`${far[4][0]}–${far[4][1]} ${far[2]}`.trim()}). Check the number.`;
  const optional = (label) => /optional|if known/i.test(label);
  const empty = fields.filter(([n, label]) => !optional(label) && (values[n] === undefined || values[n] === ''));
  if (empty.length) return `Still needed: ${empty.map(([, label]) => label).join(', ')}`;
  const typed = fields.filter(([, , , choices]) => !choices).map(([n, label, unit]) => (values[n] === '' || values[n] === undefined ? null : `${label} ${values[n]} ${unit}`.trim())).filter(Boolean);
  return `No result: a value is outside what this calculator accepts. Check ${typed.join(', ') || 'the choices'}.`;
}
