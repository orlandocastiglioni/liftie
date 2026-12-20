import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of the redesigned ok-bergbahnen.com status page
// (lib/tools/okb.js): one card and panel per mountain, shared by all six areas.
lifts(
  'ifen',
  'html',
  {
    'Ifen I': 'open',
    'Ifen II': 'open',
    Olympiabahn: 'open',
    Gaisbühllift: 'open'
  },
  { example: 'ok-bergbahnen-2026-12' }
);

trails(
  'ifen',
  [
    {
      name: 'Hahnenköpfle-Abfahrt (obere Sektion)',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Hahnenköpfle-Abfahrt (untere Sektion)',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Schäfalp-Abfahrt (blau)',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Ski-Gleitweg Küren',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Gaisbühl-Pisten',
      status: 'open'
    },
    {
      name: 'Ifen-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Olympiaabfahrt & Olympiahang',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Kellerloch-Abfahrt',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Ski-Gleitweg Gottesacker',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Route Kellerloch',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Route Schwer'
    },
    {
      name: 'Schäfalp-Abfahrt (rot)',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Ifenhütte-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    }
  ],
  { example: 'ok-bergbahnen-2026-12' }
);
