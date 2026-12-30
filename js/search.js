// Pure search over topics: symptoms, diagnoses, abbreviations, aliases. Typo-tolerant.
export const norm = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['of', 'the', 'a', 'and', 'in', 'with', 'for', 'to']);
const toks = (s) => norm(s).split(' ').filter((t) => t && !STOP.has(t));

// Ward shorthand and lay wording mapped to words the topics use. Applied to the whole query first.
// A list holds alternatives: a topic matching any of them is found.
const PHRASES = [
  [/\bhigh (k|potassium)\b|\bhyper ?k\b/g, 'hyperkalaemia'],
  [/\blow (sugar|glucose|bg|hgt)\b|\bhypo\b/g, 'hypoglycaemia'],
  [/\bhigh (sugar|glucose)\b|\bketoacidosis\b/g, 'dka'],
  [/\b(fit|fitting|convulsion|convulsing)s?\b/g, 'seizure'],
  [/\bacs\b/g, 'acute coronary syndrome'],
  [/\b(heart attack|mi|stemi)\b/g, ['acs chest pain', 'myocardial infarction']],
  [/\bnstemi\b/g, 'acs chest pain'],
  [/\b(heart failure|chf|fluid on (the )?lungs?)\b/g, 'pulmonary oedema'],
  [/\baf\b/g, 'atrial fibrillation'],
  [/\b(dvt|deep vein thrombosis)\b/g, 'deep vein thrombosis'],
  [/\b(blood clot|pe)\b/g, ['pulmonary embolism', 'venous thromboembolism']],
  [/\buti\b/g, 'urinary tract infection'],
  [/\bkidney infection\b/g, 'pyelonephritis'],
  [/\b(vomiting blood|haematemesis|melaena|black stool)\b/g, 'gi bleed'],
  [/\b(stroke|cva|tia)\b/g, 'stroke'],
  [/\b(overdose|od|poisoning)\b/g, ['overdose', 'poisoning']],
  [/\b(allergic|allergy|swelling lips)\b/g, 'anaphylaxis'],
  [/\bhypertensive crisis\b/g, 'hypertensive emergency'],
  [/\b(high bp|high blood pressure)\b/g, 'hypertension'],
  [/\bpreeclampsia\b/g, 'pre eclampsia'],
  [/\btb\b/g, 'tuberculosis'],
  [/\bgastro(enteritis)?\b/g, 'diarrhoea'],
  [/\b(co ?amoxiclav|augmentin)\b/g, ['amoxicillin clavulanate', 'amoxicillin clavulanic']],
];
// Symptoms with many causes. These widen the results; they never make one cause the exact match.
const SYMPTOMS = [
  [/\b(sob|short(ness)? of breath|breathless(ness)?|dyspn(o)?ea)\b/g, ['wheeze', 'breathless', 'shortness breath', 'difficulty breathing']],
  [/\b(collapse|collapsed|syncope|faint(ing)?)\b/g, ['collapse', 'syncope', 'fainting', 'hypotension', 'shock']],
];
const variants = (rules, q) => [...new Set(rules.reduce(
  (acc, [re, to]) => acc.flatMap((s) => [].concat(to).map((x) => s.replace(re, x))), [norm(q)]))];
export const expansions = (q) => variants([...SYMPTOMS, ...PHRASES], q);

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

// "Chest pain / acute coronary syndrome" is known by either name; "(STEMI)" is a name too.
const titleNames = (t) => String(t.title).replace(/\(.*?\)/g, ' ').split('/').map(toks);
const bracketNames = (t) => [...String(t.title).matchAll(/\((.*?)\)/g)].map((m) => toks(m[1]));
const equal = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);
const starts = (words, q) => q.every((w, i) => w === words[i]);

export function search(topics, query, { specialty = null, ids = null } = {}) {
  const pool = topics.filter((t) => (!specialty || t.specialty === specialty) && (!ids || ids.includes(t.id)));
  const literal = toks(query);
  if (!literal.length) return pool.slice().sort((a, b) => a.title.localeCompare(b.title));
  const other = (list) => list.map(toks).filter((q) => q.length && !equal(q, literal));
  const symptoms = variants(SYMPTOMS, query);
  const isSymptom = symptoms.length > 1;
  const expanded = other(expansions(query));

  return pool
    .map((t) => {
      const score = scoreTopic(t, literal);
      const scores = expanded.map((q) => scoreTopic(t, q));
      if (isSymptom) {
        // Rank by how many of the symptom's wordings fit. End-of-life care comes after the causes.
        return { t, rank: /palliative/i.test(t.specialty) ? -1 : 0, score: scores.reduce((a, b) => a + b, 2 * score) };
      }
      // Exact wording wins. An expansion can outrank an abbreviation shared by several topics,
      // while topics matching the words as typed stay in the results.
      const names = titleNames(t);
      let rank = 0;
      if (score) rank = names.some((n) => equal(n, literal)) ? 6 : bracketNames(t).some((n) => equal(n, literal)) ? 5.5 : tier(t, literal);
      expanded.forEach((q, i) => { if (scores[i]) rank = Math.max(rank, names.some((n) => starts(n, q)) ? 5 : tier(t, q)); });
      return { t, rank, score: Math.max(score, ...scores) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.rank - a.rank || b.score - a.score || a.t.title.localeCompare(b.t.title))
    .map((x) => x.t);
}
