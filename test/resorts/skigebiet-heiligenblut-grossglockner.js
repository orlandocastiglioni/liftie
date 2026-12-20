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

// heiligenblut.at/en/winter/skigebiet-grossglockner-heiligenblut/ on 2026-12-20
// ("Last updated: December 20, 2026"), trimmed to the two status tables: 10 of
// 11 lifts open, Hochfleiss closed. The summer-hours note under Rossbach and
// Schareck is not part of the name.
lifts('skigebiet-heiligenblut-grossglockner', 'html', {
  'Rossbach': 'open',
  'Schareck': 'open',
  'Grossglockner Panoramabahn': 'open',
  'Tauernberg': 'open',
  'Viehbühel': 'open',
  'Hallenbad': 'open',
  'Snowland': 'open',
  'Tunnelbahn Fleissalm': 'open',
  'Fleissbahn': 'open',
  'Hochfleiss': 'closed',
  'Ederfeld': 'open'
});
