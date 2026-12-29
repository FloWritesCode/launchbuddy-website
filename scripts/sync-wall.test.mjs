import assert from 'node:assert/strict';
import { createHash, createVerify, generateKeyPairSync } from 'node:crypto';
import { test } from 'node:test';
import { buildWall, cloudKitHeaders, mergeSubmissions, parseSubmission, wallEntry } from './sync-wall.mjs';

const DAY = 86_400_000;
const EMPTY_CONFIG = { pinned: [], blocked: [] };

const storeApp = (id, overrides = {}) => ({
  wrapperType: 'software',
  kind: 'software',
  trackId: id,
  trackName: `App ${id}`,
  artistName: 'Dev',
  primaryGenreName: 'Utilities',
  artworkUrl512: `https://is1-ssl.mzstatic.com/image/thumb/${id}/icon.png/512x512bb.jpg`,
  trackViewUrl: `https://apps.apple.com/us/app/app/id${id}?uo=4`,
  ...overrides,
});

const submission = (appID, overrides = {}) => ({ appID, storefront: 'us', addedAt: DAY, account: '_a', ...overrides });

/** A lookup that knows the given IDs per storefront and records what it was asked for. */
function fakeLookup(idsByStorefront) {
  const calls = [];
  const lookup = async (ids, storefront) => {
    calls.push([storefront, ids]);
    const known = idsByStorefront[storefront] ?? [];
    return new Map(ids.filter((id) => known.includes(id)).map((id) => [id, storeApp(id)]));
  };
  return { lookup, calls };
}

test('signs CloudKit requests over date, body hash and path', () => {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const headers = cloudKitHeaders({
    path: '/database/1/container/production/public/records/query',
    body: '{"a":1}',
    keyID: 'key',
    privateKey: privateKey.export({ type: 'sec1', format: 'pem' }),
    date: new Date('2026-12-29T10:00:00.123Z'),
  });

  assert.equal(headers['X-Apple-CloudKit-Request-ISO8601Date'], '2026-12-29T10:00:00Z');
  const hash = createHash('sha256').update('{"a":1}').digest('base64');
  const message = `2026-12-29T10:00:00Z:${hash}:/database/1/container/production/public/records/query`;
  const signature = headers['X-Apple-CloudKit-Request-SignatureV1'];
  assert.ok(createVerify('SHA256').update(message).verify(publicKey, signature, 'base64'));
});

test('parses submissions and rejects malformed ones', () => {
  const record = (appID, storefront) => ({
    fields: { appID: { value: appID }, storefront: { value: storefront } },
    created: { timestamp: 5, userRecordName: '_u' },
  });
  assert.deepEqual(parseSubmission(record('42', 'DE')), { appID: 42, storefront: 'de', addedAt: 5, account: '_u' });
  assert.equal(parseSubmission(record('42', '../x')).storefront, 'us');
  assert.equal(parseSubmission(record('42,43', 'us')), undefined);
  assert.equal(parseSubmission(record('-1', 'us')), undefined);
  assert.equal(parseSubmission({}), undefined);
});

test('merges duplicates, pinned and blocked apps', () => {
  const wanted = mergeSubmissions({
    submissions: [
      submission(1, { addedAt: 3 * DAY, storefront: 'de' }),
      submission(1, { addedAt: DAY, account: '_b' }),
      submission(2),
    ],
    pinned: [1, 3],
    blocked: [2],
  });
  assert.deepEqual([...wanted.keys()].sort(), [1, 3]);
  assert.equal(wanted.get(1).addedAt, DAY);
  assert.deepEqual([...wanted.get(1).storefronts].sort(), ['de', 'us']);
});

test('caps the apps one account can add', () => {
  const submissions = Array.from({ length: 80 }, (_, index) => submission(index + 1));
  const wanted = mergeSubmissions({ submissions: [...submissions, submission(500, { account: '_b' })], ...EMPTY_CONFIG });
  assert.equal(wanted.size, 51);
  assert.ok(wanted.has(500));
});

test('keeps only stable listing fields', () => {
  assert.deepEqual(wallEntry(storeApp(7, { kind: 'mac-software', averageUserRating: 4.5 }), 2 * DAY), {
    id: 7,
    name: 'App 7',
    developer: 'Dev',
    genre: 'Utilities',
    platform: 'mac',
    iconURL: 'https://is1-ssl.mzstatic.com/image/thumb/7/icon.png/256x256bb.webp',
    storeURL: 'https://apps.apple.com/us/app/app/id7',
    addedAt: '1970-01-03',
  });
});

test('sorts newest first, falls back to the submitted storefront and drops delisted apps', async () => {
  const { lookup, calls } = fakeLookup({ us: [1, 4], de: [2] });
  const apps = await buildWall({
    submissions: [
      submission(1),
      submission(2, { storefront: 'de', addedAt: 2 * DAY }),
      submission(3, { storefront: 'fr', addedAt: 3 * DAY }),
    ],
    config: { pinned: [4], blocked: [] },
    lookup,
  });
  assert.deepEqual(apps.map((app) => app.id), [2, 1, 4]);
  assert.equal('addedAt' in apps[2], false);
  assert.deepEqual(calls.slice(1), [['de', [2]], ['fr', [3]]]);
});

test('refuses to publish when the lookup loses most of the wall', async () => {
  const submissions = [1, 2, 3, 4].map((id) => submission(id));
  const previousApps = submissions.map(({ appID }) => ({ id: appID }));
  const options = { submissions, config: EMPTY_CONFIG, previousApps };

  await assert.rejects(buildWall({ ...options, lookup: fakeLookup({ us: [1] }).lookup }), /keeping the current wall/);
  // Withdrawn submissions aren't losses, however many there are.
  const withdrawn = await buildWall({
    ...options,
    submissions: submissions.slice(0, 1),
    lookup: fakeLookup({ us: [1] }).lookup,
  });
  assert.equal(withdrawn.length, 1);
});
