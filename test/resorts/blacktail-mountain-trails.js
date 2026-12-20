import trails from '../trails/index.js';

// The same 2026-12-20 feed: only the 19 runs groomed today, each open, no level.
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : ['2026-12-20T20:00:00Z']));
  }
  static now() {
    return RealDate.parse('2026-12-20T20:00:00Z');
  }
};

trails(
  'blacktail-mountain',
  [
    {
      name: 'Never-ever Land',
      status: 'open'
    },
    {
      name: 'Lakeside Run',
      status: 'open'
    },
    {
      name: 'Long Branch',
      status: 'open'
    },
    {
      name: 'Radar',
      status: 'open'
    },
    {
      name: 'Damnation',
      status: 'open'
    },
    {
      name: 'Emmons Ridge',
      status: 'open'
    },
    {
      name: 'Cold Camp',
      status: 'open'
    },
    {
      name: 'Widow Maker',
      status: 'open'
    },
    {
      name: 'Easy Out',
      status: 'open'
    },
    {
      name: 'Crossover',
      status: 'open'
    },
    {
      name: "Rob's Run",
      status: 'open'
    },
    {
      name: 'Toilet Bowl',
      status: 'open'
    },
    {
      name: 'Short Branch',
      status: 'open'
    },
    {
      name: 'Clearcut',
      status: 'open'
    },
    {
      name: 'Blacktail Run',
      status: 'open'
    },
    {
      name: 'Tail Dragger',
      status: 'open'
    },
    {
      name: 'White River',
      status: 'open'
    },
    {
      name: 'Buck Snort',
      status: 'open'
    },
    {
      name: 'West Ridge',
      status: 'open'
    }
  ],
  { example: 'blacktail-mountain-2026-12', ext: 'json' }
);
