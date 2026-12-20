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

// the same capture: the snowmaking group (10 main trails) and the natural-snow
// group (8), all closed
trails('granite-gorge-mountain-park', [
  {
    'name': 'Glider',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Shred School',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Park Avenue',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Monadnock Park',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Chips Park',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Deer Run',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Paradise',
    'status': 'closed',
    'level': 'blue'
  },
  {
    'name': 'Central Square',
    'status': 'closed',
    'level': 'blue'
  },
  {
    'name': 'West Street',
    'status': 'closed',
    'level': 'black'
  },
  {
    'name': 'Main Street',
    'status': 'closed',
    'level': 'black'
  },
  {
    'name': 'Zig Zag',
    'status': 'closed',
    'level': 'green'
  },
  {
    'name': 'Sunset',
    'status': 'closed',
    'level': 'blue'
  },
  {
    'name': 'Pinnacle',
    'status': 'closed',
    'level': 'blue'
  },
  {
    'name': 'Crestline',
    'status': 'closed',
    'level': 'blue'
  },
  {
    'name': 'Wazoli Glade',
    'status': 'closed',
    'level': 'black'
  },
  {
    'name': 'Drop Off',
    'status': 'closed',
    'level': 'black'
  },
  {
    'name': 'Lift Line',
    'status': 'closed',
    'level': 'doubleBlack'
  },
  {
    'name': 'Venture Out Glade',
    'status': 'closed',
    'level': 'black'
  }
]);
