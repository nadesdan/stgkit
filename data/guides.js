// The guides held by the app. Each keeps its own topics, doses and references.
import { TOPICS, SPECIALTIES } from './topics.js';
import { PHC_TOPICS, PHC_EXCERPTS } from './phc.js';
import { PAEDS_TOPICS, PAEDS_EXCERPTS } from './paeds.js';
import { EXCERPTS } from './excerpts.js';
import { EDITION } from './sources.js';
import { isEmergency as adultEmergency } from './emergency-ids.js';
import { FIND_ALIASES } from './find-aliases.js';
import { resolveId } from '../js/hospital.js';

const PHC_EDITION = {
  id: 'phc',
  title: 'Primary Healthcare Standard Treatment Guidelines and Essential Medicines List',
  edition: '2025-2029 review cycle, updated 21 December 2026',
  updated: '2026-12-21',
  publisher: EDITION.publisher,
  url: 'https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf',
  page: EDITION.page,
  updates: [],
};

const PAEDS_EDITION = {
  id: 'paeds',
  title: 'Paediatric Hospital Level Standard Treatment Guidelines and Essential Medicines List',
  edition: '2025-2029 review cycle, updated July 2026, with newer chapters 1, 8, 10, 14 and 15',
  updated: '2026-07-01',
  publisher: EDITION.publisher,
  url: 'https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf',
  page: EDITION.page,
  updates: ['Erratum 8 April 2026, included in the July 2026 text'],
};

const specialtiesOf = (topics) => ['Emergency', ...[...new Set(topics.map((t) => t.specialty))].filter((s) => s !== 'Emergency').sort()];

export const ALL_TOPICS = [...TOPICS, ...PHC_TOPICS, ...PAEDS_TOPICS]
  .map((t) => (FIND_ALIASES[t.id] ? { ...t, aliases: [...(t.aliases || []), ...FIND_ALIASES[t.id]] } : t));
export const ALL_EXCERPTS = { ...EXCERPTS, ...PHC_EXCERPTS, ...PAEDS_EXCERPTS };
export const guideOf = (t) => t.guide || 'adult';
export const findTopic = (id) => { const want = resolveId(id); return ALL_TOPICS.find((t) => t.id === want); };
export const topicsIn = (g) => ALL_TOPICS.filter((t) => guideOf(t) === g);
export const isEmergency = (t) => (guideOf(t) === 'adult' ? adultEmergency(t) : Boolean(t.emergency) || t.specialty === 'Emergency');

export const GUIDES = {
  phc: {
    name: 'Primary care',
    short: 'Primary care',
    brand: 'STGkit',
    basis: 'Based on SA Primary Healthcare STG/EML, December 2026',
    edition: PHC_EDITION,
    specialties: specialtiesOf(PHC_TOPICS),
    emergencies: [['phc-cardiac-arrest-adult', 'Cardiac arrest'], ['phc-anaphylaxis', 'Anaphylaxis'], ['phc-stemi', 'Heart attack'], ['phc-asthma-acute-adult', 'Asthma'], ['phc-stroke', 'Stroke'], ['phc-pph', 'PPH'], ['phc-diarrhoea-child', 'Child dehydration'], ['phc-meningitis', 'Meningitis'], ['phc-shock', 'Shock'], ['phc-status-epilepticus', 'Seizures'],
      ['phc-hypoglycaemia', 'Low glucose'], ['phc-poisoning', 'Poisoning'], ['phc-trauma', 'Trauma'], ['phc-burns', 'Burns'], ['phc-snakebite', 'Snakebite'], ['phc-sexual-assault', 'Sexual assault']],
  },
  adult: {
    name: 'Adult hospital',
    short: 'Adult',
    brand: 'STGkit',
    basis: 'Based on SA Adult Hospital STG/EML, December 2026',
    edition: EDITION,
    specialties: SPECIALTIES,
    emergencies: [['anaphylaxis', 'Anaphylaxis'], ['chest-pain-acs', 'Chest pain'], ['status-epilepticus', 'Seizures'], ['sepsis', 'Sepsis'], ['acute-heart-failure', 'Heart failure'],
      ['hypoglycaemia', 'Low glucose'], ['hyperkalaemia', 'High K+'], ['stroke', 'Stroke'], ['diabetic-ketoacidosis', 'DKA'], ['acute-wheeze', 'Wheeze'], ['upper-gi-bleed', 'GI bleed'], ['poisoning-approach', 'Poisoning']],
  },
  paeds: {
    name: 'Paediatric hospital',
    short: 'Paediatric',
    brand: 'STGkit',
    basis: 'Based on SA Paediatric Hospital STG/EML, 2026',
    edition: PAEDS_EDITION,
    specialties: specialtiesOf(PAEDS_TOPICS),
    emergencies: [['paed-cardiac-arrest', 'Cardiac arrest'], ['paed-neonatal-resus', 'Newborn resus'], ['paed-anaphylaxis', 'Anaphylaxis'], ['paed-shock', 'Shock'], ['paed-status', 'Seizures'], ['paed-sepsis', 'Sepsis'], ['paed-asthma-acute', 'Asthma'], ['paed-croup', 'Croup'],
      ['paed-diarrhoea-shock', 'Dehydration'], ['paed-hypoglycaemia', 'Low glucose'], ['paed-dka', 'DKA'], ['paed-meningitis', 'Meningitis'], ['paed-hyperkalaemia', 'High K+'], ['paed-poisoning', 'Poisoning'], ['paed-burns', 'Burns'], ['paed-foreign-body', 'Choking']],
  },
};

/** Topics linked to this one: those it names, and those that name it. Other guides come first. */
export function linkedTopics(topic) {
  const named = (topic.links || []).map(findTopic).filter(Boolean);
  const naming = ALL_TOPICS.filter((t) => t.links?.includes(topic.id));
  const own = guideOf(topic);
  return [...new Set([...named, ...naming])].filter((t) => t !== topic).sort((a, b) => (guideOf(a) === own) - (guideOf(b) === own));
}
