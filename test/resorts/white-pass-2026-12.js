import lifts from '../lifts/index.js';

// /the-mountain/hours-and-lifts on 2026-12-20: six lifts open, Chair 4 and the
// Small Carpet ON HOLD
lifts(
  'white-pass',
  'html',
  {
    'Great White Express': 'open',
    'Couloir Express': 'open',
    'Basin Quad': 'open',
    'Far East Triple': 'open',
    '4 The Birds (Chair 4)': 'hold',
    'Long Carpet': 'open',
    'Medium Carpet': 'open',
    'Small Carpet': 'hold'
  },
  { example: 'white-pass-2026-12' }
);
