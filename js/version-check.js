// Tells the user which version of the app this device holds, and whether the site has a newer one.
import { VERSION } from './version.js';

const fmt = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

/** { state: 'latest' | 'newer' | 'unknown', latest } from the site's version.json. */
export async function latestVersion(fetcher = fetch) {
  try {
    const res = await fetcher('version.json', { cache: 'no-store' });
    if (!res.ok) return { state: 'unknown' };
    const latest = await res.json();
    return { state: latest.version === VERSION ? 'latest' : 'newer', latest };
  } catch { return { state: 'unknown' }; }
}

export function versionText(check) {
  const v = `Version ${VERSION.slice(0, 7)}.`;
  if (check.state === 'latest') {
    const when = fmt(check.latest.built);
    return `${v} This is the latest version${when ? `, released ${when}` : ''}.`;
  }
  if (check.state === 'newer') return `${v} A newer version is out.`;
  return `${v} Could not check for a newer version${navigator.onLine === false ? ' while offline' : ''}.`;
}

// Fetch the newer files, then reload once the new version has taken over.
async function loadNewest() {
  const sw = navigator.serviceWorker;
  const reg = sw && (await sw.getRegistration().catch(() => null));
  if (!reg) { location.reload(); return; }
  const done = new Promise((ok) => { sw.addEventListener('controllerchange', ok, { once: true }); setTimeout(ok, 15000); });
  await reg.update().catch(() => {});
  await done;
  location.reload();
}

export async function showVersion(box) {
  if (!box) return;
  box.textContent = `Version ${VERSION.slice(0, 7)}. Checking for a newer version…`;
  const check = await latestVersion();
  box.textContent = versionText(check);
  if (check.state === 'newer') {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn'; b.textContent = 'Load the newest version';
    b.onclick = () => { b.disabled = true; b.textContent = 'Loading…'; loadNewest(); };
    box.append(' ', b);
  }
}
