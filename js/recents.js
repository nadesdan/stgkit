// Last-viewed topic ids, newest first. Storage-safe.
const KEY = 'ahc.recents.v1';
export const getRecents = (store = globalThis.localStorage) => { try { return JSON.parse(store.getItem(KEY) || '[]'); } catch { return []; } };
export function pushRecent(id, store = globalThis.localStorage, max = 20) {
  const n = [id, ...getRecents(store).filter((x) => x !== id)].slice(0, max);
  try { store.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ }
  return n;
}
