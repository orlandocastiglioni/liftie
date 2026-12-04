import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import { beforeOpening, openingDay } from '../../lib/resorts/hunt-hollow/opening.js';

// the badge as the new site renders it, around whatever text a case needs
const page = inner => `<html><body><a data-slot="live-conditions-badge" href="/hours">${inner}</a></body></html>`;

function domOf(html) {
  return new Promise((ok, fail) =>
    parseHtml(
      html,
      dom => dom,
      (err, dom) => (err ? fail(err) : ok(dom))
    )
  );
}

const NOW = Date.parse('2026-12-03T15:00:00Z');

test('reads the opening day in every badge wording seen or likely', async () => {
  const cases = [
    // 2026-11: the date in the screen-reader span
    '<span class="sr-only">Opens Dec 5 · 48°</span>',
    // 2026-12: a label in the sr-only span, the date in the visible ones
    '<span class="sr-only">Hours and conditions: </span><span class="hidden xl:inline">Opens Dec 5 · 52°</span>' +
      '<span class="inline xl:hidden">Opens Dec 5</span>',
    '<span>Opens December 5</span>',
    '<span>Opens Dec. 5th</span>',
    '<span>Opening Dec 5</span>',
    '<span>Opening day: Sat, Dec 5</span>',
    '<span>Opens Saturday, December 5</span>',
    '<span>Opens on Dec 5</span>'
  ];
  for (const inner of cases) {
    assert.equal(openingDay(await domOf(page(inner)), NOW), '2026-12-05', inner);
  }
});

test('reads no day from a badge that announces none', async () => {
  for (const inner of [
    '<span>Open today · 28°</span>',
    '<span>Closed · 40°</span>',
    '<span>Hours and conditions</span>'
  ]) {
    assert.equal(openingDay(await domOf(page(inner)), NOW), undefined, inner);
  }
});

test('never marks a board that has rows, even under an opening badge', async () => {
  const dom = await domOf(page('<span>Opens Dec 12</span>'));
  const lifts = beforeOpening({ 'Double Chair': 'open' }, dom, NOW);
  assert.equal(lifts.suppressed, undefined);
  const trails = beforeOpening([{ name: 'Snowbird', status: 'open' }], dom, NOW);
  assert.equal(trails.suppressed, undefined);
  assert.deepEqual(beforeOpening({}, dom, NOW).suppressed, { reason: 'beforeOpening', date: '2026-12-12' });
});
