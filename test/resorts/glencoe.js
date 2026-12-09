import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import parse from '../../lib/resorts/glencoe/index.js';
import lifts from '../lifts/index.js';

// live capture 2026-12-09 17:13 GMT, after the access chair had stopped for
// the day: the December 2026 .glencoe-lifts-list markup, every lift Closed.
// The trailing second group ("Access Chairlift" again, then Log cabin
// restaurant / Mountain biking / Tubing) must not add rows.
lifts('glencoe', 'html', {
  'Access Chairlift': 'closed',
  'Cliffhanger Chairlift': 'closed',
  'Coire Pollach Tow': 'closed',
  'Dry Slope Magic Carpet': 'closed',
  'Main Basin T-Bar Tow': 'closed',
  'Plateau Poma': 'closed',
  'Rannoch Button Tow': 'closed',
  'Rannoch Chairlift': 'closed',
  'Sledging Magic Carpet': 'closed',
  'The Wall T-Bar': 'closed'
});

// the same markup on an operating day, trimmed: an open row in either group
// opens the access chair, and the activities still never publish
const row = (name, state) =>
  `<div class="glencoe-lift-row"><div class="glencoe-lift-name">${name}</div>` +
  `<div class="glencoe-lift-status ${state}">${state[0].toUpperCase()}${state.slice(1)}</div></div>`;

test('glencoe: the second group only upgrades lifts already listed', (_t, done) => {
  const html =
    '<div class="glencoe-lifts-list">' +
    row('Access Chairlift', 'closed') +
    row('Plateau Poma', 'open') +
    row('Access Chairlift', 'open') +
    row('Log cabin restaurant', 'open') +
    row('Tubing', 'closed') +
    '</div>';
  parseHtml(html, parse, (err, ls) => {
    assert.ifError(err);
    assert.deepEqual(ls, { 'Access Chairlift': 'open', 'Plateau Poma': 'open' });
    done();
  });
});
