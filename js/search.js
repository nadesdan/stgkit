// Pure search over topics: symptoms, diagnoses, abbreviations, aliases. Typo-tolerant.
// British, American and older spellings are read as one: anaemia/anemia, sulpha-/sulfa-, ceph-/cef-.
const oneSpelling = (s) => s.replace(/[ao]e/g, 'e').replace(/sulph/g, 'sulf').replace(/\bceph/g, 'cef');
export const norm = (s) =>
  oneSpelling(String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]+/g, ' ')).trim();
const STOP = new Set(['of', 'the', 'a', 'and', 'in', 'with', 'for', 'to']);
export const toks = (s) => norm(s).split(' ').filter((t) => t && !STOP.has(t));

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
  [/\b(vomiting blood|hematemesis|melena|black stool)\b/g, 'gi bleed'],
  [/\b(stroke|cva|tia)\b/g, 'stroke'],
  [/\b(overdose|od|poisoning)\b/g, ['overdose', 'poisoning']],
  [/\b(allergic|allergy|swelling lips)\b/g, 'anaphylaxis'],
  [/\bhypertensive crisis\b/g, 'hypertensive emergency'],
  [/\b(high bp|high blood pressure)\b/g, 'hypertension'],
  [/\bpreeclampsia\b/g, 'pre eclampsia'],
  [/\btb\b/g, 'tuberculosis'],
  [/\bgastro(enteritis)?\b/g, 'diarrhoea'],
  [/\bt2dm?\b/g, 'type 2 diabetes'],
  [/\bt1dm?\b/g, 'type 1 diabetes'],
  [/\b(htn|hpt)\b/g, 'hypertension'],
  [/\baki\b/g, 'acute kidney injury'],
  [/\bckd\b/g, 'chronic kidney disease'],
  [/\bcap\b/g, ['community acquired pneumonia', 'pneumonia']],
  [/\b(pcp|pjp)\b/g, 'pneumocystis pneumonia'],
  [/\bpph\b/g, 'postpartum haemorrhage'],
  [/\baph\b/g, 'antepartum haemorrhage'],
  [/\b(gord|gerd)\b/g, 'reflux'],
  [/\bsle\b/g, 'systemic lupus erythematosus'],
  [/\bgbs\b/g, 'guillain barre'],
  [/\bitp\b/g, ['itp', 'immune thrombocytopenia']],
  [/\bsam\b/g, 'severe acute malnutrition'],
  [/\badhd\b/g, 'attention deficit hyperactivity'],
  [/\bvhf\b/g, 'haemorrhagic fever'],
  [/\b(co ?amoxiclav|augmentin)\b/g, ['amoxicillin clavulanate', 'amoxicillin clavulanic']],
];
// Symptoms with many causes. These widen the results; they never make one cause the exact match.
const SYMPTOMS = [
  [/\b(sob|short(ness)? of breath|breathless(ness)?|dyspnea)\b/g, ['wheeze', 'breathless', 'shortness breath', 'difficulty breathing']],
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

const plural = (a, b) => a === `${b}s` || b === `${a}s`;
function fieldScore(qt, words, exact, prefix, fuzzy) {
  let best = 0;
  for (const w of words) {
    if (w === qt) best = Math.max(best, exact);
    else if (qt.length >= 4 && plural(qt, w)) best = Math.max(best, prefix, fuzzy);
    else if (qt.length >= 2 && w.startsWith(qt)) best = Math.max(best, prefix);
    else if (qt.length >= 5 && w.length >= 5 && lev1(qt, w)) best = Math.max(best, fuzzy);
  }
  return best;
}

// Each topic's words, split once and kept.
const split = new WeakMap();
function fields(t) {
  if (!split.has(t)) split.set(t, {
    abbr: (t.abbreviations || []).flatMap(toks),
    title: toks(t.title),
    alias: (t.aliases || []).flatMap(toks),
    sym: (t.symptoms || []).flatMap(toks),
    body: toks(`${t.summary || ''} ${(t.keywords || []).join(' ')}`),
    steps: [...new Set(toks(Object.values(t.sections || {}).flat().map((x) => x.t).join(' ')))],
  });
  return split.get(t);
}

// fuzzy false: the words are already known to be spelled as meant, so near-misses do not count.
export function scoreTopic(t, qTokens, fuzzy = true) {
  const f = fields(t);
  const near = (n) => (fuzzy ? n : 0);
  let total = 0;
  for (const qt of qTokens) {
    const s = Math.max(
      fieldScore(qt, f.abbr, 12, 6, 0),
      fieldScore(qt, f.title, 9, 6, near(3)),
      fieldScore(qt, f.alias, 7, 4, near(3)),
      fieldScore(qt, f.sym, 6, 3, near(2)),
      fieldScore(qt, f.body, 2, 1, 0),
      // Drug names often appear only in the steps: find them part-typed, and long ones with one letter wrong.
      fieldScore(qt, f.steps, 1, qt.length >= 4 ? 1 : 0, near(qt.length >= 7 ? 1 : 0)),
    );
    if (!s) return 0; // AND semantics
    total += s;
  }
  return total;
}

// How directly a topic is about the query. Higher wins before the word score is looked at.
const same = (a, b, fuzzy = true) => a === b || plural(a, b) || (fuzzy && a.length >= 5 && b.length >= 5 && lev1(a, b));
const sameName = (words, q, fuzzy) => words.length === q.length && q.every((qt, i) => same(qt, words[i], fuzzy));
export function tier(t, q, fuzzy = true) {
  const title = toks(String(t.title).replace(/\(.*?\)/g, ' '));
  if (sameName(title, q, fuzzy)) return 4;
  if ((t.abbreviations || []).some((a) => sameName(toks(a), q, fuzzy))) return 3;
  if (q.every((qt) => title.some((w) => same(qt, w, fuzzy) || (qt.length >= 3 && w.startsWith(qt))))) return same(q[0], title[0], fuzzy) ? 2.5 : 2;
  if ((t.aliases || []).some((a) => sameName(toks(a), q, fuzzy))) return 1;
  return 0;
}

// "Chest pain / acute coronary syndrome" is known by either name; "(STEMI)" is a name too.
const titleNames = (t) => String(t.title).replace(/\(.*?\)/g, ' ').split('/').map(toks);
const bracketNames = (t) => [...String(t.title).matchAll(/\((.*?)\)/g)].map((m) => toks(m[1]));
const equal = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);
const starts = (words, q) => q.every((w, i) => w === words[i]);

// also: other wordings of the whole query, such as a medicine's listed name. first: topics that go ahead of equal matches.
export function rankTopics(topics, query, { specialty = null, ids = null, fuzzy = true, also = [], first = () => false } = {}) {
  const pool = topics.filter((t) => (!specialty || t.specialty === specialty) && (!ids || ids.includes(t.id)));
  const literal = toks(query);
  if (!literal.length) return pool.slice().sort((a, b) => a.title.localeCompare(b.title)).map((t) => ({ t, rank: 0, score: 0 }));
  const other = (list) => list.map(toks).filter((q) => q.length && !equal(q, literal));
  const isSymptom = variants(SYMPTOMS, query).length > 1;
  const expanded = other([...expansions(query), ...also]);

  return pool
    .map((t) => {
      const score = scoreTopic(t, literal, fuzzy);
      const scores = expanded.map((q) => scoreTopic(t, q, fuzzy));
      if (isSymptom) {
        // Rank by how many of the symptom's wordings fit. End-of-life care comes after the causes.
        return { t, rank: equal(toks(t.title), literal) ? 6 : /palliative/i.test(t.specialty) ? -1 : 0, score: scores.reduce((a, b) => a + b, 2 * score) };
      }
      // Exact wording wins. An expansion can outrank an abbreviation shared by several topics,
      // while topics matching the words as typed stay in the results.
      const names = titleNames(t);
      let rank = 0;
      if (score) rank = names.some((n) => equal(n, literal)) ? 6 : bracketNames(t).some((n) => equal(n, literal)) ? 5.5 : tier(t, literal, fuzzy);
      expanded.forEach((q, i) => { if (scores[i]) rank = Math.max(rank, names.some((n) => starts(n, q)) ? 5 : tier(t, q, fuzzy)); });
      return { t, rank, score: Math.max(score, ...scores) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.rank - a.rank || b.score - a.score || first(b.t) - first(a.t) || a.t.title.localeCompare(b.t.title));
}
export const search = (topics, query, options) => rankTopics(topics, query, options).map((x) => x.t);
