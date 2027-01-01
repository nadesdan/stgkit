import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../data/topics.js';
import { PAEDS_TOPICS } from '../data/paeds.js';
import { PHC_TOPICS } from '../data/phc.js';
import { calcs } from '../js/calc.js';
import { kidCalcs, DOSE_LINKS } from '../js/kid-calc.js';
import { TOOL_LINKS, KID_TOOL_LINKS, PHC_TOOL_LINKS } from '../data/tool-links.js';
import { findCalcMentions } from '../js/calc-mentions.js';

const links = { ...TOOL_LINKS, ...KID_TOOL_LINKS, ...PHC_TOOL_LINKS, ...DOSE_LINKS };
const all = { ...calcs, ...kidCalcs };
const names = Object.fromEntries(Object.entries(all).map(([k, c]) => [k, [c.title]]));
const strings = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') for (const v of Object.values(o)) strings(v, out); return out; };
const opts = (t) => ({ linked: Object.keys(links).filter((k) => links[k].includes(t.id)), pool: Object.keys(t.guide === 'paeds' ? kidCalcs : t.guide ? all : calcs), names, topicId: t.id });
const MENTION = /\b(?:Tools calculator|(?:calculator|converter)(?: in Tools)?)\b/g;

test('every calculator named in a topic links to a calculator', () => {
  let seen = 0;
  for (const t of [...TOPICS, ...PAEDS_TOPICS, ...PHC_TOPICS]) {
    for (const s of strings(t)) {
      const n = [...s.matchAll(MENTION)].length;
      if (!n) continue;
      seen += n;
      const found = findCalcMentions(s, opts(t));
      assert.equal(found.length, n, `${t.id}: ${s}`);
      for (const f of found) assert.ok(all[f.key], `${t.id}: ${f.key}`);
    }
  }
  assert.ok(seen >= 18, `only ${seen} mentions found`);
});

test('the right calculator, and the words that name it', () => {
  const pick = (id, text) => { const t = [...TOPICS, ...PAEDS_TOPICS].find((x) => x.id === id); return findCalcMentions(text, opts(t)).map((f) => [text.slice(f.start, f.end), f.key]); };
  assert.deepEqual(pick('icu-sepsis', 'Sepsis: infection with a rise in SOFA of 2 or more (SOFA calculator in Tools).'), [['SOFA calculator in Tools', 'sofa']]);
  assert.deepEqual(pick('local-anaesthetic-toxicity', 'Lipid emulsion 20%: 1.5 mL/kg over 1 minute (Tools calculator).'), [['Tools calculator', 'lipidRescue']]);
  assert.deepEqual(pick('post-cardiac-arrest', 'Use the adrenaline infusion calculator for mL/hour.'), [['adrenaline infusion calculator', 'adrenaline']]);
  assert.deepEqual(pick('paed-annex-asthma-monitoring', 'Predicted value is read by height: use the peak flow calculator.'), [['peak flow calculator', 'kidPef']]);
  assert.deepEqual(pick('toxic-alcohols', 'Never IV. The Tools calculator does this.'), [['Tools calculator', 'ethanolAntidote']]);
  // A mention nothing settles is left as plain text rather than guessed.
  assert.deepEqual(findCalcMentions('See the calculator.', { linked: ['a', 'b'], pool: [], names: { a: ['Alpha'], b: ['Beta'] } }), []);
});
