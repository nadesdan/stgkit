// One search over topics, medicines, and calculators: corrects spelling, then ranks. Pure functions, no DOM.
import { norm, toks, rankTopics } from './search.js';
import { productsNamed } from './brands.js';
import { MEDICINE_NAMES, BRAND_NAMES, TOOL_NAMES, otherNames } from '../data/synonyms.js';

// Letters changed, added, dropped or swapped with a neighbour. Stops counting past max.
export function distance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let older = []; let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    older = last; last = row;
  }
  return last[b.length];
}

// A listed medicine's names: whole, without the bracket, the closing bracket itself, and the synonyms.
// The bracket in "Lidocaine with adrenaline (epinephrine)" names one part of a mixture, so it is left out.
const medNames = new WeakMap();
function namesOf(m) {
  if (!medNames.has(m)) {
    const inside = / with /i.test(m.name) ? [] : [...m.name.matchAll(/\(([^)]*)\)$/g)].map((x) => x[1]);
    const other = otherNames(m.name);
    medNames.set(m, { own: [...new Set([m.name, m.name.replace(/\(.*?\)/g, ' ')].map(norm))], other: [...inside, ...other].map((n) => ({ n: norm(n), shown: n })) });
  }
  return medNames.get(m);
}

// Every word search knows. `known` words are never corrected; `names` are what a correction may turn a word into.
export function vocabulary(topics, meds = [], tools = []) {
  const known = new Set(); const names = new Map(); const spelt = new Map();
  const add = (text, kind) => toks(text).forEach((w) => {
    known.add(w);
    if (kind && w.length >= 5 && /^[a-z]+$/.test(w) && names.get(w) !== 'medicine') names.set(w, kind);
  });
  // The guideline's own spelling of a word that search has joined, such as hyperkalaemia.
  const keep = (text) => String(text).toLowerCase().split(/[^a-z]+/).forEach((raw) => { const w = norm(raw); if (w !== raw && !spelt.has(w)) spelt.set(w, raw); });
  for (const t of topics) {
    [t.title, ...(t.aliases || []), ...(t.symptoms || []), ...(t.abbreviations || [])].forEach((x) => { add(x, 'topic'); keep(x); });
    add(`${t.summary || ''} ${(t.keywords || []).join(' ')} ${Object.values(t.sections || {}).flat().map((x) => x.t).join(' ')}`);
  }
  for (const i of tools) add(i.title, 'topic');
  for (const m of meds) { const n = namesOf(m); [...n.own, ...n.other.map((o) => o.n)].forEach((x) => add(x, 'medicine')); }
  // Names on the synonym list count as medicines even before the medicines list has loaded.
  for (const [n, other] of [...Object.entries(MEDICINE_NAMES), ...Object.entries(BRAND_NAMES)]) [n, ...other].forEach((x) => add(x, 'medicine'));
  return { known: [...known], set: known, names: [...names], spelt };
}

const opposite = (w) => (w.startsWith('hyper') ? `hypo${w.slice(5)}` : w.startsWith('hypo') ? `hyper${w.slice(4)}` : null);

// What a misspelt word most likely is. { to } when one answer is clear, else { maybe } to offer.
// A medicine is only corrected for a single slip with no similar medicine near it, and hypo is never read as hyper.
export function correctWord(word, vocab) {
  if (word.length < 5 || !/^[a-z]+$/.test(word) || vocab.set.has(word) || vocab.known.some((k) => k.startsWith(word))) return {};
  if (word.endsWith('s') && vocab.set.has(word.slice(0, -1))) return {};
  const near = vocab.names
    .map(([w, kind]) => ({ w, kind, d: distance(word, w) }))
    .filter((x) => x.d <= (word.length >= 8 ? 2 : 1))
    .sort((a, b) => a.d - b.d || a.w.localeCompare(b.w));
  if (!near.length) return {};
  const best = near[0];
  const rivals = near.filter((x) => x !== best && x.w !== `${best.w}s` && best.w !== `${x.w}s`);
  const other = opposite(best.w); // "hyporkalaemia" is as near to hyper as to hypo
  const unsure = (best.kind === 'medicine' && (best.d > 1 || rivals.some((x) => x.kind === 'medicine')))
    || rivals.some((x) => x.d === best.d)
    || (other && distance(word, other) <= 2);
  return unsure ? { maybe: [...new Set([best.w, ...rivals.map((x) => x.w), ...(other && vocab.set.has(other) ? [other] : [])])].slice(0, 3), medicine: best.kind === 'medicine' } : { to: best.w };
}

// corrected: what was searched instead, or null. maybe: whole queries to offer when no single answer is clear.
export function correct(query, vocab) {
  const words = norm(query).split(' ').filter(Boolean);
  const fixes = words.map((w) => correctWord(w, vocab));
  const shown = (w) => vocab.spelt.get(w) || w;
  const line = (i, w) => words.map((x, j) => shown(i === j ? w : fixes[j].to || x)).join(' ');
  return {
    query: words.map((w, i) => fixes[i].to || w).join(' '),
    corrected: fixes.some((f) => f.to) ? line(-1) : null,
    maybe: fixes.flatMap((f, i) => (f.maybe || []).map((w) => line(i, w))),
    maybeMedicine: fixes.some((f) => f.medicine),
  };
}

// level 3: the medicine's own name, or a synonym of it. 2: the words start its name or are a whole word in it. 1: they are part of it.
export function rankMedicines(meds, query) {
  const q = norm(query); const words = toks(query);
  if (q.length < 3 || !words.length) return [];
  return meds.map((m) => {
    const { own, other } = namesOf(m);
    const via = other.find((o) => o.n === q);
    const name = own[0].split(' ');
    const level = own.includes(q) || via ? 3 : own[0].startsWith(q) || ` ${own[0]} `.includes(` ${q} `) ? 2
      : words.every((w) => name.some((n) => n.startsWith(w))) || (q.length >= 5 && own[0].includes(q)) || other.some((o) => q.length >= 4 && o.n.startsWith(q)) ? 1 : 0;
    return { m, level, via: via && !own.includes(q) ? via.shown : null };
  }).filter((x) => x.level).sort((a, b) => b.level - a.level || a.m.name.length - b.m.name.length || a.m.name.localeCompare(b.m.name));
}

export function rankTools(items, query) {
  const q = norm(query); const words = toks(query);
  if (q.length < 3 || !words.length) return [];
  return items.map((i) => {
    const title = norm(i.title); const other = (TOOL_NAMES[i.key.slice(2)] || []).map(norm);
    const all = [title, ...other].join(' ').split(' ');
    return { i, level: title === q || other.includes(q) ? 3 : words.every((w) => all.some((x) => x.startsWith(w))) ? 1 : 0 };
  }).filter((x) => x.level).sort((a, b) => b.level - a.level);
}

// Everything that answers a query in one guide, with the order to show the kinds in.
export function lookup(query, { topics, meds = [], tools = [], vocab, first }) {
  const typed = correct(query, vocab);
  // An exact product, such as "Allergex Non Drowsy", is searched by what it contains, not by its brand.
  const literal = productsNamed(query);
  const products = literal.length ? literal : productsNamed(typed.query);
  const fix = literal.length ? { query: norm(query), corrected: null, maybe: [], maybeMedicine: false } : typed;
  const inside = [...new Set(products.flatMap((p) => p.contains))];
  const medicines = products.length ? meds.filter((m) => inside.includes(m.name)).map((m) => ({ m, level: 3, via: null })) : rankMedicines(meds, fix.query);
  const exact = medicines.filter((x) => x.level === 3);
  // Topics are also searched by the medicine's listed name, so "frusemide" finds what "furosemide" finds.
  const also = products.length ? inside.map((n) => n.replace(/\(.*?\)/g, ' ')) : exact.flatMap(({ m }) => [m.name.replace(/\(.*?\)/g, ' '), ...namesOf(m).other.map((o) => o.shown)]);
  // "panado overdose" is also searched as "paracetamol overdose".
  if (!exact.length && !products.length) for (const m of meds) for (const o of namesOf(m).other) {
    if (` ${fix.query} `.includes(` ${o.n} `)) also.push(` ${fix.query} `.replace(` ${o.n} `, ` ${m.name.replace(/\(.*?\)/g, ' ')} `));
  }
  const options = { fuzzy: false, also, first };
  const found = rankTopics(topics, fix.query, options);
  const calcs = rankTools(tools, fix.query);
  const top = found[0]?.rank ?? -1;
  const order = products.length ? ['medicines', 'topics', 'tools'] : top >= 6 ? ['topics', 'medicines', 'tools']
    : exact.length ? ['medicines', 'topics', 'tools']
      : calcs[0]?.level === 3 && top < 5 ? ['tools', 'topics', 'medicines']
        : medicines[0]?.level === 2 && top < 2 ? ['medicines', 'topics', 'tools'] : ['topics', 'tools', 'medicines'];
  return { ...fix, products, topics: found.map((x) => x.t), medicines, tools: calcs.map((x) => x.i), order, options };
}

// ---- codes and section numbers ----
const sectionOf = (s) => (String(s?.section || '').match(/^\d+(?:\.\d+)+/) || [])[0];
// Each topic's sections: the main one first, then any others it cites.
const cites = new WeakMap();
function sectionsOf(t) {
  if (!cites.has(t)) cites.set(t, [...new Set([sectionOf(t.sources?.main), ...Object.values(t.sources || {}).map(sectionOf)].filter(Boolean))]);
  return cites.get(t);
}
const within = (n, parent) => n === parent || n.startsWith(`${parent}.`);
const byNumber = (a, b) => { const x = a.split('.').map(Number); const y = b.split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? -1) !== (y[i] ?? -1)) return (x[i] ?? -1) - (y[i] ?? -1); return 0; };

// "8.6.2" or "section 8.6.2" is a section number; "E87.5" or "e875" is an ICD-10 code. Anything else is words.
export function readCode(query) {
  const q = String(query).trim();
  const section = q.match(/^(?:section|sect?\.?|§)?\s*(\d{1,2}(?:\.\d{1,2})+)\.?$/i);
  if (section) return { kind: 'section', code: section[1] };
  const icd = q.match(/^([a-z])(\d\d)\.?(\d)?$/i);
  return icd ? { kind: 'icd', code: `${icd[1].toUpperCase()}${icd[2]}${icd[3] ? `.${icd[3]}` : ''}` } : null;
}

// Topics for a section number: the section itself or its parts, main sections before passing citations.
// A number deeper than any topic's own falls back to the topic for the section around it.
export function topicsForSection(topics, n) {
  const hits = topics.map((t) => {
    const all = sectionsOf(t); const main = sectionOf(t.sources?.main);
    const at = all.filter((s) => within(s, n)).sort(byNumber)[0];
    return at ? { t, at, order: main === n ? 0 : main && within(main, n) ? 1 : all.includes(n) ? 2 : 3 } : null;
  }).filter(Boolean);
  if (hits.length) return hits.sort((a, b) => a.order - b.order || byNumber(a.at, b.at) || a.t.title.localeCompare(b.t.title));
  const around = topics.map((t) => ({ t, at: sectionOf(t.sources?.main) })).filter((x) => x.at && x.at.split('.').length > 1 && within(n, x.at));
  const deepest = Math.max(0, ...around.map((x) => x.at.length));
  return around.filter((x) => x.at.length === deepest);
}

// A topic's names as sets of words, so "Malaria, severe" and "Severe malaria" are one name.
const wordSets = new WeakMap();
const wordSet = (s) => [...new Set(toks(s))].sort().join(' ');
function calledSets(t) {
  if (!wordSets.has(t)) wordSets.set(t, new Set([t.title, ...t.title.split('/'), ...(t.aliases || [])].map(wordSet)));
  return wordSets.get(t);
}

// Topics that cover a section: they cite it, or share its name, or their main section contains it, or they summarise a part of it.
export function coveredBy(topics, { n, t: title }) {
  const exact = topics.filter((t) => sectionsOf(t).includes(n));
  if (exact.length) return exact;
  const named = topics.filter((t) => calledSets(t).has(wordSet(title)));
  if (named.length) return named;
  return topics.filter((t) => { const main = sectionOf(t.sources?.main); return main && (within(n, main) || within(main, n)); });
}

// Sections printed with this code. A three-character code also finds its subdivisions, and the reverse.
export function sectionsForCode(codes, code) {
  const fits = (c) => c === code || c.startsWith(`${code}.`) || code.startsWith(`${c}.`);
  return Object.keys(codes).filter((n) => codes[n][1].split(' ').some(fits));
}

// A topic can cover a section under another one's number: the child hyperkalaemia topic cites 6.4, and the book also has 7.9.
// So a topic named like the section counts too.
function topicsForCodedSection(topics, codes, n) {
  const named = rankTopics(topics, codes[n][0], { fuzzy: false }).filter((x) => x.rank >= 5).map(({ t }) => ({ t, at: n, order: 0 }));
  const cited = topicsForSection(topics, n);
  return [...named, ...cited.filter((x) => !named.some((y) => y.t === x.t))];
}

export function topicsForCode(topics, codes, code) {
  const found = new Map();
  for (const n of sectionsForCode(codes, code)) {
    for (const { t, at, order = 1 } of topicsForCodedSection(topics, codes, n)) {
      const old = found.get(t);
      if (!old || order < old.order) found.set(t, { t, at: n, order, near: at !== n });
    }
  }
  return [...found.values()].sort((a, b) => a.order - b.order || byNumber(a.at, b.at) || a.t.title.localeCompare(b.t.title));
}

// null when the query is not a code, or is letters and digits that no section carries, such as B12.
export function lookupCode(query, { topics, codes = {}, sections = [] }) {
  const read = readCode(query);
  if (!read) return null;
  if (read.kind === 'section') {
    // A numbered heading that no topic cites, such as one that only refers elsewhere, still leads to the topic of its name.
    const direct = topicsForSection(topics, read.code);
    const named = codes[read.code] && !direct.some((x) => x.order !== undefined) ? topicsForCodedSection(topics, codes, read.code) : direct;
    return { ...read, topics: named, sections: sections.filter((s) => within(s.n, read.code)) };
  }
  const at = sectionsForCode(codes, read.code);
  if (!at.length) return null;
  // Sections that carry the code but have no topic, so the reader still learns where the book puts it.
  const bare = at.filter((n) => !topicsForCodedSection(topics, codes, n).length).map((n) => ({ n, t: codes[n][0] }));
  return { ...read, topics: topicsForCode(topics, codes, read.code), sections: sections.filter((s) => at.includes(s.n)), bare };
}
