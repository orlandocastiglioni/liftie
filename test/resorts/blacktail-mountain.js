import lifts from '../lifts/index.js';

// 2026-12-20 capture of /wp-json/blacktail/v1/mountain-report, trimmed to the
// fields the parser reads. The clock is pinned to the report day.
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
  'blacktail-mountain',
  'json',
  {
    Thunderhead: 'open',
    Olympic: 'open',
    Crystal: 'open',
    'Magic Carpet': 'open'
  },
  { example: 'blacktail-mountain-2026-12' }
);
