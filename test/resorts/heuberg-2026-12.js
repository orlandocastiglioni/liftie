import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of the redesigned ok-bergbahnen.com status page
// (lib/tools/okb.js): one card and panel per mountain, shared by all six areas.
lifts(
  'heuberg',
  'html',
  {
    Parsennbahn: 'open',
    'Skikuli Parsenn': 'open',
    Heubergbahn: 'open',
    Heubergmuldelift: 'open',
    Schöntallift: 'open',
    'Doppelsessellift Zaferna': 'open',
    'Förderband Schützabühl': 'open',
    Hubertuslift: 'closed',
    Schlößlelift: 'closed'
  },
  { example: 'ok-bergbahnen-2026-12' }
);

trails(
  'heuberg',
  [
    {
      name: 'Parsenn-Abfahrt',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Heubergmulde-Piste',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Schöntal-Piste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Heuberg-Parsenn-Piste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Parsenn-Heuberg-Piste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Skikulipiste',
      status: 'open'
    },
    {
      name: 'Zaferna Waldabfahrt',
      status: 'closed'
    },
    {
      name: 'Sonnenhang-Piste',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Hubertus-Piste',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Heuberg-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Burmi-Abfahrt',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Hirschegg-Mittelberg-Gleitweg',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Mittelberg-Hirschegg Gleitweg',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Luggi-Leitner-Abfahrt',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Schlössle Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    }
  ],
  { example: 'ok-bergbahnen-2026-12' }
);
