# Clinician review packs

`emergency-adult.html` lists every step of the 29 adult emergency topics, as the app shows them, with a tick box and a correction line beside each step and a sign-off box per topic. Open it in a browser and print it, or save it as a PDF. Nothing sends it anywhere.

Rebuild it after topics change: `node tools/review-pack.mjs`.

When a reviewer returns a signed topic: make their changes, show them, then add the topic to `SIGNOFFS` in `data/reviews.js` with their full name, the date and the guide's edition. Only a named person who has said which topics they reviewed may be recorded. The app then shows "Clinician reviewed" on that topic.

Guided flows are not in this pack; they need a pack of their own.
