import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { liftStatus, trailRows } from '../../lib/resorts/showdown-montana/feed.js';

// The 2026-12-20 document read on 2027-05-01: its `at` stamp is 132 days old,
// so nothing publishes - not even "closed" - and the board says why.
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2027-05-01T15:00:00Z']));
  }
  static now() {
    return RealDate.parse('2027-05-01T15:00:00Z');
  }
};

const doc = JSON.parse(readFileSync(resolve(import.meta.dirname, 'example/showdown-montana.json'), 'utf8'));

test('showdown-montana publishes nothing from a months-old board', () => {
  const lifts = liftStatus(doc);
  assert.deepEqual(lifts, {});
  assert.equal(lifts.suppressed?.reason, 'stale');
  const trails = trailRows(doc);
  assert.deepEqual(trails, []);
  assert.equal(trails.suppressed?.reason, 'stale');
});
