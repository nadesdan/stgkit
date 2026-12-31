import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EML } from '../data/eml.js';
import { buildIndex, searchMeds, suggest, typedName, topicLinker, byTopic, stepsNaming, isAntibiotic, conflictOf, PUBS } from '../js/eml.js';
import { CLASS_NAMES } from '../data/synonyms.js';
import { EML_CONFLICTS } from '../data/eml-conflicts.js';
import { EML_LINKS, EML_LINK_FIXES, STEP_NAMES } from '../data/eml-links.js';
import { viewMedicines } from '../js/medicines-view.js';
import { esc } from '../js/topic-view.js';
import { ALL_TOPICS, findTopic } from '../data/guides.js';

const index = buildIndex(EML);
const all = index.meds.flatMap((m) => m.uses);

test('every spreadsheet row with a medicine name is kept, with its row number', () => {
  assert.equal(all.length, 5226);
  assert.equal(new Set(all.map((u) => u.row)).size, all.length, 'row numbers are unique');
  assert.ok(all.every((u) => u.row >= 2 && PUBS[u.pub] && u.disorder));
  assert.equal(new Set(index.meds.map((m) => m.slug)).size, index.meds.length, 'slugs are unique');
});

test('values are the spreadsheet\'s own', () => {
  const albumin = index.bySlug.get('albumin').uses[0];
  assert.deepEqual([albumin.row, albumin.pub, albumin.dose, albumin.form, albumin.interval, albumin.prescriber], [2, 'adult', '40g (20%)', 'Solution', 'single dose', 'Doctor']);
  const amox = index.bySlug.get('amoxicillin').uses.find((u) => u.row === 4);
  assert.equal(amox.dose, '1g');
  assert.equal(amox.aware, 'Access');
});

test('names that differ only in capitals are one medicine', () => {
  for (const [a, b] of [['Anti-D immunoglobulin', 'Anti-D Immunoglobulin'], ['Potassium chloride', 'Potassium Chloride']]) {
    assert.equal(index.meds.filter((m) => m.uses.some((u) => true) && m.name.toLowerCase() === a.toLowerCase()).length, 1, `${a} / ${b}`);
  }
});

test('disorder numbers are only kept when they are text with dots', () => {
  assert.ok(all.every((u) => u.disNo === '' || /^\d+(\.\d+)+$/.test(u.disNo)));
});

test('search finds by name, class, condition and ICD-10, and filters by level', () => {
  assert.ok(searchMeds(index, 'amoxicillin').length >= 2);
  assert.ok(searchMeds(index, 'hypertension').length > 5);
  assert.ok(searchMeds(index, 'antibacterial').length > 10);
  const paeds = searchMeds(index, 'hypertension', 'paeds');
  assert.ok(paeds.length > 0 && paeds.every((m) => m.pubs.includes('paeds')));
  assert.equal(searchMeds(index, 'zzzz-no-such').length, 0);
});

test('every topic link goes to a real topic of the same guide', () => {
  const link = topicLinker(ALL_TOPICS);
  let n = 0; let without = 0;
  const other = new Set();
  for (const u of all.filter((x) => x.pub !== 'tq')) {
    const hits = link(u);
    if (hits.length) n++; else without++;
    for (const t of hits) {
      const topic = findTopic(t.id);
      assert.ok(topic, t.id);
      assert.equal(topic.guide || 'adult', u.pub);
      if (t.section) {
        assert.equal(String(topic.sources.main.chapterNo), u.chapterNo);
        assert.ok(u.disNo === t.section || u.disNo.startsWith(t.section + '.'), `${u.disNo} vs ${t.section}`);
      } else if (String(topic.sources.main.chapterNo) !== u.chapterNo) other.add(t.id);
    }
  }
  assert.ok(n > 5000 && without < 30, `${n} rows link, ${without} do not`);
  // Topics that live in another chapter than the spreadsheet says: the TB chapters, emergencies and acute heart failure.
  assert.deepEqual([...other].sort(), ['acute-heart-failure', 'phc-status-epilepticus', 'phc-tb-adult', 'phc-tb-child', 'phc-tb-inh-resistant', 'phc-tb-preventive-child', 'tb-cryptococcal-meningitis', 'tuberculosis', 'tuberculosis-resistant']);
});

test('every listed link names real topics and is used', () => {
  const rows = all.filter((x) => x.pub !== 'tq');
  for (const list of [EML_LINK_FIXES, EML_LINKS]) for (const [key, rules] of Object.entries(list)) {
    const here = rows.filter((u) => `${u.pub} ${u.chapterNo}` === key);
    const used = new Set(here.map((u) => rules.findIndex(([g, w]) => u.group.toLowerCase().startsWith(g.toLowerCase()) && u.disorder.toLowerCase().includes(w.toLowerCase()))));
    rules.forEach(([group, words, ...ids], i) => {
      assert.ok(used.has(i), `${key} ${group} ${words}`);
      assert.ok(ids.length && ids.every((id) => findTopic(id)), ids.join());
    });
  }
  for (const name of Object.keys(STEP_NAMES)) assert.ok(index.meds.some((m) => m.name === name), name);
});

test('rows whose number points at the wrong topic go to the right one', () => {
  const link = topicLinker(ALL_TOPICS);
  const to = (pub, disNo, words) => {
    const us = all.filter((u) => u.pub === pub && u.disNo === disNo && u.disorder.includes(words));
    assert.ok(us.length, `${pub} ${disNo} ${words}`);
    return [...new Set(us.flatMap((u) => link(u).map((t) => t.id)))].join();
  };
  assert.equal(to('paeds', '5.2.2', 'Cellulitis'), 'paed-cellulitis');
  assert.equal(to('paeds', '5.2.1', 'Steven Johnson'), 'paed-sjs');
  assert.equal(to('paeds', '5.2.1', 'Erythema Multiforme'), 'paed-erythema-multiforme');
  assert.equal(to('paeds', '10.2.1', 'Non-severe Tuberculosis'), 'paed-tb');
  assert.equal(to('paeds', '10.2.2', 'Severe Tuberculosis'), 'paed-tb');
  assert.equal(to('paeds', '10.3', 'Miliary'), 'paed-tbm');
  assert.equal(to('paeds', '19.5.4', 'Hepatitis B'), 'paed-neonatal-exposures');
  assert.equal(to('phc', '21.1.3.4', 'Snakebites'), 'phc-snakebite');
  assert.equal(to('phc', '17.3.4.2.4', 'Pneumocystis'), 'phc-pcp');
  assert.equal(to('adult', '14.8.1.1', 'Tuberculosis'), 'tb-cryptococcal-meningitis');
  assert.equal(to('adult', '20.12.3', 'Cardiogenic'), 'shock-cardiogenic-neurogenic');
  assert.equal(to('adult', '3.2.5', 'Peripheral'), 'cardiovascular-risk');
});

test('a step that uses the short name counts as naming the medicine', () => {
  const names = (name, id) => stepsNaming(index.meds.find((m) => m.name === name), findTopic(id)).length;
  assert.ok(names('Rifampicin/Isoniazid/Pyrazinamide/Ethambutol', 'tuberculosis') && names('Rifampicin/Isoniazid', 'tuberculosis'));
  assert.ok(names('Anti-D immunoglobulin', 'antenatal-problems') && names('Benzathine benzylpenicillin', 'pregnancy-infections'));
  assert.equal(names('Factor IX concentrate', 'paed-von-willebrand'), 0);
});

test('the offline cache lists the medicines data', () => {
  assert.ok(readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes('data/eml.js'));
});

test('every row that differs from the STG is still the row that was checked', () => {
  assert.deepEqual(Object.keys(EML_CONFLICTS).map(Number).sort((a, b) => a - b), [974, 1477, 3207, 3630, 4505, 4507]);
  for (const [row, c] of Object.entries(EML_CONFLICTS)) {
    const m = index.meds.find((x) => x.uses.some((u) => u.row === Number(row)));
    const u = m.uses.find((x) => x.row === Number(row));
    assert.equal(m.name, c.name, row);
    assert.equal(`${u.dose} ${u.interval}`, c.was, row);
    assert.equal(conflictOf(u), c);
    assert.ok(c.about && c.stg && /STG \d+\.\d+.*, page \d+\.\d+$/.test(c.at), row);
  }
});

// The page as built, so the checks cover what a reader sees. Its level buttons need a real page; each guide opens on its own level.
const page = async (slug, guide = 'phc') => {
  const app = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] };
  await viewMedicines({ app, esc, guide, slug, topics: ALL_TOPICS });
  return app.innerHTML;
};
const link = topicLinker(ALL_TOPICS);

test('a medicine page shows the STG wording for those rows', async () => {
  for (const [row, c] of Object.entries(EML_CONFLICTS)) {
    const m = index.meds.find((x) => x.name === c.name);
    const u = m.uses.find((x) => x.row === Number(row));
    const html = await page(m.slug, u.pub);
    assert.ok(html.includes(esc(c.stg)) && html.includes(esc(c.at)) && html.includes(esc(c.about)), row);
  }
  const newborn = await page('ceftriaxone');
  assert.ok(newborn.includes('jaundice has been excluded') && newborn.includes('even if jaundiced') && !newborn.includes('jaundice excluded'));
});

test('no spreadsheet dose reaches a medicine page', async () => {
  // Entries known to be wrong: a unit slip, a dose meant for another medicine, and the older doses.
  for (const [slug, guide, wrong] of [['paracetamol', 'paeds', '15ml/kg'], ['piperacillin-tazobactam', 'adult', '4.5mg'], ['anti-d-immunoglobulin', 'adult', '0.1mg/kg 4 hourly'], ['anti-d-immunoglobulin', 'adult', '100mcg single'], ['ciprofloxacin', 'paeds', '15ml/kg'], ['gentamicin', 'adult', '450mg']]) {
    assert.ok(index.bySlug.get(slug).uses.some((u) => `${u.dose} ${u.interval}`.startsWith(wrong)), `${slug} ${wrong} is in the spreadsheet`);
    assert.ok(!(await page(slug, guide)).includes(wrong), `${slug} ${wrong}`);
  }
  // Nor any other: everything on the page outside the steps and the STG quotations is free of amounts from the dose column.
  for (const m of index.meds) {
    const pub = m.pubs[0];
    if (pub === 'tq') continue;
    const html = (await page(m.slug, pub)).replace(/<div class="stgsteps">[\s\S]*?<\/ul><\/div>/g, '').replace(/<div class="stgsays">[\s\S]*?<\/div>/g, '');
    for (const u of m.uses.filter((x) => x.pub === pub && x.dose && !x.disorder.includes(x.dose))) {
      const line = `${u.dose}, ${u.interval}`;
      assert.ok(!html.includes(esc(line)) && !html.includes(esc(`${u.form}, ${u.dose}`)), `${m.name} row ${u.row}`);
    }
  }
});

test('every row is still on the page of its level, with its condition', async () => {
  for (const guide of ['phc', 'adult', 'paeds']) for (const m of index.meds.filter((x) => x.pubs.includes(guide))) {
    const html = await page(m.slug, guide);
    for (const u of m.uses.filter((x) => x.pub === guide)) {
      assert.ok(html.includes(`Row ${u.row}: `), `${m.name} row ${u.row}`);
      assert.ok(html.includes(`>${esc(conflictOf(u)?.about || u.disorder)}<`) || html.includes(`>${esc(conflictOf(u)?.about || u.disorder)} <`), `${m.name} ${u.disorder}`);
    }
  }
});

test('steps are shown whole, and only from a topic that covers the row', () => {
  let shown = 0;
  for (const m of index.meds) for (const pub of m.pubs) {
    const { groups, bare } = byTopic(m, pub, link, findTopic);
    const rows = new Set([...groups.flatMap((g) => g.uses), ...bare].map((u) => u.row));
    assert.equal(rows.size, m.uses.filter((u) => u.pub === pub).length, `${m.name} ${pub}`);
    for (const g of groups) {
      assert.equal(g.topic.guide || 'adult', pub);
      const all = Object.values(g.topic.sections).flat();
      for (const x of g.steps) { shown++; assert.ok(all.includes(x)); }
    }
  }
  assert.ok(shown > 1000);
});

test('a step counts only when it names this medicine, not a mixture or a drug class', () => {
  const step = (t) => ({ sections: { management: [{ t }] } });
  const names = (slug, t) => stepsNaming(index.bySlug.get(slug), step(t)).length === 1;
  assert.ok(names('amoxicillin', 'Amoxicillin 1 g 8-hourly.'));
  assert.ok(!names('amoxicillin', 'Amoxicillin/clavulanate 875/125 mg 12-hourly.'));
  assert.ok(names('amoxicillin-clavulanic-acid', 'Amoxicillin/clavulanate 875/125 mg 12-hourly.'));
  assert.ok(!names('calcium', 'Stop the calcium channel blocker.'));
  assert.ok(names('calcium', 'Calcium gluconate 10% 10 mL IV.'));
  assert.ok(names('furosemide', 'Furosemide 40 mg IV.'));
  assert.ok(names('adrenaline-epinephrine', 'Nebulised adrenaline 1:1000 2 mL.'));
});

test('the DKA potassium warning is with the insulin steps, before any dose', async () => {
  const html = await page('insulin', 'adult');
  const card = html.slice(html.indexOf('#/topic/diabetic-ketoacidosis"'));
  const words = card.replace(/<[^>]*>/g, '');
  const warning = words.indexOf('Check potassium before starting insulin');
  assert.ok(warning > 0 && words.indexOf('50 units') > warning);
  assert.ok(card.includes('<li class="warning">'));
});

test('antibiotics are told apart, and their page says other medicines may be needed', async () => {
  assert.ok(isAntibiotic(index.bySlug.get('ceftriaxone')) && !isAntibiotic(index.bySlug.get('albumin')));
  assert.match(await page('ceftriaxone'), /other medicines may be needed/);
});

test('the Medicines page finds a medicine by brand or older name', () => {
  for (const [q, name] of [['Panado', 'Paracetamol'], ['panad', 'Paracetamol'], ['Lasix', 'Furosemide'], ['frusemide', 'Furosemide'], ['Allergex', 'Chlorphenamine']]) {
    const found = searchMeds(index, q);
    assert.deepEqual(found.map((m) => m.name), [name], q);
  }
  assert.equal(typedName(index.bySlug.get('furosemide'), 'frusemide'), 'frusemide');
  assert.equal(typedName(index.bySlug.get('furosemide'), 'Lasix'), null, 'a brand is not another name');
  assert.equal(typedName(index.bySlug.get('paracetamol'), 'paracetamol'), null);
});

test('the medicines search puts the medicine typed first, then its class', () => {
  const names = (q, pub, aware) => searchMeds(index, q, pub, aware).map((m) => m.name);
  for (const [q, first] of [['insulin', 'Insulin'], ['amoxicillin', 'Amoxicillin'], ['morphine', 'Morphine'], ['calcium', 'Calcium'], ['adrenaline', 'Adrenaline (epinephrine)']]) assert.equal(names(q)[0], first, q);
  assert.deepEqual(names('statins'), ['Atorvastatin', 'Rosuvastatin', 'Simvastatin', ...names('statins').slice(3)]);
  assert.ok(!names('statins').includes('Nystatin') && !names('diuretics').includes('Desmopressin'));
  assert.ok(names('nystatin').includes('Nystatin') && names('mycin').length > 5, 'part of a name still works');
  for (const [a, b] of [['ACE-inhibitor', 'acei'], ['ppi', 'PPIs'], ['anti-epileptic', 'anticonvulsants'], ['cephalosporin', 'cephalosporins']]) {
    assert.ok(names(a).length > 1, a); assert.deepEqual(names(a).slice(0, 2), names(b).slice(0, 2), `${a} ${b}`);
  }
});

test('the AWaRe filter and words list only that group', () => {
  for (const group of ['Access', 'Watch', 'Reserve']) {
    const found = searchMeds(index, '', null, group);
    assert.ok(found.length && found.every((m) => m.aware.includes(group)), group);
    assert.ok(found.length <= searchMeds(index, group.toLowerCase()).length, group);
  }
  assert.ok(searchMeds(index, 'pneumonia', 'adult', 'Watch').every((m) => m.aware.includes('Watch') && m.pubs.includes('adult')));
});

test('a misspelt medicine is offered, never swapped', () => {
  for (const [q, to] of [['ceftriaxne', 'ceftriaxone'], ['amoxicilin', 'amoxicillin'], ['asprin', 'aspirin'], ['digoxn', 'digoxin']]) {
    assert.equal(searchMeds(index, q).length, 0, q);
    assert.deepEqual(suggest(index, q, ALL_TOPICS), [to]);
  }
  assert.deepEqual(suggest(index, 'zzzzzz', ALL_TOPICS), []);
});

test('every usual class name leads to a class in the spreadsheet', () => {
  for (const [word, name] of Object.entries(CLASS_NAMES)) assert.ok(searchMeds(index, word).length && (/ antibiotic$/.test(name) || index.meds.some((m) => [...m.classes, ...m.subclasses].some((c) => c.includes(name)))), word);
});
