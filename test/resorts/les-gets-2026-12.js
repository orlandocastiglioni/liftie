import lifts from '../lifts/index.js';
import trails from '../trails/index.js';

// 2026-12-20 capture of lesgets.com/live/ at night (most rows "En préparation").
// The portesdusoleil.com page no longer lists Les Gets' own sectors.
lifts(
  'les-gets',
  'html',
  {
    'Tc chavannes': 'scheduled',
    'Fil-neige ebauds': 'scheduled',
    'Telecorde mouille au ble': 'scheduled',
    'Tsd chavannes express': 'scheduled',
    'Ts croix': 'scheduled',
    'Ts folliets du golf': 'scheduled',
    'Tk boule de gomme': 'closed',
    'Tk grand cry': 'scheduled',
    'Tk mouille au roi': 'scheduled',
    'Tk tete des crets': 'scheduled',
    'Tk vieux chene': 'closed',
    'Tk stade': 'closed',
    'Tapis chavannes': 'scheduled',
    'Tapis platais': 'scheduled',
    'Tsd perrieres express': 'scheduled',
    'Tsd rosta express': 'scheduled',
    'Tk turche': 'closed',
    'Tsd nauchets express': 'scheduled',
    'Tsd ranfoilly express': 'scheduled',
    'Tc chery': 'scheduled',
    'Ts chery nord': 'scheduled',
    'Ts planeys': 'scheduled',
    'Tsf pointe': 'scheduled'
  },
  { example: 'les-gets-2026-12' }
);

trails(
  'les-gets',
  [
    {
      name: 'Piste 64',
      status: 'scheduled',
      level: 'green',
      grade: 'verte'
    },
    {
      name: 'Bleuet',
      status: 'closed',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Bruyere',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Chardon bleu',
      status: 'closed',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Crocus',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Fougere',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Gentiane',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Vieux chene',
      status: 'closed',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Perce-neige',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Orchis',
      status: 'closed',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Campanule',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Les trembles',
      status: 'closed',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Reine des pres',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Renardiere',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Vorosses',
      status: 'closed',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Eglantine',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Melezes',
      status: 'closed',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Myrtilles',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'noire'
    },
    {
      name: 'Yeti',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'noire'
    },
    {
      name: 'Cyclamen',
      status: 'closed',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Tulipe',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Violette',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Ambresalles',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Arnica',
      status: 'closed',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Fenerets',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Rhodos',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Sautenailles',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Ourson',
      status: 'scheduled',
      level: 'blue',
      grade: 'bleue'
    },
    {
      name: 'Chamois',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Epervier',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Lievre',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Marmotte',
      status: 'scheduled',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Cabri',
      status: 'closed',
      level: 'black',
      grade: 'rouge'
    },
    {
      name: 'Bouquetin',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'noire'
    },
    {
      name: 'Chevreuil',
      status: 'scheduled',
      level: 'doubleBlack',
      grade: 'noire'
    },
    {
      name: 'Mouflon',
      status: 'closed',
      level: 'doubleBlack',
      grade: 'noire'
    }
  ],
  { example: 'les-gets-2026-12' }
);
