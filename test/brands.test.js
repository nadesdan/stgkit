// Brands are search hints, and exact product names lead to what the product contains, in both search boxes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { topicsIn } from '../data/guides.js';
import { EML } from '../data/eml.js';
import { buildIndex, searchMeds } from '../js/eml.js';
import { lookup, vocabulary } from '../js/lookup.js';
import { productsNamed, brandTyped, brandNote, productNote } from '../js/brands.js';
import { MEDICINE_NAMES, BRAND_NAMES, PRODUCTS } from '../data/synonyms.js';

const GUIDES = ['adult', 'phc', 'paeds'];
const index = buildIndex(EML);
const vocab = vocabulary(GUIDES.flatMap(topicsIn), index.meds, []);
const main = (q, g = 'adult') => lookup(q, { topics: topicsIn(g), meds: index.meds, tools: [], vocab });
const listed = (n) => index.meds.some((m) => m.name === n);
const names = (list) => list.map((m) => m.name).sort();

const CASES = [
  ['Panado Tablets', ['Paracetamol']], ['Panado Syrup', ['Paracetamol']], ['Panado Paediatric Syrup', ['Paracetamol']],
  ['Panado Effervescent', ['Paracetamol']], ['panado effervescent 500 mg tablets', ['Paracetamol']],
  ['Panado Plus', ['Ibuprofen', 'Paracetamol']], ['PANADO PLUS capsules', ['Ibuprofen', 'Paracetamol']],
  ['Painamol Plus', ['Paracetamol']], ['Allergex Tablets', ['Chlorphenamine']],
  ['Allergex Non Drowsy', []], ['Allergex Non-Drowsy', []], ['allergex non drowsy tablets 10 mg', []], ['allergex non', []], ['Allergex Cream', []],
  ['Nurofen Cold & Flu', ['Ibuprofen']], ['Nurofen Cold and Flu', ['Ibuprofen']], ['Disprin Extra Strength', ['Aspirin']],
  ['Buscopan Compositum', ['Hyoscine butylbromide (butylscopolamine)']], ['Cozaar Comp', ['Hydrochlorothiazide', 'Losartan']],
];
test('exact product names find what the product contains, in both search boxes', () => {
  for (const [q, want] of CASES) {
    for (const g of GUIDES) assert.deepEqual(names(main(q, g).medicines.map((x) => x.m)), want, `main, ${g}: ${q}`);
    assert.deepEqual(names(searchMeds(index, q)), want, `Medicines page: ${q}`);
    assert.ok(main(q).products.length, q);
  }
});

test('Allergex Non Drowsy is described as loratadine, never as chlorphenamine', () => {
  const [p] = productsNamed('Allergex Non Drowsy');
  assert.equal(productNote(p, listed), 'Allergex Non Drowsy contains loratadine. The medicines list does not include loratadine. Check the pack.');
  assert.ok(!main('Allergex Non Drowsy').topics.some((t) => main('chlorphenamine').topics.includes(t)));
  assert.match(productNote(productsNamed('Panado Effervescent')[0], listed), /^Panado Effervescent contains paracetamol\. Check/);
});

test('a brand alone is a hint: it says to check the pack, and names products that differ', () => {
  for (const [name, brands] of Object.entries(BRAND_NAMES)) for (const b of brands) {
    assert.ok(!(MEDICINE_NAMES[name] || []).includes(b), b);
    assert.equal(brandTyped(name, b), b);
    assert.match(brandNote(name, b), /check the ingredients on the pack/, b);
    assert.ok(main(b).medicines.some((x) => x.m.name === name), b);
    assert.ok(searchMeds(index, b).some((m) => m.name === name), b);
  }
  assert.match(brandNote('Chlorphenamine', 'Allergex'), /Allergex Non Drowsy contains loratadine/);
  assert.match(brandNote('Paracetamol', 'Panado'), /Panado Plus contains paracetamol and ibuprofen/);
  assert.doesNotMatch(brandNote('Paracetamol', 'Panado'), /Effervescent|codeine/);
});

test('every product has a SAHPRA source, a brand on the list, and spreadsheet names spelt as listed', () => {
  const lower = new Map(index.meds.map((m) => [m.name.toLowerCase(), m.name]));
  for (const p of PRODUCTS) {
    assert.match(p.source, /^https:\/\/([a-z-]+\.)*sahpra\.org\.za\//, p.name);
    assert.ok(Object.values(BRAND_NAMES).flat().includes(p.brand), p.name);
    for (const c of p.contains) assert.equal(lower.get(c.toLowerCase()) ?? c, c, `${p.name}: ${c}`);
  }
});
