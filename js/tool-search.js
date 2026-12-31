// Finding a calculator or table on the Tools page.
import { norm, toks, expansions } from './search.js';
import { TOOL_NAMES } from '../data/synonyms.js';

/** Words a tool can be found by: its name, other names, group, source, inputs, choices and linked topics. */
export function toolWords(item, topics = []) {
  return norm([item.title, item.short, item.group, item.words, ...(TOOL_NAMES[item.key.slice(2)] || []), ...topics].filter(Boolean).join(' '));
}

/** Keys of the tools that have every word typed, or null when nothing was typed. */
export function findTools(index, query) {
  const forms = expansions(query).map(toks).filter((w) => w.length);
  if (!forms.length) return null;
  return new Set(index.filter(({ words }) => {
    const all = words.split(' ');
    return forms.some((want) => want.every((w) => all.some((x) => x.startsWith(w))));
  }).map(({ key }) => key));
}
