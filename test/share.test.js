import { test } from 'node:test';
import assert from 'node:assert/strict';
import { topicUrl, shareMessage, mailtoFor, shareTopic, topicText, topicHtml } from '../js/share.js';
import { SECTION_LABELS } from '../data/topics.js';
import { ALL_TOPICS, findTopic } from '../data/guides.js';

const loc = { origin: 'https://stgkit.example', pathname: '/' };
const topic = { id: 'x', title: 'X & Y', summary: 'Do the first thing.', sections: { assessment: [{ t: 'Look <here>.', urgent: true }], management: [{ t: 'Give 5 mg.' }] } };
const opts = { labels: SECTION_LABELS, source: 'Adult STG, 2026, 1.1' };

test('a topic link points at the topic', () => {
  assert.equal(topicUrl('phc-not-growing', loc), 'https://stgkit.example/#/topic/phc-not-growing');
  const msg = shareMessage('Not growing well', 'https://stgkit.example/#/topic/phc-not-growing');
  assert.equal(msg.title, 'STGkit: Not growing well');
  assert.match(msg.text, /draft, not clinically reviewed/);
});

test('the shared text holds the page: title, draft note, summary, every step and the source', () => {
  const text = topicText(topic, opts);
  assert.ok(text.startsWith('X & Y\n'));
  assert.match(text, /not checked by a clinician/);
  for (const s of ['Do the first thing.', 'URGENT ACTIONS FIRST', 'Initial assessment:', '- Look <here>.', 'MANAGEMENT', '- Give 5 mg.', 'Source: Adult STG, 2026, 1.1.']) assert.ok(text.includes(s), s);
  // Every step of every real topic is in its shared text, word for word.
  for (const t of ALL_TOPICS) {
    const out = topicText(t, opts);
    for (const st of Object.values(t.sections).flat()) assert.ok(out.includes(st.t), `${t.id}: ${st.t}`);
  }
});

test('the shared page is escaped and carries the draft note and the link', () => {
  const html = topicHtml(topic, { ...opts, url: 'https://stgkit.example/#/topic/x' });
  assert.match(html, /<title>X &amp; Y \| STGkit<\/title>/);
  assert.ok(html.includes('Look &lt;here&gt;.'));
  assert.match(html, /not checked by a clinician/);
  assert.ok(html.includes('href="https://stgkit.example/#/topic/x"'));
});

test('a long topic by email carries its start and the link', () => {
  const t = findTopic('sepsis');
  const mail = decodeURIComponent(mailtoFor(shareMessage(t.title, 'https://s/#/topic/sepsis', topicText(t, opts))));
  assert.ok(mail.length < 2400, String(mail.length));
  assert.ok(mail.includes('https://s/#/topic/sepsis'));
});

test('the file where the phone takes one, the text where it does not, email when there is no sheet, nothing when cancelled', async () => {
  globalThis.location ??= { origin: loc.origin, pathname: '/', href: '' };
  const File_ = class { constructor(parts, name) { this.parts = parts; this.name = name; } };
  let sent = null, went = null;
  const go = (h) => { went = h; };
  assert.equal(await shareTopic(topic, { ...opts, nav: { share: async (m) => { sent = m; }, canShare: () => true }, go, File_ }), 'shared-file');
  assert.equal(sent.files[0].name, 'x.html'); assert.match(sent.text, /Give 5 mg/); assert.equal(went, null);
  assert.equal(await shareTopic(topic, { ...opts, nav: { share: async (m) => { sent = m; }, canShare: () => false }, go, File_ }), 'shared');
  assert.equal(sent.files, undefined); assert.match(sent.text, /Give 5 mg/);
  assert.equal(await shareTopic(topic, { ...opts, nav: {}, go, File_ }), 'email');
  assert.ok(went.startsWith('mailto:') && decodeURIComponent(went).includes('Give 5 mg'));
  went = null;
  const abort = Object.assign(new Error('no'), { name: 'AbortError' });
  assert.equal(await shareTopic(topic, { ...opts, nav: { share: async () => { throw abort; } }, go, File_ }), 'cancelled');
  assert.equal(went, null);
  // A sheet that refuses the file gets the text instead.
  let calls = 0;
  assert.equal(await shareTopic(topic, { ...opts, nav: { share: async (m) => { calls++; if (m.files) throw new Error('no files'); }, canShare: () => true }, go, File_ }), 'shared');
  assert.equal(calls, 2);
});
