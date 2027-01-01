// Where topic text mentions a calculator ("(SOFA calculator in Tools)", "Use the dobutamine calculator"), the
// words become a link that opens that calculator. Pure: finds the mentions in plain text; the page adds the links.

const MENTION = /\b(?:Tools calculator|(?:calculator|converter)(?: in Tools)?)\b/g;
// Words that name no calculator of their own.
const GENERIC = new Set(['the', 'use', 'with', 'tools', 'tool', 'calculator', 'converter', 'score', 'rate', 'dose', 'child', 'adult', 'adults', 'total', 'calculated', 'from', 'for', 'and', 'after', 'this', 'that', 'in']);
// A topic whose text cannot say which of its calculators it means, so the choice is written here.
export const MENTION_PICK = { 'toxic-alcohols': 'ethanolAntidote' };

const words = (s) => s.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
const distinct = (s) => words(s).filter((w) => w.length >= 4 && !GENERIC.has(w));

/** The calculator a name such as "SOFA" or "adrenaline infusion" belongs to, among `keys`. */
function byName(phrase, keys, names) {
  const p = ` ${words(phrase).join(' ')} `;
  if (!distinct(phrase).length) return [];
  return keys.filter((k) => names[k].some((n) => ` ${words(n).join(' ')} `.includes(p)));
}

/** Of `keys`, those with a distinctive word of their name somewhere in `text`. */
function bySentence(text, keys, names) {
  const t = ` ${words(text).join(' ')} `;
  return keys.filter((k) => names[k].some((n) => distinct(n).some((w) => t.includes(` ${w} `))));
}

/**
 * Calculator mentions in `text`: [{ start, end, key }]. `start` to `end` is the text to link: the mention and the
 * calculator's name just before it, if written. `linked` are the topic's own calculators, `pool` every calculator
 * its guide may show, `names` each key's names (title, short name). A mention no rule settles is left out.
 */
export function findCalcMentions(text, { linked = [], pool = [], names, topicId } = {}) {
  const found = [];
  for (const m of text.matchAll(MENTION)) {
    const before = text.slice(0, m.index);
    const prior = before.match(/((?:[A-Za-z0-9-]+ ){1,3})$/)?.[1] || '';
    // The sentence around the mention. A full stop inside a number ("1.5") does not end one.
    const from = Math.max(...[...before.matchAll(/[.!?]\s/g)].map((x) => x.index + 2), 0);
    const after = text.slice(m.index + m[0].length).search(/[.!?](\s|$)/);
    const sentence = text.slice(from, after < 0 ? text.length : m.index + m[0].length + after + 1);
    let key = null, start = m.index;
    // A name written just before the mention: the longest run of words that names one calculator.
    const prevWords = prior.trim().split(' ').filter(Boolean);
    for (let n = prevWords.length; n >= 1 && !key; n--) {
      const phrase = prevWords.slice(-n).join(' ');
      let hits = byName(phrase, linked, names);
      if (!hits.length) hits = byName(phrase, pool, names);
      if (hits.length > 1) { const narrowed = bySentence(sentence.replace(phrase, ''), hits, names); if (narrowed.length === 1) hits = narrowed; }
      if (hits.length === 1) { key = hits[0]; start = m.index - prior.length + prior.lastIndexOf(phrase); }
    }
    if (!key) {
      const inSentence = bySentence(sentence, linked, names);
      if (inSentence.length === 1) key = inSentence[0];
      else if (MENTION_PICK[topicId] && linked.includes(MENTION_PICK[topicId])) key = MENTION_PICK[topicId];
      else if (linked.length === 1) key = linked[0];
    }
    if (key) found.push({ start, end: m.index + m[0].length, key });
  }
  return found;
}
