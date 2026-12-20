// Pure search over topics: symptoms, diagnoses, abbreviations, aliases. Typo-tolerant.
export const norm = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['of', 'the', 'a', 'and', 'in', 'with', 'for', 'to']);
const toks = (s) => norm(s).split(' ').filter((t) => t && !STOP.has(t));

// Ward shorthand and lay wording mapped to words the topics use. Applied to the whole query first.
const PHRASES = [
  [/\b(sob|short(ness)? of breath|breathless(ness)?|dyspn(o)?ea)\b/g, 'wheeze breathlessness'],
  [/\bhigh (k|potassium)\b|\bhyper ?k\b/g, 'hyperkalaemia'],
  [/\blow (sugar|glucose|bg|hgt)\b|\bhypo\b/g, 'hypoglycaemia'],
  [/\bhigh (sugar|glucose)\b|\bketoacidosis\b/g, 'dka'],
  [/\b(fit|fitting|convulsion|convulsing)s?\b/g, 'seizure'],
  [/\b(collapse|collapsed|syncope|faint(ing)?)\b/g, 'collapse hypotension shock'],
  [/\b(heart attack|mi|stemi|nstemi)\b/g, 'acs chest pain'],
  [/\b(heart failure|chf|fluid on (the )?lungs?)\b/g, 'pulmonary oedema'],
  [/\b(dvt|deep vein thrombosis)\b/g, 'deep vein thrombosis'],
  [/\buti\b/g, 'urinary tract infection'],
  [/\bblood clot\b/g, 'pulmonary embolism'],
  [/\bkidney infection\b/g, 'pyelonephritis'],
  [/\b(vomiting blood|haematemesis|melaena|black stool)\b/g, 'gi bleed'],
  [/\b(stroke|cva|tia)\b/g, 'stroke'],
  [/\b(overdose|od|poisoning)\b/g, 'overdose'],
  [/\b(allergic|allergy|swelling lips)\b/g, 'anaphylaxis'],
  [/\b(high bp|high blood pressure|hypertensive crisis)\b/g, 'hypertensive emergency'],
];
export const expand = (q) => PHRASES.reduce((acc, [re, to]) => acc.replace(re, to), norm(q));

function lev1(a, b) { // true if edit distance <= 1
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function fieldScore(qt, words, exact, prefix, fuzzy) {
  let best = 0;
  for (const w of words) {
    if (w === qt) best = Math.max(best, exact);
    else if (qt.length >= 2 && w.startsWith(qt)) best = Math.max(best, prefix);
    else if (qt.length >= 5 && w.length >= 5 && lev1(qt, w)) best = Math.max(best, fuzzy);
  }
  return best;
}

export function scoreTopic(t, qTokens) {
  const f = {
    abbr: (t.abbreviations || []).flatMap(toks),
    title: toks(t.title),
    alias: (t.aliases || []).flatMap(toks),
    sym: (t.symptoms || []).flatMap(toks),
    body: toks(`${t.summary || ''} ${(t.keywords || []).join(' ')}`),
    steps: toks(Object.values(t.sections || {}).flat().map((x) => x.t).join(' ')),
  };
  let total = 0;
  for (const qt of qTokens) {
    const s = Math.max(
      fieldScore(qt, f.abbr, 12, 6, 0),
      fieldScore(qt, f.title, 9, 6, 3),
      fieldScore(qt, f.alias, 7, 4, 3),
      fieldScore(qt, f.sym, 6, 3, 2),
      fieldScore(qt, f.body, 2, 1, 0),
      // Drug names often appear only in the steps: find them part-typed, and long ones with one letter wrong.
      fieldScore(qt, f.steps, 1, qt.length >= 4 ? 1 : 0, qt.length >= 7 ? 1 : 0),
    );
    if (!s) return 0; // AND semantics
    total += s;
  }
  return total;
}

// How directly a topic is about the query. Higher wins before the word score is looked at.
const same = (a, b) => a === b || a === `${b}s` || b === `${a}s` || (a.length >= 5 && b.length >= 5 && lev1(a, b));
const sameName = (words, q) => words.length === q.length && q.every((qt, i) => same(qt, words[i]));
export function tier(t, q) {
  const title = toks(String(t.title).replace(/\(.*?\)/g, ' '));
  if (sameName(title, q)) return 4;
  if ((t.abbreviations || []).some((a) => sameName(toks(a), q))) return 3;
  if (q.every((qt) => title.some((w) => same(qt, w) || (qt.length >= 3 && w.startsWith(qt))))) return same(q[0], title[0]) ? 2.5 : 2;
  if ((t.aliases || []).some((a) => sameName(toks(a), q))) return 1;
  return 0;
}

export function search(topics, query, { specialty = null, ids = null } = {}) {
  const pool = topics.filter((t) => (!specialty || t.specialty === specialty) && (!ids || ids.includes(t.id)));
  const literal = toks(query);
  if (!literal.length) return pool.slice().sort((a, b) => a.title.localeCompare(b.title));
  const expanded = toks(expand(query));
  const hasExpansion = literal.join(' ') !== expanded.join(' ');

  return pool
    .map((t) => {
      const literalScore = scoreTopic(t, literal);
      const expandedScore = hasExpansion ? scoreTopic(t, expanded) : 0;
      const literalTier = literalScore ? tier(t, literal) : 0;
      const expandedTier = expandedScore ? tier(t, expanded) : 0;

      // Exact wording wins. A canonical expansion can outrank an abbreviation
      // shared by multiple topics, while literal matches remain in the results.
      const title = toks(String(t.title).replace(/\(.*?\)/g, ' '));
      const literalTitle = literal.length === title.length && literal.every((word, i) => word === title[i]);
      const expandedTitle = expandedScore && expanded.every((word, i) => word === title[i]);
      const rank = literalTitle ? 6 : expandedTitle ? 5 : Math.max(literalTier, expandedTier);
      return { t, rank, score: Math.max(literalScore, expandedScore) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.rank - a.rank || b.score - a.score || a.t.title.localeCompare(b.t.title))
    .map((x) => x.t);
}
