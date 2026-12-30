# Guideline changes

What changed when the app moved to a newer NDoH book, and what was done about it. The replaced books stay listed in `PREVIOUS_EDITIONS` in `data/sources.js`.

## 30 December 2026: books of 21 December 2026

| Guide | Before | Now |
|---|---|---|
| Adult hospital | 3 September 2026, with separate chapters 5, 16 and 27 | 21 December 2026, one book |
| Primary care | 3 September 2026, with separate chapters 13, 17 and 23 | 21 December 2026, one book |
| Paediatric hospital | July 2026, with chapters 1, 8, 10, 14 and 15 | No newer book. Unchanged |

The old and new books were compared by extracted text, chapter by chapter. Text inside figures was not compared, and long passages that moved were judged by eye. This was an AI-assisted comparison, not a clinician review.

| Change in the book | In the app |
|---|---|
| Adult appendix VI: spacer advice rewritten by age group | "Inhalers, spacers and nebulisers" rewritten. The book gives two ages for the face mask (page AVI.1: 1 to 5 years; page AVI.2: under 3). The topic shows both |
| Adult 27.1.1: drug-sensitive TB | Doses unchanged. Added from the text: dolutegravir twice daily with rifampicin, doses at eGFR below 30, liver injury, vision change |
| Adult 27.9: TB meningitis | Added: start treatment without waiting for proof |
| Adult 27.10: drug-resistant TB | Added QTcF limits (450, 470, 500 ms) and liver limits. Removed two lines no longer in the book: "never treat without molecular or culture confirmation", and specialist advice after exposure |
| Adult chapter 5: anti-D 50 mcg after midtrimester loss or termination | Already 50 mcg |
| Primary care chapter 13: BCG exception for HIV removed | Already followed |
| Medicine names: phenobarbital, beclometasone, indometacin, hydroxycarbamide | New names used. The book still mixes old and new. The old name is kept in brackets for indometacin and hydroxycarbamide |
| Page numbers | Every adult and primary care page number rebuilt. `tools/check-citations.py` found each section heading on its cited page |

Not in the app: adult 27.7 tuberculous pericarditis has no summary. It can be read under All sections.
