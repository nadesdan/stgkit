// Compares the NDoH guideline page with the files this app knows about. Used by check-updates.mjs. It never changes content.
const BASE = 'https://www.health.gov.za';

/** Guideline files linked on the page, as full addresses. */
export function pageFiles(html) {
  const found = [...html.matchAll(/href\s*=\s*["']([^"']+?\.(?:pdf|xlsx?|docx?|zip))(?:[?#][^"']*)?["']/gi)].map((m) => m[1].replace(/&amp;/g, '&').trim());
  return [...new Set(found.map((u) => new URL(u, BASE).href).map((u) => u.replace(/^http:/, 'https:')))].sort();
}

/** Which guide and chapter a file belongs to, from its name. */
export function classify(url) {
  const name = decodeURIComponent(url.split('/').pop());
  const flat = name.replace(/[-_ ]+/g, ' ');
  const guides = [];
  if (/paed/i.test(flat)) guides.push('paeds');
  if (/primary ?health ?care|\bphc/i.test(flat)) guides.push('phc');
  if (/adult ?hosp|hospital level adult|\bahl\b|adult ?hospital/i.test(flat)) guides.push('adult');
  const chapter = Number(/(?:chapter|chp|ch|phc) ?(\d{1,2})(?!\d)(?! (?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))/i.exec(flat)?.[1]) || null;
  const report = /slide|\b4c\b|for comment|request for comment|call for|terms of reference/i.test(flat) || (/nemlc[ -]?reports?\b/i.test(flat) && !/with support/i.test(flat));
  const kind = report ? 'other'
    : /errat/i.test(flat) ? 'erratum'
      : /standard treatment guidelines and essential|stgs and eml.*cycle/i.test(flat) && !chapter ? 'book'
        : /annex|appendix/i.test(flat) ? 'annexure'
          : /\.xlsx?$/i.test(name) ? 'medicines list'
            : chapter && (guides.length || /with support/i.test(flat)) ? 'chapter' : 'other';
  return { url, name, kind, guides, chapter };
}

/** Topics that cite what a new file may replace. A whole book touches its whole guide. */
export function affected(file, topics) {
  if (file.kind === 'other' || file.kind === 'medicines list') return [];
  return topics.filter((t) => {
    if (file.guides.length && !file.guides.includes(t.guide || 'adult')) return false;
    if (file.kind === 'annexure') return Object.values(t.sources).some((s) => /append|annex/i.test(`${s.chapterNo} ${s.chapter} ${s.section}`));
    if (!file.chapter) return file.kind === 'book' && file.guides.length > 0;
    return Object.values(t.sources).some((s) => s.chapterNo === file.chapter);
  }).map((t) => t.id);
}

/** New and removed files against the register. Throws if the page does not look like the guideline page. */
export function compare(html, known) {
  const now = pageFiles(html);
  const old = new Set(known);
  if (now.filter((u) => old.has(u)).length < known.length / 2) throw new Error(`The page shows ${now.length} files and fewer than half of the ${known.length} known ones. It may have moved or not loaded. Check it by hand.`);
  const here = new Set(now);
  return { added: now.filter((u) => !old.has(u)).map(classify), removed: known.filter((u) => !here.has(u)) };
}
