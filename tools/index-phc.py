"""Indexes the Primary Healthcare STG sections: guidelines/phc/index.json.
The 21 December 2026 book holds every chapter. A chapter published after it goes in NEWER, as {17: 'ch17.pdf'}.
Run: python -P tools/index-phc.py"""
import json
import re

import pymupdf

NEWER = {}
LAST_CHAPTER_PAGE = 760
HEAD = re.compile(r'^\s*(\d{1,2}(?:\.\d{1,2}){1,3})\s*[:.]?\s+([A-Z][A-Z0-9 ,\'’()/&\-–:+<>≥≤]{2,90}?)\s*$')
NUM = re.compile(r'^\s*(\d{1,2}(?:\.\d{1,2}){1,3})\s*$')
# page header "4.7" followed by a sub-heading is not a section heading
JUNK = re.compile(r"^(DIAGNOSIS|REFERRAL|CAUTION|MEDICINE TREATMENT|GENERAL MEASURES|DESCRIPTION|INVESTIGATIONS|EMERGENCY TREATMENT|STEPWISE|STEP |MONITORING|PREVENTION$|CONTINUATION|NOTE|LOE|ACKNOWLEDGEMENTS|URGENT|NON-URGENT|ADULTS$|CHILDREN$|AND$|OR$)")


def sections(doc, name, first, last, only=None):
    out, seen = [], set()
    for i in range(first, last):
        # newer chapter files carry committee reports after the guideline pages
        if only and 'PHC Chp' not in doc[i].get_text():
            continue
        lines = [x.strip() for x in doc[i].get_text().split('\n') if x.strip()]
        for j, line in enumerate(lines):
            m = HEAD.match(line)
            if not m and NUM.match(line) and j + 1 < len(lines):
                m = HEAD.match(f'{line} {lines[j + 1]}')
            if not m or m[1] in seen:
                continue
            ch = int(m[1].split('.')[0])
            if (only and ch != only) or (not only and ch in NEWER) or not 1 <= ch <= 23 or JUNK.match(m[2]):
                continue
            if not re.search(r'[A-Z]{3}', m[2]):
                continue
            seen.add(m[1])
            out.append({'n': m[1], 'title': ' '.join(m[2].split()), 'file': name, 'pdfPage': i + 1,
                        'page': f'{ch}.{i + 1}' if only else None})
    return out


main = pymupdf.open('guidelines/phc/phc.pdf')
index = sections(main, 'phc.pdf', 44, LAST_CHAPTER_PAGE)
# printed page numbers: the "chapter.page" footer of each page
for s in index:
    ch = s['n'].split('.')[0]
    lines = [x.strip() for x in main[s['pdfPage'] - 1].get_text().split('\n')]
    hit = [x for x in lines if re.fullmatch(ch + r'\.\d{1,3}', x)]
    tail = [m[1] for x in lines if (m := re.search(r'\b(' + ch + r'\.\d{1,3})$', x)) and 'updated' in x.lower()]
    # some PyMuPDF versions put the page number on the line after the "Last updated" footer
    full = [x for x in lines if x]
    after = [full[i + 1] for i, x in enumerate(full[:-1]) if 'updated' in x.lower() and re.fullmatch(ch + r'\.\d{1,3}', full[i + 1])]
    # a bare "8.2" can be the section number itself, not the page number
    footer = [x for x in hit if not (s['n'] + '.').startswith(x + '.')]
    # nor the heading of the next section on the same page
    heads = {x['n'] for x in index if x['pdfPage'] == s['pdfPage']}
    footer = [x for x in footer if x not in heads] or footer
    s['page'] = (tail or after or footer or hit or [None])[-1]
for ch, name in NEWER.items():
    d = pymupdf.open(f'guidelines/phc/{name}')
    index += sections(d, name, 0, len(d), only=ch)

index.sort(key=lambda s: [int(x) for x in s['n'].split('.')])
# 7.3 Contraception, barrier methods sits on pdf page 242; the heading found first (pdf 229) is the unnumbered introduction table
for s in index:
    if s['n'] == '7.3':
        s.update({'title': 'CONTRACEPTION, BARRIER METHODS', 'pdfPage': 242, 'page': '7.16'})
json.dump(index, open('guidelines/phc/index.json', 'w', encoding='utf-8'), indent=1)
by = {}
for s in index:
    by.setdefault(int(s['n'].split('.')[0]), []).append(s)
for ch, v in sorted(by.items()):
    print(ch, len(v), v[0]['file'], v[0]['pdfPage'], v[-1]['pdfPage'], 'nopage', sum(1 for s in v if not s['page']))
