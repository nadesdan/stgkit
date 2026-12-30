// Chapter files published after the consolidated edition. None: the 21 December 2026 book already holds chapters 5, 16 and 27.
// To add one, put the PDF in guidelines/updates/ and list it, for example:
//   ch5: { updated: '30 November 2026', last: 22, starts: { 5.1: 1, 5.2: 2 } }   (section: 1-based page of that file)
const FILES = {};

const at = (file, n, title) => {
  const page = FILES[file].starts[n];
  if (!page) throw new Error(`${file}: no page for section ${n}`);
  return { n, title, page: `${n.split('.')[0]}.${page}`, pdfPage: page, chapterUpdated: FILES[file].updated, file };
};

export function applyNewer(out) {
  for (const keys of Object.values(out)) {
    for (const [key, c] of Object.entries(keys)) {
      const file = `ch${c.n.split('.')[0]}`;
      if (FILES[file]) keys[key] = at(file, c.n, c.title);
    }
  }
}

export function newerRanges(out, citations) {
  for (const [topic, keys] of Object.entries(citations)) {
    for (const [key, c] of Object.entries(keys)) {
      if (!c.file) continue;
      const { starts, last } = FILES[c.file];
      const later = Object.entries(starts).filter(([n, p]) => p >= c.pdfPage && n !== c.n && !n.startsWith(`${c.n}.`) && n.localeCompare(c.n, 'en', { numeric: true }) > 0).map(([, p]) => p);
      const end = later.length ? Math.min(...later) : last;
      out[topic][key] = { n: c.n, from: c.pdfPage, to: Math.max(c.pdfPage, Math.min(end, c.pdfPage + 11)), file: c.file };
    }
  }
}
