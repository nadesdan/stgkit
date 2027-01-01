import { GUIDES, ALL_TOPICS, ALL_EXCERPTS as EXCERPTS, guideOf, findTopic as byId, topicsIn, isEmergency, linkedTopics } from './data/guides.js';
import { CONTENT_CHECK, orderedSteps, SECTION_LABELS } from './data/topics.js';
import { FLOWS, flowForTopic } from './data/flows.js';
import { FIGURES } from './data/figures.js';
import { TOOL_TABLES } from './data/tool-tables.js';
import { EDITION, REUSE, ERRATA } from './data/sources.js';
import { search } from './js/search.js';
import { lookup, vocabulary, readCode, lookupCode, coveredBy } from './js/lookup.js';
import { walk, setAnswer, visibleBlocks, unsureAnswers } from './js/flow.js';
import { toolWords, findTools } from './js/tool-search.js';
import { splitResult } from './js/calc-result.js';
import { newCase, openCase, addStep, goToStep, touchCase, caseLapsed, leaveTopic, step } from './js/flow-case.js';
import { TOOL_LINKS, KID_TOOL_LINKS, PHC_TOOL_LINKS, FLOW_TOOLS } from './data/tool-links.js';
import { findCalcMentions } from './js/calc-mentions.js';
import { kidCalcs, PAEDS_GROUP, DOSE_GROUP, PHC_GROUP, PAEDS_DOSE_GROUP, PHC_DOSE_GROUP, DOSE_LINKS } from './js/kid-calc.js';
import { parseHandover } from './js/handover.js';
import { esc, hl, stepText, urgentHtml, sectionsHtml } from './js/topic-view.js';
import { initOffline } from './js/offline.js';
import { initInstall } from './js/install.js';
import { showVersion } from './js/version-check.js';
import { shareTopic } from './js/share.js';
import { calcs, CALC_GROUPS } from './js/calc.js';
import { getSize, setSize, stepSize } from './js/prefs.js';
import { reportText, mailtoHref, FEEDBACK_EMAIL } from './js/report.js';
import { editionStatus } from './js/edition.js';
import { caseSummary } from './js/summary.js';
import { pushRecent, getRecents } from './js/recents.js';
import { getTheme, setTheme, applyTheme } from './js/theme.js';
import { setPatient, getPatient, clearPatient, touchPatient, fillFor, markTyped, clearTyped, calcLapsed, changedFrom } from './js/patient.js';
import { explain } from './js/problem.js';
import { reviewState, STATES } from './js/review.js';
import { viewHospital, localBox } from './js/hospital-view.js';
import { buildIndex, PUBS } from './js/eml.js';
import { CAUTIONS } from './data/cautions.js';
import { SECTIONS, CHAPTERS } from './data/sections.js';
import { searchSections, sectionFile } from './js/sections.js';
import { brandTyped, brandNote, productNote } from './js/brands.js';
import { viewMedicines, EML_PAGE } from './js/medicines-view.js';
import { bookOrder, byLetter } from './js/toc.js';
initOffline();
const applySize = (v) => { document.documentElement.style.fontSize = v + '%'; };
applySize(getSize());
const showTheme = (t) => document.querySelectorAll('[data-theme-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themePick === t));
const useTheme = (t) => {
  applyTheme(t);
  showTheme(t);
  const meta = document.querySelector('meta[name=theme-color]');
  if (document.body.dataset.guide) meta.content = getComputedStyle(document.body).getPropertyValue('--brand').trim();
};
useTheme(getTheme());
document.querySelectorAll('[data-theme-pick]').forEach((b) => (b.onclick = () => useTheme(setTheme(b.dataset.themePick))));
// Shown until accepted, and again when the guideline edition changes.
const warning = document.getElementById('warning');
const WARNING = EDITION.updated + '+phc+paeds';
const accepted = () => { try { return localStorage.getItem('ahc.warning') === WARNING; } catch { return false; } };
warning.addEventListener('cancel', (e) => e.preventDefault());
warning.addEventListener('close', () => { if (warning.returnValue !== 'ok') return warning.showModal(); try { localStorage.setItem('ahc.warning', WARNING); } catch { /* private mode: ask again next time */ } });
if (!accepted()) warning.showModal();
const settings = document.getElementById('settings');
const showSize = (v) => { document.getElementById('sz-val').textContent = v + '%'; };
const sz = (d) => { const v = setSize(stepSize(getSize(), d)); applySize(v); showSize(v); };
document.getElementById('open-settings').onclick = () => { showSize(getSize()); settings.showModal(); showVersion(document.getElementById('version')); };
document.getElementById('sz-minus').onclick = () => sz(-1);
const emergencies = document.getElementById('emergencies');
document.getElementById('open-emergencies').onclick = () => {
  emergencies.querySelector('h2').textContent = `Emergencies: ${GUIDES[guide].name}`;
  emergencies.querySelector('.emerg').innerHTML = GUIDES[guide].emergencies.filter(([id]) => byId(id)).map(([id, label]) => `<a href="#/topic/${id}">${label}</a>`).join('');
  emergencies.showModal();
};
emergencies.addEventListener('click', (e) => { if (e.target.closest('a')) emergencies.close(); });
document.getElementById('about-link').onclick = () => settings.close();
document.getElementById('sz-plus').onclick = () => sz(1);
document.getElementById('sz-reset').onclick = () => { const v = setSize(100); applySize(v); showSize(v); };
document.addEventListener('click', (e) => {
  if (!e.target.closest('#print')) return;
  window.print();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('#share');
  const topic = b && byId(b.dataset.id);
  if (topic) shareTopic(topic, { labels: SECTION_LABELS, source: `${GUIDES[guideOf(topic)].edition.title}, ${GUIDES[guideOf(topic)].edition.edition}, ${Object.values(topic.sources)[0].section}` });
});

const $app = document.getElementById('app');
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { /* none */ }
  ta.remove(); return ok;
}

// ---- bookmarks ----
const KEY = 'ahc.bookmarks.v1';
const getMarks = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const toggleMark = (id) => {
  const m = getMarks();
  const n = m.includes(id) ? m.filter((x) => x !== id) : [...m, id];
  try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ }
};

// ---- routing ----
const topicInHash = () => decodeURIComponent((location.hash.match(/^#\/topic\/([^/?]+)/) || [])[1] || '');
function route() {
  $app.onclick = null;
  delete $app.dataset.flow;
  repaint = null;
  const shown = byId(topicInHash());
  setGuide(shown ? guideOf(shown) : location.hash.startsWith('#/section/') ? 'adult' : guide);
  const [pathPart, query = ''] = location.hash.replace(/^#/, '').split('?');
  const parts = pathPart.split('/').filter(Boolean).map(decodeURIComponent);
  document.querySelectorAll('[data-nav]').forEach((a) => a.removeAttribute('aria-current'));
  const nav = (n) => document.querySelector(`[data-nav=${n}]`)?.setAttribute('aria-current', 'page');
  const q = new URLSearchParams(query);
  if (parts[0] === 'topic' && parts[1] && byId(parts[1])) {
    nav('library');
    if (parts[2] === 'guideline') return viewGuideline(byId(parts[1]), q);
    return parts[2] === 'flow' ? viewFlow(byId(parts[1]), q) : viewTopic(byId(parts[1]), query);
  }
  const section = parts[0] === 'section' && SECTIONS.find((s) => s.n === parts[1]);
  if (section) { nav('library'); return viewSection(section); }
  if (parts[0] === 'saved') { nav('saved'); return viewLibrary({ savedOnly: true }); }
  if (parts[0] === 'recent') { nav('library'); return viewRecent(); }
  if (parts[0] === 'medicines') { nav('medicines'); return viewMedicines({ app: $app, esc, guide, slug: parts[1], topics: ALL_TOPICS }); }
  if (parts[0] === 'tools') { nav('tools'); return viewTools(parts[1], q.get('open')); }
  if (parts[0] === 'hospital') { nav('hospital'); return viewHospital({ app: $app, esc, redraw: route }); }
  if (parts[0] === 'about') return viewAbout();
  nav('library');
  return viewLibrary({});
}
// Name the browser tab after the page, and tell screen readers the page has changed.
function announce() {
  const heading = $app.querySelector('h1')?.textContent.trim();
  document.title = heading ? `${heading} | ${GUIDES[guide].brand}` : `${GUIDES[guide].brand}: ${GUIDES[guide].name}`;
}
window.addEventListener('hashchange', (ev) => {
  // The Summary and Guideline tabs keep a half-answered flow. Any other page ends the case.
  leaveTopic(topicInHash());
  // Each history entry remembers where it was left, so going back returns to the same place.
  keepPlace();
  const seen = history.state?.place;
  placeKey = seen ?? placeKey + 1;
  // Also drops the mark of a tool that was open when this page was left.
  if (seen === undefined || history.state.tool) history.replaceState({ place: placeKey }, '');
  const back = seen === undefined ? null : places.get(seen);
  if (back && !location.hash.startsWith('#/topic/')) { setGuide(back.guide); libState = { q: back.q }; }
  route();
  announce();
  if (document.activeElement !== searchBox) $app.focus({ preventScroll: true });
  window.scrollTo(0, back?.y || 0);
  if (back?.q && !meds) settle = back.y;
  // Tool pages scroll to an opened card a frame later; put the remembered place back after that.
  if (back) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, back.y)));
});
history.scrollRestoration = 'manual';
// Kept for this tab only, so a reload does not lose the search either.
const PLACES_KEY = 'ahc.places.v1';
const places = new Map((() => { try { return JSON.parse(sessionStorage.getItem(PLACES_KEY) || '[]'); } catch { return []; } })());
let placeKey = history.state?.place ?? Math.max(-1, ...places.keys()) + 1;
const reopened = history.state ? places.get(placeKey) : null;
function keepPlace() {
  places.set(placeKey, { y: window.scrollY, guide, q: libState.q });
  try { sessionStorage.setItem(PLACES_KEY, JSON.stringify([...places].slice(-50))); } catch { /* private mode */ }
}
window.addEventListener('pagehide', keepPlace);
history.replaceState({ place: placeKey }, '');

// ---- library ----
// Headings the user has opened in the topic list. All start closed; kept for this tab, so a reload keeps them.
const OPEN_KEY = 'ahc.open.v1';
const openGroups = new Set((() => { try { return JSON.parse(sessionStorage.getItem(OPEN_KEY) || '[]'); } catch { return []; } })());
let libState = { q: '' };
// Ways to browse the topic list. The old 'ahc.order' called specialties 'az', so the choice has a new key.
const ORDERS = [['specialty', 'Specialty', 'By specialty'], ['az', 'A–Z', 'A to Z'], ['book', 'Book', 'Book order']];
let listOrder = (() => {
  try {
    const kept = localStorage.getItem('ahc.browse');
    if (ORDERS.some(([k]) => k === kept)) return kept;
    return localStorage.getItem('ahc.order') === 'book' ? 'book' : 'specialty';
  } catch { return 'specialty'; }
})();
// The guide in use: sets the colour band, the topic list and the edition named on every page.
let guide = (() => { try { return GUIDES[localStorage.getItem('ahc.guide')] ? localStorage.getItem('ahc.guide') : 'adult'; } catch { return 'adult'; } })();
const guideSelect = document.getElementById('guide-now');
guideSelect.innerHTML = ['adult', 'phc', 'paeds'].map((k) => [k, GUIDES[k]]).map(([k, g]) => `<option value="${k}">${g.name}</option>`).join('');
// Where the full name of the guide would be cut off, the menu shows its short name instead.
const ink = document.createElement('canvas').getContext('2d');
function fitGuideNames() {
  const style = getComputedStyle(guideSelect);
  ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const options = [...guideSelect.options];
  options.forEach((o) => { o.textContent = GUIDES[o.value].name; });
  const room = guideSelect.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - 20; // 20 for the arrow
  options.forEach((o) => { if (ink.measureText(o.textContent).width > room) o.textContent = GUIDES[o.value].short; });
}
new ResizeObserver(fitGuideNames).observe(document.querySelector('.top'));
guideSelect.onchange = () => {
  setGuide(guideSelect.value);
  // A topic belongs to one guide, so changing guide from a topic goes home.
  if (/^#\/(topic|section)\//.test(location.hash)) location.hash = '#/';
  else route();
};
const searchBox = document.getElementById('q');
// Set while the topic list is showing, so typing filters it in place.
let repaint = null;
searchBox.oninput = () => {
  showSearches();
  libState.q = searchBox.value;
  if (repaint) repaint();
  else if (searchBox.value) location.hash = '#/';
};
// The clear button in a search box, here and on the Medicines page: empties it in one tap and keeps the keyboard open.
document.addEventListener('mousedown', (e) => { if (e.target.closest('.clearq')) e.preventDefault(); });
document.addEventListener('click', (e) => {
  const input = e.target.closest('.clearq')?.previousElementSibling;
  if (!input) return;
  input.value = '';
  input.focus();
  input.oninput();
  if (input !== searchBox || repaint) window.scrollTo(0, 0);
});
searchBox.onkeydown = (e) => {
  if (e.key !== 'Enter' || !searchBox.value.trim()) return;
  const first = $app.querySelector('#found .item a');
  if (first) { searchBox.blur(); location.hash = first.getAttribute('href'); }
};
// Recent searches, under the search box while it is in use and empty.
const searchesBox = document.getElementById('searches');
function showSearches() {
  const list = document.activeElement === searchBox && !searchBox.value ? getSearches() : [];
  searchesBox.hidden = !list.length;
  searchesBox.innerHTML = list.length ? `<div class="homehead"><h2>Recent searches</h2><button class="link" data-clear-searches>Clear</button></div>${list.map((q) => `<button data-search="${esc(q)}">${esc(q)}</button>`).join('')}` : '';
}
searchBox.addEventListener('focus', showSearches);
searchBox.addEventListener('focus', () => loadMeds());
searchBox.addEventListener('click', showSearches);
document.querySelector('.top').addEventListener('focusout', (e) => { if (e.relatedTarget !== searchBox && !searchesBox.contains(e.relatedTarget)) searchesBox.hidden = true; });
document.querySelector('.top').addEventListener('keydown', (e) => { if (e.key === 'Escape' && !searchesBox.hidden) { searchBox.focus(); searchesBox.hidden = true; } });
// Pressing a suggestion must not take focus first, or the list closes before the tap lands.
searchesBox.addEventListener('mousedown', (e) => e.preventDefault());
searchesBox.onclick = (e) => {
  if (e.target.closest('[data-clear-searches]')) { putSearches([]); searchBox.focus(); showSearches(); return; }
  const again = e.target.closest('[data-search]');
  if (!again) return;
  searchBox.value = again.dataset.search;
  searchBox.oninput();
  searchesBox.hidden = true;
  searchBox.blur();
};
function setGuide(g) {
  guide = g;
  try { localStorage.setItem('ahc.guide', g); } catch { /* private mode */ }
  document.body.dataset.guide = g;
  // The guide in use is always named in the header, so it is never told apart by colour alone.
  guideSelect.value = g;
  fitGuideNames();
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--brand').trim();
  document.title = `${GUIDES[g].brand}: ${GUIDES[g].name}`;
}
// Short names so list rows fit one line on a phone; the opened page keeps the full title.
const SHORT = {
  'ref-neuraxial': 'Spinal and anticoagulants',
  'ref-surgical-abx': 'Surgical antibiotics',
  'ref-pid-stages': 'PID stages',
  'ref-urine-sodium': 'Urine sodium',

  'icu-shock': 'ICU shock',
  'kidney-replacement-selection': 'Dialysis selection',
  'androgen-bone': 'Androgens, bone',
  'mers': 'MERS',
  'surgical-prophylaxis': 'Surgical antibiotics',
  'adult-vaccination': 'Vaccines',
  'brucellosis-hydatid': 'Brucella, hydatid',
  'persistent-discharge': 'Persistent discharge',
  'persistent-ulcer-bubo': 'Genital ulcer, bubo',
  'cancer-pain': 'Cancer pain',
  'chronic-pain': 'Chronic pain',
  'neuropathic-pain': 'Nerve pain',
  'acute-medical-pain': 'Acute pain',
  'palliative-breathlessness': 'Dying, breathless',
  'palliative-agitation': 'Palliative agitation',
  'palliative-gi': 'Palliative nausea',
  'palliative-mood-wounds': 'Palliative mood, wounds',
  'contrast-media': 'Contrast media',
  'acute-glaucoma': 'Acute glaucoma',
  'keratitis-endophthalmitis': 'Corneal ulcer',
  'zoster-ophthalmicus': 'Eye shingles',
  'uveitis-cmv-retinitis': 'Uveitis, CMV',
  'conjunctivitis-dry-eye': 'Conjunctivitis',
  'epiglottitis-quinsy': 'Epiglottitis, quinsy',
  'complicated-sinusitis-mastoiditis': 'Sinus, mastoid',
  'otitis-media': 'Otitis media',
  'rhinitis-vertigo': 'Rhinitis, vertigo',
  'septic-arthritis': 'Septic arthritis',
  'gout': 'Gout',
  'rheumatoid-arthritis': 'Rheumatoid',
  'osteoarthritis-spondylo': 'Osteoarthritis',
  'lupus': 'Lupus',
  'local-anaesthetic-toxicity': 'Local anaesthetic',
  'anaesthetic-crises': 'Anaesthetic crises',
  'induction-relaxants': 'Intubation drugs',
  'perioperative-pain': 'Post-op pain',
  'ponv': 'Post-op vomiting',
  'neuraxial-anticoagulants': 'Spinal, epidural',
  'nutrition-support': 'Nutrition',
  'sjs-ten': 'SJS / TEN',
  'skin-abscess-impetigo': 'Abscess, impetigo',
  'eczema': 'Eczema',
  'leg-ulcers': 'Leg ulcers',
  'urticaria-psoriasis': 'Urticaria, psoriasis',
  'fungal-warts-acne': 'Fungal, warts, acne',
  'tumour-lysis': 'Tumour lysis',
  'spinal-cord-compression': 'Cord compression',
  'malignant-obstruction': 'SVC, effusion',
  'cancer-treatment-toxicity': 'Treatment side effects',
  'ectopic-pregnancy': 'Ectopic',
  'miscarriage': 'Miscarriage',
  'termination-of-pregnancy': 'Termination',
  'pelvic-inflammatory-disease': 'PID',
  'abnormal-uterine-bleeding': 'Uterine bleeding',
  'sexual-assault-care': 'Sexual assault',
  'menstrual-fertility': 'Periods, fertility',
  'menopause-incontinence': 'Menopause, leakage',
  'preeclampsia': 'Pre-eclampsia',
  'eclampsia': 'Eclampsia',
  'postpartum-haemorrhage': 'PPH',
  'postpartum-fever': 'Postpartum fever',
  'preterm-labour': 'Preterm labour',
  'labour-induction': 'Induction, analgesia',
  'gestational-diabetes': 'Diabetes in pregnancy',
  'heart-disease-pregnancy': 'Cardiac pregnancy',
  'pregnancy-infections': 'Infections in pregnancy',
  'antenatal-problems': 'Antenatal problems',
  'acute-agitation': 'Aggression',
  'alcohol-withdrawal': 'Alcohol withdrawal',
  'opioid-withdrawal': 'Opioid withdrawal',
  'substance-withdrawal': 'Other withdrawal',
  'anxiety-trauma-insomnia': 'Anxiety, insomnia',
  'depression': 'Depression',
  'bipolar': 'Bipolar, mania',
  'psychosis': 'Psychosis',
  'acute-pancreatitis': 'Pancreatitis',
  'acute-liver-failure': 'Liver failure',
  'cirrhosis-ascites': 'Cirrhosis, ascites',
  'hepatitis-b': 'Hepatitis B',
  'liver-biliary-sepsis': 'Abscess, cholangitis',
  'infective-diarrhoea': 'Diarrhoea',
  'c-difficile': 'C. difficile',
  'dyspepsia-ulcer': 'Reflux, ulcer',
  'bowel-other': 'Diverticulitis, IBD',
  'icu-sepsis': 'Sepsis in ICU',
  'icu-antibiotics': 'ICU antibiotics',
  'icu-aki-krt': 'AKI and dialysis',
  'icu-transfusion': 'Transfusion thresholds',
  'massive-transfusion': 'Massive transfusion',
  'icu-analgesia-sedation': 'Sedation and pain',
  'icu-delirium': 'ICU delirium',
  'icu-daily-care': 'ICU daily care',
  'icu-endocrine': 'Thyroid, adrenal ICU',
  'abdominal-compartment': 'Abdominal compartment',
  'icu-end-of-life': 'End of life, transfer',
  'anaemia-iron': 'Anaemia, iron',
  'anaemia-other': 'B12, haemolysis, aplastic',
  'haemophilia': 'Haemophilia, VWD',
  'thrombocytopenia-dic': 'ITP, TTP, DIC',
  'vte-prophylaxis': 'VTE prophylaxis',
  'vte-treatment': 'DVT treatment',
  'vte-pregnancy': 'VTE in pregnancy',
  'scorpion-spider-sting': 'Scorpion, spider stings',
  'poisoning-approach': 'Poisoning approach',
  'salicylate-iron-poisoning': 'Aspirin, iron',
  'opioid-sedative-poisoning': 'Opioid, sedative',
  'tca-lithium-theophylline': 'TCA, lithium',
  'cardiac-drug-inh-poisoning': 'Cardiac drugs, INH',
  'stimulant-poisoning': 'Cocaine, tik',
  'household-chemical-poisoning': 'Paraffin, CO, caustic',
  'toxic-alcohols': 'Methanol, antifreeze',
  'organophosphate-pesticide': 'Organophosphate',
  'anticoagulant-poisoning': 'Warfarin overdose',
  'tia': 'TIA',
  'subarachnoid-haemorrhage': 'Subarachnoid bleed',
  'dementia-wernicke': 'Dementia, Wernicke',
  'epilepsy': 'Epilepsy',
  'intracranial-pressure': 'Raised ICP',
  'tb-cryptococcal-meningitis': 'TB / crypto meningitis',
  'encephalitis-neuro-infections': 'Encephalitis, abscess',
  'movement-disorders': 'Dystonia, Parkinson',
  'weakness-cord-myasthenia': 'Cord, myasthenia, MS',
  'ckd': 'Chronic kidney disease',
  'ckd-complications': 'CKD anaemia and bone',
  'glomerular-nephrotic': 'Nephritis, nephrotic',
  'cystitis-recurrent-uti': 'Cystitis, recurrent UTI',
  'prostate-bladder': 'Prostate and bladder',
  'renal-calculi': 'Kidney stones',
  'adrenal-insufficiency': 'Adrenal crisis',
  'diabetes-type1': 'Type 1 diabetes, insulin',
  'diabetic-foot-neuropathy': 'Diabetic foot, neuropathy',
  'dyslipidaemia': 'Lipids and statins',
  'pituitary-disorders': 'Pituitary, diabetes insipidus',
  'adrenal-tumours': 'Phaeo, Conn, Cushing',
  'art-regimens': 'ART: starting and choosing',
  'art-monitoring': 'ART monitoring, failure',
  'art-side-effects': 'ART side effects, liver',
  'iris': 'IRIS',
  'hiv-prophylaxis': 'TPT and cotrimoxazole',
  'cryptococcosis': 'Cryptococcal meningitis',
  'hiv-opportunistic-other': 'Candida, diarrhoea, CMV, MAC',
  'kaposi-hiv-kidney': 'Kaposi, HIV kidney',
  'pep-occupational': 'Needlestick PEP',
  'sexual-assault': 'Sexual assault',
  'line-infection': 'Line infection',
  'wound-catheter-infection': 'Wound / catheter infection',
  'hospital-acquired-pneumonia': 'Hospital pneumonia',
  'viral-haemorrhagic-fever': 'Haemorrhagic fever',
  'wide-complex-tachycardia': 'VT / wide complex',
  'cardiovascular-risk': 'CV risk, statins, PAD',
  'cardiac-arrest': 'Cardiac arrest',
  'post-cardiac-arrest': 'Post arrest care',
  'rapid-sequence-intubation': 'Rapid sequence intubation',
  'shock-hypovolaemic': 'Shock: hypovolaemic',
  'shock-cardiogenic-neurogenic': 'Shock: cardiogenic, other',
  burns: 'Burns',
  tuberculosis: 'Tuberculosis',
  'tuberculosis-resistant': 'Drug-resistant TB',
  'rheumatic-heart-disease': 'Rheumatic heart disease',
  'stable-angina': 'Stable angina / post-ACS',
  'acute-heart-failure': 'Acute heart failure',
  'chest-pain-acs': 'Chest pain / ACS',
  'hypertensive-emergency': 'Hypertensive emergency',
  'acute-wheeze': 'Wheeze / asthma',
  'upper-gi-bleed': 'Upper GI bleed',
  crcl: 'Creatinine clearance',
  corrNa: 'Corrected sodium',
  corrCa: 'Corrected calcium',
  adrenaline: 'Adrenaline infusion',
  tbDose: 'TB tablets',
  anionGap: 'Anion gap',
  abcd2: 'ABCD2',
  nac: 'Acetylcysteine',
  cefazolin: 'Surgical cefazolin',
  morphineTitrate: 'Morphine titration',
  cinRisk: 'Contrast kidney risk',
  laMax: 'Local anaesthetic max',
  lipidRescue: 'Lipid rescue',
  dantrolene: 'Dantrolene',
  apfel: 'PONV risk',
  mtxEctopic: 'Methotrexate (ectopic)',
  gdmInsulin: 'Pregnancy insulin',
  benzoEquiv: 'Diazepam equivalent',
  sofa: 'SOFA score',
  camIcu: 'CAM-ICU-7',
  ivIron: 'IV iron dose',
  enoxaparin: 'Enoxaparin',
  atropineOp: 'Atropine (OP)',
  ethanolAntidote: 'Ethanol antidote',
  alteplase: 'Alteplase',
  waterDeficit: 'Water deficit',
  osmolality: 'Osmolality',
  flucytosine: 'Flucytosine dose',
  pcp: 'Pneumocystis dose',
  dobutamine: 'Dobutamine infusion',
  gtn: 'GTN infusion',
  'wheeze-severity': 'Asthma severity',
  'dka-k': 'DKA: potassium',
  'copd-o2': 'COPD: key doses',
  'ahf-profile': 'Pulmonary oedema: drugs',
  'hte-targets': 'Hypertension definitions',
  'ana-order': 'Anaphylaxis: order of actions',
  'nac-regimen': 'N-acetylcysteine regimen',
  'ugib-paths': 'GI bleeding: where to look',
  'hypo-steps': 'Hypoglycaemia: steps',
  'cap-regimens': 'Pneumonia: antibiotics',
  'pe-tx': 'VTE treatment options',
  'sepsis-shock': 'Septic shock: first hour',
};

// Shorter still, for the home screen only. A name is cut only where no other topic could be meant:
// pneumonia and heart failure each have more than one topic, so they keep the part that tells them apart.
const HOME_SHORT = {
  'community-acquired-pneumonia': 'Pneumonia (CAP)',
  'hospital-acquired-pneumonia': 'Pneumonia (HAP)',
  'acute-heart-failure': 'Acute HF',
  'chronic-heart-failure': 'Chronic HF',
  tuberculosis: 'TB',
  'tuberculosis-resistant': 'Drug-resistant TB',
  'hypertensive-emergency': 'Hypertensive crisis',
  'diabetic-ketoacidosis': 'DKA',
  'acute-kidney-injury': 'AKI',
  ckd: 'CKD',
  'subarachnoid-haemorrhage': 'SAH',
  'paed-dka': 'DKA',
  'paed-aki': 'AKI',
  'paed-ckd': 'CKD',
  'paed-uti': 'UTI',
  'phc-ckd': 'CKD',
  'phc-uti': 'UTI',
  crcl: 'CrCl',
  corrNa: 'Corr. Na',
  corrCa: 'Corr. Ca',
  sofa: 'SOFA',
  adrenaline: 'Adrenaline',
  dobutamine: 'Dobutamine',
  gtn: 'GTN',
  kidEmergency: 'Child resus',
  kidAnaphylaxis: 'Child anaphylaxis',
  kidMaintenance: 'Child fluids',
  kidDose: 'Child dose',
  phcArrest: 'Child arrest',
  phcAnaphylaxis: 'Child anaphylaxis',
};
// Fills the quick tools until four are starred or used often.
const QUICK_DEFAULTS = {
  adult: ['c:crcl', 'c:corrNa', 'c:sofa', 'c:adrenaline'],
  phc: ['c:phcArrest', 'c:phcAnaphylaxis', 'c:kidDose', 'c:crcl'],
  paeds: ['c:kidEmergency', 'c:kidAnaphylaxis', 'c:kidMaintenance', 'c:kidDose'],
};

const SEARCH_KEY = 'ahc.searches.v1';
const getSearches = () => { try { return JSON.parse(localStorage.getItem(SEARCH_KEY) || '[]'); } catch { return []; } };
const putSearches = (list) => { try { localStorage.setItem(SEARCH_KEY, JSON.stringify(list)); } catch { /* private mode */ } };
function remember(e) {
  const q = libState.q.trim();
  if (q.length > 1 && e.target.closest('#found a, #others a')) putSearches([q, ...getSearches().filter((x) => x !== q)].slice(0, 5));
}

// The medicines and ICD-10 lists are large, so they are fetched when a search starts. Until then topics and calculators still show.
let meds = null; let icd = null;
// Where a reopened search was left, until the lists above have loaded and the page has its full length again.
let settle = null; let medsAsked = false; let vocab = null;
function loadMeds() {
  if (medsAsked) return;
  medsAsked = true;
  Promise.all([import('./data/eml.js'), import('./data/icd.js')]).then(([{ EML }, { ICD }]) => { meds = buildIndex(EML).meds; icd = ICD; vocab = null; if (libState.q && repaint) { repaint(); if (settle !== null) window.scrollTo(0, settle); } settle = null; }).catch(() => { medsAsked = false; });
}
const wordList = () => (vocab ||= vocabulary(ALL_TOPICS, meds || [], Object.entries(allCalcs).map(([k, c]) => ({ key: `c:${k}`, title: c.title }))));
const codeIn = (g) => lookupCode(libState.q, { topics: topicsIn(g), codes: icd?.[g], sections: g === 'adult' ? SECTIONS : [] });
// A section number, or an ICD-10 code that at least one book prints. Letters and digits no book prints, such as B12, are searched as words.
function codeHit(g) {
  const read = readCode(libState.q);
  if (!read || (read.kind === 'icd' && icd && !Object.keys(GUIDES).some(codeIn))) return null;
  const found = codeIn(g);
  return { code: read, corrected: null, maybe: [], medicines: [], tools: [], order: ['topics', 'medicines', 'tools'], topics: (found?.topics || []).map((x) => x.t), at: new Map((found?.topics || []).map((x) => [x.t.id, x.at])), sections: found?.sections || [], bare: found?.bare || [] };
}
const lookupIn = (g) => codeHit(g) || lookup(libState.q, { topics: topicsIn(g), meds: meds || [], tools: toolItems(), vocab: wordList(), first: isEmergency });

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
// Searches whose whole topic list has been asked for. Long lists start short so medicines and calculators stay in reach.
const TOPICS_SHOWN = 8;
const showAll = new Set();
const allKey = () => `${guide}|${libState.q.trim().toLowerCase()}`;

// Nothing found: say where it was looked for, and offer a way on.
function emptyHtml(q) {
  const words = [...new Set(q.trim().split(/\s+/))].filter((w) => w.length > 2);
  const parts = words.length > 1 ? words.filter((w) => { const h = lookup(w, { topics: topicsIn(guide), meds: meds || [], tools: toolItems(), vocab: wordList() }); return h.topics.length || h.medicines.length || h.tools.length; }) : [];
  return `<li class="muted empty"><p>Nothing found for “${esc(q.trim())}” in any guide.</p>
    ${parts.length ? `<p>Try one word: ${parts.map((w) => `<button class="link" data-search="${esc(w)}">${esc(w)}</button>`).join(' ')}</p>` : '<p>Check the spelling, or try the generic medicine name, the condition, an ICD-10 code or a section number.</p>'}
    <p>Or browse: <button class="link" data-search="">all topics</button> <a href="#/medicines">medicines</a> <a href="#/tools">calculators and tables</a></p></li>`;
}

// The topic list of a search, its heading, and one line naming the guide and what was found in it.
function paintHits(hit, res, others, bare, row) {
  const list = $app.querySelector('#results');
  const meds = $app.querySelectorAll('#medicines .item').length;
  const tools = $app.querySelectorAll('#tools .item').length;
  const all = showAll.has(allKey()) || res.length <= TOPICS_SHOWN + 2;
  const products = hit.products?.length;
  const nothing = !res.length && !meds && !products && !tools && !others.length && !bare.length;
  const name = GUIDES[guide].name;
  const why = !hit.code ? '' : hit.bare.length ? `No summary here. ${hit.code.code} is printed under section ${hit.bare.map((b) => `${b.n} ${b.t}`).join('; ')}.`
    : hit.code.kind === 'icd' ? `${hit.code.code} is not printed in the ${name} guide.` : bare.length ? '' : `No topic covers section ${hit.code.code} of the ${name} guide.`;
  list.innerHTML = (all ? res : res.slice(0, TOPICS_SHOWN)).map((t) => row(t, hit.at ? `${hit.at.get(t.id)} · ${t.specialty}` : t.specialty)).join('')
    + (all ? '' : `<li class="more"><button class="link" data-all>Show all ${res.length} topics</button></li>`)
    + (res.length ? '' : why ? `<li class="muted empty">${esc(why)}</li>` : nothing && !hit.maybe.length ? emptyHtml(libState.q) : '');
  // With a medicine on top, the topics below it are the ones that mention it.
  const head = $app.querySelector('#topichead');
  head.hidden = !res.length;
  head.textContent = products ? 'Topics that mention an ingredient' : hit.order[0] === 'medicines' && hit.medicines[0]?.level === 3 ? `Topics that mention ${hit.medicines[0].m.name.replace(/\s*\(.*?\)/g, '').toLowerCase()}` : 'Topics';
  const parts = [meds && plural(meds, 'medicine'), res.length && plural(res.length, 'topic'), tools && plural(tools, 'calculator or table', 'calculators and tables')].filter(Boolean);
  $app.querySelector('#count').innerHTML = `<strong>${esc(name)}</strong>: ${parts.join(', ') || (bare.length ? 'original pages only' : products ? 'not on the medicines list' : 'nothing found')}`;
}

function paintTools(tools) {
  $app.querySelector('#tools').innerHTML = tools.length ? `<h2 class="sechead">Calculators and tables</h2><ul class="list">${tools.slice(0, 5).map((i) => `<li class="item"><a href="#/tools${i.key.startsWith('r:') ? '/ref' : ''}?open=${i.key.slice(2)}">${esc(i.title)}</a></li>`).join('')}</ul>` : '';
}
// Medicines of the guide in use; one named in full is shown even when only another level of care lists it.
function paintMedicines(found, products = [], query = '') {
  const rows = found.filter((x) => x.m.pubs.includes(guide) || x.level === 3).slice(0, 5);
  // Which ingredients the list holds is known only once it has loaded.
  const about = meds ? products.map((p) => `<p class="muted">${esc(productNote(p, (n) => meds.some((m) => m.name === n)))}</p>`).join('') : '';
  $app.querySelector('#medicines').innerHTML = rows.length || about ? `<h2 class="sechead">Medicines</h2>${about}${rows.length ? `<ul class="list">${rows.map(({ m, via }) => {
    const brand = products.length ? null : brandTyped(m.name, query);
    const note = [brand ? brandNote(m.name, brand) : via && `also called ${via}`, !m.pubs.includes(guide) && `listed for ${m.pubs.map((p) => PUBS[p].name.toLowerCase()).join(', ')} only`].filter(Boolean).join('; ');
    return `<li class="item"><a href="#/medicines/${m.slug}"><span class="rt"><strong>${esc(m.name)}</strong></span>${note ? `<small class="muted">${esc(note)}</small>` : ''}</a></li>`;
  }).join('')}</ul>` : ''}` : '';
}

// Topics opened lately, of the guide in use only, so a tap never lands in another guide.
const recentTopics = () => getRecents().map(byId).filter((t) => t && guideOf(t) === guide);

// Four calculators: starred first, then the most used, then the defaults. Shown in the order Tools
// lists them, so using one more often does not move the others about.
function quickTools() {
  const items = toolItems();
  const favs = getToolFavs();
  const use = getToolUse();
  const often = items.filter((i) => use[i.key] > 1).sort((a, b) => use[b.key] - use[a.key]).map((i) => i.key);
  const known = new Set(items.map((i) => i.key));
  const keys = [...new Set([...favs, ...often, ...QUICK_DEFAULTS[guide]])].filter((k) => known.has(k)).slice(0, 4);
  return items.filter((i) => keys.includes(i.key));
}

function homeTopHtml() {
  const link = (href, id, title) => {
    const label = HOME_SHORT[id] || SHORT[id] || title;
    return `<a href="${href}"${label === title ? '' : ` aria-label="${esc(title)}"`}>${esc(label)}</a>`;
  };
  const block = (title, all, name, cls, links) => (links.length ? `<section class="hometop"><div class="homehead"><h2>${title}</h2><a href="${all}" aria-label="${name}">All ›</a></div><div class="${cls}">${links.join('')}</div></section>` : '');
  return block('Recent', '#/recent', 'All recent topics', 'recents', recentTopics().slice(0, 6).map((t) => link(`#/topic/${t.id}`, t.id, t.title)))
    + block('Quick tools', '#/tools', 'All tools', 'quicktools', quickTools().map((i) => link(`#/tools${i.key.startsWith('r:') ? '/ref' : ''}?open=${i.key.slice(2)}`, i.key.slice(2), i.title)));
}

// On a phone Recent is one line: topics that do not fit are left out, and All lists them.
function fitRecents() {
  const links = [...($app.querySelector('.recents')?.children || [])];
  links.forEach((a) => { a.hidden = false; });
  if (matchMedia('(min-width:700px)').matches) return;
  const over = links.filter((a) => a.offsetTop > links[0].offsetTop);
  over.forEach((a) => { a.hidden = true; });
}
new ResizeObserver(fitRecents).observe($app);

function viewRecent() {
  const topics = recentTopics();
  $app.innerHTML = `<p class="muted crumb"><span><a href="#/">Home</a> › Recent</span></p><h1>Recent topics</h1>
    ${topics.length ? `<ul class="list" id="results">${topics.map((t) => `<li class="item"><a href="#/topic/${t.id}"><span class="rt"><strong>${esc(SHORT[t.id] || t.title)}</strong><span class="tag">${esc(t.specialty)}</span></span></a></li>`).join('')}</ul>` : '<p class="muted">No topics opened yet in this guide.</p>'}`;
}

// A heading near the bottom opens its topics behind the bottom menu, where taps hit the menu. Scroll them into view.
function showGroup(head) {
  let last = head;
  while (last.nextElementSibling?.matches('.item')) last = last.nextElementSibling;
  const nav = document.querySelector('.top nav');
  const floor = getComputedStyle(nav).position === 'fixed' ? nav.getBoundingClientRect().top : window.innerHeight;
  const room = head.getBoundingClientRect().top - document.querySelector('.top').getBoundingClientRect().bottom;
  const by = Math.min(last.getBoundingClientRect().bottom - floor + 8, room);
  if (by > 0) window.scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}

function viewLibrary({ savedOnly = false }) {
  const marks = getMarks();
  $app.innerHTML = `
    ${savedOnly ? '<h1>Saved topics</h1>' : `<div id="mine">${homeTopHtml()}</div>
    <div class="libbar"><div class="guides order" role="group" aria-label="List order">${ORDERS.map(([k, label, name]) => `<button data-order="${k}" aria-label="${name}" aria-pressed="${k === listOrder}">${label}</button>`).join('')}</div></div>`}
    <p class="muted" id="spelling" role="status"></p>
    <p id="count" aria-live="polite"></p>
    <div id="found"><div id="topics"><h2 class="sechead" id="topichead" hidden></h2>
    <ul class="list" id="results"></ul></div><div id="medicines"></div><div id="tools"></div></div>
    <div id="others"></div>
    <div id="sections"></div>
    ${savedOnly ? '' : `<p class="muted basis">${esc(GUIDES[guide].name)}. ${esc(GUIDES[guide].basis)}</p>`}
    ${(() => { const e = editionStatus(GUIDES[guide].edition.updated); return e.stale && !savedOnly ? `<p class="edition stale">${esc(e.text)}</p>` : ''; })()}`;
  $app.querySelectorAll('[data-order]').forEach((b) => (b.onclick = () => {
    listOrder = b.dataset.order;
    try { localStorage.setItem('ahc.browse', listOrder); } catch { /* private mode */ }
    $app.querySelectorAll('[data-order]').forEach((o) => o.setAttribute('aria-pressed', o === b));
    paint();
  }));
  if (!savedOnly) { searchBox.value = libState.q; repaint = paint; }
  const list = $app.querySelector('#results');
  list.onclick = (e) => {
    const head = e.target.closest('[data-group]');
    if (head) {
      const key = head.dataset.group;
      if (!openGroups.delete(key)) openGroups.add(key);
      try { sessionStorage.setItem(OPEN_KEY, JSON.stringify([...openGroups])); } catch { /* private mode */ }
      paint();
      const now = [...list.querySelectorAll('[data-group]')].find((h) => h.dataset.group === key);
      now?.focus({ preventScroll: true });
      if (now?.getAttribute('aria-expanded') === 'true') showGroup(now.closest('.grp'));
      return;
    }
    const b = e.target.closest('[data-star]'); if (!b) return;
    toggleMark(b.dataset.star); paint();
  };
  let sx = 0, sy = 0, row = null, dx = 0, locked = false;
  list.addEventListener('touchstart', (e) => { row = e.target.closest('.item'); if (!row) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; locked = false; }, { passive: true });
  list.addEventListener('touchmove', (e) => {
    if (!row) return; const mx = e.touches[0].clientX - sx, my = e.touches[0].clientY - sy;
    if (!locked && Math.abs(my) > Math.abs(mx) && Math.abs(my) > 8) { row = null; return; }
    if (Math.abs(mx) > 12) locked = true;
    if (locked) { dx = Math.max(-110, Math.min(0, mx)); row.style.transform = `translateX(${dx}px)`; }
  }, { passive: true });
  list.addEventListener('touchend', () => {
    if (!row) return; const r = row; row = null; r.style.transform = '';
    if (dx < -80) { const id = r.querySelector('[data-star]')?.dataset.star; if (id) { toggleMark(id); paint(); } }
  });
  function paint() {
    const m = getMarks();
    const mine = $app.querySelector('#mine');
    if (mine) mine.hidden = Boolean(libState.q);
    if (libState.q && !savedOnly) loadMeds();
    const hit = !savedOnly && libState.q.trim() ? lookupIn(guide) : null;
    // A section title that matches leads to the topic covering it, even when the topic itself uses other words.
    if (hit && !hit.code && guide === 'adult') for (const x of searchSections(SECTIONS, hit.query)) for (const t of coveredBy(topicsIn('adult'), x)) if (!hit.topics.includes(t)) hit.topics.push(t);
    const res = hit ? hit.topics : search(savedOnly ? ALL_TOPICS : topicsIn(guide), '', { ids: savedOnly ? m : null });
    paintTools(hit ? hit.tools : []);
    paintMedicines(hit ? hit.medicines : [], hit?.products, hit?.query);
    // The kind that answers the query best comes first.
    for (const k of hit ? hit.order : ['topics', 'medicines', 'tools']) $app.querySelector('#found').append($app.querySelector(`#${k}`));
    $app.querySelector('#spelling').innerHTML = !hit ? '' : hit.corrected ? `Showing results for <strong>${esc(hit.corrected)}</strong>.`
      : hit.maybe.length ? `${hit.maybeMedicine ? 'Not found. Similar names, which may be different medicines' : 'Did you mean'}: ${hit.maybe.map((q) => `<button class="link" data-search="${esc(q)}">${esc(q)}</button>`).join(' ')}` : '';
    $app.querySelector('#count').textContent = savedOnly
      ? (res.length ? '' : 'No saved topics yet. Tap the star on any topic or tool.') : '';
    const row = (t, tag) => `<li class="item${isEmergency(t) ? ' is-em' : ''}"${savedOnly ? ` data-guide="${guideOf(t)}"` : ''}>
      <a href="#/topic/${t.id}"><span class="rt"><strong>${esc(SHORT[t.id] || t.title)}</strong>${isEmergency(t) ? '<span class="emtag" aria-label="Emergency">!</span>' : ''}${flowForTopic(t.id) ? '<svg class="flowic" viewBox="0 0 16 16" role="img" aria-label="Has a guided flow"><path d="M9 1 3 9h4l-1 6 7-9H9z"/></svg>' : ''}${tag ? `<span class="tag">${esc(tag)}</span>` : ''}</span></a>
      <button class="star" data-star="${t.id}" aria-pressed="${m.includes(t.id)}" aria-label="${m.includes(t.id) ? 'Remove bookmark' : 'Bookmark'} ${esc(t.title)}">${m.includes(t.id) ? '★' : '☆'}</button></li>`;
    const browsing = !libState.q && !savedOnly;
    // Search results stay ranked by match; the order switch applies to the browsable list.
    const order = $app.querySelector('.order'); if (order) order.hidden = Boolean(libState.q);
    const group = (title, rows) => {
      const key = `${guide}|${listOrder}|${title}`;
      const open = openGroups.has(key);
      return `<li class="grp"><h2><button data-group="${esc(key)}" aria-expanded="${open}">${esc(title)}<span class="n">${rows.length}</span></button></h2></li>${open ? rows.join('') : ''}`;
    };
    if (browsing && listOrder === 'book') {
      list.innerHTML = bookOrder(res).map((c) => group(c.title, c.topics.map((x) => row(x.topic, x.number)))).join('');
    } else if (browsing && listOrder === 'az') {
      list.innerHTML = byLetter(res, (t) => SHORT[t.id] || t.title).map((g) => group(g.letter, g.topics.map((t) => row(t, t.specialty)))).join('');
    } else if (browsing) {
      const groups = GUIDES[guide].specialties;
      list.innerHTML = groups.map((sp) => { const g = res.filter((t) => (sp === 'Emergency' ? isEmergency(t) : t.specialty === sp)); return g.length ? group(sp, g.map((t) => row(t, sp === 'Emergency' && t.specialty !== sp ? t.specialty : ''))) : ''; }).join('');
    } else if (!hit) list.innerHTML = res.map((t) => row(t, `${GUIDES[guideOf(t)].name} · ${t.specialty}`)).join('');
    const others = !hit || libState.q.trim().length < 3 ? [] : Object.keys(GUIDES).filter((g) => g !== guide)
      .map((g) => [g, hit.code ? (hit.code.kind === 'icd' ? codeHit(g).topics : []) : search(topicsIn(g), hit.query, hit.options)]).filter(([, r]) => r.length);
    // Sections of the book that no topic covers. A covered one leads to its topic instead, above.
    const bare = !hit || guide !== 'adult' ? [] : (hit.code ? hit.sections : searchSections(SECTIONS, hit.query)).filter((x) => !coveredBy(topicsIn('adult'), x).length);
    if (hit) paintHits(hit, res, others, bare, row);
    $app.querySelector('#others').innerHTML = others.length ? `<h2 class="sechead">In other guides</h2>${others.map(([g, r]) => `<details class="otherguide" data-guide="${g}"${res.length || hit.medicines.length ? '' : ' open'}><summary>${GUIDES[g].name}<span class="n">${plural(r.length, 'topic')}</span></summary><ul class="list other">${r.slice(0, 12).map((t) => `<li class="item"><a href="#/topic/${t.id}"><span class="rt"><strong>${esc(t.title)}</strong></span></a></li>`).join('')}</ul>${r.length > 12 ? `<button class="link" data-to-guide="${g}">Search ${GUIDES[g].name} for all ${r.length}</button>` : ''}</details>`).join('')}` : '';
    $app.querySelector('#sections').innerHTML = bare.length ? `<h2 class="sechead">Original guideline pages, no summary here</h2><ul class="list">${bare.map((s) => `<li class="item"><a href="#/section/${s.n}"><span class="rt"><strong>${esc(s.t)}</strong><span class="tag">Section ${s.n}</span></span></a></li>`).join('')}</ul>` : '';
  }
  paint();
  if (savedOnly) $app.append(savedTools());
  else fitRecents();
  // A search is remembered once it has led somewhere.
  $app.addEventListener('click', remember);
  const spelling = $app.querySelector('#spelling');
  spelling.onclick = again;
  list.addEventListener('click', again);
  $app.querySelector('#others').addEventListener('click', (e) => { const b = e.target.closest('[data-to-guide]'); if (b) { setGuide(b.dataset.toGuide); route(); window.scrollTo(0, 0); } });
  function again(e) {
    if (e.target.closest('[data-all]')) { const from = list.querySelectorAll('.item').length; showAll.add(allKey()); paint(); list.querySelectorAll('.item a')[from]?.focus({ preventScroll: true }); return; }
    const b = e.target.closest('[data-search]');
    if (b) { searchBox.value = b.dataset.search; searchBox.oninput(); }
  }
  void marks;
}

// Opens a PDF without the viewer's thumbnail and bookmark panel (Chrome and Edge read navpanes, Firefox pagemode).
const NO_PANEL = 'navpanes=0&pagemode=none';

// ---- guideline section without a summary ----
function viewSection(s) {
  const { file, page } = sectionFile(CHAPTERS, s);
  const topics = coveredBy(topicsIn('adult'), s);
  $app.innerHTML = `<p class="muted crumb"><span><a href="#/">Home</a> › Guideline section ${s.n}</span></p>
    <h1>${esc(s.t)}</h1>
    ${topics.length ? `<p>Summarised in: ${topics.map((t) => `<a href="#/topic/${t.id}">${esc(t.title)}</a>`).join(', ')}.</p>` : '<p>This app has no summary of this section. Read the original guideline pages.</p>'}
    <p><a class="btn primary" href="${file}#page=${page}&${NO_PANEL}" target="_blank" rel="noopener">Open original pages</a></p>
    <p class="muted">Adult Hospital Level STG/EML, December 2026, section ${s.n}, page ${s.p}. The file is the whole chapter: if it opens at the start, go to page ${page}.</p>
    ${officialLinks()}`;
}

// ---- topic ----
function figureHtml(id) {
  const f = FIGURES[id] || TOOL_TABLES[id]; if (!f) return '';
  if (f.kind === 'svg') return `<figure class="fig"><strong>${esc(f.title)}</strong>${f.svg}<figcaption>${esc(f.caption)}</figcaption></figure>`;
  if (f.kind === 'table') return `<figure class="fig${f.head.length > 2 ? ' stack' : ''}"><strong>${esc(f.title)}</strong><div class="tablewrap"><table><thead><tr>${f.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${f.rows.map((r, i) => `<tr>${r.map((c, j) => `<td data-h="${esc(f.head[j])}"><span>${j === r.length - 1 && f.pages?.[i] ? `<a href="${EXCERPTS[f.excerpt].file}#page=${f.pages[i]}&${NO_PANEL}" target="_blank" rel="noopener">${esc(c)} (PDF p. ${f.pages[i]})</a>` : hl(c).replace(/(?<!<)\/(?=[A-Za-z]{4})/g, '/<wbr>')}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><figcaption>${esc(f.caption)}</figcaption></figure>`;
  return `<figure class="fig placeholder"><strong>${esc(f.title)}</strong><p class="muted">${esc(f.where)}</p><figcaption>${esc(f.caption)}</figcaption></figure>`;
}

function stepsHtml(topic, steps) {
  return `<ol class="steps">${orderedSteps(steps).map((st) => `<li class="${st.urgent ? 'urgent' : ''}">${st.urgent ? '<span class="u-label">Urgent</span>' : ''}${stepText(st)}${fromHtml(topic, st)}${st.app ? '<span class="from">Not in the STG</span>' : ''}</li>`).join('')}</ol>`;
}

// Where the advice on a flow page comes from. A step taken from another topic says so beside it.
const cite = (src) => `STG ${esc(src.section.match(/^[\d.]+\d/)?.[0] || src.section)}, from p. ${esc(src.page)}`;
const citeFrom = (topic, other) => `${guideOf(other) === guideOf(topic) ? '' : `${GUIDES[guideOf(other)].name} `}${cite(Object.values(other.sources)[0])}`;
function fromHtml(topic, st) {
  const other = st.from && byId(st.from);
  return other ? `<a class="from" href="#/topic/${other.id}">${citeFrom(topic, other)}</a>` : '';
}
function flowSource(topic, steps) {
  const used = [...new Set(steps.filter((st) => !st.from && !st.app).map((st) => topic.sources[st.src || 'main']))];
  if (!used.length) return ''; // every step names its own source
  return `<p class="muted flowsrc">Source: ${used.map(cite).join('; ')}. <a href="#/topic/${topic.id}/guideline">Open the page</a></p>`;
}

function origHtml(topic) {
  const rows = Object.entries(topic.sources).map(([k, s], i) => `<tr data-src="${k}"><td>§${i + 1}</td><td>${typeof s.chapterNo === 'number' ? 'Ch ' : ''}${s.chapterNo}${s.chapter ? `: ${esc(s.chapter)}` : ''}<br><span class="muted">${esc(s.section)}</span></td><td>${s.page ? `${esc(s.page)}<br><span class="muted">PDF p.${s.pdfPage}</span>` : '<span class="badge-warn">n/a</span>'}</td><td>${s.errata?.length ? s.errata.map((e) => esc(e.title)).join('<br>') : 'none listed'}${s.verified ? '' : ' <span class="badge-warn">not in STG text</span>'}</td></tr>`).join('');
  const first = Object.values(topic.sources)[0];
  const pdf = EXCERPTS[topic.id];
  return `<section class="orig" id="orig"><h2>${esc(first.section)}, p.${esc(first.page || '')}</h2>
    ${pdf ? `<p><a class="btn primary" href="${pdf.file}#${NO_PANEL}" target="_blank" rel="noopener">Open PDF</a> <button class="btn" id="view-pages">View pages here</button></p><p class="muted">Excerpt: ${pdf.pages.length} pages (${Math.round(pdf.bytes / 1024)} KB), cut from the STG. Adapted under the NDoH free, not-for-profit reuse notice.</p><div id="pages"></div>` : ''}
    <p><strong>${esc(GUIDES[guideOf(topic)].edition.title)}</strong>, ${esc(GUIDES[guideOf(topic)].edition.edition)}<br><span class="muted">${esc(GUIDES[guideOf(topic)].edition.publisher)}</span></p>
    ${[...new Map(Object.values(topic.sources).filter((s) => s.newer).map((s) => [s.newer, s])).values()].map((s) => `<p class="newer">Chapter ${s.chapterNo} here is from a newer chapter file (${esc(s.chapterVersion)}) that replaces the edition above. <a href="${s.newer}" target="_blank" rel="noopener">Open it</a></p>`).join('')}
    <table><thead><tr><th>Ref</th><th>Chapter / section</th><th>Page</th><th>Errata</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('#view-pages')) return;
  const box = document.querySelector('#pages'); const id = location.hash.split('/')[2]?.split('?')[0];
  if (!box || !EXCERPTS[id]) return;
  box.innerHTML = box.innerHTML ? '' : `<iframe class="pdfview" title="Original STG pages" src="${EXCERPTS[id].file}#view=FitH&${NO_PANEL}"></iframe>`;
});

function bindReport(topic) {
  $app.querySelector('#report').onclick = () => {
    const box = $app.querySelector('#reportbox');
    if (box.innerHTML) { box.innerHTML = ''; return; }
    const subject = 'Error report: ' + topic.title;
    box.innerHTML = `<label for="reporttext">Add what is wrong, then send it to your reviewer. Do not include patient details.</label>
      <textarea id="reporttext" rows="9"></textarea>
      <p>${navigator.share ? '<button class="btn primary" id="r-share">Share</button> ' : ''}${FEEDBACK_EMAIL ? '<button class="btn" id="r-mail">Email</button> ' : ''}<button class="btn" id="r-copy">Copy</button> <span class="muted" id="reported" aria-live="polite"></span></p>`;
    const ta = box.querySelector('textarea');
    ta.value = reportText({ topic: topic.title, edition: GUIDES[guideOf(topic)].edition.edition, where: location.href });
    box.querySelector('#r-share')?.addEventListener('click', () => navigator.share({ title: subject, text: ta.value }).catch(() => {}));
    box.querySelector('#r-mail')?.addEventListener('click', () => { location.href = mailtoHref(FEEDBACK_EMAIL, subject, ta.value); });
    box.querySelector('#r-copy').onclick = async () => {
      const done = await copyText(ta.value);
      box.querySelector('#reported').textContent = done ? 'Copied. Paste it into a message.' : 'Could not copy. Select the text above and copy it.';
    };
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
}

// Links to the Department of Health originals; these need a signal.
const officialLinks = (E = GUIDES[guide].edition) => `<p class="official"><a href="${E.url}" target="_blank" rel="noopener">Full guideline (PDF)</a> · <a href="${E.page}" target="_blank" rel="noopener">Health Department page</a></p>`;

function viewGuideline(topic, q) {
  $app.innerHTML = `${headerHtml(topic, 'guideline')}${origHtml(topic)}
    ${officialLinks()}
    <p class="reportrow"><button class="link" id="report">Report an error</button></p><div id="reportbox"></div>`;
  $app.querySelector('#mark').onclick = () => { toggleMark(topic.id); viewGuideline(topic, q); };
  bindReport(topic);
}

function headerHtml(topic, active) {
  const flow = flowForTopic(topic.id);
  const saved = getMarks().includes(topic.id);
  return `<div class="titlerow"><div><p class="muted crumb"><span><a href="#/">Home</a> › ${esc(topic.specialty)}</span></p><h1>${esc(topic.title)}</h1></div><span class="titlebtns"><button class="icb" id="share" data-id="${esc(topic.id)}" data-title="${esc(topic.title)}" aria-label="Share this topic"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg></button><button class="icb" id="print" aria-label="Print or save as PDF"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z"/></svg></button><button class="icb" id="mark" aria-pressed="${saved}" aria-label="${saved ? 'Remove from saved' : 'Save topic'}">${saved ? '★' : '☆'}</button></span></div>
    ${reviewHtml(topic)}
    <nav class="tabs" aria-label="Topic views"><a href="#/topic/${topic.id}" ${active === 'summary' ? 'aria-current="page"' : ''}>Summary</a>${flow ? `<a href="#/topic/${topic.id}/flow" ${active === 'flow' ? 'aria-current="page"' : ''}>Guided flow</a>` : ''}<a href="#/topic/${topic.id}/guideline" ${active === 'guideline' ? 'aria-current="page"' : ''}>Guideline</a></nav>`;
}

// Same condition in the other guide. Doses can differ between levels of care, so the guide is always named.
function linkedHtml(topic) {
  const list = linkedTopics(topic);
  return list.length ? `<h2 class="sechead">Same topic in other guides</h2><p class="linked">${list.map((t) => `<a href="#/topic/${t.id}" data-guide="${guideOf(t)}"><small>${GUIDES[guideOf(t)].name}</small> ${esc(t.title)}</a>`).join('')}</p>` : '';
}

function cautionsHtml(id) {
  const list = CAUTIONS[id];
  if (!list) return '';
  return `<div class="caution" role="note" aria-label="Cautions"><h2>⚠ Caution</h2><ul>${list.map((c) => `<li>${hl(c.text)} <span class="muted">STG p. ${c.page}</span>${c.detail ? `<details><summary>${esc(c.detail.label)}</summary>${c.detail.images.map((i) => `<a href="${i}" target="_blank" rel="noopener"><img src="${i}" alt="${esc(c.detail.from)}" loading="lazy"></a>`).join('')}<p class="muted">${esc(c.detail.from)}. Image of the guideline page; tap to enlarge.</p></details>` : ''}</li>`).join('')}</ul></div>`;
}

const allCalcs = { ...calcs, ...kidCalcs };
// Adult tools are never listed for children, and child hospital tools never for adults.
const CALC_GROUPS_FOR = { adult: CALC_GROUPS, phc: [PHC_GROUP, PHC_DOSE_GROUP, DOSE_GROUP, ...CALC_GROUPS], paeds: [PAEDS_GROUP, PAEDS_DOSE_GROUP, DOSE_GROUP] };

const toolButtons = (keys) => (keys.length ? `<p class="toollinks">${keys.map((k) => `<a class="btn" href="#/tools?open=${k}"><span class="vh">Calculator: </span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>${esc(SHORT[k] || allCalcs[k].title)}</a>`).join('')}</p>` : '');
function toolLinksHtml(id) {
  const links = { ...TOOL_LINKS, ...KID_TOOL_LINKS, ...PHC_TOOL_LINKS, ...DOSE_LINKS };
  return toolButtons(Object.keys(links).filter((k) => links[k].includes(id)));
}

// Words in the topic that name a calculator ("SOFA calculator in Tools") open that calculator.
function linkCalcMentions(root, topic) {
  const links = { ...TOOL_LINKS, ...KID_TOOL_LINKS, ...PHC_TOOL_LINKS, ...DOSE_LINKS };
  const linked = Object.keys(links).filter((k) => links[k].includes(topic.id));
  const g = guideOf(topic);
  const pool = Object.keys(g === 'adult' ? calcs : g === 'paeds' ? kidCalcs : allCalcs);
  const names = Object.fromEntries(Object.entries(allCalcs).map(([k, c]) => [k, [c.title, SHORT[k]].filter(Boolean)]));
  const skip = 'a, button, summary, h1, h2, h3, .toollinks';
  const blocks = new Set();
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) if (/calculator|converter/i.test(n.data) && !n.parentElement.closest(skip)) blocks.add(n.parentElement.closest('li, p, td, figcaption, dd') || n.parentElement);
  for (const block of blocks) {
    // The block's text, with each text node's place in it, so a link can run across highlighted words.
    const nodes = []; let text = '';
    const inner = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let n; (n = inner.nextNode());) if (!n.parentElement.closest(skip)) { nodes.push([n, text.length]); text += n.data; }
    const at = (i, end) => { const hit = nodes.findLast(([n, o]) => (end ? o < i : o <= i) && i <= o + n.data.length); return hit && [hit[0], i - hit[1]]; };
    for (const { start, end, key } of findCalcMentions(text, { linked, pool, names, topicId: topic.id }).reverse()) {
      const a = at(start, false), b = at(end, true);
      if (!a || !b) continue;
      const range = document.createRange();
      range.setStart(...a); range.setEnd(...b);
      const link = document.createElement('a');
      link.className = 'calclink'; link.href = `#/tools?open=${key}`;
      link.setAttribute('aria-label', `Open calculator: ${SHORT[key] || allCalcs[key].title}`);
      link.append(range.extractContents());
      range.insertNode(link);
      // A highlighted word split at its edge leaves an empty copy behind.
      for (const side of [link.previousSibling, link.nextSibling]) if (side?.nodeType === 1 && !side.textContent) side.remove();
    }
  }
}

function viewTopic(topic, query) {
  pushRecent(topic.id);
  const ho = parseHandover(query, location.href.split('#')[0]);
  const flow = flowForTopic(topic.id);
  const marks = getMarks();
  $app.innerHTML = `
    ${ho ? `<div class="banner handover"><strong>Hospital-level guidance.</strong> You came from Adult Primary Care: ${esc(ho.label)}.<br><span class="muted">This page is written for doctors at hospital level and includes drugs, procedures and monitoring that are outside nurse and basic-clinician scope. At clinic level, follow the APC pathway and your referral protocol.</span><div class="actions"><a class="btn primary" href="${esc(ho.back)}">← Back to APC: ${esc(ho.label)}</a></div></div>` : ''}
    ${headerHtml(topic, 'summary')}
    <p class="muted lead">${hl(topic.summary)}</p>
    ${cautionsHtml(topic.id)}
    ${openHtml(topic)}
    ${urgentHtml(topic)}
    ${toolLinksHtml(topic.id)}
    ${sectionsHtml(topic, (topic.figures || []).map(figureHtml).join(''))}
    ${localBox(topic.id, esc)}
    ${linkedHtml(topic)}
    <p class="printsrc">Source: ${esc(GUIDES[guideOf(topic)].edition.title)}, ${esc(GUIDES[guideOf(topic)].edition.edition)}, ${esc(Object.values(topic.sources)[0].section)}.</p>
    <p class="reportrow"><button class="link" id="report">Report an error</button></p><div id="reportbox"></div>`;
  // Each section opens and closes on its own, so the text being read does not move.
  $app.querySelector('#acc').onclick = (e) => {
    const b = e.target.closest('[data-sec]'); if (!b) return;
    const on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(on));
    $app.querySelector(`#p-${b.dataset.sec}`).hidden = !on;
  };
  linkCalcMentions($app, topic);
  $app.querySelector('#mark').onclick = () => { toggleMark(topic.id); viewTopic(topic, query); };
  bindReport(topic);
}

// ---- guided flow ----
let onFlow = null; // the flow on screen: {topic, flow}
function viewFlow(topic) {
  const flow = flowForTopic(topic.id);
  if (!flow) return (location.hash = `#/topic/${topic.id}`);
  onFlow = { topic, flow };
  const { kase, lapsed } = openCase(flow);
  if (!goToStep(history.state?.flow)) goToStep({ id: kase.id, at: kase.at });
  markEntry(kase);
  paintFlow(topic, flow, lapsed ? { note: LAPSED } : {});
}
const LAPSED = 'Answers cleared after 15 minutes without use, in case this is a new patient.';
// Browser history holds only the number of the case and step, never the answers.
const flowMark = (kase) => ({ ...history.state, place: placeKey, flow: { id: kase.id, at: kase.at } });
const markEntry = (kase) => history.replaceState(flowMark(kase), '');
const flowShown = () => onFlow && location.hash.split('?')[0] === `#/topic/${onFlow.topic.id}/flow`;

function startOver(note = '') {
  forgetPatient(); // a new case is a new patient
  markEntry(newCase(onFlow.flow));
  paintFlow(onFlow.topic, onFlow.flow, { note, moved: true });
}
function showStep(next, replace) {
  addStep(next, { replace });
  const { kase } = openCase(onFlow.flow);
  if (replace) markEntry(kase); else history.pushState(flowMark(kase), '');
  paintFlow(onFlow.topic, onFlow.flow, { moved: true });
}
window.addEventListener('popstate', () => {
  // Moving to another page changes the address, and the page change handles it.
  if (!flowShown() || $app.dataset.flow !== onFlow.flow.id) return;
  if (restartFlow) { restartFlow = false; startOver(); return; }
  if (goToStep(history.state?.flow)) paintFlow(onFlow.topic, onFlow.flow, { moved: true });
  else if (history.state?.flow) history.back(); // a step of an earlier case: pass over it
});
// A phone put down and picked up again may be with another patient.
const checkCase = () => { if (flowShown() && !touchCase()) startOver(LAPSED); };
for (const ev of ['pointerdown', 'keydown', 'scroll']) document.addEventListener(ev, checkCase, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkCase(); });
setInterval(() => { if (flowShown() && caseLapsed()) startOver(LAPSED); }, 30000);

function paintFlow(topic, flow, { note = '', error = '', moved = false } = {}) {
  const fs = step();
  $app.dataset.flow = flow.id;
  const r = walk(flow, fs.answers);
  const cur = fs.editing || r.currentId;
  const node = cur ? flow.nodes[cur] : null;
  const trail = r.path.map((p) => {
    const n = flow.nodes[p.nodeId];
    return `<li><span><span class="q">${esc(n.title)}</span><br><span class="a">${esc(p.label)}</span></span><button class="link" data-edit="${p.nodeId}" aria-label="Change answer: ${esc(n.title)}">Change</button></li>`;
  }).join('');
  const asked = unsureAnswers(flow, r.path);
  const unsure = asked.length ? `Not sure about: ${asked.join(', ')}. The route taken from there is this app's choice, not the STG's.` : '';
  let body = '';
  if (node) {
    const prev = fs.answers[cur];
    const doNow = node.now ? `<div class="donow"><h3>Do now</h3>${stepsHtml(topic, node.now)}</div>` : '';
    const own = (node.now || []).filter((st) => !st.from && !st.app);
    const source = flowSource(topic, own.length ? own : [{ src: node.src }]);
    if (node.type === 'choice') {
      body = `<div class="card"><h2 tabindex="-1">${esc(node.title)}</h2>${doNow}<p>${esc(node.prompt)}</p><div class="opts">${node.options.map((o) => `<button class="opt ${/unsure|unknown/.test(o.id) ? 'uncertain' : ''}" data-ans="${o.id}" aria-pressed="${prev === o.id}">${esc(o.label)}</button>`).join('')}</div>${source}</div>`;
    } else {
      body = `<div class="card"><h2 tabindex="-1">${esc(node.title)}</h2>${doNow}<p>${esc(node.prompt)}</p><form class="numrow" id="numf"><label>${esc(node.unit || 'Value')} <input id="num" inputmode="decimal" type="number" step="any" min="${node.min}" max="${node.max}" value="${typeof prev === 'number' ? prev : ''}"></label><button class="btn primary" type="submit">Continue</button><button class="btn" type="button" data-ans="unknown">Don't know</button></form><div class="err" role="alert">${esc(error)}</div>${source}</div>`;
    }
  } else if (r.outcome) {
    const o = r.outcome;
    body = `<div class="card ${o.urgent ? 'urgent' : ''}"><h2 tabindex="-1">${esc(o.title)}</h2><p><strong>${esc(o.lead)}</strong></p>${cautionsHtml(topic.id)}${visibleBlocks(o, r.path).map((b) => `${b.title ? `<h3>${esc(b.title)}</h3>` : ''}${stepsHtml(topic, b.steps)}`).join('')}${toolButtons(FLOW_TOOLS[r.outcomeId] || [])}${flowSource(topic, visibleBlocks(o, r.path).flatMap((b) => b.steps))}${unsure ? `<p class="muted flowsrc">${esc(unsure)}</p>` : ''}<div class="actions"><button class="btn primary" id="copy">Copy summary</button><button class="btn" data-new>New case</button></div><p class="muted" id="copied" aria-live="polite"></p></div>`;
  }
  $app.innerHTML = `${headerHtml(topic, 'flow')}
    ${note ? `<p class="flownote" role="status">${esc(note)}</p>` : ''}${trail ? `<div class="flowbar">${fs.editing ? '<button class="btn" id="keep">Keep this answer</button>' : ''}<button class="btn" data-new>New case</button></div>` : ''}<ol class="trail">${trail}</ol>${body}`;
  $app.querySelector('#mark').onclick = () => { toggleMark(topic.id); paintFlow(topic, flow); };
  $app.querySelectorAll('[data-edit]').forEach((b) => (b.onclick = () => { showStep({ answers: fs.answers, editing: b.dataset.edit }, Boolean(fs.editing)); }));
  const answer = (v) => {
    let answers;
    try { answers = setAnswer(flow, fs.answers, cur, v); } catch {
      paintFlow(topic, flow, { error: `Enter a number from ${node.min} to ${node.max}, or choose Don't know.` });
      return $app.querySelector('#num')?.focus();
    }
    showStep({ answers, editing: null }, Boolean(fs.editing));
  };
  $app.querySelectorAll('[data-ans]').forEach((b) => (b.onclick = () => answer(b.dataset.ans)));
  $app.querySelector('#numf')?.addEventListener('submit', (e) => { e.preventDefault(); const raw = $app.querySelector('#num').value; answer(raw === '' ? NaN : Number(raw)); });
  $app.querySelectorAll('[data-new]').forEach((b) => (b.onclick = () => startOver()));
  $app.querySelector('#keep')?.addEventListener('click', () => history.back());
  $app.querySelector('#copy')?.addEventListener('click', async () => {
    const text = caseSummary({ topic: topic.title, edition: GUIDES[guideOf(topic)].edition.edition, outcome: r.outcome,
      path: r.path.map((p) => ({ q: flow.nodes[p.nodeId].title, a: p.label })),
      blocks: [...(CAUTIONS[topic.id] ? [{ title: 'Caution', steps: CAUTIONS[topic.id].map((c) => c.text) }] : []), ...visibleBlocks(r.outcome, r.path).map((b) => ({ title: b.title, steps: orderedSteps(b.steps).map((s) => (s.from ? `${s.t} (${citeFrom(topic, byId(s.from))})` : s.app ? `${s.t} (not in the STG)` : s.t)) })), ...(unsure ? [{ title: 'Unsure answers', steps: [unsure] }] : [])] });
    const done = await copyText(text);
    $app.querySelector('#copied').textContent = done ? 'Copied. Paste into your note or message.' : 'Could not copy on this device.';
  });
  if (!moved) return;
  // Keyboard and screen reader users follow on to what has just appeared; the page moves only if it does not fit.
  const card = $app.querySelector('.card');
  card.querySelector('h2').focus({ preventScroll: true });
  const { top, bottom } = card.getBoundingClientRect();
  if (top < 110 || bottom > innerHeight - 70) card.scrollIntoView({ block: 'start' });
}

// ---- cases, about ----
// Two choices show as buttons, longer fixed lists as a drop-down, everything else as a number.
function calcField([f, label, unit, choices]) {
  const score = f !== 'drug' && f !== 'rf';
  if (choices?.length === 2 && choices.every(([, t]) => t.length < 14)) return `<div class="choice"><span>${esc(label)}</span><span class="seg" role="radiogroup" aria-label="${esc(label)}">${choices.map(([v, t]) => `<label><input type="radio" name="${f}" value="${v}"><span>${esc(t)}</span></label>`).join('')}</span></div>`;
  if (choices) return `<label class="pick">${esc(label)}<select name="${f}"><option value="">Choose</option>${choices.map(([v, t]) => `<option value="${v}">${score ? `${v} · ` : ''}${esc(t)}</option>`).join('')}</select></label>`;
  return `<label>${esc(label)} <span class="muted">${esc(unit)}</span><input name="${f}" inputmode="decimal" type="number" step="any" min="0"></label>`;
}

const TOOL_KEY = 'ahc.toolFavs';
const USE_KEY = 'ahc.toolUse.v1';
const getToolUse = () => { try { return JSON.parse(localStorage.getItem(USE_KEY) || '{}'); } catch { return {}; } };
const RECENT_TOOLS_KEY = 'ahc.toolRecent.v1'; // names of tools only, never what was typed
const getToolRecent = () => { try { return JSON.parse(localStorage.getItem(RECENT_TOOLS_KEY) || '[]'); } catch { return []; } };
const countUse = (key) => {
  const use = getToolUse();
  use[key] = (use[key] || 0) + 1;
  const recent = [key, ...getToolRecent().filter((k) => k !== key)].slice(0, 12);
  try { localStorage.setItem(USE_KEY, JSON.stringify(use)); localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(recent)); } catch { /* private mode */ }
};
const getToolFavs = () => { try { return JSON.parse(localStorage.getItem(TOOL_KEY) || '[]'); } catch { return []; } };

// Every calculator and own-work reference table, in the order Tools lists them.
function toolItems() {
  const calcCard = (k, c) => `<details class="refcard" name="tool"><summary>${esc(SHORT[k] || c.title)} <span class="who">${CHILD_GROUPS.includes(c.group) ? 'Child' : 'Adult'}</span></summary><form class="calc" data-calc="${k}" autocomplete="off">
    ${[PAEDS_GROUP, DOSE_GROUP, PHC_GROUP, PAEDS_DOSE_GROUP, PHC_DOSE_GROUP].includes(c.group) ? '<p class="kidtag">Children only</p>' : ''}${c.fields.map(calcField).join('')}
    <h3 class="calc-h">Result <span class="muted">a calculation, not a treatment decision</span></h3><output class="calc-out empty" aria-live="polite">Enter values</output>${c.notes ? `<h3 class="calc-h">Before you use it</h3><ul class="calc-notes">${c.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}<h3 class="calc-h">Formula and source</h3><p class="muted src">${esc(c.source)}${c.link ? ` <a href="${c.link[0]}" target="_blank" rel="noopener">${esc(c.link[1])}</a>` : ''}</p></form></details>`;
  return [
    ...CALC_GROUPS_FOR[guide].flatMap((g) => Object.entries(allCalcs).filter(([, c]) => c.group === g).map(([k, c]) => ({ key: `c:${k}`, group: g, title: c.title, short: SHORT[k], words: [c.source, ...c.fields.flatMap(([, label, , choices]) => [label, ...(choices || []).map(([, t]) => t)])].join(' '), html: calcCard(k, c) }))),
    // Paediatric tables only in paediatrics; primary care also lists the adult ones, under a warning.
    ...Object.entries({ ...TOOL_TABLES, ...FIGURES }).filter(([, f]) => (guide === 'paeds' ? f.guide === 'paeds' : !f.guide || f.guide === guide) && f.kind !== 'placeholder' && f.permission === 'own-work').map(([id, f]) => ({ key: `r:${id}`, group: 'Reference tables', title: f.title, short: SHORT[id], html: `<details class="refcard" name="tool"><summary>${esc(SHORT[id] || f.title)}</summary>${figureHtml(id)}</details>` })),
  ];
}

// A card with its star. Starring saves, then lets the page rearrange itself.
function toolRow(item, favs, changed) {
  const el = document.createElement('div');
  el.className = 'toolrow';
  el.innerHTML = `${item.html}<button class="star" aria-label="Favourite ${esc(item.title)}"></button>`;
  const star = el.lastElementChild;
  // Opening a card counts as using it, for the frequent list on the home screen.
  el.querySelector('details').addEventListener('toggle', (e) => { if (e.target.open) countUse(item.key); });
  const show = () => { const on = favs.has(item.key); star.textContent = on ? '★' : '☆'; star.setAttribute('aria-pressed', on); };
  show();
  star.onclick = () => {
    if (!favs.delete(item.key)) favs.add(item.key);
    localStorage.setItem(TOOL_KEY, JSON.stringify([...favs]));
    show();
    changed();
  };
  const form = el.querySelector('.calc');
  if (form) {
    fillPatient(form);
    form.addEventListener('input', () => { markTyped(); touchPatient(); showResult(form); showChanged(form); });
  }
  return el;
}

const CHILD_GROUPS = [PAEDS_GROUP, DOSE_GROUP, PHC_GROUP, PAEDS_DOSE_GROUP, PHC_DOSE_GROUP];

function showResult(form) {
  const calc = allCalcs[form.dataset.calc];
  const values = Object.fromEntries(new FormData(form));
  const answer = calc.run(values);
  const out = form.querySelector('output');
  out.classList.toggle('empty', answer === null);
  if (answer === null) { out.textContent = explain(calc.fields, values); return; }
  out.innerHTML = splitResult(answer).map(({ line, kind }) => `<span class="${kind}">${kind === 'caution' ? '<b aria-hidden="true">⚠ </b>' : ''}${esc(line)}</span>`).join('\n');
}

function resetCalc(form) {
  form.reset();
  const out = form.querySelector('output');
  out.classList.add('empty');
  out.textContent = 'Enter values';
  fillPatient(form);
}

// ---- one patient at a time ----
const LAPSED_CALC = 'Numbers cleared after 15 minutes without use, in case this is a new patient.';
let restartFlow = false; // New patient was tapped in a calculator opened over a guided flow
/** Empties every calculator on screen, so a new patient never inherits the last one's numbers. */
function forgetPatient(note = '') {
  clearPatient();
  clearTyped();
  refreshPatient(note);
}
function refreshPatient(note = '') {
  document.querySelectorAll('form[data-calc]').forEach(resetCalc);
  document.querySelectorAll('.patientbar').forEach((el) => el.repaint(note));
}
const checkNumbers = () => { if (calcLapsed()) forgetPatient(LAPSED_CALC); };
for (const ev of ['pointerdown', 'keydown', 'focusin']) document.addEventListener(ev, checkNumbers, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkNumbers(); });
setInterval(checkNumbers, 30000);

// Says when a filled number has been typed over, so the line above never vouches for it.
function showChanged(form) {
  const el = form.querySelector('.patfill.on');
  if (!el) return;
  const labels = changedFrom(allCalcs[form.dataset.calc].fields, el.filled, Object.fromEntries(new FormData(form)));
  el.classList.toggle('edited', labels.length > 0);
  el.textContent = labels.length ? `Changed here: ${labels.join(', ')}. The patient details above still say ${el.who}.` : `Filled from patient: ${el.who}`;
}

// The patient's values go into each matching calculator, with a line saying whose they are.
function fillPatient(form) {
  const calc = allCalcs[form.dataset.calc];
  form.querySelector('.patfill')?.remove();
  const patient = getPatient();
  const { values, blocked } = fillFor(calc.fields, CHILD_GROUPS.includes(calc.group), patient);
  if (!patient || (!blocked && !Object.keys(values).length)) return;
  const el = document.createElement('p');
  el.className = 'patfill';
  if (blocked) el.textContent = blocked;
  else {
    el.classList.add('on');
    el.filled = values;
    el.who = `${patient.ageText}, ${patient.kg} kg`;
    el.textContent = `Filled from patient: ${el.who}`;
    for (const [name, value] of Object.entries(values)) {
      const field = form.elements[name];
      if (field) field.value = value;
    }
  }
  form.prepend(el);
  if (!blocked) showResult(form);
}

function patientBox() {
  const el = document.createElement('div');
  el.className = 'patientbar';
  const paint = (note = '') => {
    const p = getPatient();
    el.innerHTML = `<details class="patient"><summary>${p ? `Patient: ${esc(p.ageText)}, ${p.kg} kg${p.sex ? `, ${p.sex === 'm' ? 'male' : 'female'}` : ''}${p.cr ? `, creatinine ${p.cr}` : ''}` : 'Patient details (optional)'}</summary>
      <form class="calc" autocomplete="off">
      <label>Age <input name="age" type="number" step="any" min="0" inputmode="decimal"><select name="unit" aria-label="Age unit"><option>years</option><option>months</option><option>days</option></select></label>
      <label>Weight <span class="muted">kg</span><input name="kg" type="number" step="any" min="0" inputmode="decimal"></label>
      <label>Creatinine <span class="muted">µmol/L</span><input name="cr" type="number" step="any" min="0" inputmode="decimal"></label>
      <label class="pick">Sex <select name="sex"><option value="">Not given</option><option value="m">Male</option><option value="f">Female</option></select></label>
      <p class="err" role="alert"></p>
      <p><button class="btn primary">Use for this patient</button></p>
      <p class="muted src">Held in memory only, never saved. Cleared after 15 minutes without use or when the app is closed. Do not enter names or folder numbers.</p></form></details>
      <button type="button" class="btn newpatient">New patient</button><p class="patnote" role="status">${esc(note)}</p>`;
    el.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const problem = setPatient(Object.fromEntries(new FormData(e.target)));
      if (problem) { el.querySelector('.err').textContent = problem; return; }
      clearTyped();
      refreshPatient();
      el.querySelector('summary').focus({ preventScroll: true });
    };
    el.querySelector('.newpatient').onclick = () => {
      if (flowShown()) restartFlow = true;
      forgetPatient('Cleared. Ready for a new patient.');
      el.querySelector('.newpatient').focus({ preventScroll: true });
    };
  };
  el.repaint = paint;
  paint();
  return el;
}

// A point where the guideline is unclear, contradicts itself or is silent, shown on the page until a doctor decides it.
function openHtml(topic) {
  const { open } = reviewState(topic, GUIDES[guideOf(topic)].edition);
  return open ? `<div class="openq" role="note" aria-label="Open question"><h2>Waiting for a doctor's decision</h2><p>${esc(open)}</p><p class="muted">Check the printed guideline page before acting on this point.</p></div>` : '';
}

function reviewHtml(topic) {
  const r = reviewState(topic, GUIDES[guideOf(topic)].edition);
  const signed = r.reviewer ? ` · ${esc(r.reviewer)}, ${esc(r.reviewedOn)}` : '';
  const src = Object.values(topic.sources)[0];
  // The date of the text this topic uses: its own chapter file where that is newer than the book.
  const dated = src.newer ? src.chapterVersion : r.edition.match(/updated ([^,]+)/)?.[1];
  const where = [`STG ${src.section.match(/^[\d.]+/)?.[0] || src.section}`, src.page && `p. ${src.page}`, dated].filter(Boolean).join(' · ');
  return `<details class="muted review"><summary>${esc(where)}<span class="state ${r.state}">${esc(r.label)}${signed}</span></summary>
    <p>Source: ${esc(r.edition)}, ${esc(r.section)}, page ${esc(r.page)}.<br>${r.checkedOn
      ? `Compared with the source by AI on ${esc(r.checkedOn)}: ${esc(r.scope)}.`
      : 'No step-by-step comparison with the source is on record.'}${r.open ? `<br>Unresolved: ${esc(r.open)}` : ''}${r.reviewer ? '' : '<br>No clinician has reviewed this topic.'}</p></details>`;
}

// Calculators and tables open over the page being read, so the reader keeps their place.
const toolPop = document.getElementById('toolpop');
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#/tools"][href*="?open="]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const [path, key] = link.getAttribute('href').split('?open=');
  const item = toolItems().find((i) => i.key === `${path.endsWith('/ref') ? 'r' : 'c'}:${key}`);
  if (!item) return;
  e.preventDefault();
  const row = toolRow(item, new Set(getToolFavs()), () => {});
  const card = row.querySelector('details');
  card.open = true;
  // The heading is a title here, not a fold.
  card.querySelector('summary').onclick = (ev) => ev.preventDefault();
  toolPop.querySelector('div').replaceChildren(...(item.key.startsWith('c:') ? [patientBox()] : []), row);
  toolPop.showModal();
  if (!history.state?.tool) history.pushState({ place: placeKey, tool: true }, '');
  toolPop.scrollTop = 0;
});
window.addEventListener('hashchange', () => toolPop.close());
// An open tool is a step in the history, so going back closes it and stays on the page.
toolPop.addEventListener('close', () => { if (history.state?.tool) history.back(); });
window.addEventListener('popstate', () => { if (!history.state?.tool && toolPop.open) toolPop.close(); });

function savedTools() {
  const favs = new Set(getToolFavs());
  const section = document.createElement('section');
  section.innerHTML = '<h2>Saved tools</h2>';
  const hideIfEmpty = () => { section.hidden = !section.querySelector('.toolrow'); };
  toolItems().filter((i) => favs.has(i.key)).forEach((i) => {
    const el = toolRow(i, favs, () => { el.remove(); hideIfEmpty(); });
    section.append(el);
  });
  hideIfEmpty();
  return section;
}

const openToolGroups = new Set(); // groups left open, until the app is closed
function viewTools(tab, openKey) {
  const refs = tab === 'ref';
  const favs = new Set(getToolFavs());
  const items = toolItems().filter((i) => i.key.startsWith(refs ? 'r:' : 'c:'));
  const groups = [...new Set(items.map((i) => i.group))];
  const topicLinks = { ...TOOL_LINKS, ...KID_TOOL_LINKS, ...PHC_TOOL_LINKS, ...DOSE_LINKS };
  const index = items.map((i) => ({ key: i.key, words: toolWords(i, (refs ? [] : topicLinks[i.key.slice(2)] || []).map((id) => byId(id)?.title)) }));
  const recent = getToolRecent().map((k) => items.find((i) => i.key === k)).filter(Boolean).slice(0, 4);
  const what = refs ? 'table' : 'calculator';
  $app.innerHTML = `<h1>Tools</h1>
  ${guide === 'phc' ? '<p class="newer">Items marked Child are primary care guidance. All other calculators and tables here are adult hospital ones: do not use them for children.</p>' : ''}${guide === 'paeds' ? '<p class="newer">Children only. Adult calculators are not shown in this guide.</p>' : ''}<nav class="tabs" aria-label="Tool type"><a href="#/tools" ${!refs ? 'aria-current="page"' : ''}>Calculators</a><a href="#/tools/ref" ${refs ? 'aria-current="page"' : ''}>Reference</a></nav>
  <input class="search" id="toolq" type="search" placeholder="Find a ${what}" aria-label="Find a ${what}" autocomplete="off"><p class="muted" id="toolcount" role="status"></p>
  ${recent.length ? `<section id="recenttools"><h2>Recently used</h2><div class="quicktools">${recent.map((i) => `<a href="#/tools${refs ? '/ref' : ''}?open=${i.key.slice(2)}">${esc(i.short || i.title)}</a>`).join('')}</div></section>` : ''}
  <section id="favs"><h2>Favourites</h2><div class="rows"></div></section>
  ${groups.map((g) => `<details class="toolgroup" data-group="${esc(g)}" ${groups.length === 1 || openToolGroups.has(g) ? 'open' : ''}><summary><h2>${esc(g)}</h2> <span class="muted"></span></summary><div class="rows"></div></details>`).join('')}
  ${refs ? '' : '<p class="muted">Calculators work from the guideline figures named under each one. Check every result before prescribing. Not yet checked by a clinician.</p>'}`;
  const boxes = [$app.querySelector('#favs'), ...$app.querySelectorAll('.toolgroup')];
  const q = $app.querySelector('#toolq');
  // Rows are moved, not redrawn, so typed calculator values survive starring and searching.
  const place = () => {
    rows.forEach((r) => $app.querySelector(favs.has(r.key) ? '#favs .rows' : `[data-group="${CSS.escape(r.group)}"] .rows`).append(r.el));
    show();
  };
  const show = () => {
    const found = findTools(index, q.value);
    rows.forEach((r) => (r.el.hidden = Boolean(found && !found.has(r.key))));
    boxes.forEach((b) => {
      const n = b.querySelectorAll('.toolrow:not([hidden])').length;
      b.hidden = !n;
      if (b.id === 'favs') return;
      b.querySelector('summary span').textContent = n;
      b.open = found ? true : groups.length === 1 || openToolGroups.has(b.dataset.group);
    });
    const last = $app.querySelector('#recenttools');
    if (last) last.hidden = Boolean(found);
    $app.querySelector('#toolcount').textContent = !found ? '' : found.size ? `${found.size} found` : `No ${what} found in this guide. Try another word, or the other guides at the top.`;
  };
  $app.querySelectorAll('.toolgroup > summary').forEach((s) => s.addEventListener('click', () => {
    const { open, dataset } = s.parentElement;
    if (!q.value.trim()) openToolGroups[open ? 'delete' : 'add'](dataset.group);
  }));
  const rows = items.map((i) => ({ ...i, el: toolRow(i, favs, place) }));
  place();
  q.oninput = show;
  if (!refs) $app.querySelector('nav.tabs').after(patientBox());
  const card = rows.find((r) => r.key === `c:${openKey}` || r.key === `r:${openKey}`)?.el;
  if (card) {
    const group = card.closest('.toolgroup');
    if (group) { openToolGroups.add(group.dataset.group); group.open = true; }
    card.querySelector('details').open = true;
    requestAnimationFrame(() => card.scrollIntoView({ block: 'start' }));
  }
}

function viewAbout() {
  const TOPICS = topicsIn(guide), EDITION = GUIDES[guide].edition;
  const rows = TOPICS.flatMap((t) => Object.entries(t.sources).map(([k, s]) => ({ t, k, s })));
  const unver = rows.filter((r) => !r.s.verified).length;
  const states = TOPICS.map((t) => reviewState(t, EDITION).state);
  $app.innerHTML = `<h1>Sources and review</h1>
    <p><strong>STGkit</strong>: South African clinical guidelines and bedside tools. Not endorsed by the National Department of Health or any hospital.</p>
    <div class="banner urgent"><h2>Review status</h2><ul>${Object.entries(STATES).map(([k, label]) => `<li>${esc(label)}: ${states.filter((s) => s === k).length} of ${TOPICS.length} topics</li>`).join('')}<li>Comparisons with the source were made by AI. They are not clinical review. Each topic shows its own state at the foot of the page.</li><li>${unver} of ${rows.length} source rows are author notes not found in the STG text (shown as unverified).</li></ul></div>
    <h2>Official guideline</h2>${officialLinks(EDITION)}<h2>Guideline edition</h2><p>${esc(editionStatus(EDITION.updated).text)}</p><p>${esc(EDITION.title)}<br>${esc(EDITION.edition)}<br>Updates / errata recorded: ${EDITION.updates.length || 'none yet'}</p>
    <h2>Medicines list</h2><p>The Medicines section comes from the Department of Health consolidated EML spreadsheet (V3.0, 30 September 2026): <a href="${EML_PAGE}" target="_blank" rel="noopener">${EML_PAGE.replace('https://', '')}</a>. It lists which medicines are approved in the public sector, not how to use them. Each line shows its spreadsheet row number.</p><p class="muted" id="build"></p><h2>Reuse permissions</h2><ul>${REUSE.filter((r) => !r.item.includes("APC")).map((r) => `<li><strong>${esc(r.item)}</strong>: ${esc(r.status)}. ${esc(r.note)}</li>`).join('')}</ul>`;
  showVersion(document.getElementById('build'));
}

// A reloaded page comes back with its search, guide and scroll position.
if (reopened && !location.hash.startsWith('#/topic/')) { setGuide(reopened.guide); libState = { q: reopened.q }; }
route();
announce();
if (reopened?.q) settle = reopened.y;
if (reopened) requestAnimationFrame(() => window.scrollTo(0, reopened.y));
initInstall(document.getElementById('install'));
document.querySelector('.skip').onclick = (e) => { e.preventDefault(); $app.focus(); };
