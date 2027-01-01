// Share a topic: the page itself as text (and as a file where the phone can send one), with its link.
// The phone's share sheet where there is one, otherwise a new email.
export const topicUrl = (id, loc = location) => `${loc.origin}${loc.pathname}#/topic/${id}`;

const DRAFT = 'Draft, generated with AI assistance and not checked by a clinician. Check the original guideline before acting.';
// Some mail apps refuse a very long email link, so the email carries the start of the page and the link to the rest.
const MAIL_MAX = 1800;

/** The topic as plain text: title, summary, urgent steps, the other sections, source, and the draft note. */
export function topicText(topic, { labels, source }) {
  const lines = [topic.title, '', DRAFT, ''];
  if (topic.summary) lines.push(topic.summary, '');
  const sections = Object.entries(topic.sections || {});
  const urgent = sections.map(([k, steps]) => [k, steps.filter((s) => s.urgent)]).filter(([, s]) => s.length);
  const rest = sections.map(([k, steps]) => [k, steps.filter((s) => !s.urgent)]).filter(([, s]) => s.length);
  if (urgent.length) {
    lines.push('URGENT ACTIONS FIRST');
    for (const [k, steps] of urgent) lines.push(`${labels[k] || k}:`, ...steps.map((s) => `- ${s.t}`));
    lines.push('');
  }
  for (const [k, steps] of rest) lines.push(`${(labels[k] || k).toUpperCase()}`, ...steps.map((s) => `- ${s.t}`), '');
  if (topic.figures?.length) lines.push('Tables for this topic are in the app.', '');
  if (source) lines.push(`Source: ${source}.`);
  return lines.join('\n').trim();
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** The topic as a small web page that opens in any browser, offline, to read or print. */
export function topicHtml(topic, { labels, source, url }) {
  const list = (steps) => `<ul>${steps.map((s) => `<li>${esc(s.t)}</li>`).join('')}</ul>`;
  const sections = Object.entries(topic.sections || {});
  const urgent = sections.map(([k, steps]) => [k, steps.filter((s) => s.urgent)]).filter(([, s]) => s.length);
  const rest = sections.map(([k, steps]) => [k, steps.filter((s) => !s.urgent)]).filter(([, s]) => s.length);
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(topic.title)} | STGkit</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:40rem;margin:1rem auto;padding:0 1rem;color:#14212b}h1{font-size:1.4rem}h2{font-size:1.05rem;margin-top:1.4rem}h3{font-size:.9rem;color:#5a6b77;margin:.8rem 0 .2rem}.draft{border-left:4px solid #8a5a00;background:#fff4dc;padding:.5rem .8rem}.urgent{border-left:4px solid #b3261e;padding:.1rem .8rem}.urgent h2{color:#b3261e;margin-top:.4rem}li{margin:.3rem 0}.muted{color:#5a6b77;font-size:.9rem}</style></head><body>
<h1>${esc(topic.title)}</h1>
<p class="draft">${esc(DRAFT)}</p>
${topic.summary ? `<p>${esc(topic.summary)}</p>` : ''}
${urgent.length ? `<section class="urgent"><h2>Urgent actions first</h2>${urgent.map(([k, steps]) => `<h3>${esc(labels[k] || k)}</h3>${list(steps)}`).join('')}</section>` : ''}
${rest.map(([k, steps]) => `<h2>${esc(labels[k] || k)}</h2>${list(steps)}`).join('')}
${topic.figures?.length ? '<p class="muted">Tables for this topic are in the app.</p>' : ''}
${source ? `<p class="muted">Source: ${esc(source)}.</p>` : ''}
${url ? `<p class="muted">From STGkit: <a href="${esc(url)}">${esc(url)}</a></p>` : ''}
</body></html>`;
}

export function shareMessage(title, url, body = '') {
  return {
    title: `STGkit: ${title}`,
    text: body || `${title}, from STGkit (South African treatment guidelines; draft, not clinically reviewed).`,
    url,
  };
}

export function mailtoFor({ title, text, url }) {
  const cut = text.length > MAIL_MAX ? `${text.slice(0, text.lastIndexOf('\n', MAIL_MAX) > 0 ? text.lastIndexOf('\n', MAIL_MAX) : MAIL_MAX)}\n\n(The rest of the topic is at the link below.)` : text;
  return `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${cut}\n\n${url}\n`)}`;
}

/** The file to share alongside the text, where the phone can send files. */
export function topicFile(topic, opts, File_ = globalThis.File) {
  if (!File_) return null;
  return new File_([topicHtml(topic, opts)], `${topic.id}.html`, { type: 'text/html' });
}

export async function shareTopic(topic, { labels, source, url = topicUrl(topic.id), nav = navigator, go = (href) => { location.href = href; }, File_ = globalThis.File } = {}) {
  const msg = shareMessage(topic.title, url, `${topicText(topic, { labels, source })}\n\nOpen in STGkit:`);
  if (nav.share) {
    const file = topicFile(topic, { labels, source, url }, File_);
    const withFile = file && nav.canShare?.({ ...msg, files: [file] }) ? { ...msg, files: [file] } : msg;
    try { await nav.share(withFile); return withFile.files ? 'shared-file' : 'shared'; } catch (e) {
      if (e?.name === 'AbortError') return 'cancelled';
      // A sheet that refuses the file may still take the text.
      if (withFile.files) { try { await nav.share(msg); return 'shared'; } catch (e2) { if (e2?.name === 'AbortError') return 'cancelled'; } }
    }
  }
  go(mailtoFor({ ...msg, text: msg.text.replace(/\n\nOpen in STGkit:$/, '') }));
  return 'email';
}
