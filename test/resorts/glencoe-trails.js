import trails from '../trails/index.js';

// same 2026-12-09 capture as the lift test (December 2026 .glencoe-runs-grid
// markup), all Closed after hours. Red maps to black; Sledging Area has an
// empty difficulty cell.
const run = (name, level) => ({ name, status: 'closed', level });

trails('glencoe', [
  run('Plateau Run', 'green'),
  run('The Low Road', 'green'),
  run('Access Return', 'green'),
  run('Mugs Alley', 'green'),
  run('Bunny Run', 'blue'),
  run('The High Road', 'blue'),
  run('Thrombosis', 'black'),
  run('Canyon', 'black'),
  run('The Wall', 'black'),
  run('Wall Crossover', 'black'),
  run('Etive Glades', 'blue'),
  run('Happy Valley', 'blue'),
  run('Main Basin', 'blue'),
  run('Rannoch Glades', 'black'),
  run('Spring Run', 'black'),
  run('Fly Paper', 'black'),
  run('Beginners Run', 'green'),
  run('Rankins Return', 'green'),
  run('Coire Pollach Run', 'green'),
  { name: 'Sledging Area', status: 'closed' },
  run('Old Mugs Alley', 'green')
]);
