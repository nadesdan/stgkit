"""Builds the Primary care or Paediatric hospital guide from data/<guide>-src/*.txt.

Writes data/<guide>.js (topics, excerpts), excerpts/<guide>/*.pdf and guidelines/<guide>/number-check.txt.
Run: python -P tools/build-phc.py          (primary care)
     python -P tools/build-phc.py paeds    (paediatric hospital)

Source format, one topic after another:
  = id | Title | Specialty | main section | em (optional)
  ~ other names; separated | symptoms; separated
  > one-line summary
  x adult-topic-id adult-topic-id          (same condition in the adult guide)
  A step      assessment      M step   management
  E step      referral        F step   follow-up
A "!" after the letter marks an urgent step; "@3.2" cites a section other than the main one.
Every step is cited. Numbers in a step are checked against the cited pages.
"""
import glob
import json
import os
import re
import sys

import pymupdf

BASE = 'https://www.health.gov.za/wp-content/uploads/'
CONSOLIDATED = BASE + '2026/09/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2024-Edition-Updated-3-September-2026.pdf'
NEWER = {
    13: ('13 October 2026', BASE + '2026/10/Primary-Healthcare-Chapter-13-Immunisation-with-supporting-NEMLC-Report-13-October-2026.pdf'),
    17: ('Version 1.3, 10 December 2026', BASE + '2026/12/Primary-Healthcare-Chapter-17-Respiratory-Conditions-with-supporting-NEMLC-Report-and-Reviews-2025-9-Review-Version-1.3-10-December-2026.pdf'),
    23: ('Version 1.2, 10 December 2026', BASE + '2026/12/Primary-Healthcare-Chapter-23-Tuberculosis-with-supporting-NEMLC-Report-and-Reviews-2025-9-Review-Version-1.2-10-December-2026.pdf'),
}
CHAPTERS = ['', 'Dental and oral conditions', 'Gastro-intestinal conditions', 'Nutrition and anaemia', 'Cardiovascular conditions',
            'Skin conditions', 'Obstetrics and gynaecology', 'Family planning', 'Kidney and urological disorders', 'Endocrine conditions',
            'Infections and related conditions', 'HIV and AIDS', 'Sexually transmitted infections', 'Immunisation',
            'Musculoskeletal conditions', 'Central nervous system conditions', 'Mental health conditions', 'Respiratory conditions',
            'Eye conditions', 'Ear, nose and throat conditions', 'Pain', 'Emergencies and injuries', 'Medicines used in palliative care',
            'Tuberculosis']
SECTIONS = {'A': 'assessment', 'M': 'management', 'E': 'escalation', 'F': 'followup'}
MAX_PAGES = 12
GUIDE = sys.argv[1] if len(sys.argv) > 1 else 'phc'
EXPORT, UPDATED = 'PHC', 'Updated 3 September 2026'

if GUIDE == 'paeds':
    EXPORT, UPDATED = 'PAEDS', 'Updated July 2026'
    MAX_PAGES = 24  # some paediatric sections run well past 12 pages
    CONSOLIDATED = BASE + '2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf'
    NEWER = {
        1: ('29 October 2026', BASE + '2026/11/Paediatric-Hospital-Chapter-1-Emergencies-and-Trauma-with-supporting-NEMLC-Report-2025-9-Review-29-October-2026.pdf'),
        8: ('July 2026', BASE + '2026/08/Paediatric-Hospital-Chapter-8-Infectious-Diseases-with-supporting-NEMLC-Report-2025-9-Review-July-2026.pdf'),
        10: ('Version 1.2, December 2026', BASE + '2026/12/Paediatric-Hospital-Chapter-10-Tuberculosis-with-supporting-NEMLC-Report-and-Reviews-2025-9-Review-Version-1.2-December-2026.pdf'),
        14: ('July 2026, updated', BASE + '2026/09/Paediatric-Hospital-Chapter-14-Child-and-Adolescent-Psychiatry-with-supporting-NEMLC-report-2025-9-Review-July-2026_Updated.pdf'),
        15: ('Version 1.2, 10 December 2026', BASE + '2026/12/Paediatric-Hospital-Chapter-15-Respiratory-System-with-supporting-NEMLC-Report-and-Reviews-2025-9-Review-Version-1.2-10-December-2026-1.pdf'),
    }
    CHAPTERS = ['', 'Emergencies and trauma', 'Alimentary tract', 'Blood and blood-forming organs', 'Cardiovascular system', 'Dermatology',
                'Nephrology and urology', 'Endocrine system', 'Infectious diseases', 'HIV and AIDS', 'Tuberculosis', 'Surgical prophylaxis',
                'Rheumatology', 'Central nervous system', 'Child and adolescent psychiatry', 'Respiratory system', 'Eye conditions',
                'Ear, nose and throat', 'Poisoning', 'Neonatal conditions', 'Pain control', 'Palliative care', 'Anaesthetics',
                'Paediatric intensive care', 'Adolescence', 'Drug allergies', 'Annexures']

index = json.load(open(f'guidelines/{GUIDE}/index.json', encoding='utf-8'))
by_n = {s['n']: s for s in index}
docs = {}


def doc(name):
    if name not in docs:
        docs[name] = pymupdf.open(f'guidelines/{GUIDE}/{name}')
    return docs[name]


def span(n):
    """Pages of a section: to the next section that is not its child."""
    s = by_n[n]
    if 'pages' in s:
        return s['file'], s['pages']
    same = [x for x in index if x['file'] == s['file'] and 'pages' not in x]
    later = [x for x in same[same.index(s) + 1:] if not x['n'].startswith(n + '.') and x['pdfPage'] >= s['pdfPage']]
    end = later[0]['pdfPage'] if later else s['pdfPage'] + 3  # last section of a file
    if GUIDE != 'phc' and later and int(later[0]['n'].split('.')[0]) - int(n.split('.')[0]) not in (0, 1):
        child = [x['pdfPage'] for x in same if x['n'].startswith(n + '.')]  # but never stop before the first subsection
        end = min(end, max([s['pdfPage'] + 3] + child[:1]))  # the next chapter in this file may not be the next one on paper
    end = max(s['pdfPage'], min(end, s['pdfPage'] + MAX_PAGES - 1, len(doc(s['file']))))
    return s['file'], list(range(s['pdfPage'], end + 1))


def source(n):
    s = by_n[n]
    ch = int(n.split('.')[0])
    version, url = NEWER.get(ch, (UPDATED, CONSOLIDATED))
    page = s['page'] or f'{ch}.?'
    if 'url' in s:  # annexure: its own file and version, not a chapter
        return {'chapterNo': ch, 'chapter': CHAPTERS[ch], 'chapterPdf': s['url'], 'chapterVersion': s['version'], 'errata': [],
                'section': s['label'], 'page': page, 'pdfPage': s['pdfPage'], 'chapterUpdated': s['version'], 'newer': None,
                'update': None, 'verified': True}
    return {'chapterNo': ch, 'chapter': CHAPTERS[ch], 'chapterPdf': url, 'chapterVersion': version, 'errata': [],
            'section': f"{n} {s['title'][0]}{s['title'][1:].lower()}", 'page': page, 'pdfPage': s['pdfPage'],
            'chapterUpdated': version, 'newer': url if ch in NEWER else None, 'update': None, 'verified': True}


def numbers(text):
    text = re.sub(r'(?<=\d)[   ](?=000\b)', '', text)  # 600 000 -> 600000
    text = re.sub(r'(?<=\d),(?=\d{3}\b)', '', text)
    text = re.sub(r'(?<=\d),(?=\d)', '.', text)
    return {n.rstrip('0').rstrip('.') if '.' in n else n for n in re.findall(r'\d+(?:\.\d+)?', text)}


def parse():
    topics = []
    for path in sorted(glob.glob(f'data/{GUIDE}-src/*.txt')):
        t = None
        for no, line in enumerate(open(path, encoding='utf-8'), 1):
            line = line.rstrip()
            if not line:
                continue
            if line.startswith('= '):
                parts = [x.strip() for x in line[2:].split('|')]
                t = {'id': parts[0], 'title': parts[1], 'specialty': parts[2], 'main': parts[3], 'em': 'em' in parts[4:],
                     'names': [], 'symptoms': [], 'summary': '', 'links': [], 'steps': [], 'at': f'{path}:{no}'}
                topics.append(t)
            elif line.startswith('~ '):
                a, _, b = line[2:].partition('|')
                t['names'] = [x.strip() for x in a.split(';') if x.strip()]
                t['symptoms'] = [x.strip() for x in b.split(';') if x.strip()]
            elif line.startswith('> '):
                t['summary'] = line[2:]
            elif line.startswith('x '):
                t['links'] = line[2:].split()
            else:
                m = re.match(r'([AMEF])(!?)(?:@([\d.]+))? (.+)', line)
                if not m:
                    raise SystemExit(f'{path}:{no}: cannot read: {line}')
                t['steps'].append((SECTIONS[m[1]], bool(m[2]), m[3] or t['main'], m[4]))
    return topics


topics, out, excerpts, misses = parse(), [], {}, []
ids = [t['id'] for t in topics]
assert len(ids) == len(set(ids)), 'duplicate topic id'
os.makedirs(f'excerpts/{GUIDE}', exist_ok=True)
for t in topics:
    cited = [t['main']] + [n for _, _, n, _ in t['steps']]
    for n in cited:
        if n not in by_n:
            raise SystemExit(f"{t['at']}: section {n} is not in the index")
    keys = {t['main']: 'main'}
    for n in cited:
        keys.setdefault(n, 's' + n.replace('.', '_'))
    cut = {}
    for n in keys:
        name, pages = span(n)
        for p in pages:
            cut[(name, p)] = None
    cut = sorted(cut)[:30]
    pdf = pymupdf.open()
    for name, p in cut:
        pdf.insert_pdf(doc(name), from_page=p - 1, to_page=p - 1)
    path = f"excerpts/{GUIDE}/{t['id']}.pdf"
    pdf.save(path, garbage=4, deflate=True)
    excerpts[t['id']] = {'file': path, 'pages': [p for _, p in cut], 'bytes': os.path.getsize(path)}
    sections = {v: [] for v in SECTIONS.values()}
    for sec, urgent, n, text in t['steps']:
        step = {'t': text}
        if urgent:
            step['urgent'] = True
        if keys[n] != 'main':
            step['src'] = keys[n]
        sections[sec].append(step)
        name, pages = span(n)
        have = numbers(' '.join(doc(name)[p - 1].get_text() for p in pages))
        # a chart page is a picture: its numbers were read by eye and cannot be checked here
        lost = [] if by_n[n].get('image') else sorted(numbers(text) - have)
        if lost:
            misses.append(f"{t['id']} [{n}] {', '.join(lost)} | {text}")
    out.append({'id': t['id'], 'guide': GUIDE, 'title': t['title'], 'specialty': t['specialty'], 'emergency': t['em'],
                'abbreviations': [], 'aliases': t['names'], 'symptoms': t['symptoms'], 'keywords': [], 'summary': t['summary'],
                'chapter': CHAPTERS[int(t['main'].split('.')[0])], 'links': t['links'],
                'sources': {k: source(n) for n, k in keys.items()}, 'sections': sections})

with open(f'data/{GUIDE}.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write(f'// GENERATED by tools/build-phc.py from data/{GUIDE}-src/. Do not edit.\n')
    f.write(f'export const {EXPORT}_TOPICS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
    f.write(f'export const {EXPORT}_EXCERPTS = ' + json.dumps(excerpts, separators=(',', ':')) + ';\n')
open(f'guidelines/{GUIDE}/number-check.txt', 'w', encoding='utf-8').write('\n'.join(misses) + '\n')
print(len(out), 'topics,', sum(len(s) for t in out for s in t['sections'].values()), 'steps,',
      sum(v['bytes'] for v in excerpts.values()) // 1024, 'KB excerpts,', len(misses), 'steps with a number not found on cited pages')
print('\n'.join(misses[:25]))
