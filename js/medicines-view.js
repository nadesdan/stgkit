// Medicines pages: a searchable list and one page per medicine, from the EML spreadsheet.
import { buildIndex, searchMeds, typedName, matchedDisorders, topicLinker, groupUses, useLine, missingFrom, isAntibiotic, conflictOf, LISTING, PUBS, PUB_ORDER } from './eml.js';

export const EML_PAGE = 'https://www.health.gov.za/nhi-edp-stgs-eml/';
let loaded = null;
const state = { q: '', pub: undefined };

async function load(topics) {
  if (!loaded) {
    loaded = import('../data/eml.js').then(({ EML }) => ({ index: buildIndex(EML), link: topicLinker(topics) }));
  }
  return loaded;
}

const PUB_FOR_GUIDE = { phc: 'phc', adult: 'adult', paeds: 'paeds' };
const short = (index) => `<p class="newer">From the EML spreadsheet ${index.version}. It lists approved medicines, not how to use them: follow the STG topic named on each line.</p>`;
const notice = (index) => `<p class="newer">From the Department of Health consolidated EML spreadsheet, ${index.version} (${index.date}). It lists which medicines are approved in the public sector. It does not say how to use them: follow the STG topic named on each line.</p>`;

export async function viewMedicines({ app, esc, guide, slug, topics }) {
  app.innerHTML = '<p class="muted">Loading medicines…</p>';
  let data;
  try { data = await load(topics); } catch { app.innerHTML = '<p class="banner urgent">Medicines could not be loaded. Check the connection and try again.</p>'; loaded = null; return; }
  if (slug) return medicinePage({ app, esc, guide, slug, ...data });
  if (state.pub === undefined) state.pub = PUB_FOR_GUIDE[guide] || null;
  return listPage({ app, esc, ...data });
}

function listPage({ app, esc, index }) {
  const chip = (p, label) => `<button class="chip" data-pub="${p || ''}" aria-pressed="${(state.pub || null) === (p || null)}">${esc(label)}</button>`;
  app.innerHTML = `<h1>Medicines</h1>${notice(index)}
    <div class="libbar"><input class="search" type="search" id="mq" placeholder="Medicine, brand, class, or condition" aria-label="Search medicines" autocomplete="off" value="${esc(state.q)}"></div>
    <div class="chips" role="group" aria-label="Level of care">${PUB_ORDER.map((p) => chip(p, PUBS[p].short)).join('')}${chip('', 'All levels')}</div>
    <p class="muted" id="mcount" aria-live="polite"></p><ul class="list" id="mres"></ul>`;
  const paint = () => {
    const found = searchMeds(index, state.q.trim(), state.pub);
    app.querySelector('#mcount').textContent = `${found.length} medicine${found.length === 1 ? '' : 's'}${state.pub ? ` in ${PUBS[state.pub].name.toLowerCase()}` : ''}`;
    app.querySelector('#mres').innerHTML = found.map((m) => {
      const why = state.q.trim() ? matchedDisorders(m, state.q, state.pub) : [];
      const via = typedName(m, state.q);
      const sub = [via && `also called ${via}`, m.classes[0], ...why].filter(Boolean).join(' · ');
      return `<li class="item"><a href="#/medicines/${m.slug}"><span class="rt"><strong>${esc(m.name)}</strong>${m.aware.length && m.aware[0] !== 'Access' ? `<span class="tag">${esc(m.aware[0])}</span>` : ''}</span>${sub ? `<small class="muted">${esc(sub)}</small>` : ''}</a></li>`;
    }).join('');
  };
  const input = app.querySelector('#mq');
  input.oninput = () => { state.q = input.value; paint(); };
  input.onkeydown = (e) => { if (e.key === 'Enter') { const a = app.querySelector('#mres .item a'); if (a) location.hash = a.getAttribute('href'); } };
  app.querySelectorAll('[data-pub]').forEach((b) => (b.onclick = () => { state.pub = b.dataset.pub || null; listPage({ app, esc, index }); }));
  paint();
}

function medicinePage({ app, esc, guide, slug, index, link }) {
  const m = index.bySlug.get(slug);
  if (!m) { app.innerHTML = '<h1>Medicine not found</h1><p><a href="#/medicines">Back to Medicines</a></p>'; return; }
  const own = PUB_FOR_GUIDE[guide];
  const order = [...PUB_ORDER].sort((a, b) => (a === own ? -1 : b === own ? 1 : 0)).filter((p) => m.pubs.includes(p));
  const meta = [m.classes.join(', '), m.subclasses.filter((s) => !m.classes.includes(s)).join(', '), m.atc.length ? `ATC ${m.atc.slice(0, 3).join(', ')}${m.atc.length > 3 ? ` and ${m.atc.length - 3} more` : ''}` : '', m.aware.length ? `AWaRe: ${m.aware.join(', ')}` : ''].filter(Boolean);
  const section = (p) => {
    const rows = m.uses.filter((u) => u.pub === p);
    const gs = groupUses(rows.filter((u) => !conflictOf(u)));
    const differs = rows.filter(conflictOf).map((u) => {
      const c = conflictOf(u);
      const links = link(u).map((x) => `<a href="#/topic/${x.id}" data-guide="${p}">${esc(x.title)}</a>`).join(', ');
      return `<div class="refcard medline differs"><p><strong>${esc(c.about)}</strong></p><p>${c.unclear ? 'The STG says two different things on this page. The EML spreadsheet repeats only the first.' : 'The EML spreadsheet does not match the current STG here, so its dose is not shown.'}</p><p>STG: ${esc(c.stg)}</p><p class="muted"><small>${esc(c.at)} · sheet row ${u.row}</small></p>${links ? `<p><small>See the topic: ${links}</small></p>` : ''}</div>`;
    }).join('');
    const cards = gs.map((g) => {
      const head = [g.salt && `${g.salt}`, useLine(g)].filter(Boolean).join(' · ');
      const who = [g.who, g.acute, g.prescriber && `Prescriber: ${g.prescriber}`].filter(Boolean).join(' · ');
      const ind = g.indications.map((i) => {
        const t = link(i);
        const where = [i.chapterNo ? `chapter ${i.chapterNo}` : '', i.disNo ? `section ${i.disNo}` : ''].filter(Boolean).join(', ');
        const links = t.map((x) => `<a href="#/topic/${x.id}" data-guide="${p}">${esc(x.title)}</a>`).join(', ');
        return `<li>${esc(i.disorder)}${i.icd ? ` <small class="muted">(ICD-10 ${esc(i.icd)})</small>` : ''}<small class="muted"> · sheet row ${i.row}${where ? `, ${where}` : ''}</small><br><small>${links ? `Full treatment: see ${links}` : p === 'tq' ? 'No guide for this level in the app' : 'No matching topic in this app: check the STG'}</small></li>`;
      }).join('');
      const gaps = missingFrom(g);
      return `<div class="refcard medline"><p class="muted listing"><small>${LISTING}</small></p><p><strong>${esc(head || 'Listed')}</strong></p>${gaps ? `<p class="muted"><small>${esc(gaps)}</small></p>` : ''}${who ? `<p class="muted">${esc(who)}</p>` : ''}<ul>${ind}</ul></div>`;
    }).join('');
    return `<h2>${esc(PUBS[p].name)}</h2>${p === 'tq' ? '<p class="newer">Tertiary and quaternary medicines are in the EML only. This app has no guide for that level.</p>' : ''}${differs}${cards}`;
  };
  app.innerHTML = `<p><a href="#/medicines">← Medicines</a></p><h1>${esc(m.name)}</h1>
    ${meta.length ? `<p class="muted">${esc(meta.join(' · '))}</p>` : ''}${short(index)}${isAntibiotic(m) ? '<p class="banner">Antibiotics are listed one at a time. The full treatment may need other medicines with this one, and a set duration.</p>' : ''}
    ${order.map(section).join('')}
    <p class="muted">Source: EML spreadsheet ${esc(index.version)}, sheet "${esc(index.sheet)}", <a href="${EML_PAGE}" target="_blank" rel="noopener">${EML_PAGE.replace('https://', '')}</a>. Row numbers are the spreadsheet's.</p>`;
}

