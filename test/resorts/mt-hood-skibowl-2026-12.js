import lifts from '../lifts/index.js';

// 2026-12-20 capture of the hand-built sbc-table page (weather Date "December 20,
// 2026"), the day before opening. The clock is pinned to that day for the stale gate.
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2026-12-20T20:00:00Z']));
  }
  static now() {
    return RealDate.parse('2026-12-20T20:00:00Z');
  }
};

lifts(
  'mt-hood-skibowl',
  'html',
  {
    'Upper Bowl Chair': 'closed',
    'Lower Bowl Chair': 'closed',
    'West Rope Tow Terrain Park': 'closed',
    'West Learning Conveyor Lift': 'closed',
    'Multorpor Chair': 'closed',
    'Handle Tow': 'closed',
    'Cascade Chair': 'closed',
    'Snow Tube Conveyor Lift': 'open'
  },
  { example: 'mt-hood-skibowl-2026-12' }
);
