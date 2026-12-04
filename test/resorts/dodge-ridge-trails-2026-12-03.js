import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import resortJson from '../../lib/resorts/dodge-ridge/resort.json' with { type: 'json' };
import { gate, rows } from '../../lib/resorts/dodge-ridge/trails.js';
import { _reset } from '../../lib/tools/fetchonce.js';
import fetchTrails from '../../lib/trails/index.js';
import lifts from '../lifts/index.js';

// admin-ajax fragments on Thursday 2026-12-03. The resort is "CLOSED MONDAY –
// THURSDAY" early in the season: all 11 lifts closed, while the run board
// still carried 67 of 69 runs open from the last operating day.
const example = name => readFileSync(resolve(import.meta.dirname, `example/${name}.html`), 'utf8');
const liftHtml = example('dodge-ridge-2026-12-03');
const trailHtml = example('dodge-ridge-trails-2026-12-03');

lifts(
  'dodge-ridge',
  'html',
  {
    'Chair 1 - Triple Nugget': 'closed',
    'Chair 3 - Motherlode': 'closed',
    'Chair 4 - Comstock': 'closed',
    'Chair 5 - Gold Rush': 'closed',
    'Chair 6 - Clementine': 'closed',
    'Chair 7 - Prospector': 'closed',
    'Chair 8 - Boulder Creek': 'closed',
    "Conveyer 1 River's Otter Run": 'closed',
    'Conveyor 2': 'closed',
    'Conveyor 3 The Highway': 'closed',
    'TBar - 643': 'closed'
  },
  { example: 'dodge-ridge-2026-12-03' }
);

// open Chair 6 the way the plugin paints it: label and colour both change
const chair6Open = liftHtml.replace(
  /<span style="color:#A02040;">(<img[^>]*alt="Chair 6 - Clementine icon">(?:(?!<\/span>).)*?<p class="lift-status">)closed/,
  '<span style="color:#36B44C;">$1open'
);

const runRows = () =>
  new Promise((res, rej) => parseHtml(trailHtml, rows, (err, list) => (err ? rej(err) : res(list))));

test('dodge-ridge: the board reads 67 of 69 runs open', async () => {
  const list = await runRows();
  assert.equal(list.length, 69);
  assert.equal(list.filter(t => t.status === 'open').length, 67);
});

test('dodge-ridge: with no lift running every run is closed', async () => {
  const list = await runRows();
  const gated = gate(list, { 'Chair 1 - Triple Nugget': 'closed', 'Chair 6 - Clementine': 'closed' });
  assert.equal(gated.length, 69, 'the rows stay');
  assert.ok(gated.every(t => t.status === 'closed'));
  assert.deepEqual(gated[0], { name: 'Alley Way', status: 'closed', level: 'blue_square' });
});

test('dodge-ridge: one running lift (or a hold) lets the board through', async () => {
  const list = await runRows();
  assert.equal(gate(list, { 'Chair 6 - Clementine': 'open' }), list);
  assert.equal(gate(list, { 'Chair 6 - Clementine': 'hold' }), list);
  assert.equal(gate(list, {}).filter(t => t.status === 'open').length, 0, 'no lift rows reads as none running');
});

// end to end through lib/trails/index.js's async HTML path, with fetch stubbed
// to serve the two fragments by action
async function publish(liftPage) {
  _reset();
  const realFetch = globalThis.fetch;
  const fetched = [];
  globalThis.fetch = async url => {
    fetched.push(String(url));
    const body = String(url).includes('fetch_lift_data') ? liftPage : trailHtml;
    return new Response(body, { status: 200 });
  };
  try {
    const resort = { id: 'dodge-ridge', ...resortJson };
    const trails = await new Promise((res, rej) => fetchTrails(resort, (err, t) => (err ? rej(err) : res(t))));
    return { trails, fetched };
  } finally {
    globalThis.fetch = realFetch;
    _reset();
  }
}

test('dodge-ridge: published trails on a closed Thursday are 0 of 69', async () => {
  const { trails, fetched } = await publish(liftHtml);
  assert.equal(fetched.length, 2, 'trail fragment, then the lift fragment');
  assert.equal(trails.stats.open, 0);
  assert.equal(trails.stats.closed, 69);
});

test('dodge-ridge: published trails with Chair 6 open keep the board', async () => {
  assert.notEqual(chair6Open, liftHtml, 'the fixture edit applied');
  const { trails } = await publish(chair6Open);
  assert.equal(trails.stats.open, 67);
  assert.equal(trails.stats.closed, 2);
});

test('dodge-ridge: an unreadable lift fragment fails the trail fetch', async () => {
  _reset();
  const realFetch = globalThis.fetch;
  globalThis.fetch = async url =>
    String(url).includes('fetch_lift_data')
      ? new Response('', { status: 502 })
      : new Response(trailHtml, { status: 200 });
  try {
    const resort = { id: 'dodge-ridge', ...resortJson };
    const err = await new Promise(res => fetchTrails(resort, e => res(e)));
    assert.equal(err, 502);
  } finally {
    globalThis.fetch = realFetch;
    _reset();
  }
});
