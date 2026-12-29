#!/usr/bin/env node
// Rebuilds src/data/wall.json, the apps on launchbuddy.app/wall/.
//
// LaunchBuddy saves one WallSubmission record (App Store ID + storefront) per app to the public CloudKit
// database. This reads all of them, adds the pinned apps from src/data/wall-config.json, drops blocked
// ones, and fills in the rest from Apple's public lookup API. Apps that are no longer on the App Store or
// whose submission was deleted disappear by themselves. Any failure leaves the current file untouched.
//
//   node scripts/sync-wall.mjs                 Needs CLOUDKIT_KEY_ID and CLOUDKIT_PRIVATE_KEY (PEM).
//   node scripts/sync-wall.mjs --pinned-only   Skips CloudKit, for working on the page locally.
//
// The workflow logs are public, so never print submission records.
import { createHash, createSign } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const CONTAINER = 'iCloud.de.flowritesco.AppManager';
const CLOUDKIT_HOST = 'https://api.apple-cloudkit.com';
const RECORD_TYPE = 'WallSubmission';
const DEFAULT_STOREFRONT = 'us';
const LOOKUP_BATCH_SIZE = 100;
/** App Store IDs one iCloud account can put on the wall, so a single account can't flood it. */
const MAX_APPS_PER_ACCOUNT = 50;

const WALL_FILE = new URL('../src/data/wall.json', import.meta.url);
const CONFIG_FILE = new URL('../src/data/wall-config.json', import.meta.url);

async function fetchJson(url, options, { attempts = 3, retryDelay = 2000 } = {}) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { ...options, signal: AbortSignal.timeout(30_000) });
      const text = await response.text();
      if (response.ok) return JSON.parse(text);
      const { serverErrorCode, reason } = parseOrEmpty(text);
      throw new Error([`HTTP ${response.status}`, serverErrorCode, reason].filter(Boolean).join(' '));
    } catch (error) {
      if (attempt >= attempts) throw new Error(`${new URL(url).host}: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, retryDelay * attempt));
    }
  }
}

function parseOrEmpty(text) {
  try {
    return JSON.parse(text) ?? {};
  } catch {
    return {};
  }
}

// ── CloudKit ──

/** Headers for a CloudKit server-to-server request: an ECDSA signature over date, body hash and path. */
export function cloudKitHeaders({ path, body, keyID, privateKey, date = new Date() }) {
  const isoDate = date.toISOString().replace(/\.\d{3}Z$/, 'Z');
  const bodyHash = createHash('sha256').update(body).digest('base64');
  const signature = createSign('SHA256').update(`${isoDate}:${bodyHash}:${path}`).sign(privateKey, 'base64');
  return {
    'Content-Type': 'application/json',
    'X-Apple-CloudKit-Request-KeyID': keyID,
    'X-Apple-CloudKit-Request-ISO8601Date': isoDate,
    'X-Apple-CloudKit-Request-SignatureV1': signature,
  };
}

/** Validates a CloudKit record. Anything a modified client could have written is treated as untrusted. */
export function parseSubmission(record) {
  const appID = Number(record?.fields?.appID?.value);
  if (!Number.isSafeInteger(appID) || appID <= 0) return undefined;
  const storefront = String(record.fields.storefront?.value ?? '').toLowerCase();
  return {
    appID,
    storefront: /^[a-z]{2}$/.test(storefront) ? storefront : DEFAULT_STOREFRONT,
    addedAt: record.created?.timestamp ?? 0,
    account: record.created?.userRecordName ?? '',
  };
}

async function fetchSubmissions({ keyID, privateKey, environment }) {
  const path = `/database/1/${CONTAINER}/${environment}/public/records/query`;
  const submissions = [];
  let continuationMarker;
  do {
    const body = JSON.stringify({
      query: { recordType: RECORD_TYPE },
      resultsLimit: 200,
      ...(continuationMarker && { continuationMarker }),
    });
    const result = await fetchJson(CLOUDKIT_HOST + path, {
      method: 'POST',
      headers: cloudKitHeaders({ path, body, keyID, privateKey }),
      body,
    });
    if (!Array.isArray(result.records)) throw new Error('CloudKit returned no record list');
    submissions.push(...result.records.map(parseSubmission).filter(Boolean));
    continuationMarker = result.continuationMarker;
  } while (continuationMarker);
  return submissions;
}

// ── App Store ──

/** Looks up App Store IDs in one storefront. IDs that aren't for sale there are missing from the map. */
async function lookupApps(ids, storefront) {
  const found = new Map();
  for (let start = 0; start < ids.length; start += LOOKUP_BATCH_SIZE) {
    const url = new URL('https://itunes.apple.com/lookup');
    url.searchParams.set('id', ids.slice(start, start + LOOKUP_BATCH_SIZE).join(','));
    url.searchParams.set('country', storefront);
    url.searchParams.set('lang', 'en_us');
    const { results } = await fetchJson(url);
    if (!Array.isArray(results)) throw new Error('The App Store lookup returned no result list');
    for (const app of results) if (app.wrapperType === 'software') found.set(app.trackId, app);
  }
  return found;
}

/** Only fields that rarely change: ratings or versions would trigger a deploy almost every hour. */
export function wallEntry(app, addedAt) {
  const storeURL = new URL(app.trackViewUrl);
  storeURL.search = '';
  return {
    id: app.trackId,
    name: app.trackName,
    developer: app.artistName,
    genre: app.primaryGenreName,
    platform: app.kind === 'mac-software' ? 'mac' : 'ios',
    iconURL: (app.artworkUrl512 ?? app.artworkUrl100).replace(/\/\d+x\d+bb\.\w+$/, '/256x256bb.webp'),
    storeURL: storeURL.href,
    ...(addedAt && { addedAt: new Date(addedAt).toISOString().slice(0, 10) }),
  };
}

// ── Wall ──

/** One entry per app: the earliest submission wins, and pinned apps count as submitted without a date. */
export function mergeSubmissions({ submissions, pinned, blocked }) {
  const wanted = new Map();
  const appsPerAccount = new Map();
  for (const { appID, storefront, addedAt, account } of [...submissions].sort((a, b) => a.addedAt - b.addedAt)) {
    const count = appsPerAccount.get(account) ?? 0;
    if (count >= MAX_APPS_PER_ACCOUNT) continue;
    appsPerAccount.set(account, count + 1);
    const existing = wanted.get(appID);
    if (existing) existing.storefronts.add(storefront);
    else wanted.set(appID, { addedAt, storefronts: new Set([storefront]) });
  }
  for (const appID of pinned) {
    if (!wanted.has(appID)) wanted.set(appID, { addedAt: 0, storefronts: new Set() });
  }
  for (const appID of blocked) wanted.delete(appID);
  return wanted;
}

export async function buildWall({ submissions, config, previousApps = [], lookup = lookupApps }) {
  const wanted = mergeSubmissions({ submissions, ...config });

  // The US listing is preferred because the site is in English; other storefronts fill the gaps.
  const found = await lookup([...wanted.keys()], DEFAULT_STOREFRONT);
  const missingByStorefront = new Map();
  for (const [appID, { storefronts }] of wanted) {
    if (found.has(appID)) continue;
    for (const storefront of storefronts) {
      if (storefront === DEFAULT_STOREFRONT) continue;
      missingByStorefront.set(storefront, [...(missingByStorefront.get(storefront) ?? []), appID]);
    }
  }
  for (const [storefront, ids] of missingByStorefront) {
    for (const [appID, app] of await lookup(ids, storefront)) if (!found.has(appID)) found.set(appID, app);
  }

  // Apple's lookup sometimes answers 200 with next to nothing. Losing most of the wall at once is an outage.
  const stillWanted = previousApps.filter((app) => wanted.has(app.id));
  const lost = stillWanted.filter((app) => !found.has(app.id));
  if (lost.length >= 3 && lost.length > stillWanted.length / 2) {
    throw new Error(`The App Store lookup lost ${lost.length} of ${stillWanted.length} apps; keeping the current wall`);
  }

  return [...wanted]
    .filter(([appID]) => found.has(appID))
    .sort(([idA, a], [idB, b]) => b.addedAt - a.addedAt || idB - idA)
    .map(([appID, { addedAt }]) => wallEntry(found.get(appID), addedAt));
}

async function main() {
  const config = JSON.parse(readFileSync(CONFIG_FILE, 'utf8'));
  const previousText = existsSync(WALL_FILE) ? readFileSync(WALL_FILE, 'utf8') : '[]';

  let submissions = [];
  if (!process.argv.includes('--pinned-only')) {
    const { CLOUDKIT_KEY_ID: keyID, CLOUDKIT_PRIVATE_KEY: privateKey } = process.env;
    if (!keyID || !privateKey) throw new Error('Set CLOUDKIT_KEY_ID and CLOUDKIT_PRIVATE_KEY, or pass --pinned-only');
    const environment = process.env.CLOUDKIT_ENVIRONMENT || 'production';
    submissions = await fetchSubmissions({ keyID, privateKey, environment });
  }

  const apps = await buildWall({ submissions, config, previousApps: JSON.parse(previousText) });
  const text = `${JSON.stringify(apps, null, 2)}\n`;
  if (text !== previousText) writeFileSync(WALL_FILE, text);
  console.log(
    `${submissions.length} submissions, ${apps.length} apps on the wall, ${text === previousText ? 'no changes' : 'updated'}.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`error: ${error.message}`);
    process.exit(1);
  });
}
