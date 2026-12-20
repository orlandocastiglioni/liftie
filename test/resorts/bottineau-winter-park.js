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

// skibwp.com/conditions/ captured 2026-12-20 ("Updated Friday, Dec 18 at
// 8:44 AM"): 3 of 4 lifts open. The tubing hill's carpet and handle lift sit in
// the Tubing group and are not read.
lifts('bottineau-winter-park', 'html', {
  'Bunny Magic Carpet': 'open',
  'Pony Magic Carpet': 'open',
  'Pearson Triple Chair': 'open',
  'Fox T-Bar': 'closed'
});
