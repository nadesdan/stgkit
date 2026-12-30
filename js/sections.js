// Search over the guideline's section titles. Every word must start a word in the title.
import { norm, expansions } from './search.js';

export function searchSections(sections, query, limit = 25) {
  // try the words as typed first, then the ward-shorthand expansion
  for (const q of [norm(query), ...expansions(query)]) {
    const words = q.split(' ').filter(Boolean);
    if (!words.length || q.length < 2) return [];
    const hits = sections.filter((s) => {
      const title = norm(s.t).split(' ');
      return words.every((w) => title.some((t) => t.startsWith(w)));
    });
    if (hits.length) return hits.slice(0, limit);
  }
  return [];
}

// Where a section sits: which chapter file, and which page inside that file.
export function sectionFile(chapters, section) {
  const c = chapters[section.n.split('.')[0]];
  return { file: c.file, page: section.pdf - c.from + 1 };
}
