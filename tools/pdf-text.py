"""Write a PDF's text page by page, separated by form feeds, in the layout that fetch-guidelines.mjs reads.
Used when pdftotext is not installed. Tested to give the same guidelines/index.json as pdftotext -layout on the 21 December 2026 book.
Run: python -P tools/pdf-text.py guidelines/ahl.pdf guidelines/ahl.txt"""
import sys
try:
    import pymupdf
except ImportError:  # older PyMuPDF installs only provide the fitz name
    import fitz as pymupdf

doc = pymupdf.open(sys.argv[1])
pages = []
for page in doc:
    # group spans into lines by baseline, left to right, like pdftotext -layout (minus column spacing)
    d = page.get_text('dict')
    rows = []
    for b in d['blocks']:
        for l in b.get('lines', []):
            for sp in l['spans']:
                t = ' '.join(sp['text'].split(' ')).replace('  ', ' ')
                while '  ' in t: t = t.replace('  ', ' ')
                if not t.strip(): continue
                y = round(sp['bbox'][3], 0); x = sp['bbox'][0]
                rows.append((y, x, sp['bbox'][2], t))
    rows.sort()
    lines = []; cur = None
    for y, x, x1, t in rows:
        if cur and abs(y - cur[0]) <= 2:
            cur[1].append((x, x1, t))
        else:
            cur = [y, [(x, x1, t)]]; lines.append(cur)
    out = []
    for y, parts in lines:
        parts.sort(); s = ''; end = None
        for x, x1, t in parts:
            col = int(x / 5.0)
            if end is None: s = ' ' * col + t
            else:
                g = x - end
                gap = 0 if g <= 1 else 1 if g < 8 else max(2, col - len(s))
                s += ' ' * gap + t
            end = x1
        out.append(s.rstrip())
    ind = min((len(l) - len(l.lstrip()) for l in out if l.strip()), default=0)
    pages.append('\n'.join(l[ind:] for l in out) + '\n')
open(sys.argv[2], 'w', encoding='utf-8').write('\f'.join(pages) + '\f')
