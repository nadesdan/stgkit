# STGkit (draft)

South African clinical guidelines and bedside tools. Plan: `STGKIT_ROADMAP.md`. Clinical issues: `CLINICAL_REVIEW.md`.

Mobile-first clinical reference built from the South African National Department of Health Standard Treatment Guidelines (STG) and Essential Medicines List (EML). Every line cites a guideline page or a spreadsheet row. No dependencies, no build step.

**Not for patient care.** Draft, not reviewed by a clinician. Always check the original guideline.

## What is in it
- Three guides: Primary care (216 topics), Adult hospital (226), Paediatric hospital (254). Each topic has a summary, a guided flow where the STG supports one, and the original guideline pages.
- Calculators and reference tables. Adult hospital tables are not shown in the paediatric guide, and child dosing tables are never shown in the adult guide.
- Medicines: every medicine in the consolidated EML spreadsheet (V3.0, 30 September 2026), with each listed use, dose, route and prescriber level. See below.
- `apc/` is an older separate Adult Primary Care demo app, kept for reference.

```
npm start              # http://localhost:5173/  (PORT=... to change)
npm test               # data, flow, search, calculator and EML tests
npm run check:links    # integrity + handover round-trip (add :strict / :online)
npm run build:sw       # regenerate sw.js after any file change
npm run release        # on the release computer: pull, rebuild, test, then ask before deploying
```

## Medicines section
Source: the EML spreadsheet on https://www.health.gov.za/nhi-edp-stgs-eml/. The Department says it is a guide to which medicines are approved in the public sector, not guidance on how to use them, so the app says the same and links each use to its STG topic where the section number matches. Every row carries its spreadsheet row number.

Rebuild after a new spreadsheet version:
```
python -P tools/build-eml.py <path to the downloaded .xlsx>   # needs openpyxl
npm run build:sw
```

## Always use the latest guidelines
Run `node tools/fetch-guidelines.mjs` to download the newest consolidated PDFs and errata from the NDoH page into `guidelines/` (git-ignored). Then `node tools/build-citations.mjs` to refresh locations and `node tools/section.mjs <section> <pages>` to read a section. After a new edition, run `python -P tools/check-citations.py` (every cited page must carry its section heading), re-reconcile the changed text, record it in `GUIDELINE_CHANGES.md` and update `CONTENT_CHECK`.

Run `npm run check:updates` to see whether NDoH has published anything since the last check: new books, chapters, annexures, errata or medicines lists, and files replaced under the same address. It lists the topics that cite each one. It never changes content. A chapter that replaces text the app uses also needs an entry in `SOURCE_UPDATES` (`data/reviews.js`), so those topics ask for review again. When everything on the report has been dealt with, record the page with `npm run check:updates -- --accept`.

## Content review workflow
1. Reviewer reads each topic against the PDF section named in Original guideline and corrects wording and doses.
2. Reviewer records name and date in a review log (add `review:{by,date}` to the topic). See `REVIEW-CHECKLIST.md`.
3. Run `npm run check:links:strict` and `npm test`; both must pass before release.

## Versions
`npm run build:sw` names the version after a hash of the app's files, writes it to `js/version.js` (cached with the app) and writes `version.json` (git-ignored, never cached) with the version, build time and commit. Settings and About show the version on the device and ask the site's `version.json` whether a newer one is out, with a button to load it. So run `npm run build:sw` last before `vercel --prod`, as the release steps already do.

## Layout
`js/` pure engines (flow, search, calculators, handover) · `data/` topics, flows, doses, figures, sources, EML · `apc/` separate demo app · `test/` · `tools/` build scripts · `excerpts/` whole-page guideline excerpts

## License
Code: MIT, see `LICENSE`.

Guideline content (`data/`, `excerpts/`) is derived from the NDoH STG/EML and remains under the NDoH's terms, not the MIT license. It is reused under the permission in the guideline copyright page (free, not for profit, citation kept). Get the original documents from https://www.health.gov.za/nhi-edp-stgs-eml/. Downloaded guideline PDFs and the spreadsheet are not in this repository.
