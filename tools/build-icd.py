"""Builds data/icd.js: the ICD-10 codes the NDoH books print under each numbered heading.

  pip install pymupdf
  python tools/build-icd.py adult=adult.pdf phc=phc.pdf paeds=july-2026.pdf paeds=chapter-1.pdf ...

Give paediatric chapter files after the consolidated book: a newer file replaces the chapters it holds.
Codes are only read, never added. A code that cannot be read as printed is listed and left out.
"""
import json, re, sys
from collections import Counter
import pymupdf

HEAD = re.compile(r'^(\d{1,2}(?:\.\d{1,2}){1,5})\.?\s*(.*)$')
CODE = re.compile(r'[A-Z]\d\d(?:\.\d)?')
LINE = re.compile(r'^[\s(]*[A-Z]\d\d[A-Z\d./, +()&;\u2013*-]*$')

def tidy(line):
    line = re.sub(r'External Cause Codes?.*$', '', line).replace('\u2020', ' ').replace(' and ', ' + ')
    return re.sub(r'\bi(?=\d\d\.)', 'I', line)

KEEP = {'HIV', 'TB', 'AIDS', 'ICU', 'STEMI', 'NSTEMI', 'UA', 'VTE', 'DKA', 'HHS', 'ART', 'COPD', 'COVID-19', 'II', 'III', 'IV', 'QRS', 'BPH', 'DIC', 'ITP', 'TTP', 'HUS', 'PCOS', 'PTSD', 'OCD', 'ADHD', 'GORD', 'CMV', 'PEP', 'BCG', 'NMDA', 'IUCD', 'IUD', 'MIS-C'}
def sentence(title):
    t = re.sub(r"[A-Z][A-Z0-9'-]*", lambda m: m[0] if m[0] in KEEP else m[0].lower(), title)
    return re.sub(r'\s+', ' ', t[:1].upper() + t[1:])

def expand(text, bad, where):
    """'I21.0-I21.3/I22.8-9' -> I21.0 I21.1 I21.2 I21.3 I22.8 I22.9"""
    out = []
    text = re.sub(r'\s*[-\u2013]\s*', '-', text)
    for part in re.split(r'[/,;+()&*\s]+', text):
        if not part: continue
        ends = part.strip('.').rstrip('-').split('-')
        # A fifth character names the site or detail; the topic search stops at the fourth.
        if re.fullmatch(r'[A-Z]\d\d\.\d{2,3}', ends[0]):
            last = ends[1] if len(ends) == 2 and re.fullmatch(r'\d\d', ends[1]) else None
            if len(ends) == 2 and not last: bad.append((where, part)); continue
            ends = [ends[0][:5]] + ([last[0]] if last else [])
        a = ends[0]
        if not CODE.fullmatch(a) or len(ends) > 2: bad.append((where, part)); continue
        if len(ends) == 1: out.append(a); continue
        b = ends[1]
        if re.fullmatch(r'\d\d\.\d', b): b = a[0] + b
        if '.' not in a and '.' in b and b.startswith(a): a += '.0'
        if re.fullmatch(r'\d', b) and re.search(r'\.\d$', a): b = a[:-1] + b
        elif re.fullmatch(r'\d\d', b) and '.' not in a: b = a[0] + b
        if not CODE.fullmatch(b) or ('.' in a) != ('.' in b) or a[0] != b[0]: bad.append((where, part)); continue
        if '.' in a:
            lo, hi = int(a[1:3]) * 10 + int(a[4:]), int(b[1:3]) * 10 + int(b[4:])
            seq = [f'{a[0]}{n // 10:02d}.{n % 10}' for n in range(lo, hi + 1)] if len(a) == len(b) == 5 else None
        else: seq = [f'{a[0]}{n:02d}' for n in range(int(a[1:]), int(b[1:]) + 1)]
        if not seq or len(seq) > 100: bad.append((where, part)); continue
        out += seq
    return out

def read(path, bad, guide):
    found, unplaced = {}, []
    for page in pymupdf.open(path):
        lines = [tidy(l.strip()) for l in page.get_text().split('\n') if l.strip()]
        for i, line in enumerate(lines):
            if not LINE.match(line): continue
            if i and LINE.match(lines[i - 1]) and lines[i - 1].endswith('-'): continue  # joined to the line above
            if line.endswith('-') and i + 1 < len(lines) and LINE.match(lines[i + 1]): line += lines[i + 1]
            where = f'{guide} p{page.number + 1}'
            # The heading is the nearest numbered line above, with only its own wrapped title or more codes between.
            section = None; title = ''
            for j in range(i - 1, max(-1, i - 7), -1):
                m = HEAD.match(lines[j])
                # A bare number is a heading only with its title on the next line; otherwise it is a page number.
                title = m and (m[2] or (lines[j + 1] if j + 1 < i and not HEAD.match(lines[j + 1]) else ''))
                if title and title.upper() == title and re.search('[A-Z]{3}', title) and m[1][0] != '0':
                    section = m[1]
                    title = ' '.join([m[2]] + [l for l in lines[j + 1:i] if not LINE.match(l) and l.upper() == l]).strip()
                    break
                if not (LINE.match(lines[j]) or lines[j].upper() == lines[j] or len(lines[j]) < 60 and not lines[j].endswith('.')): break
            if not section: unplaced.append((where, line)); continue
            codes = found.setdefault(section, (sentence(title), []))[1]
            codes += [c for c in expand(line, bad, f'{where} {section}') if c not in codes]
    return {k: v for k, v in found.items() if v[1]}, unplaced

books, bad, unplaced = {}, [], []
for arg in sys.argv[1:]:
    guide, path = arg.split('=', 1)
    got, lost = read(path, bad, guide)
    count = Counter(k.split('.')[0] for k in got)
    if guide in books and count:  # a single-chapter file: numbers from its evidence report are not sections
        got = {k: v for k, v in got.items() if k.split('.')[0] == count.most_common(1)[0][0]}
    chapters = {k.split('.')[0] for k in got}
    print(guide, 'chapters', sorted(chapters, key=int))
    old = {k: v for k, v in books.get(guide, {}).items() if k.split('.')[0] not in chapters}
    books[guide] = {**old, **got}
    unplaced += lost
key = lambda n: [int(x) for x in n.split('.')]
with open('data/icd.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write('// GENERATED by tools/build-icd.py from the NDoH books. Each numbered heading: its title and the ICD-10 codes printed under it.\nexport const ICD = {\n')
    for g, secs in books.items():
        f.write(f' {g}: {{\n' + ''.join(f"  '{n}': [{json.dumps(secs[n][0], ensure_ascii=False)}, '{' '.join(secs[n][1])}'],\n" for n in sorted(secs, key=key)) + ' },\n')
    f.write('};\n')
print({g: len(s) for g, s in books.items()})
print('NOT READ', len(bad), *bad, sep='\n  ')
print('NO HEADING FOUND', len(unplaced), *unplaced, sep='\n  ')
