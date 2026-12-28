// Chapter files published after the consolidated edition. Page numbers are 1-based pages of each file,
// which match the printed "chapter.page" numbers. Files live in guidelines/updates/.
const FILES = {
  ch5: {
    updated: '30 November 2026', last: 22,
    starts: { 5.1: 1, 5.2: 2, 5.3: 3, 5.4: 6, 5.5: 6, 5.6: 7, 5.7: 7, 5.8: 8, '5.8.1': 8, '5.8.2': 9, '5.8.3': 10, '5.8.4': 10, '5.8.5': 11, 5.9: 12, '5.9.1': 13, '5.9.2': 15, '5.10': 16, 5.11: 17, '5.11.1': 17, '5.11.2': 18, 5.12: 18, 5.13: 19, 5.14: 21, '5.14.1': 21, '5.14.2': 21, '5.14.3': 22 },
  },
  ch16: {
    updated: '10 December 2026', last: 28,
    starts: { 16.1: 1, 16.2: 8, 16.3: 16, 16.4: 18, 16.5: 22, 16.6: 23, 16.7: 26, 16.8: 27 },
  },
  ch27: {
    updated: '10 December 2026', last: 30,
    starts: { '27.1.1': 2, 27.3: 14, 27.9: 21, '27.10': 23, '27.10.1': 24, '27.10.2': 25 },
  },
};

// Tuberculosis moved from chapters 14 and 16 into its own chapter 27.
const TB = {
  tuberculosis: { main: ['27.1.1', 'TUBERCULOSIS, PULMONARY'], pleural: ['27.3', 'TUBERCULOSIS, PLEURAL'] },
  'tuberculosis-resistant': { main: ['27.10.1', 'ISONIAZID MONORESISTANT TB'], rr: ['27.10.2', 'RIFAMPICIN RESISTANT, PRE-XDR AND XDR TB'] },
  'tb-cryptococcal-meningitis': { main: ['27.9', 'TUBERCULOSIS, MENINGITIS'] },
};

const at = (file, n, title) => {
  const page = FILES[file].starts[n];
  if (!page) throw new Error(`${file}: no page for section ${n}`);
  return { n, title, page: `${n.split('.')[0]}.${page}`, pdfPage: page, chapterUpdated: FILES[file].updated, file };
};

export function applyNewer(out) {
  for (const [topic, keys] of Object.entries(out)) {
    for (const [key, c] of Object.entries(keys)) {
      const tb = TB[topic]?.[key];
      if (tb) keys[key] = at('ch27', ...tb);
      else if (/^(5|16)\./.test(c.n)) keys[key] = at(`ch${c.n.split('.')[0]}`, c.n, c.n === '16.2' ? 'ASTHMA, CHRONIC' : c.title);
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
