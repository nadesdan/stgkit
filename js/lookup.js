// One search over topics, medicines, and calculators: corrects spelling, then ranks. Pure functions, no DOM.
import { norm, toks, rankTopics } from './search.js';
import { MEDICINE_NAMES, TOOL_NAMES } from '../data/synonyms.js';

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
    const other = MEDICINE_NAMES[m.name] || [];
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
  for (const [n, other] of Object.entries(MEDICINE_NAMES)) [n, ...other].forEach((x) => add(x, 'medicine'));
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
  const fix = correct(query, vocab);
  const medicines = rankMedicines(meds, fix.query);
  const exact = medicines.filter((x) => x.level === 3);
  // Topics are also searched by the medicine's listed name, so "frusemide" finds what "furosemide" finds.
  const also = exact.flatMap(({ m }) => [m.name.replace(/\(.*?\)/g, ' '), ...namesOf(m).other.map((o) => o.shown)]);
  const options = { fuzzy: false, also, first };
  const found = rankTopics(topics, fix.query, options);
  const calcs = rankTools(tools, fix.query);
  const top = found[0]?.rank ?? -1;
  const order = top >= 6 ? ['topics', 'medicines', 'tools']
    : exact.length ? ['medicines', 'topics', 'tools']
      : calcs[0]?.level === 3 && top < 5 ? ['tools', 'topics', 'medicines']
        : medicines[0]?.level === 2 && top < 2 ? ['medicines', 'topics', 'tools'] : ['topics', 'tools', 'medicines'];
  return { ...fix, topics: found.map((x) => x.t), medicines, tools: calcs.map((x) => x.i), order, options };
}
