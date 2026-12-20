import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// The 2026-12-20 capture read on 2027-03-01: "Last updated: December 20, 2026"
// is 71 days old, past lib/tools/stale.js's 45, so nothing publishes - not
// even "closed".
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2027-03-01T15:00:00Z']));
  }
  static now() {
    return RealDate.parse('2027-03-01T15:00:00Z');
  }
};

lifts('skigebiet-heiligenblut-grossglockner', 'html', {});
trails('skigebiet-heiligenblut-grossglockner', []);
