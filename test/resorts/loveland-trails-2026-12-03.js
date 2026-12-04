import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import parse, { isConnector } from '../../lib/resorts/loveland/trails.js';
import collect from '../../lib/trails/parse.js';
import lifts from '../lifts/index.js';

// skiloveland.com/trail-lift-report/ on 2026-12-03. The snow report read
// "4 of 10 LIFTS" and "4 of 94 TRAILS"; the tables showed six open rows - the
// four runs plus Catwalk (Chet's Dream) and Tango Road (Lift 2), which are
// access routes the resort does not count.
const html = readFileSync(resolve(import.meta.dirname, 'example/loveland-2026-12-03.html'), 'utf8');

function trails(page) {
  return new Promise((res, rej) => {
    parseHtml(
      page,
      dom => collect(dom, parse),
      (err, list) => (err ? rej(err) : res(list))
    );
  });
}

test('loveland 2026-12-03: four runs open, as the snow report counts them', async () => {
  const list = await trails(html);
  assert.deepEqual(
    list.filter(t => t.status === 'open').map(t => t.name),
    ['Take Off', 'Mambo', 'Home Run', 'Spillway']
  );
  const names = list.map(t => t.name);
  assert.equal(new Set(names).size, names.length, 'still deduped: Take Off is under the carpet and Lift 7');
  assert.equal(list.length, 90);
  for (const name of ['Catwalk', 'Tango Road', 'Fail Safe Catwalk', 'Rookie Road']) {
    assert.ok(!names.includes(name), `${name} is a connector`);
  }
  assert.ok(names.includes('Cat Walk Trees'), 'a tree run named after the catwalk stays');
});

test('loveland: connectors are matched on the trailing word only', () => {
  assert.ok(isConnector('Catwalk'));
  assert.ok(isConnector('Fail Safe Catwalk'));
  assert.ok(isConnector('Tango Road'));
  assert.ok(isConnector('Rookie Road'));
  assert.ok(!isConnector('Cat Walk Trees'));
  assert.ok(!isConnector('Roadrunner'));
  assert.ok(!isConnector('Railroad Grade'));
});

lifts(
  'loveland',
  'html',
  {
    'Rainbow Magic Carpet': 'open',
    "Chet's Dream": 'open',
    'Lift 2': 'open',
    'PTARMIGAN LIFT': 'closed',
    'Lift 3': 'closed',
    'Lift 4': 'closed',
    'Lift 6': 'closed',
    'Lift 7': 'open',
    'Lift 8': 'closed',
    'Lift 9': 'closed'
  },
  { example: 'loveland-2026-12-03' }
);
