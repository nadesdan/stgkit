// The guideline books' own order: chapter, then section number. Used by the "Book order" list.

// Adult chapter titles as printed in the STG, for chapters whose source record carries none.
export const ADULT_CHAPTERS = {
  6: 'Obstetrics', 10: 'HIV and AIDS', 11: 'Surgical antibiotic prophylaxis', 12: 'Anaesthesiology and intensive care',
  13: 'Musculoskeletal conditions', 15: 'Mental health conditions and substance misuse', 17: 'Ear, nose and throat disorders',
  18: 'Eye disorders', 21: 'Oncologic emergencies', 22: 'Medicines used for diagnosis', 23: 'Adult critical care',
  24: 'Medicines used in palliative care', 25: 'Pain', 26: 'Sexually transmitted infections',
};

const main = (t) => Object.values(t.sources)[0];
const numbers = (section) => (section.match(/^\d+(\.\d+)*/)?.[0] || '').split('.').map(Number);
const chapterRank = (no) => (Number.isFinite(Number(no)) ? Number(no) : 1000);

export function compareSections(a, b) {
  const x = numbers(a), y = numbers(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? -1) - (y[i] ?? -1);
    if (d) return d;
  }
  return a.localeCompare(b, 'en', { numeric: true });
}

/** Topics grouped by chapter, in book order: [{ title, topics: [{ topic, number }] }]. */
export function bookOrder(topics) {
  const chapters = new Map();
  for (const t of topics) {
    const s = main(t);
    const appendix = chapterRank(s.chapterNo) === 1000;
    const key = appendix ? 'Appendices' : String(s.chapterNo);
    if (!chapters.has(key)) chapters.set(key, { rank: chapterRank(s.chapterNo), name: '', items: [] });
    const c = chapters.get(key);
    c.name ||= appendix ? '' : (s.chapter || (t.guide ? '' : ADULT_CHAPTERS[s.chapterNo]) || '');
    c.items.push({ topic: t, s });
  }
  return [...chapters].sort((a, b) => a[1].rank - b[1].rank).map(([key, c]) => ({
    title: key === 'Appendices' ? key : `${key}. ${c.name}`,
    topics: c.items
      .sort((a, b) => compareSections(String(a.s.chapterNo), String(b.s.chapterNo)) || compareSections(a.s.section, b.s.section))
      .map(({ topic, s }) => ({ topic, number: numbers(s.section)[0] ? s.section.match(/^\d+(\.\d+)*/)[0] : '' })),
  }));
}

/** Topics under their first letter, by the name shown in the list. Names that start with a digit or sign come last, under #. */
export function byLetter(topics, nameOf = (t) => t.title) {
  const groups = new Map();
  for (const t of [...topics].sort((a, b) => nameOf(a).localeCompare(nameOf(b), 'en', { sensitivity: 'base', numeric: true }))) {
    const first = nameOf(t).trim().normalize('NFD')[0].toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : '#';
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(t);
  }
  return [...groups].map(([letter, list]) => ({ letter, topics: list }))
    .sort((a, b) => (a.letter === '#') - (b.letter === '#') || a.letter.localeCompare(b.letter));
}
