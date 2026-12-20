import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of the redesigned ok-bergbahnen.com status page
// (lib/tools/okb.js): one card and panel per mountain, shared by all six areas.
lifts(
  'nebelhorn',
  'html',
  {
    'Nebelhornbahn I': 'open',
    'Nebelhornbahn II': 'open',
    'Nebelhorn Gipfelbahn': 'open',
    Koblat: 'open',
    Sonngehren: 'open',
    'Förderband Rodelpark': 'open',
    'Seealp-Lift': 'open'
  },
  { example: 'ok-bergbahnen-2026-12' }
);

trails(
  'nebelhorn',
  [
    {
      name: 'Nebelhorn-Gipfelskiweg',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Gipfelmulde',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Sonngehren',
      status: 'open',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Talabfahrt-Seealpe',
      status: 'open',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Seealp-Wintersportgelände',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Talabfahrt Oberstdorf Skiroute',
      status: 'open',
      level: 'black',
      grade: 'Route'
    },
    {
      name: 'Nebelhorn-Gipfelhang',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Lifttrasse',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Pfannenhölzle',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Talabfahrt Oberstdorf',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Pfannenhölzle Skiroute',
      status: 'closed',
      level: 'black',
      grade: 'Route'
    },
    {
      name: 'Nebelhornclassic Skiroute',
      status: 'closed',
      level: 'black',
      grade: 'Route'
    }
  ],
  { example: 'ok-bergbahnen-2026-12' }
);
