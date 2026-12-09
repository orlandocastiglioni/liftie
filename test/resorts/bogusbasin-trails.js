import assert from 'node:assert/strict';
import test from 'node:test';
import lifts from '../lifts/index.js';
import trails from '../trails/index.js';
import { trailsOf } from './support/parse.js';

// Live capture 2026-12-09: the widget's nested trails[] under each lift, all
// CLOSED that morning. 99 distinct runs (15 listed under two lifts), minus the
// 7 the resort itself does not count (5 terrain parks, 2 uphill routes) = 92.
const FIXTURE = 'bogusbasin-2026-12-09';

lifts(
  'bogusbasin',
  'html',
  {
    'Deer Point Express': 'closed',
    'Morning Star Express': 'closed',
    'Superior Express': 'closed',
    'Showcase Chair': 'closed',
    'Bitterroot Chair': 'closed',
    'Pine Creek Express': 'closed',
    'Coach Chairlift': 'closed',
    'Easy Rider Carpet': 'closed',
    'Discovery Carpet': 'closed',
    'Explorer Carpet': 'closed'
  },
  { example: FIXTURE }
);

const RUNS = [
  ['Claim Jumper', 'blue'],
  ['Upper Ridge', 'blue'],
  ['Sourdough', 'blue'],
  ['Lower Ridge', 'blue'],
  ['Shaker Ridge', 'blue'],
  ['Mambo Meadows', 'blue'],
  ['Sunset', 'blue'],
  ['Playground', 'blue'],
  ['Northslope', 'blue'],
  ['Alpine', 'blue'],
  ['Showcase', 'blue'],
  ['Cascade', 'black'],
  ['Lando’s Mojo', 'black'],
  ['Widowmaker', 'black'],
  ['Bowl', 'black'],
  ['Stewart’s Bowl', 'blue'],
  ['Silver Queen', 'green'],
  ['Sunshine Cat Track', 'green'],
  ['Connector', 'green'],
  ['Sunshine', 'green'],
  ['Bogus Creek Trail', 'green'],
  ['Pioneer Trail', 'green'],
  ['Morning Star', 'blue'],
  ['Lulu', 'blue'],
  ['Hogsback', 'blue'],
  ['Shindig', 'blue'],
  ['Lodge Cat Track', 'blue'],
  ['Mid-paradise Cut Off', 'blue'],
  ['Paradise Cat Track', 'blue'],
  ['Night Hawk Cut-off', 'blue'],
  ['Grooming Trail', 'blue'],
  ['Bonanza', 'blue'],
  ['Lower-Bonanza', 'blue'],
  ['Comeback', 'blue'],
  ['Smuggler', 'blue'],
  ['Smuggler Cut-off', 'blue'],
  ['Corn Patch', 'black'],
  ['The Triangle', 'black'],
  ['Majestic', 'black'],
  ['Night Hawk', 'black'],
  ['Upper Triumph', 'black'],
  ['Matchless', 'black'],
  ['Sunbeam', 'black'],
  ['Upper Superior', 'black'],
  ['Superior', 'black'],
  ['War Eagle', 'black'],
  ['War Eagle Cat Track', 'black'],
  ['Tiger', 'doubleBlack'],
  ['Liberty', 'doubleBlack'],
  ['Last Chance', 'doubleBlack'],
  ['Power Line', 'doubleBlack'],
  ['Omar’s Inspiration', 'doubleBlack'],
  ['Greenie’s Run', 'doubleBlack'],
  ['Tempest', 'doubleBlack'],
  ['Independence', 'blue'],
  ['Blackbird', 'black'],
  ['Lower Triumph', 'black'],
  ['Buttercup Trail', 'green'],
  ['Sleepy Connector', 'blue'],
  ['Sleepy Hollow', 'blue'],
  ['Snoozer', 'blue'],
  ['Lazy Mary', 'blue'],
  ['Bitterroot Basin', 'blue'],
  ['Bear Paw', 'black'],
  ['Nitro', 'black'],
  ['B – 3', 'black'],
  ['B – 2', 'blue'],
  ['Shamrock', 'green'],
  ['Wake Up Jim', 'blue'],
  ['Nugget Cat Track', 'blue'],
  ['Cabin Traverse', 'blue'],
  ['Upper Nugget', 'blue'],
  ['Easy Way Down', 'blue'],
  ['Paradise', 'blue'],
  ['Lower Paradise', 'blue'],
  ['Good Enough', 'blue'],
  ['Nugget Bowls', 'black'],
  ['Second Chance', 'black'],
  ['Lower Nugget', 'black'],
  ['Mary’s Ridge', 'black'],
  ['Wildcat', 'black'],
  ['Upper-paradise', 'black'],
  ['Lightning', 'black'],
  ['Lucky Friday', 'doubleBlack'],
  ['Pine Creek Bowl', 'doubleBlack'],
  ['Motherlode', 'black'],
  ['Stump Bowl', 'black'],
  ['Buckhorn', 'black'],
  ['Eureka', 'black'],
  ['Deadwood', 'black'],
  ['Coach’s Corner', 'green'],
  ['Ida Belle', 'blue']
];

trails(
  'bogusbasin',
  RUNS.map(([name, level]) => (level ? { name, status: 'closed', level } : { name, status: 'closed' })),
  { example: FIXTURE }
);

// the 2024-02-29 fixture the lift test uses, mid-season: statuses vary, and
// that older payload did not yet flag its uncounted rows
test('bogusbasin trails from the 2024 in-season widget', async () => {
  const rows = await trailsOf('bogusbasin', 'bogusbasin.html');
  assert.equal(rows.length, 93);
  assert.equal(rows.filter(r => r.status === 'open').length, 81);
  assert.equal(rows.filter(r => r.status === 'closed').length, 12);
  assert.equal(new Set(rows.map(r => r.name)).size, rows.length, 'a run under two lifts publishes once');
});
