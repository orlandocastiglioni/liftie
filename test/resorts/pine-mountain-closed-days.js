import assert from 'node:assert/strict';
import test from 'node:test';
import { closedDay } from '../../lib/resorts/pine-mountain/closed-days.js';
import { liftsOf, pinDate, trailsOf } from './support/parse.js';

// Live capture Wednesday 2026-12-09: the hill is "Closed Monday-Wednesday",
// yet the board still lists all 3 lifts and 25 runs open from the weekend.
const FIXTURE = 'pine-mountain-2026-12-09.html';

async function at(iso, fn) {
  const restore = pinDate(iso);
  try {
    return await fn();
  } finally {
    restore();
  }
}

const count = (rows, status) => rows.filter(s => s === status).length;

test('pine-mountain publishes every row closed on Monday-Wednesday', async () => {
  // Wednesday 11:00 CST
  await at('2026-12-09T17:00:00Z', async () => {
    const lifts = await liftsOf('pine-mountain', FIXTURE);
    assert.deepEqual(lifts, { 'Bunny Hill Rope Tow': 'closed', Hematite: 'closed', Panorama: 'closed' });
    const trails = await trailsOf('pine-mountain', FIXTURE);
    assert.equal(trails.length, 25, 'the rows stay, only their status changes');
    assert.equal(
      count(
        trails.map(t => t.status),
        'closed'
      ),
      25
    );
  });
});

test('pine-mountain publishes the board as listed from Thursday', async () => {
  // Thursday 09:00 CST
  await at('2026-12-10T15:00:00Z', async () => {
    const lifts = await liftsOf('pine-mountain', FIXTURE);
    assert.equal(count(Object.values(lifts), 'open'), 3);
    const trails = await trailsOf('pine-mountain', FIXTURE);
    assert.equal(
      count(
        trails.map(t => t.status),
        'open'
      ),
      25
    );
  });
});

test('pine-mountain reads the weekday in Central time, not UTC', () => {
  // Wednesday 23:30 CST is already Thursday in UTC: still closed
  assert.equal(closedDay(Date.parse('2026-12-10T05:30:00Z')), true);
  // Thursday 00:30 CST: open
  assert.equal(closedDay(Date.parse('2026-12-10T06:30:00Z')), false);
  // Sunday 23:30 CST is Monday in UTC: still open
  assert.equal(closedDay(Date.parse('2026-12-14T05:30:00Z')), false);
  // Monday 00:30 CST: closed
  assert.equal(closedDay(Date.parse('2026-12-14T06:30:00Z')), true);
  // Saturday and Friday daytime: open
  assert.equal(closedDay(Date.parse('2026-12-12T18:00:00Z')), false);
  assert.equal(closedDay(Date.parse('2026-12-11T18:00:00Z')), false);
});
