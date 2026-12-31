// Medicines from the consolidated EML spreadsheet (data/eml.js, built by tools/build-eml.py).
// Pure functions: no DOM. The spreadsheet is a guide to which medicines are approved in the
// public sector, not guidance on how to use them; the STG topic named on each row is the guide to use.

import { MEDICINE_NAMES, otherNames } from '../data/synonyms.js';
import { productsNamed } from './brands.js';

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
    const uses = g.rows.map((r) => use(eml, r));
    const disorders = [...new Set(uses.map((u) => u.disorder))];
    const m = {
      slug, name,
      classes: top(g.rows, 'Pharmacological class'),
      subclasses: top(g.rows, 'Pharmacological subclass'),
      atc: top(g.rows, 'ATC'),
      aware: top(g.rows, 'AWaRe categorisation of antibiotics'),
      pubs: PUB_ORDER.filter((p) => uses.some((u) => u.pub === p)),
      uses,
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

// Words must all appear, in any order, in the name, another name or brand, class, ATC code, indication or ICD-10 code.
// An exact product is found by what it contains.
export function searchMeds(index, query, pub) {
  const inside = productsNamed(query).flatMap((p) => p.contains);
  if (inside.length) return index.meds.filter((m) => (!pub || m.pubs.includes(pub)) && inside.includes(m.name));
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return index.meds.filter((m) => (!pub || m.pubs.includes(pub)) && words.every((w) => m.hay.includes(w)));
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

// Where a row's disorder number matches a section of one of the app's guides, the topic that covers it.
// `topics` are the app's topics. A row links to a topic when the chapter matches and the topic's section
// number is the row's disorder number or its parent (at least two numbers, such as 3.6).
export function topicLinker(topics) {
  const byKey = new Map();
  for (const t of topics) {
    const main = t.sources?.main; if (!main?.section) continue;
    const num = (main.section.match(/^\d+(?:\.\d+)*/) || [])[0]; if (!num) continue;
    const pub = (t.guide || 'adult');
    const key = `${pub}|${num}`;
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push({ id: t.id, title: t.title, section: num, chapterNo: String(main.chapterNo) });
  }
  return (u) => {
    if (!u.disNo || !/^\d+(?:\.\d+)+$/.test(u.disNo)) return [];
    const parts = u.disNo.split('.');
    for (let n = parts.length; n >= 2; n--) {
      const hit = (byKey.get(`${u.pub}|${parts.slice(0, n).join('.')}`) || []).filter((t) => t.chapterNo === u.chapterNo);
      if (hit.length) return hit;
    }
    return [];
  };
}

// Tidy one cell for display. "Paed" is the spreadsheet's own wording for a dose given in the child guide.
export const showDose = (v) => (v === 'Paed' ? 'Paed (see the paediatric STG)' : v);

// One use line, as read from the row: "Tablet 875/125 mg, 12 hourly, oral".
export function useLine(u) {
  return [u.form, u.conc && u.conc !== u.dose ? u.conc : '', showDose(u.dose), u.interval, u.duration, u.route].filter(Boolean).join(', ');
}

// What a dose line leaves out. The spreadsheet lists medicines one at a time, so a line is never a whole regimen.
export const LISTING = 'EML listing, not a full regimen';
export function missingFrom(u) {
  const gaps = u.dose || u.conc ? [!u.interval && 'how often', !u.duration && 'how long', !u.route && 'route'].filter(Boolean) : [];
  return gaps.length ? `Not stated here: ${gaps.join(', ')}.` : '';
}
export const isAntibiotic = (m) => m.aware.length > 0;

// The same shape of use on several rows (one per indication) is shown once with its indications.
export function groupUses(uses) {
  const g = new Map();
  for (const u of uses) {
    const k = [u.pub, u.salt, u.form, u.conc, u.dose, u.interval, u.duration, u.route, u.who, u.prescriber, u.acute].join('\u0001');
    if (!g.has(k)) g.set(k, { ...u, indications: [] });
    g.get(k).indications.push({ disorder: u.disorder, disNo: u.disNo, icd: u.icd, row: u.row, chapterNo: u.chapterNo, chapter: u.chapter, group: u.group, pub: u.pub });
  }
  return [...g.values()];
}
