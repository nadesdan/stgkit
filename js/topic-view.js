// The topic page's steps as HTML. Pure, no DOM: every word shown comes from the step.
import { highlight, markTrailingJoin, headsOwnLine } from './highlight.js';
import { doseLines, isStepLabel } from './doses.js';
import { SECTION_LABELS } from '../data/topics.js';
import { markOf } from '../data/step-marks.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const hl = (s) => highlight(esc(s));

const ROUTE = String.raw`(?:slow |continuous )?(?:IV|IM|SC|SL|orally|oral|nebulised|rectally|buccal|inhaled)(?: (?:infusion|bolus|slowly))?`;
const FREQUENCY = String.raw`(?:(?:once|twice) )?(?:daily|\d+(?:[–-]\d+)?-hourly|hourly|weekly|at night)`;
const DURATION = String.raw`(?:for )?\d+(?:[–-]\d+)? (?:days?|weeks?|months?)`;
const PART = new RegExp(`^\\s*(${ROUTE}|${FREQUENCY}|${DURATION})(?![A-Za-z-])`);
// A note such as "(at least 60 minutes)" may sit between the route and the frequency.
const NOTE = new RegExp(`^\\s*(\\([^()]*\\))(?=\\s+(?:${FREQUENCY}|${DURATION})(?![A-Za-z-]))`);

/** Takes route, frequency and duration off the start of the words after a dose. What does not fit stays in `rest`. */
export function doseParts(words) {
  const parts = []; let rest = words; let m;
  while ((m = rest.match(PART) || (parts.length && rest.match(NOTE)))) { parts.push(m[1]); rest = rest.slice(m[0].length); }
  return { parts, rest };
}

const aside = (html) => html.replace(/\([^()]*\)/g, '<span class="aside">$&</span>');

// A step that names a medicine and its amount reads as running text, with the medicine and dose set in bold.
export function stepText(st) {
  const rows = doseLines(st.t);
  if (!rows) return hl(st.t);
  // The step reads as running text; only a new sentence starts a new line.
  const ends = (r) => /[.!?]["')]?\s*$/.test(r.text || r.m || r.d || '');
  const cls = (i) => (i && ends(rows[i - 1]) ? ' new' : '');
  // Running text, so a name keeps the guideline's case unless it starts a sentence.
  const opens = (i, pre) => !pre && (i === 0 || ends(rows[i - 1]));
  const cap = (s, i, pre) => (opens(i, pre) ? s[0].toUpperCase() + s.slice(1) : s);
  const ownLine = (pre) => headsOwnLine(pre) && !isStepLabel(pre);
  return `<span class="doses">${rows.map((r, i) => {
    if (r.text) return `<span class="rx${cls(i)}">${hl(r.text)}</span>`;
    const { parts, rest } = doseParts(r.m);
    const pre = r.pre ? `<span class="when${ownLine(r.pre) ? '' : ' inline'}">${markTrailingJoin(hl(r.pre))} </span>` : '';
    const shown = parts.map((p) => (p[0] === '(' ? ` <span class="aside">${hl(p)}</span>` : ` <span class="part">${esc(p)}</span>`)).join('');
    // No space before punctuation or a unit that continues the dose, such as "/% burn".
    return `<span class="rx med${cls(i)}">${pre}<b class="name">${esc(cap(r.n, i, r.pre))}</b> <span class="how"><b class="amt">${esc(r.d)}</b>${shown}${!rest || /^[,.;:)/]/.test(rest) ? '' : ' '}${aside(hl(rest.trimStart()))}</span></span>`;
  }).join(' ')}</span>`;
}

const list = (id, steps) => `<ul class="plain">${steps.map((st) => `<li class="${markOf(id, st)}">${stepText(st)}</li>`).join('')}</ul>`;

/** Urgent steps of every section in one card, each under the name of its section. */
export function urgentHtml(topic) {
  const parts = Object.entries(topic.sections).map(([k, steps]) => [k, steps.filter((s) => s.urgent)]).filter(([, steps]) => steps.length);
  return parts.length ? `<section class="act" role="region" aria-label="Urgent actions"><h2>Urgent actions first</h2>${parts.map(([k, steps]) => `<h3>${SECTION_LABELS[k]}</h3>${list(topic.id, steps)}`).join('')}</section>` : '';
}

/** The other steps, one fold per section with Management open. The topic's own tables open Management. */
export function sectionsHtml(topic, figures) {
  const keys = Object.keys(topic.sections).filter((k) => topic.sections[k].some((s) => !s.urgent));
  const inside = keys.includes('management');
  return `<div id="acc">${keys.map((k) => {
    const on = k === 'management';
    return `<section class="acc"><button id="b-${k}" aria-expanded="${on}" aria-controls="p-${k}" data-sec="${k}">${SECTION_LABELS[k]}</button><div class="body" id="p-${k}" role="region" aria-labelledby="b-${k}"${on ? '' : ' hidden'}>${on ? figures : ''}${list(topic.id, topic.sections[k].filter((s) => !s.urgent))}</div></section>`;
  }).join('')}</div>${inside ? '' : figures}`;
}
