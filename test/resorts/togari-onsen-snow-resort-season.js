import assert from 'node:assert/strict';
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import parser from '../../lib/lifts/parser.js';
import lifts from '../../lib/resorts/togari-onsen-snow-resort/index.js';
import trailRows from '../../lib/resorts/togari-onsen-snow-resort/trails.js';
import collect from '../../lib/trails/parse.js';

// The page has no update stamp, so the gate is its own "Operating Period"
// (2025.12.20 - 2026.3.29 on both fixtures): after that season has ended,
// nothing is published April-November; from December the board always
// publishes, even if the period was never updated for the new season.
function parseAt(when, name) {
  const RealDate = Date;
  globalThis.Date = class extends RealDate {
    constructor(...args) {
      super(...(args.length ? args : [when]));
    }
    static now() {
      return RealDate.parse(when);
    }
  };
  const file = resolve(import.meta.dirname, `example/${name}.html`);
  return new Promise((res, rej) =>
    createReadStream(file).pipe(
      parser(
        dom => ({ lifts: lifts(dom), trails: collect(dom, trailRows) }),
        (err, out) => {
          globalThis.Date = RealDate;
          return err ? rej(err) : res(out);
        }
      )
    )
  );
}

test('togari: nothing after the operating period, not a board of closed rows', async () => {
  assert.deepEqual(await parseAt('2026-11-17T03:00:00Z', 'togari-onsen-snow-resort-offseason'), {
    lifts: {},
    trails: []
  });
  assert.deepEqual(await parseAt('2026-05-01T03:00:00Z', 'togari-onsen-snow-resort'), { lifts: {}, trails: [] });
});

test('togari: from December the board publishes even with last season period', async () => {
  const out = await parseAt('2026-12-20T03:00:00Z', 'togari-onsen-snow-resort-offseason');
  assert.equal(Object.keys(out.lifts).length, 4);
  assert.equal(out.trails.length, 17);
  assert.ok(Object.values(out.lifts).every(s => s === 'closed'));
});

// 2026-12-20 capture of the togari_ski_2026 redesign: section#status with an
// h4 'Lifts' / 'Courses' and li.is-off rows per field, and the Operating
// Period in words (December 19, 2026 - March 28, 2027). Before opening every
// row is closed; the board must still publish all 4 lifts and 17 courses.
test('togari: reads the 2026 redesign', async () => {
  const out = await parseAt('2026-12-20T03:00:00Z', 'togari-onsen-snow-resort-2026-12');
  assert.deepEqual(out.lifts, {
    'Earth Top Lift': 'closed',
    'Earth Tail Lift': 'closed',
    'Sky Top Lift': 'closed',
    'Sky Tail Lift': 'closed'
  });
  assert.equal(out.trails.length, 17);
  assert.ok(out.trails.every(t => t.status === 'closed'));
  const wing = out.trails.find(t => t.name === 'Wing Line');
  assert.equal(wing.level, 'black');
  assert.equal(out.trails.find(t => t.name === 'Dragon Park').level, 'terrainPark');
});

test('togari: the redesign keeps the season gate (words, not dots)', async () => {
  assert.deepEqual(await parseAt('2027-05-01T03:00:00Z', 'togari-onsen-snow-resort-2026-12'), {
    lifts: {},
    trails: []
  });
});
