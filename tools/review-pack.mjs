// Builds the clinician review pack for the adult emergency topics: node tools/review-pack.mjs
// Writes docs/review/emergency-adult.html, a printable page with every step of every topic, a tick box and a
// line for a correction beside each, and a sign-off box per topic. It goes to no one by itself.
import { writeFileSync, mkdirSync } from 'node:fs';
import { TOPICS, SECTION_LABELS, orderedSteps } from '../data/topics.js';
import { isEmergency } from '../data/emergency-ids.js';
import { GUIDES } from '../data/guides.js';
import { REVIEWS } from '../data/reviews.js';
import { markOf } from '../data/step-marks.js';
import { flowForTopic } from '../data/flows.js';

const SITE = 'https://stgkit.vercel.app/';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const edition = GUIDES.adult.edition;
const topics = TOPICS.filter(isEmergency).sort((a, b) => a.title.localeCompare(b.title));

const sourceLine = (t) => Object.values(t.sources).map((s) => `${esc(s.section)}, page ${esc(s.page || 'n/a')}${s.chapterVersion ? ` (chapter file ${esc(s.chapterVersion)})` : ''}`).join('<br>');

const topicHtml = (t, n) => {
  let i = 0;
  const flow = flowForTopic(t.id);
  const open = REVIEWS[t.id]?.open;
  return `<section class="topic" id="${esc(t.id)}">
<h2>${n}. ${esc(t.title)}</h2>
<p class="meta">Source: ${sourceLine(t)}<br>In the app: <a href="${SITE}#/topic/${esc(t.id)}">${SITE}#/topic/${esc(t.id)}</a> (the Guideline tab shows the printed pages)${flow ? '<br>This topic also has a guided flow in the app, not included here.' : ''}</p>
${open ? `<p class="open"><b>Open points already noted:</b> ${esc(open)}</p>` : ''}
<p class="summary"><b>Summary line:</b> ${esc(t.summary)}</p>
<table><thead><tr><th>#</th><th>Step as shown in the app</th><th>Correct</th><th>Change to</th></tr></thead><tbody>
${Object.entries(t.sections).map(([k, steps]) => `<tr class="sec"><td colspan="4">${esc(SECTION_LABELS[k] || k)}</td></tr>${orderedSteps(steps).map((s) => `<tr${markOf(t.id, s) ? ` class="${markOf(t.id, s)}"` : ''}><td>${++i}</td><td>${s.urgent ? '<span class="tag">Urgent</span> ' : ''}${markOf(t.id, s) === 'unclear' ? '<span class="tag amber">STG unclear</span> ' : ''}${esc(s.t)}</td><td class="box">☐</td><td class="line"></td></tr>`).join('')}`).join('')}
</tbody></table>
<div class="sign"><div>Anything missing from this topic:<span class="line wide"></span></div>
<div>Reviewed by (full name):<span class="line"></span> Date:<span class="line short"></span></div>
<div>☐ I have checked every step above against the printed guideline and the topic can be marked clinician reviewed, with the changes written above.</div></div>
</section>`;
};

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>STGkit review pack: adult emergency topics</title>
<style>
body{font:14px/1.45 system-ui,sans-serif;color:#14212b;max-width:60rem;margin:1.5rem auto;padding:0 1rem}
h1{font-size:1.5rem;margin-bottom:.2rem}h2{font-size:1.15rem;margin:0 0 .3rem}
.meta,.summary,.open{margin:.3rem 0}.meta{color:#5a6b77;font-size:.85rem}.open{background:#fff4dc;border-left:4px solid #8a5a00;padding:.3rem .6rem}
table{width:100%;border-collapse:collapse;margin:.5rem 0}th,td{border:1px solid #c8d2d8;padding:.3rem .4rem;vertical-align:top;text-align:left}
th{background:#eef3f5;font-size:.85rem}td:first-child{width:2rem;color:#5a6b77}.box{width:3.5rem;text-align:center;font-size:1.2rem}.line{width:30%}
tr.sec td{background:#f6f8f9;font-weight:700;font-size:.85rem}tr.warning td{background:#fdecea}tr.unclear td{background:#fff4dc}
.tag{font-size:.72rem;font-weight:700;border:1px solid #b3261e;color:#b3261e;border-radius:4px;padding:0 .25rem}.tag.amber{border-color:#8a5a00;color:#8a5a00}
.sign{border:1px solid #c8d2d8;padding:.5rem .7rem;margin-top:.4rem}.sign div{margin:.5rem 0}
.sign .line{display:inline-block;border-bottom:1px solid #14212b;width:16rem;margin-left:.4rem}.sign .line.short{width:8rem}.sign .line.wide{display:block;width:100%;height:2.4rem}
.topic{margin:2rem 0;page-break-before:always}.topic:first-of-type{page-break-before:auto}
.intro{border:1px solid #c8d2d8;padding:.6rem 1rem;background:#f6f8f9}
@media print{body{margin:0;max-width:none}a{color:inherit;text-decoration:none}}
</style></head><body>
<h1>STGkit review pack: adult emergency topics</h1>
<p>${topics.length} topics from ${esc(edition.title)}, ${esc(edition.edition)}. Made ${new Date().toISOString().slice(0, 10)} from the app's own data.</p>
<div class="intro">
<p><b>What this is.</b> STGkit summarises the South African Standard Treatment Guidelines. The summaries were written with AI assistance and no clinician has checked them yet. This pack lists every step the app shows for each adult emergency topic, exactly as the app shows it.</p>
<p><b>What to do.</b> For each step, open the topic's printed guideline page (link under each title, Guideline tab) and tick Correct, or write the change. Note anything the topic leaves out that a doctor would need. When a topic is done, write your full name and the date and tick the box. Steps marked "STG unclear" are places where the printed guideline itself is unclear or contradicts itself: please say which reading to follow.</p>
<p><b>What happens next.</b> Only topics signed by a named reviewer are marked "Clinician reviewed" in the app, with the reviewer's name and the guideline edition. Changes are made first and shown to the reviewer.</p>
</div>
<h2 style="margin-top:1.2rem">Contents</h2>
<ol>${topics.map((t) => `<li><a href="#${esc(t.id)}">${esc(t.title)}</a></li>`).join('')}</ol>
${topics.map((t, n) => topicHtml(t, n + 1)).join('\n')}
</body></html>
`;

mkdirSync('docs/review', { recursive: true });
writeFileSync('docs/review/emergency-adult.html', html);
console.log(`docs/review/emergency-adult.html: ${topics.length} topics, ${topics.reduce((n, t) => n + Object.values(t.sections).flat().length, 0)} steps`);
