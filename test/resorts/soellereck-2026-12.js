import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of the redesigned ok-bergbahnen.com status page
// (lib/tools/okb.js): one card and panel per mountain, shared by all six areas.
lifts(
  'soellereck',
  'html',
  {
    Söllereckbahn: 'open',
    Höllwieslift: 'open',
    Schrattenwangbahn: 'open',
    Ochsenhöflelift: 'open',
    'Söllis Winterwelt 1': 'open',
    'Söllis Winterwelt 2': 'open',
    Wannenköpflelift: 'closed'
  },
  { example: 'ok-bergbahnen-2026-12' }
);

trails(
  'soellereck',
  [
    {
      name: 'Familienabfahrt',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Schrattenwang',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Höllenritt',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Panoramahang',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Hexenschuss',
      status: 'open',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Slalomhang',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Söllis Winterwelt',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Zauberwald',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Drückeberger',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Ochsenhöfle',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Himmelfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Wannebe',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Söllis Home-Run',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    }
  ],
  { example: 'ok-bergbahnen-2026-12' }
);
