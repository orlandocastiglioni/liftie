import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import liftParse from '../../lib/resorts/baldy-mountain-resort/index.js';
import { seasonBanner } from '../../lib/resorts/baldy-mountain-resort/season.js';
import trailParse from '../../lib/resorts/baldy-mountain-resort/trails.js';
import collect from '../../lib/trails/parse.js';

// /baldy-weather-cams/ on 2026-12-03, the day before the 26/27 opening on
// Sugarlump. The page still says "We're closed for the 25/26 season" and its
// grooming table still marks Baldy Trail (Eagle Chair) open from last season's
// closing day; the span.updated stamp is today's, so the stale gate passes it.
const html = readFileSync(resolve(import.meta.dirname, 'example/baldy-mountain-resort-2026-12-03.html'), 'utf8');

// stale.js measures against Date.now(); pin it to the afternoon of the capture.
// `node --test` runs each file in its own process, so this stays here.
const RealDate = Date;
const pin = iso =>
  class extends RealDate {
    constructor(...args) {
      super(...(args.length ? args : [iso]));
    }
    static now() {
      return RealDate.parse(iso);
    }
  };
globalThis.Date = pin('2026-12-03T20:00:00Z');

const parse = (page, fn) =>
  new Promise((res, rej) => {
    parseHtml(page, fn, (err, v) => (err ? rej(err) : res(v)));
  });
const lifts = page => parse(page, liftParse);
const trails = page => parse(page, dom => collect(dom, trailParse));

// open the status icon of each named run (the first status <img> after its name)
function reopen(page, names) {
  let out = page;
  for (const name of names) {
    const at = out.indexOf(`>${name}<`);
    assert.ok(at > 0, `${name} is in the fixture`);
    const icon = out.indexOf('alt="closed runs on Baldy"', at);
    out = `${out.slice(0, icon)}alt="open"${out.slice(icon + 'alt="closed runs on Baldy"'.length)}`;
  }
  return out;
}

test('baldy 2026-12-03: the season banner closes the leftover open run', async () => {
  assert.match(seasonBanner(await parse(html, dom => dom)), /closed for the 25\/26 season/);
  assert.deepEqual(await lifts(html), {
    'Eagle Chair': 'closed',
    'Sugarlump Quad': 'closed',
    'Magic Carpet': 'closed'
  });
  const list = await trails(html);
  assert.equal(list.length, 35, 'every alpine run is still published');
  assert.ok(
    list.every(t => t.status === 'closed'),
    'all closed'
  );
  assert.deepEqual(list[0], { name: 'Baldy Trail', status: 'closed', level: 'green' });
});

test('baldy: without the banner the table is published as it stands', async () => {
  const page = html.replaceAll('closed for the 25/26 season', 'ready for the 26/27 season');
  assert.deepEqual(await lifts(page), {
    'Eagle Chair': 'open',
    'Sugarlump Quad': 'closed',
    'Magic Carpet': 'closed'
  });
  const list = await trails(page);
  assert.deepEqual(
    list.filter(t => t.status === 'open').map(t => t.name),
    ['Baldy Trail']
  );
});

test('baldy: a banner left up over a reopened table is ignored', async () => {
  // opening day with the banner forgotten: Sugarlump runs opened in the table
  const page = reopen(html, ['Fairweather', 'Cascade', 'Beaver Trail']);
  assert.deepEqual(await lifts(page), {
    'Eagle Chair': 'open',
    'Sugarlump Quad': 'open',
    'Magic Carpet': 'closed'
  });
  const list = await trails(page);
  assert.deepEqual(
    list.filter(t => t.status === 'open').map(t => t.name),
    ['Baldy Trail', 'Fairweather', 'Cascade', 'Beaver Trail']
  );
});

test('baldy: the stale gate still publishes nothing from an old report', async () => {
  globalThis.Date = pin('2027-02-01T12:00:00Z');
  try {
    const status = await lifts(html);
    assert.deepEqual(status, {});
    assert.equal(status.suppressed?.reason, 'stale');
    const list = await trails(html);
    assert.deepEqual(list, []);
    assert.equal(list.suppressed?.reason, 'stale');
  } finally {
    globalThis.Date = pin('2026-12-03T20:00:00Z');
  }
});
