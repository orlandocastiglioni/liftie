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

// the same capture: Runs (5 of 8 open) and Terrain Parks (0 of 2); Tubing and
// Snowshoe are not read
trails('bottineau-winter-park', [
  {
    'name': 'Bunny Hill',
    'status': 'open'
  },
  {
    'name': 'Pony Hill',
    'status': 'open'
  },
  {
    'name': 'Tower Trail',
    'status': 'open'
  },
  {
    'name': 'Raceway',
    'status': 'open'
  },
  {
    'name': 'Calamity',
    'status': 'open'
  },
  {
    'name': 'Lone Tree',
    'status': 'closed'
  },
  {
    'name': 'Fox Trail',
    'status': 'closed'
  },
  {
    'name': 'Sunnyside',
    'status': 'closed'
  },
  {
    'name': 'Tower Trail Park',
    'status': 'closed',
    'level': 'terrainPark'
  },
  {
    'name': 'Sunnyside Park',
    'status': 'closed',
    'level': 'terrainPark'
  }
]);
