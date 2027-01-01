// Share a topic: the phone's share sheet where there is one, otherwise a new email with the link.
export const topicUrl = (id, loc = location) => `${loc.origin}${loc.pathname}#/topic/${id}`;

export function shareMessage(title, url) {
  return {
    title: `STGkit: ${title}`,
    text: `${title}, from STGkit (South African treatment guidelines; draft, not clinically reviewed).`,
    url,
  };
}

export const mailtoFor = ({ title, text, url }) => `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n\n${url}\n`)}`;

export async function shareTopic(id, title, nav = navigator, go = (href) => { location.href = href; }) {
  const msg = shareMessage(title, topicUrl(id));
  if (nav.share) {
    try { await nav.share(msg); return 'shared'; } catch (e) { if (e?.name === 'AbortError') return 'cancelled'; }
  }
  go(mailtoFor(msg));
  return 'email';
}
