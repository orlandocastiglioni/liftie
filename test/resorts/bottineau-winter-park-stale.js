import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// The 2026-12-20 capture read on 2027-03-01. Its stamp has no year ("Updated
// Friday, Dec 18 at 8:44 AM"): Dec 18 2027 would be in the future, so it is
// read as Dec 18 2026, 73 days old, and nothing publishes.
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2027-03-01T15:00:00Z']));
  }
  static now() {
    return RealDate.parse('2027-03-01T15:00:00Z');
  }
};

lifts('bottineau-winter-park', 'html', {});
trails('bottineau-winter-park', []);
