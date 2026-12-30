// Splits a step sentence into dose rows without retyping it: every word shown comes from the sentence.
// A row is only made where a medicine name is directly followed by its amount. Pure, no DOM.
import { DRUGS, DOSE, RATIO } from './highlight.js';

const QUALIFIER = String.raw`(?:(?:soluble|activated|short-acting)\s+)?`;
const STRENGTH = `(?:\\s+(?:\\d+(?:\\.\\d+)?%|${RATIO}))?`;
const ROUTE = String.raw`(?:,?\s+(?:IV|IM|SC|SL|oral|orally|slow|bolus|nebulised|rectal|buccal|MDI|solution|infusion|inhalation|target))*[,:]?`;
const PAIR = new RegExp(`(?<![A-Za-z])(${QUALIFIER}(?:${DRUGS.join('|')})${STRENGTH})(${ROUTE})\\s+(${DOSE})`, 'gi');
const CONNECTOR = /(?:^|[\s,])(\(?(?:(?:then|plus|or|and|followed by|with|add)\b\s*)+)$/i;
const NEGATED = /\b(?:not|no|never|avoid|stop|without)(?:\s+[A-Za-z-]+){0,2}\s*$/i;

// A medicine inside brackets is an aside: giving it its own line would cut the brackets in two.
const inBracket = (before) => before.split('(').length > before.split(')').length;
// The first half of a combination written with a slash, such as "budesonide/" or "sodium chloride 0.9%/".
const FIRST_HALF = /(?:(?:sodium chloride \d+(?:\.\d+)?%)|[A-Za-z][A-Za-z-]*)\/$/;

const tidy = (s) => s.replace(/^[\s,;.:]+/, '').trim();

// Words between two rows: the end of the sentence stays with the earlier drug,
// anything that introduces the next drug (a condition or "or"/"plus") goes above it.
function divide(gap) {
  // Text inside a closed bracket belongs together, so never cut there.
  const open = gap.replace(/\([^()]*\)/g, (s) => '#'.repeat(s.length));
  const cut = (at) => [gap.slice(0, at), gap.slice(at)];
  const stop = [...open.matchAll(/(?<!\b[A-Z]|e\.g)[.;](?=\s)/g)].pop();
  if (stop) return cut(stop.index + 1);
  const colon = open.lastIndexOf(':');
  if (colon >= 0) return cut(Math.max(open.lastIndexOf('(', colon), open.lastIndexOf(',', colon), 0));
  const link = open.match(CONNECTOR);
  return link ? [gap.slice(0, link.index), gap.slice(link.index).trim().replace(/^,\s*/, '')] : [gap, ''];
}

export function splitDoses(text) {
  const found = [...text.matchAll(PAIR)].filter((m) => !NEGATED.test(text.slice(0, m.index)) && !inBracket(text.slice(0, m.index)));
  if (!found.length) return null;
  const rows = found.map((m) => {
    const route = m[2].replace(/\btarget\b/i, '').replace(/^[\s,:]+|[\s,:]+$/g, '');
    const d = /\btarget\b/i.test(m[2]) ? `target ${m[3]}` : m[3];
    const half = text.slice(0, m.index).match(FIRST_HALF)?.[0] || '';
    return { pre: '', n: half + m[1], d, route, start: m.index - half.length, end: m.index + m[0].length };
  });
  rows[0].pre = tidy(text.slice(0, rows[0].start));
  rows.forEach((row, i) => {
    const next = rows[i + 1];
    const gap = text.slice(row.end, next ? next.start : text.length);
    const [after, before] = next ? divide(gap) : [gap, ''];
    const rest = after.trim();
    // Keep the sentence's own punctuation after the route, so "infusion; no potassium" cannot run together.
    row.m = row.route ? `${row.route}${/^[,;.]/.test(rest) ? '' : ' '}${rest}`.trim() : tidy(rest);
    if (next) next.pre = tidy(before);
  });
  return rows.map(({ pre, n, d, m }) => ({ pre, n, d, m }));
}

// Labels short enough to share a line with what follows, so "Step 1: beclometasone" and "Step 2: 200 mcg" look alike.
export const isStepLabel = (words) => /^(?:step|day|stage|week) \d+(?:\s?[–-]\s?\d+)?:$/i.test(words);
// A second medicine given with the first but without its own amount, such as "and levofloxacin by weight".
const JOINED_DRUG = new RegExp(`^(?:and|or|plus)\\s+(?:${DRUGS.join('|')})(?![A-Za-z])`, 'i');

function sentences(s) {
  const open = s.replace(/\([^()]*\)/g, (x) => '#'.repeat(x.length));
  const out = [];
  let from = 0;
  for (const m of open.matchAll(/(?<!\b[A-Z]|\be\.g|\bi\.e)\.\s+(?=[A-Z])/g)) { out.push(s.slice(from, m.index + 1)); from = m.index + m[0].length; }
  out.push(s.slice(from));
  return out.filter(Boolean);
}

/** The lines a step is shown on: every medicine, and every sentence around it, starts its own. Dose rows are { pre, n, d, m }, the rest { text }. */
export function doseLines(text) {
  const rows = splitDoses(text);
  return rows && rows.flatMap((r) => {
    const lead = sentences(r.pre);
    const pre = lead.pop() || '';
    const joined = JOINED_DRUG.test(r.m);
    const tail = sentences(r.m);
    const m = joined ? '' : tail.shift() || '';
    return [...lead.map((t) => ({ text: t })), { ...r, pre, m }, ...tail.map((t) => ({ text: t }))];
  });
}
