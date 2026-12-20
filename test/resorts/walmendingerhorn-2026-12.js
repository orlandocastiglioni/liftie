import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of the redesigned ok-bergbahnen.com status page
// (lib/tools/okb.js): one card and panel per mountain, shared by all six areas.
lifts(
  'walmendingerhorn',
  'html',
  {
    Walmendingerhornbahn: 'closed',
    'Doppelsessellift Walmendingerhorn': 'closed',
    Muttelberg: 'closed',
    Jedermannlift: 'closed',
    Mooslift: 'closed',
    Wildentallift: 'closed'
  },
  { example: 'ok-bergbahnen-2026-12' }
);

trails(
  'walmendingerhorn',
  [
    {
      name: 'Jedermannpiste',
      status: 'closed',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Walmendingerhorn-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Talabfahrt Walmendingerhorn',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Doppelsessellift-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Muttelberg-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Route Muttelberg',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Route Schwer'
    },
    {
      name: 'Route Steilhang',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Route Schwer'
    },
    {
      name: 'Route Lüchlemulde',
      status: 'closed',
      level: 'black',
      grade: 'Route'
    },
    {
      name: 'Skiweg Maisäss-Moos',
      status: 'closed'
    },
    {
      name: 'Route Bühlalpe - Heudohle',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Route Schwer'
    },
    {
      name: 'Moosliftpiste',
      status: 'closed'
    },
    {
      name: 'Skiweg Moos-Jedermann',
      status: 'closed'
    },
    {
      name: 'Spur Moos-Zaferna',
      status: 'closed'
    },
    {
      name: 'Skiweg Zaferna-Moos',
      status: 'closed'
    },
    {
      name: 'Wildental-Piste',
      status: 'closed'
    },
    {
      name: 'Wildental Waldabfahrt',
      status: 'closed'
    },
    {
      name: 'Wildental Panoramaabfahrt',
      status: 'closed'
    }
  ],
  { example: 'ok-bergbahnen-2026-12' }
);
