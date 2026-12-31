// Medicines from the consolidated EML spreadsheet (data/eml.js, built by tools/build-eml.py).
// Pure functions: no DOM. The spreadsheet is a guide to which medicines are approved in the
// public sector, not guidance on how to use them; the STG topic named on each row is the guide to use.

import { MEDICINE_NAMES, CLASS_NAMES, otherNames } from '../data/synonyms.js';
import { EML_CONFLICTS, EML_MISNAMED } from '../data/eml-conflicts.js';
import { EML_LINKS, EML_LINK_FIXES, STEP_NAMES } from '../data/eml-links.js';
import { productsNamed } from './brands.js';
import { norm as plain } from './search.js';
import { rankMedicines, vocabulary, correct } from './lookup.js';

export const PUBS = {
  phc: { name: 'Primary care', short: 'Primary care' },
  adult: { name: 'Adult hospital', short: 'Adult hospital' },
  paeds: { name: 'Paediatric hospital', short: 'Paediatric hospital' },
  tq: { name: 'Tertiary and quaternary', short: 'Tertiary' },
};
export const PUB_ORDER = ['phc', 'adult', 'paeds', 'tq'];

const COL = {};
const norm = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '');
const slugOf = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Turns the stored arrays into one object per medicine. Names that differ only in capitals are one medicine.
export function buildIndex(eml) {
  eml.cols.forEach((c, i) => { COL[c] = i; });
  const S = eml.s;
  const iName = COL['PREFERRED MEDICINE NAME (legacy name)'];
  const groups = new Map();
  for (const r of eml.rows) {
    const name = S[r[iName]];
    const k = norm(name);
    if (!groups.has(k)) groups.set(k, { spellings: new Map(), rows: [] });
    const g = groups.get(k);
    g.spellings.set(name, (g.spellings.get(name) || 0) + 1);
    g.rows.push(r);
  }
  const top = (rows, col) => {
    const c = new Map();
    for (const r of rows) { const v = S[r[COL[col]]]; if (v) c.set(v, (c.get(v) || 0) + 1); }
    return [...c.entries()].sort((a, b) => b[1] - a[1]).map((e) => e[0]);
  };
  const slugs = new Set();
  const meds = [...groups.values()].map((g) => {
    const name = [...g.spellings.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
    let slug = slugOf(name); let n = 2; while (slugs.has(slug)) slug = `${slugOf(name)}-${n++}`; slugs.add(slug);
    const every = g.rows.map((r) => use(eml, r));
    const uses = every.filter((u) => !EML_MISNAMED[u.row]);
    const disorders = [...new Set(uses.map((u) => u.disorder))];
    const m = {
      slug, name,
      classes: top(g.rows, 'Pharmacological class'),
      subclasses: top(g.rows, 'Pharmacological subclass'),
      atc: top(g.rows, 'ATC'),
      aware: top(g.rows, 'AWaRe categorisation of antibiotics'),
      pubs: PUB_ORDER.filter((p) => uses.some((u) => u.pub === p)),
      uses,
      misnamed: every.filter((u) => EML_MISNAMED[u.row]),
    };
    m.others = otherNames(name);
    m.hay = [name, ...m.others, ...m.classes, ...m.subclasses, ...m.atc, ...disorders, ...uses.map((u) => u.icd)].join(' | ').toLowerCase();
    return m;
  }).sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
  return { meds, bySlug: new Map(meds.map((m) => [m.slug, m])), version: eml.version, date: eml.date, sheet: eml.sheet, rowCount: eml.rows.length };
}

function use(eml, r) {
  const S = eml.s; const g = (c) => S[r[COL[c]]] || '';
  // Tertiary rows in the spreadsheet put the indication in the "STG/DISORDER GROUP" column and leave "DISORDER" empty.
  const tq = r[COL.pub] === 'tq' && !g('DISORDER');
  return {
    row: r[COL.row], pub: r[COL.pub],
    chapterNo: g('CHAPTER NUMBER'), chapter: g('CHAPTER NAME'), group: tq ? '' : g('STG/DISORDER GROUP'),
    disNo: g('DISORDER NUMBER').replace(/\.$/, ''), disorder: tq ? g('STG/DISORDER GROUP') : g('DISORDER'), icd: g('ICD10 CODE'),
    salt: g('Salt / Chemical form'), conc: g('Concentration/dose as per STGs'),
    form: g('DOSAGE FORM FORMULATION'), dose: g('Dose as per STGs'), interval: g('DOSING INTERVAL'),
    duration: g('DURATION OF TREATMENT'), route: g('ROUTE OF ADMINISTRATION'), ddd: g('DDD'),
    aware: g('AWaRe categorisation of antibiotics'), acute: g('ACUTE/CHRONIC'), who: g('ADULT/ CHILDREN'), prescriber: g('PRESCRIBER'),
  };
}

const one = (w) => (w.length > 3 && w.endsWith('s') && !/(ss|us|[stx]is)$/.test(w) ? w.slice(0, -1) : w);
const classWords = new WeakMap();
function classesOf(m) {
  if (!classWords.has(m)) classWords.set(m, [...m.classes, ...m.subclasses].map(plain).concat(m.aware.map((a) => `${a.toLowerCase()} antibiotic`)));
  return classWords.get(m);
}

// Best match first: the medicine's own name, names that start with the words, its class, part of a name, then its
// indications and codes. Plurals and usual class names ("PPIs", "blood thinner") are read as the spreadsheet's class.
export function searchMeds(index, query, pub, aware) {
  const pool = index.meds.filter((m) => (!pub || m.pubs.includes(pub)) && (!aware || m.aware.includes(aware)));
  const inside = productsNamed(query).flatMap((p) => p.contains);
  if (inside.length) return pool.filter((m) => inside.includes(m.name));
  const q = plain(query); if (!query.trim()) return pool;
  const raw = query.toLowerCase().split(/\s+/).filter(Boolean);
  const single = q.split(' ').map(one).join(' ');
  const wanted = CLASS_NAMES[single] ? plain(CLASS_NAMES[single]) : single;
  const byName = new Map(rankMedicines(pool, query).map((x) => [x.m, x.level]));
  const found = pool.map((m) => {
    const named = byName.get(m) || 0; const classes = classesOf(m);
    const whole = classes.some((c) => ` ${c} `.includes(` ${wanted} `));
    const level = named >= 2 ? named + 3
      : whole ? 4 : wanted.length > 2 && classes.some((c) => ` ${c}`.includes(` ${wanted}`)) ? 3
        : named || raw.every((w) => m.name.toLowerCase().includes(w)) ? 2
          : raw.every((w) => m.hay.includes(w) || m.hay.includes(one(w))) ? 1 : 0;
    return { m, level, whole };
  }).filter((x) => x.level);
  // "Statins" is the class: nystatin only shares the letters.
  const isClass = found.some((x) => x.level === 4);
  const starts = (x) => single.split(' ').every((w) => ` ${plain(x.m.hay)}`.includes(` ${w}`));
  return found.filter((x) => !isClass || x.level > 2 || starts(x)).sort((a, b) => b.level - a.level).map((x) => x.m);
}

// Names to offer when nothing was found. They are only offered: a misspelt medicine is never swapped for another.
const vocabs = new WeakMap();
export function suggest(index, query, topics = []) {
  if (!vocabs.has(index)) {
    const titles = [...new Set(index.meds.flatMap((m) => [...m.classes, ...m.subclasses])), ...topics.map((t) => t.title)].map((title) => ({ title }));
    vocabs.set(index, vocabulary([], index.meds, titles));
  }
  const c = correct(query, vocabs.get(index));
  const seen = new Set(); // "amoxicillin" and "amoxycillin" lead to the same medicine, so one is enough
  return [c.corrected, ...c.maybe].filter(Boolean).filter((x) => {
    const to = searchMeds(index, x)[0]?.slug;
    return to && !seen.has(to) && seen.add(to);
  }).slice(0, 3);
}

// The other name that was typed, for showing why a medicine came up.
export function typedName(m, query) {
  const q = query.trim().toLowerCase();
  return q.length < 3 || m.name.toLowerCase().includes(q) ? null : (MEDICINE_NAMES[m.name] || []).find((o) => o.toLowerCase().startsWith(q)) || null;
}

// Indications that matched the words, for showing why a medicine came up.
export function matchedDisorders(m, query, pub, max = 2) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const seen = new Set();
  for (const u of m.uses) {
    if (pub && u.pub !== pub) continue;
    const d = u.disorder.toLowerCase();
    if (words.some((w) => d.includes(w) || u.icd.toLowerCase().includes(w)) && !words.every((w) => m.name.toLowerCase().includes(w))) seen.add(u.disorder);
    if (seen.size >= max) break;
  }
  return [...seen];
}

export const ruleFits = (u, [group, words]) => u.group.toLowerCase().startsWith(group.toLowerCase())
  && [].concat(words).every((w) => `${u.disorder} | ${u.who}`.toLowerCase().includes(w.toLowerCase()));
const listed = (list, u) => (list[`${u.pub} ${u.chapterNo}`] || []).find((rule) => ruleFits(u, rule));

// The topic that covers a row. Checked corrections come first (data/eml-links.js). Next, a topic in the same chapter
// whose section number is the row's disorder number or its parent (at least two numbers, such as 3.6). Last, the checked list.
export function topicLinker(topics) {
  const byKey = new Map(); const byId = new Map();
  for (const t of topics) {
    byId.set(t.id, t);
    const main = t.sources?.main; if (!main?.section) continue;
    const num = (main.section.match(/^\d+(?:\.\d+)*/) || [])[0]; if (!num) continue;
    const pub = (t.guide || 'adult');
    const key = `${pub}|${num}`;
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push({ id: t.id, title: t.title, section: num, chapterNo: String(main.chapterNo) });
  }
  const fromList = (hit) => hit.slice(2).map((id) => byId.get(id)).filter(Boolean).map((t) => ({ id: t.id, title: t.title }));
  const byNumber = (u) => {
    if (!u.disNo || !/^\d+(?:\.\d+)+$/.test(u.disNo)) return [];
    const parts = u.disNo.split('.');
    for (let n = parts.length; n >= 2; n--) {
      const hit = (byKey.get(`${u.pub}|${parts.slice(0, n).join('.')}`) || []).filter((t) => t.chapterNo === u.chapterNo);
      if (hit.length) return hit;
    }
    return [];
  };
  return (u) => {
    const fix = listed(EML_LINK_FIXES, u); if (fix) return fromList(fix);
    const hits = byNumber(u); if (hits.length) return hits;
    const more = listed(EML_LINKS, u); return more ? fromList(more) : [];
  };
}

export const isAntibiotic = (m) => m.aware.length > 0;

// Rows that do not match the current STG, or where the STG is unclear. They are shown with the STG's wording, not as a listing.
export const conflictOf = (u) => EML_CONFLICTS[u.row] || null;
export const misnamedOf = (u) => EML_MISNAMED[u.row] || null;

// ---- one level of care, by topic ----
const spell = (x) => String(x).toLowerCase().replace(/clavulanic acid/g, 'clavulanate').replace(/sulphate/g, 'sulfate').replace(/co-trimoxazole/g, 'cotrimoxazole').replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ').trim();
const quote = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// "Amoxicillin" is not named by "amoxicillin/clavulanate", nor calcium by "calcium channel blocker" or "calcium-containing".
const matchers = new WeakMap();
function matcher(m) {
  if (!matchers.has(m)) {
    const inside = / with /i.test(m.name) ? [] : [...m.name.matchAll(/\(([^)]*)\)/g)].map((x) => x[1]);
    const names = [...new Set([m.name.replace(/\(.*?\)/g, ' '), ...inside, ...m.others].map(spell).filter((x) => x.length > 2).concat(STEP_NAMES[m.name] || []))];
    matchers.set(m, new RegExp(`(?<![a-z/-])(?:${names.map(quote).join('|')})(?![a-z]|/[a-z]|-[a-z]| channel| antagonist)`));
  }
  return matchers.get(m);
}
/** The steps of a topic that name the medicine, whole and in the topic's order. */
export const stepsNaming = (m, topic) => Object.values(topic.sections || {}).flat().filter((x) => matcher(m).test(spell(x.t)));

/** One level of care: conditions grouped under the topic that covers them, and those no topic covers. */
export function byTopic(m, pub, link, findTopic) {
  const groups = new Map(); const bare = [];
  for (const u of m.uses.filter((x) => x.pub === pub)) {
    const hits = link(u);
    if (!hits.length) { bare.push(u); continue; }
    // A section can have several topics. Those that name the medicine come first; the rest are kept when none does.
    const topics = hits.map((h) => findTopic(h.id));
    const naming = topics.filter((t) => stepsNaming(m, t).length);
    for (const t of naming.length ? naming : topics) {
      if (!groups.has(t.id)) groups.set(t.id, { topic: t, steps: stepsNaming(m, t), uses: [] });
      groups.get(t.id).uses.push(u);
    }
  }
  return { groups: [...groups.values()].sort((a, b) => a.topic.title.localeCompare(b.topic.title)), bare };
}
