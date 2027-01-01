import { test } from 'node:test';
import assert from 'node:assert/strict';
import { topicUrl, shareMessage, mailtoFor, shareTopic } from '../js/share.js';

const loc = { origin: 'https://stgkit.example', pathname: '/' };

test('a shared topic carries its title and a link to it', () => {
  const url = topicUrl('phc-not-growing', loc);
  assert.equal(url, 'https://stgkit.example/#/topic/phc-not-growing');
  const msg = shareMessage('Not growing well (growth faltering)', url);
  assert.equal(msg.title, 'STGkit: Not growing well (growth faltering)');
  assert.match(msg.text, /draft, not clinically reviewed/);
  const mail = mailtoFor(msg);
  assert.ok(mail.startsWith('mailto:?subject=STGkit%3A%20Not%20growing'));
  assert.ok(decodeURIComponent(mail).includes(url));
});

test('share sheet first, email when there is none or it fails, nothing when cancelled', async () => {
  globalThis.location ??= { origin: loc.origin, pathname: '/', href: '' };
  let sent = null, went = null;
  assert.equal(await shareTopic('x', 'X', { share: async (m) => { sent = m; } }, (h) => { went = h; }), 'shared');
  assert.equal(sent.title, 'STGkit: X'); assert.equal(went, null);
  assert.equal(await shareTopic('x', 'X', {}, (h) => { went = h; }), 'email');
  assert.ok(went.startsWith('mailto:'));
  went = null;
  const abort = Object.assign(new Error('no'), { name: 'AbortError' });
  assert.equal(await shareTopic('x', 'X', { share: async () => { throw abort; } }, (h) => { went = h; }), 'cancelled');
  assert.equal(went, null);
  assert.equal(await shareTopic('x', 'X', { share: async () => { throw new Error('not allowed'); } }, (h) => { went = h; }), 'email');
});
