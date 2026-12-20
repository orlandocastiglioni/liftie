import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of the redesigned ok-bergbahnen.com status page
// (lib/tools/okb.js): one card and panel per mountain, shared by all six areas.
lifts(
  'fellhorn-kanzelwand',
  'html',
  {
    'Fellhornbahn II': 'open',
    'Fellhorn-Gipfelbahn': 'open',
    'See-Eck Bahn': 'open',
    Möserbahn: 'open',
    Swisscord: 'open',
    'Fellhornbahn I': 'closed',
    Scheidtobel: 'closed',
    Kanzelwandbahn: 'open',
    Zweiländerbahn: 'open',
    Zwerenalpbahn: 'open',
    Kesslerlift: 'open',
    Ideallift: 'open',
    Schwandlift: 'closed'
  },
  { example: 'ok-bergbahnen-2026-12' }
);

trails(
  'fellhorn-kanzelwand',
  [
    {
      name: 'Familienabfahrt',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Familienabfahrt',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Stieralp-Piste',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Heubichl-Piste',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Möser-Piste',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Damenabfahrt',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Obere Geren-Piste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Walsergund-Piste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Standard-Piste',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Bierenwangpiste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Faistenoy-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Schlappold-Abfahrt',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Branntwein-Piste',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Katzenkopf-Piste',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Buckelpiste Haushang',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Route Stieralp',
      status: 'closed',
      level: 'black',
      grade: 'Route'
    },
    {
      name: 'Möserroute',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Route Katzenkopf',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Route Schwer'
    },
    {
      name: 'Fellhorn-Steilhang',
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
      name: '2-Länder-Piste',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Zwerenalp-Piste',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Kanzelwand Talabfahrt',
      status: 'open',
      level: 'black',
      grade: 'Piste Mittel'
    },
    {
      name: 'Kessler-Hang',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Ideallift-Abfahrt',
      status: 'open',
      level: 'blue',
      grade: 'Piste Leicht'
    },
    {
      name: 'Buckelpiste Zweiländerbahn',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'Piste Schwer'
    },
    {
      name: 'Skiweg Schwand-Kessler',
      status: 'closed'
    },
    {
      name: 'Schwandlift-Piste',
      status: 'closed',
      level: 'black',
      grade: 'Piste Mittel'
    }
  ],
  { example: 'ok-bergbahnen-2026-12' }
);
