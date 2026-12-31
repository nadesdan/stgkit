// Medicines pages: a searchable list and one page per medicine, from the EML spreadsheet.
import { buildIndex, searchMeds, suggest, typedName, matchedDisorders, topicLinker, byTopic, isAntibiotic, conflictOf, misnamedOf, PUBS, PUB_ORDER } from './eml.js';
import { brandTyped, brandNote, productsNamed, productNote } from './brands.js';
import { stepText } from './topic-view.js';
import { markOf } from '../data/step-marks.js';

export const EML_PAGE = 'https://www.health.gov.za/nhi-edp-stgs-eml/';
let loaded = null;
const state = { q: '', pub: undefined, aware: null };
const AWARE = ['Access', 'Watch', 'Reserve'];
// What was open on a medicine page, so coming back from a topic finds it as it was.
const seen = { slug: null, pub: null, q: '' };

async function load(topics) {
  if (!loaded) {
    loaded = import('../data/eml.js').then(({ EML }) => ({ index: buildIndex(EML), link: topicLinker(topics) }));
  }
  return loaded;
}

const PUB_FOR_GUIDE = { phc: 'phc', adult: 'adult', paeds: 'paeds' };
const notice = (index) => `<p class="newer">From the Department of Health consolidated EML spreadsheet, ${index.version} (${index.date}). It lists which medicines are approved in the public sector. It does not say how to use them: follow the STG topic named on each line.</p>`;

export async function viewMedicines({ app, esc, guide, slug, topics }) {
  app.innerHTML = '<p class="muted">Loading medicines…</p>';
  let data;
  try { data = await load(topics); } catch { app.innerHTML = '<p class="banner urgent">Medicines could not be loaded. Check the connection and try again.</p>'; loaded = null; return; }
  if (slug) return medicinePage({ app, esc, guide, slug, topics, ...data });
  if (state.pub === undefined) state.pub = PUB_FOR_GUIDE[guide] || null;
  return listPage({ app, esc, topics, ...data });
}

function listPage({ app, esc, topics, index }) {
  const chip = (p, label) => `<button class="chip" data-pub="${p || ''}" aria-pressed="${(state.pub || null) === (p || null)}">${esc(label)}</button>`;
  app.innerHTML = `<h1>Medicines</h1>${notice(index)}
    <div class="libbar"><div class="searchwrap"><input class="search" type="search" id="mq" placeholder="Medicine, brand, class, or condition" aria-label="Search medicines" autocomplete="off" value="${esc(state.q)}"><button class="clearq" type="button" aria-label="Clear search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button></div></div>
    <div class="chips" role="group" aria-label="Level of care">${PUB_ORDER.map((p) => chip(p, PUBS[p].short)).join('')}${chip('', 'All levels')}</div>
    <div class="chips" role="group" aria-label="Antibiotic group (AWaRe)">${AWARE.map((a) => `<button class="chip" data-aware="${a}" aria-pressed="${state.aware === a}">${a} antibiotics</button>`).join('')}</div>
    <p class="muted" id="mcount" aria-live="polite"></p><p class="muted" id="mproduct" role="status"></p><div id="mnone"></div><ul class="list" id="mres"></ul>`;
  // With nothing found: the other levels first, then names spelt like it.
  const none = (n) => {
    const box = app.querySelector('#mnone'); const q = state.q.trim();
    if (n || !q || productsNamed(q).length) { box.innerHTML = ''; return; }
    const wider = searchMeds(index, q).length;
    const names = wider ? [] : suggest(index, q, topics);
    box.innerHTML = wider ? `<p>${wider} found at other levels or in other groups. <button class="btn" data-wider>Show all</button></p>`
      : names.length ? `<p>Did you mean:</p><div class="chips">${names.map((x) => `<button class="chip" data-try="${esc(x)}">${esc(x)}</button>`).join('')}</div>`
        : '<p>Check the spelling, or try the generic name or the condition.</p>';
    box.querySelector('[data-wider]')?.addEventListener('click', () => { state.pub = null; state.aware = null; redraw(); });
    box.querySelectorAll('[data-try]').forEach((b) => b.addEventListener('click', () => { state.q = b.dataset.try; redraw(); app.querySelector('#mq').focus(); }));
  };
  const redraw = () => listPage({ app, esc, topics, index });
  const paint = () => {
    const found = searchMeds(index, state.q.trim(), state.pub, state.aware);
    app.querySelector('#mcount').textContent = `${found.length} medicine${found.length === 1 ? '' : 's'}${state.pub ? ` in ${PUBS[state.pub].name.toLowerCase()}` : ''}${state.aware ? `, ${state.aware} antibiotics` : ''}`;
    none(found.length);
    app.querySelector('#mproduct').innerHTML = productsNamed(state.q).map((p) => esc(productNote(p, (n) => index.meds.some((m) => m.name === n)))).join('<br>');
    app.querySelector('#mres').innerHTML = found.map((m) => {
      const why = state.q.trim() ? matchedDisorders(m, state.q, state.pub) : [];
      const via = typedName(m, state.q);
      const brand = via || productsNamed(state.q).length ? null : brandTyped(m.name, state.q);
      const sub = [brand && brandNote(m.name, brand), via && `also called ${via}`, m.classes[0], ...why].filter(Boolean).join(' · ');
      return `<li class="item"><a href="#/medicines/${m.slug}"><span class="rt"><strong>${esc(m.name)}</strong>${m.aware.length && m.aware[0] !== 'Access' ? `<span class="tag">${esc(m.aware[0])}</span>` : ''}</span>${sub ? `<small class="muted">${esc(sub)}</small>` : ''}</a></li>`;
    }).join('');
  };
  const input = app.querySelector('#mq');
  input.oninput = () => { state.q = input.value; paint(); };
  input.onkeydown = (e) => { if (e.key === 'Enter') { const a = app.querySelector('#mres .item a'); if (a) location.hash = a.getAttribute('href'); } };
  app.querySelectorAll('[data-pub]').forEach((b) => (b.onclick = () => { state.pub = b.dataset.pub || null; redraw(); app.querySelector(`[data-pub="${state.pub || ''}"]`).focus(); }));
  app.querySelectorAll('[data-aware]').forEach((b) => (b.onclick = () => { state.aware = state.aware === b.dataset.aware ? null : b.dataset.aware; redraw(); app.querySelector(`[data-aware="${b.dataset.aware}"]`).focus(); }));
  paint();
}

const uniq = (xs) => [...new Set(xs.filter(Boolean))];
const condition = (u) => conflictOf(u)?.about || u.disorder;

function medicinePage({ app, esc, guide, slug, index, link, topics }) {
  const m = index.bySlug.get(slug);
  if (!m) { app.innerHTML = '<h1>Medicine not found</h1><p><a href="#/medicines">Back to Medicines</a></p>'; return; }
  const own = PUB_FOR_GUIDE[guide];
  if (seen.slug !== slug || seen.guide !== guide) Object.assign(seen, { slug, guide, q: '', pub: m.pubs.includes(own) ? own : m.pubs[0] });
  const pub = seen.pub;
  const find = (id) => topics.find((t) => t.id === id);
  const { groups, bare } = byTopic(m, pub, link, find);
  const uses = m.uses.filter((u) => u.pub === pub);
  const others = m.misnamed.filter((u) => u.pub === pub);
  const conditions = (us) => `<ul class="conds">${uniq(us.map(condition)).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`;
  const checked = (us) => us.map(conflictOf).filter(Boolean).map((c) => `<div class="stgsays"><p>${esc(c.stg)}</p><small class="muted">${esc(c.at)}</small></div>`).join('');
  const card = ({ topic: t, steps, uses: us }) => {
    const src = t.sources?.main || {};
    const sec = (src.section || '').match(/^\d+(?:\.\d+)*/)?.[0];
    const where = [uniq(us.map((u) => u.who)).join(', '), [sec && `STG ${sec}`, src.page && `page ${src.page}`].filter(Boolean).join(', ')].filter(Boolean).join(' · ');
    return `<section class="medcard" data-find="${esc([t.title, ...us.map(condition), ...us.map((u) => u.icd)].join(' ').toLowerCase())}">
      <h3><a href="#/topic/${t.id}" data-guide="${pub}">${esc(t.title)}</a></h3><p class="muted">${esc(where)}</p>${conditions(us)}
      ${steps.length ? `<div class="stgsteps"><small class="muted">Steps in this topic that name it</small><ul class="plain">${steps.map((x) => `<li class="${markOf(t.id, x)}">${stepText(x)}</li>`).join('')}</ul></div>`
        : `<p class="notnamed">This topic's steps don't use this name. <a href="#/topic/${t.id}/guideline" data-guide="${pub}">Check the guideline</a></p>`}${checked(us)}</section>`;
  };
  const place = (u) => [u.chapterNo && `chapter ${u.chapterNo}`, u.disNo && `section ${u.disNo}`].filter(Boolean).join(', ');
  const row = (u) => `<li>Row ${u.row}: ${esc([condition(u), u.icd && `ICD-10 ${u.icd}`, place(u), u.salt, u.form, u.route, u.who, u.acute, u.prescriber && `prescriber ${u.prescriber.toLowerCase()}`].filter(Boolean).join(' · '))}</li>`;
  const n = groups.length + bare.length;
  app.innerHTML = `<p class="crumb"><a href="#/medicines">← Medicines</a></p><h1 class="medname">${esc(m.name)}</h1>
    <p class="muted medclass">${esc(m.subclasses[0] || m.classes[0] || '')}${m.aware.length ? ` <span class="tag">AWaRe: ${esc(m.aware.join(', '))}</span>` : ''}</p>
    ${m.pubs.length > 1 ? `<div class="levels" role="group" aria-label="Level of care">${m.pubs.map((p) => `<button data-level="${p}" aria-pressed="${p === pub}">${esc(PUBS[p].short)}</button>`).join('')}</div>` : `<p class="muted">${esc(PUBS[pub].name)} only</p>`}
    <p class="banner">${pub === 'tq' ? 'Listed for these conditions at tertiary and quaternary level. This app has no guide for that level.' : `Listed for these conditions. Open the topic for the full treatment${isAntibiotic(m) ? ': other medicines may be needed with this one, for a set time' : ''}.`}</p>
    ${n > 6 ? `<input class="search" type="search" id="mcond" placeholder="Find a condition" aria-label="Find a condition" autocomplete="off" value="${esc(seen.q)}"><p class="muted" id="mfound" aria-live="polite"></p>` : ''}
    <div id="mconds">${groups.map(card).join('')}
    ${bare.length ? `<section class="medcard bare"><h3>${pub === 'tq' ? 'Conditions' : 'Not linked to a topic'}</h3>${pub === 'tq' ? '' : '<p class="muted">Look these up in the guideline.</p>'}<ul class="conds">${bare.map((u) => `<li data-find="${esc(`${condition(u)} ${u.icd}`.toLowerCase())}">${esc(condition(u))}${pub !== 'tq' && place(u) ? ` <small class="muted">${esc(place(u))}</small>` : ''}</li>`).join('')}</ul>${checked(bare)}</section>` : ''}</div>
    <details class="refcard medsource"><summary>Source details</summary><p>Department of Health EML spreadsheet ${esc(index.version)}, ${esc(index.date)}, sheet "${esc(index.sheet)}": <a href="${EML_PAGE}" target="_blank" rel="noopener">${EML_PAGE.replace('https://', '')}</a>.</p>
    <p>Its doses are not shown, because some do not match the current STG.</p>${m.atc.length ? `<p>ATC as listed: ${esc(m.atc.join(', '))}</p>` : ''}<ul>${uses.map(row).join('')}</ul>${others.length ? `<p>Left out above: the spreadsheet files these rows under ${esc(m.name)}, but the STG gives another medicine there.</p><ul>${others.map((u) => { const w = misnamedOf(u); return `<li>Row ${u.row}: ${esc(`${u.disorder} · STG: ${w.meant} (${w.at})`)}</li>`; }).join('')}</ul>` : ''}</details>`;
  app.querySelectorAll('[data-level]').forEach((b) => (b.onclick = () => { seen.pub = b.dataset.level; seen.q = ''; medicinePage({ app, esc, guide, slug, index, link, topics }); app.querySelector(`[data-level="${seen.pub}"]`).focus(); }));
  const box = app.querySelector('#mcond');
  if (!box) return;
  const filter = () => {
    seen.q = box.value;
    const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    app.querySelectorAll('#mconds [data-find]').forEach((x) => { x.hidden = !words.every((w) => x.dataset.find.includes(w)); if (!x.hidden) shown++; });
    const other = app.querySelector('.bare');
    if (other) other.hidden = words.length > 0 && !other.querySelector('li:not([hidden])');
    app.querySelector('#mfound').textContent = words.length ? (shown ? `${shown} found` : 'None found at this level of care') : '';
  };
  box.oninput = filter; filter();
}
