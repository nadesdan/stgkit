// Brand names as search hints. A brand points to a medicine but is not another name for it, so every match says to check the pack.
import { BRAND_NAMES, PRODUCTS } from '../data/synonyms.js';
import { norm, toks } from './search.js';

const key = (s) => toks(s).join(' ');
const plain = (name) => name.replace(/\s*\(.*?\)/g, '').toLowerCase();
const listWords = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);
export const ingredients = (p) => listWords(p.contains.map(plain));

// Exact products a query names: in full, with a strength or a form after it, or part-typed past the brand ("allergex non").
export function productsNamed(query) {
  const q = key(String(query).replace(/\b\d+(?:[.,]\d+)?\s*(?:mg|g|ml|mcg)?\b/gi, ' '));
  const names = PRODUCTS.map((p) => ({ p, all: [p.name, ...(p.also || [])].map(key) }));
  const full = names.filter(({ all }) => all.some((n) => q === n || new RegExp(`^${n} (tablets?|capsules?|syrup|injection)$`).test(q)));
  if (full.length) return full.map((x) => x.p);
  return names.filter(({ p, all }) => q.length > key(p.brand).length + 1 && q.startsWith(`${key(p.brand)} `) && all.some((n) => n.startsWith(q))).map((x) => x.p);
}

// The brand of this medicine that was typed, in full or in part.
export function brandTyped(name, query) {
  const q = norm(query);
  return q.length < 3 ? null : (BRAND_NAMES[name] || []).find((b) => norm(b).startsWith(q)) || null;
}

// What to say beside a medicine found by a brand, naming the products of that brand that contain something else.
export function brandNote(name, brand) {
  const others = PRODUCTS.filter((p) => p.brand === brand && (p.contains.length > 1 || p.contains[0] !== name));
  return [`Matched the brand ${brand}. Products differ: check the ingredients on the pack.`, ...others.map((p) => `${p.name} contains ${ingredients(p)}.`)].join(' ');
}

// One line per product, and which of its ingredients the medicines list does not hold.
export function productNote(p, listed) {
  const missing = p.contains.filter((c) => !listed(c));
  return `${p.name} contains ${ingredients(p)}.${missing.length ? ` The medicines list does not include ${listWords(missing.map(plain))}.` : ''} Check the pack.`;
}
