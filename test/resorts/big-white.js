import assert from 'node:assert/strict';
import test from 'node:test';
import { liftStatus } from '../../lib/resorts/big-white/index.js';
import lifts from '../lifts/index.js';

// older capture: 'Opening TBC' names no day, so it reads closed (it used to
// fall through coerce to 'scheduled'); 'Opens Friday, Saturday and Sunday's
// until further notice' is a recurring schedule and stays scheduled
lifts('big-white', 'html', {
  'Lara’s Gondola': 'open',
  'Ridge Rocket Express Quad': 'open',
  'Bullet Express Quad': 'open',
  'Black Forest Express Quad': 'open',
  'Gem Lake Express Quad': 'closed',
  'Plaza Quad Chair': 'open',
  'Powder Triple Chair': 'open',
  'Falcon Double Chair': 'closed',
  'Cliff Chair': 'open',
  'Alpine T-bar': 'open',
  'Magic Carpet': 'open',
  'Kids Carpet': 'open',
  'Snow Ghost Express 6 Pack': 'scheduled',
  'TELUS Park Chair': 'open',
  'Tube Park Lift': 'open'
});

// 2026-12-03, the day before the 2026/27 opening: four lifts open, Bullet
// dated for Friday, nine with no date at all
lifts(
  'big-white',
  'html',
  {
    'Lara’s Gondola (free access)': 'open',
    'Bullet Express Quad': 'scheduled',
    'Ridge Rocket Express Quad': 'open',
    'Black Forest Express Quad': 'closed',
    'Plaza Quad Chair': 'open',
    'Alpine T-Bar': 'closed',
    'Powder Quad Chair': 'closed',
    'Snow Ghost Express 6 Pack': 'closed',
    'Gem Lake Express Quad': 'closed',
    'TELUS Park Chair': 'closed',
    'Cliff Chair': 'closed',
    'Falcon Double Chair': 'closed',
    'Tube Park Lift': 'closed',
    'Beginner Area Lifts': 'open'
  },
  { example: 'big-white-2026-12-03' }
);

test('big-white: an opening is scheduled only when the page gives a day', () => {
  assert.equal(liftStatus('Closed - opening date to be confirmed'), 'closed');
  assert.equal(liftStatus('Closed – opening date to be confirmed'), 'closed');
  assert.equal(liftStatus('Opening TBC'), 'closed');
  assert.equal(liftStatus('Opening date to be confirmed'), 'closed');
  assert.equal(liftStatus('Opening Fri, Dec 4'), 'scheduled');
  assert.equal(liftStatus('Opening December 12'), 'scheduled');
  assert.equal(liftStatus('Opening 12/12'), 'scheduled');
  assert.equal(liftStatus('Open '), 'open');
  assert.equal(liftStatus('Closed'), 'closed');
});
