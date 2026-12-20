import lifts from '../lifts/index.js';

// the report is date-gated (lib/tools/stale.js): pin the clock to the capture day
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2026-12-20T20:00:00Z']));
  }
  static now() {
    return RealDate.parse('2026-12-20T20:00:00Z');
  }
};

// granitegorge.com/conditions/ captured 2026-12-20, pre-season ("Last Updated:
// Sunday, December 6th"): every lift closed. The Tubing Carpet is left out.
lifts('granite-gorge-mountain-park', 'html', {
  'Kapiloff Beginner Carpet': 'closed',
  'Handle Tow (Park Ave)': 'closed',
  'Pinnacle Double': 'closed'
});
