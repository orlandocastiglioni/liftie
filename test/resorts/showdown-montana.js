import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import { documentUrl, liftStatus, trailRows } from '../../lib/resorts/showdown-montana/feed.js';
import collect from '../../lib/trails/parse.js';

// the board is date-gated on its own `at` stamp (lib/tools/stale.js): pin the
// clock to the capture day
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2026-12-20T20:00:00Z']));
  }
  static now() {
    return RealDate.parse('2026-12-20T20:00:00Z');
  }
};

const example = name => readFileSync(resolve(import.meta.dirname, 'example', name), 'utf8');

// Firestore trailstatus/current read 2026-12-20 (saved 17:49Z): 4 of 4 lifts and
// 34 of 39 runs open. The fixture drops the document's `by` / `byName`
// (the staff member who saved it); the parser never reads them.
const doc = JSON.parse(example('showdown-montana.json'));

test('showdown-montana lifts from the trailstatus document', () => {
  const status = liftStatus(doc);
  assert.deepEqual(status, {
    'Prospector': 'open',
    'Payload': 'open',
    'Caboose': 'open',
    'Learning Conveyor': 'open'
  });
  assert.equal(status.reportedAt, '2026-12-20T17:49:36.548Z');
});

test('showdown-montana trails from the trailstatus document', () => {
  const rows = trailRows(doc);
  assert.equal(rows.reportedAt, '2026-12-20T17:49:36.548Z');
  assert.deepEqual(
    collect(rows, r => r),
    [
      {
        'name': 'Prentice',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Golden Goose',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Teds Tumble',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Yogo',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Molly',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Sourdough Hill',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Quicksilver',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Sluice Box',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Meadows',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Upper Quick',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Speculation',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Muley',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Bovey',
        'status': 'closed',
        'level': 'black'
      },
      {
        'name': 'Poma Line',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Brown Eyed Queen',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Arkansas Traveler',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Pinski Pass',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Hall-O',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'The George',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Throck’s Mile',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Ripley',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Mizpah',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Ski Bums Way',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Silver Horn',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Cumberland',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Last Chance Gulch',
        'status': 'open',
        'level': 'green'
      },
      {
        'name': 'Kings Ridge',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Panhandle',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Second Thought',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Frisco',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Ruby Gulch',
        'status': 'open',
        'level': 'blue'
      },
      {
        'name': 'Ruby',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Dynamite',
        'status': 'closed',
        'level': 'black'
      },
      {
        'name': 'Gun Barrel',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Glory Hole',
        'status': 'closed',
        'level': 'black'
      },
      {
        'name': 'Geronimo',
        'status': 'closed',
        'level': 'black'
      },
      {
        'name': 'Good Luck',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'James Bond',
        'status': 'open',
        'level': 'black'
      },
      {
        'name': 'Dicks Ditch',
        'status': 'closed',
        'level': 'black'
      }
    ]
  );
});

// trail-status.js as served on 2026-12-20, with the public web key replaced by
// a placeholder. The document URL is read from it at run time, so the key is
// never kept in this repository.
test('showdown-montana reads the document URL out of trail-status.js', (_t, done) => {
  parseHtml(example('showdown-montana-script.txt'), documentUrl, (err, url) => {
    assert.ifError(err);
    assert.deepEqual(url, {
      host: 'https://firestore.googleapis.com',
      pathname: '/v1/projects/showdown-task/databases/(default)/documents/trailstatus/current',
      query: { key: 'PUBLIC-WEB-KEY-REDACTED' }
    });
    done();
  });
});

test('showdown-montana without a document URL in the script fails the fetch', async () => {
  const { default: lifts } = await import('../../lib/resorts/showdown-montana/index.js');
  await assert.rejects(lifts([]), /no trailstatus document URL/);
});
