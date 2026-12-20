import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// The 2026-12-20 capture read on 2027-03-01. Its stamp has no year ("Last
// Updated: Sunday, December 6th"): it is read as Dec 6 2026, 85 days old, and
// nothing publishes.
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2027-03-01T15:00:00Z']));
  }
  static now() {
    return RealDate.parse('2027-03-01T15:00:00Z');
  }
};

lifts('granite-gorge-mountain-park', 'html', {});
trails('granite-gorge-mountain-park', []);
