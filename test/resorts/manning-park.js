import lifts from '../lifts/index.js';

// 2026-12-20: the lifts come from the MtnManager iframe (lib/tools/mtnmanager.js),
// captured on an open day - five running, the Polar Coaster carpet closed.
lifts(
  'manning-park',
  'html',
  {
    'Blue Chair': 'open',
    'Bear Chair': 'open',
    'Handle Tow': 'open',
    'T-Bar': 'open',
    'Whiskey Jack Carpet': 'open',
    'Polar Coaster': 'closed'
  },
  { example: 'manning-park-mtn-lifts' }
);
