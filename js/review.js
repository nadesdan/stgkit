// The review state of a topic: which source it cites, who checked it and when.
import { reviewFor, SIGNOFFS, SOURCE_UPDATES } from '../data/reviews.js';

export const STATES = {
  pending: 'Source reconciliation pending',
  reconciled: 'Source reconciled, clinician review pending',
  reviewed: 'Clinician reviewed',
  outdated: 'Review required following a source update',
};

const NOT_A_PERSON = /\b(ai|a\.i\.|claude|anthropic|chatgpt|gpt|openai|gemini|copilot|llm|bot|assistant|model|automated|app|stgkit|team|reviewer|clinician|unknown|tbc)\b/i;

/** Why a sign-off cannot be accepted, or '' if it can. */
export function signoffProblem(s, today = new Date().toISOString().slice(0, 10)) {
  if (!s || typeof s.by !== 'string' || !s.by.trim()) return 'no reviewer named';
  if (NOT_A_PERSON.test(s.by)) return 'the reviewer must be a named person, not AI or a role';
  if (!/^(Dr|Prof|Mr|Ms|Mrs|Mx|Sr)\.?\s+\p{L}[\p{L}.'-]*(\s+[\p{L}'-]+)+$/u.test(s.by.trim())) return 'give a title, first name or initial, and surname';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date || '') || Number.isNaN(Date.parse(s.date)) || s.date > today) return 'no valid review date';
  if (!s.edition) return 'no guideline edition recorded';
  return '';
}

/** State and record of one topic. `edition` is the edition of its guide. */
export function reviewState(topic, edition, { signoffs = SIGNOFFS, updates = SOURCE_UPDATES, checkFor = reviewFor } = {}) {
  const sources = Object.values(topic.sources);
  const record = checkFor(topic.id);
  const chapters = new Set(sources.map((s) => s.chapterNo));
  const changed = updates.filter((u) => u.guide === (topic.guide || 'adult') && u.chapters.some((c) => chapters.has(c))).map((u) => u.date).sort().pop() || '';
  const signed = signoffs[topic.id] && !signoffProblem(signoffs[topic.id]) ? signoffs[topic.id] : null;
  const checkedOn = record.sourceChecked?.date || '';
  let state = 'pending';
  if (signed) state = signed.date < changed || signed.edition !== edition.edition ? 'outdated' : 'reviewed';
  else if (checkedOn) state = checkedOn < changed ? 'outdated' : 'reconciled';
  return {
    state, label: STATES[state], edition: edition.edition, section: sources[0].section, page: sources[0].page,
    checkedOn, scope: record.sourceChecked?.scope || '', open: record.open || '', reviewer: signed?.by || '', reviewedOn: signed?.date || '',
  };
}
