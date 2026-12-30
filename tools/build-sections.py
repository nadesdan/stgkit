"""Builds the all-sections index: data/sections.js and one PDF per chapter in excerpts/.
Run: python tools/build-sections.py
Source: guidelines/ahl.pdf and guidelines/index.json. Titles and page numbers only, no rewritten text."""
import json
import re

import pymupdf

LAST_CHAPTER_PAGE = 803  # the postamble starts on PDF page 804

src = pymupdf.open('guidelines/ahl.pdf')
index = json.load(open('guidelines/index.json', encoding='utf-8'))

outline = {}
for _, title, _page in src.get_toc():
    m = re.match(r'\s*(\d{1,2}(?:\.\d{1,2})+)\s+(.+)', title)
    if m:
        outline.setdefault(m.group(1), ' '.join(m.group(2).split()))


def wrapped_title(n, pdf_page, first):
    """Headings often wrap; take the following all-capitals lines from the page."""
    lines = [x.strip() for x in src[pdf_page - 1].get_text().split('\n') if x.strip()]
    for i, line in enumerate(lines):
        if line == n or line.startswith(n + ' '):
            parts = [line[len(n):].strip()]
            for extra in lines[i + 1:i + 4]:
                if not re.fullmatch(r"[A-Z0-9 ,/()&'\-–:.]{3,}", extra) or re.match(r'\d+\.\d|[A-Z]\d\d', extra) \
                        or re.match(r'DESCRIPTION|GENERAL|MEDICINE|REFERRAL|DIAGNOSTIC|CHAPTER', extra):
                    break
                parts.append(extra)
            joined = ' '.join(p for p in parts if p)
            return joined if len(joined) > len(first) else first
    return first


ABBREVIATIONS = {'hiv', 'aids', 'tb', 'copd', 'dka', 'hhs', 'stemi', 'nstemi', 'ua', 'qrs', 'av', 'ccf', 'ptl', 'pprom',
                 'ttp', 'hus', 'uti', 'sti', 'itp', 'dvt', 'icu', 'cns', 'ent', 'gord', 'ibd', 'ibs', 'pcp', 'mdr', 'cmv',
                 'art', 'tpt', 'pep', 'ects', 'adhd', 'hbv', 'hcv', 'dic', 'siadh', 'nsaid', 'ckd', 'aki', 'pid', 'hpv'}


def sentence_case(title):
    keep = {w.lower(): w for group in re.findall(r'\(([^)]*)\)', title) for w in group.split() if w.isupper() and len(w) <= 5}
    out = title.lower()
    out = re.sub(r'[a-z0-9]+', lambda m: keep.get(m[0], m[0].upper() if m[0] in ABBREVIATIONS else m[0]), out)
    return out[:1].upper() + out[1:]


sections = []
for s in index:
    title = outline.get(s['n'], '')
    if len(title) < len(s['title']):
        title = s['title']
    title = wrapped_title(s['n'], s['pdfPage'], title)
    title = re.sub(r'(?i)^chapter \d+:?\s*', '', title)
    sections.append({'n': s['n'], 't': sentence_case(title.strip(' ,')), 'p': s['page'], 'pdf': s['pdfPage']})

starts = {}
for s in sections:
    c = s['n'].split('.')[0]
    starts[c] = min(starts.get(c, 10**6), s['pdf'])
order = sorted(starts, key=lambda c: starts[c])

chapters = {}
for i, c in enumerate(order):
    first = starts[c]
    last = (starts[order[i + 1]] - 1) if i + 1 < len(order) else LAST_CHAPTER_PAGE
    # a section may start on the page where the next chapter begins
    last = max(last, max(s['pdf'] for s in sections if s['n'].split('.')[0] == c))
    doc = pymupdf.open()
    doc.insert_pdf(src, from_page=first - 1, to_page=last - 1)
    path = f'excerpts/chapter-{c}.pdf'
    doc.save(path, garbage=4, deflate=True)
    chapters[c] = {'file': path, 'from': first, 'to': last}

# Chapters 5, 16 and 27 come from newer chapter files (see tools/newer-chapters.mjs). Pages are pages of that file.
PAGES = {
    '5': {'5.1': 1, '5.2': 2, '5.3': 3, '5.4': 6, '5.5': 6, '5.6': 7, '5.7': 7, '5.8': 8, '5.8.1': 8, '5.8.2': 9, '5.8.4': 10,
          '5.9': 12, '5.9.1': 13, '5.9.2': 15, '5.10': 16, '5.11': 17, '5.11.1': 17, '5.11.2': 18, '5.12': 18, '5.13': 19,
          '5.14': 21, '5.14.1': 21, '5.14.2': 21, '5.14.3': 22},
    '16': {'16.1': 1, '16.2': 8, '16.3': 16, '16.4': 18, '16.5': 22, '16.6': 23, '16.7': 26, '16.8': 27},
}
TB = [('27.1', 'Drug-susceptible tuberculosis', 1), ('27.1.1', 'Tuberculosis, pulmonary', 2), ('27.2', 'Tuberculosis, extrapulmonary', 11),
      ('27.3', 'Tuberculosis, pleural', 14), ('27.4', 'Tuberculosis, empyema', 15), ('27.5', 'Tuberculosis, lymphadenitis', 16),
      ('27.6', 'Tuberculosis, abdominal', 17), ('27.7', 'Tuberculosis, pericarditis', 18), ('27.8', 'Tuberculosis, osteoarticular', 20),
      ('27.9', 'Tuberculosis, meningitis', 21), ('27.10', 'Drug-resistant TB', 23), ('27.10.1', 'Isoniazid monoresistant TB', 24),
      ('27.10.2', 'Rifampicin resistant, pre-XDR and XDR TB', 25)]
LAST = {'5': 22, '16': 28, '27': 30}
titles = {s['n']: s['t'] for s in sections}
titles['16.2'] = 'Asthma, chronic'
newer = [{'n': n, 't': titles[n], 'p': f"{c}.{p}", 'pdf': p} for c, pages in PAGES.items() for n, p in pages.items()]
newer += [{'n': n, 't': t, 'p': f'27.{p}', 'pdf': p} for n, t, p in TB]
sections = [s for s in sections if s['n'].split('.')[0] not in LAST] + newer
sections.sort(key=lambda s: [int(x) for x in s['n'].split('.')])
for c, last in LAST.items():
    doc = pymupdf.open()
    doc.insert_pdf(pymupdf.open(f'guidelines/updates/ch{c}.pdf'), from_page=0, to_page=last - 1)
    path = f'excerpts/chapter-{c}.pdf'
    doc.save(path, garbage=4, deflate=True)
    chapters[c] = {'file': path, 'from': 1, 'to': last}

with open('data/sections.js', 'w', encoding='utf-8') as f:
    f.write('// GENERATED by tools/build-sections.py. Section numbers, titles and pages only.\n')
    f.write('export const CHAPTERS = ' + json.dumps(chapters, indent=1) + ';\n')
    f.write('export const SECTIONS = [\n')
    f.writelines(' ' + json.dumps(s, ensure_ascii=False) + ',\n' for s in sections)
    f.write('];\n')
print(len(sections), 'sections,', len(chapters), 'chapter files')
