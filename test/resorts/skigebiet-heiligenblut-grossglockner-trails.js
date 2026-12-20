import trails from '../trails/index.js';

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

// the same 2026-12-20 capture: 8 of 13 pistes open and all five ski routes
// (Skiroute) closed; leicht / mittel / schwer map one step down, as for the
// other blau/rot/schwarz resorts
trails('skigebiet-heiligenblut-grossglockner', [
  {
    'name': 'Fallbichlabfahrt Variante',
    'status': 'closed',
    'level': 'doubleBlack',
    'grade': 'schwer'
  },
  {
    'name': 'Fallbichlabfahrt',
    'status': 'open',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Tauernabfahrt Sonnalm',
    'status': 'closed',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Tauernabfahrt',
    'status': 'closed',
    'level': 'blue',
    'grade': 'leicht'
  },
  {
    'name': 'Seppenalmabfahrt',
    'status': 'open',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Schareckabfahrt',
    'status': 'open',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Kärntnerabfahrt Variante',
    'status': 'open',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Kärntnerabfahrt',
    'status': 'open',
    'level': 'blue',
    'grade': 'leicht'
  },
  {
    'name': 'Viehbühelabfahrt',
    'status': 'open',
    'level': 'blue',
    'grade': 'leicht'
  },
  {
    'name': 'Talabfahrt',
    'status': 'open',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Wiesenabfahrt',
    'status': 'open',
    'level': 'blue',
    'grade': 'leicht'
  },
  {
    'name': 'Gratabfahrt',
    'status': 'closed',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Muldenabfahrt',
    'status': 'closed',
    'level': 'black',
    'grade': 'mittel'
  },
  {
    'name': 'Kasereck Ski Trail',
    'status': 'closed',
    'level': 'black',
    'grade': 'Skiroute'
  },
  {
    'name': 'Fleisstal Ski Trail',
    'status': 'closed',
    'level': 'black',
    'grade': 'Skiroute'
  },
  {
    'name': 'Hochfleiss Ski Trail',
    'status': 'closed',
    'level': 'black',
    'grade': 'Skiroute'
  },
  {
    'name': 'Schareck Ski Trail',
    'status': 'closed',
    'level': 'black',
    'grade': 'Skiroute'
  },
  {
    'name': 'Hochtor Ski Trail',
    'status': 'closed',
    'level': 'black',
    'grade': 'Skiroute'
  }
]);
