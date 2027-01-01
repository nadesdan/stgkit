// The guideline PDFs and their page excerpts are not stored in the repository (see .gitignore), so the checks
// that open them can only run where they have been built, as on the release computer. GitHub's checks set
// STGKIT_NO_PDFS=1 to leave out just those checks; everywhere else they run as usual.
export const pdfSkip = { skip: process.env.STGKIT_NO_PDFS === '1' && 'the guideline PDFs are not stored in the repository' };
