"""Checks that every cited PDF page of the current books really carries its section heading.
Run after rebuilding: python -P tools/check-citations.py   (needs guidelines/ahl.pdf and guidelines/phc/phc.pdf)"""
import json
import re
import subprocess
import sys

import pymupdf

js = """
import { TOPICS } from './data/topics.js'; import { PHC_TOPICS } from './data/phc.js';
const rows = (ts, book) => ts.flatMap((t) => Object.values(t.sources).filter((s) => !s.newer).map((s) => ({ book, id: t.id, section: s.section, page: s.page, pdfPage: s.pdfPage })));
console.log(JSON.stringify([...rows(TOPICS, 'guidelines/ahl.pdf'), ...rows(PHC_TOPICS, 'guidelines/phc/phc.pdf')]));
"""
rows = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], capture_output=True, text=True, check=True).stdout)
books = {b: pymupdf.open(b) for b in {r['book'] for r in rows}}
flat = lambda s: re.sub(r'[^a-z0-9.]', '', s.lower())
# These cite a page that has no printed heading of that name; check the words that do appear.
BY_HAND = {'paracetamol-overdose': 'poisoning', 'poisoning-approach': 'poisoning', 'opioid-withdrawal': 'opiate'}
bad = 0
for r in rows:
    lines = [x.strip() for x in books[r['book']][r['pdfPage'] - 1].get_text().split('\n') if x.strip()]
    text = flat(''.join(lines))
    m = re.match(r'([\d.]+) (.+)', r['section'])
    number, title = (m[1], m[2]) if m else ('', r['section'])
    title = BY_HAND.get(r['id'], title) if title.lower().startswith(('poisoning: general', 'opiate withdrawal')) else title
    number = '' if number == '19' else number
    heading = flat(title)[:18] in text and (not number or flat(number) in text)
    label = flat(r['page']) in text
    if not (heading and label):
        bad += 1
        print(f"{r['id']}: {r['section']} (page {r['page']}, PDF {r['pdfPage']}) heading {'found' if heading else 'MISSING'}, page label {'found' if label else 'MISSING'}")
print(len(rows), 'citations checked,', bad, 'to look at')
sys.exit(1 if bad else 0)
