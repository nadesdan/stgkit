import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VERSION } from '../js/version.js';
import { latestVersion, versionText } from '../js/version-check.js';

test('js/version.js names the same version as the offline cache', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.equal(sw.match(/const CACHE = 'ahc-([0-9a-f]+)'/)[1], VERSION);
  assert.ok(sw.includes('"js/version.js"'));
  assert.ok(!sw.includes('version.json'), 'version.json must not be cached, or a device could not see a newer one');
});

test('the version check says latest, newer or unknown', async () => {
  const site = (body, ok = true) => async () => ({ ok, json: async () => body });
  const latest = await latestVersion(site({ version: VERSION, built: '2027-01-01T14:40:00Z' }));
  assert.equal(latest.state, 'latest');
  assert.match(versionText(latest), /latest version, released/);
  assert.equal((await latestVersion(site({ version: 'abc' }))).state, 'newer');
  assert.match(versionText({ state: 'newer' }), /A newer version is out/);
  assert.equal((await latestVersion(site({}, false))).state, 'unknown');
  assert.equal((await latestVersion(async () => { throw new Error('offline'); })).state, 'unknown');
  assert.match(versionText({ state: 'unknown' }), /^Version [0-9a-f]{7}\. Could not check/);
});
