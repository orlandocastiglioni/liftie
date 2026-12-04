import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHtml } from '../../lib/lifts/parser.js';
import { beforeOpening, openingDay } from '../../lib/resorts/manning-park/opening.js';

function domOf(html) {
  return new Promise((ok, fail) =>
    parseHtml(
      html,
      dom => dom,
      (err, dom) => (err ? fail(err) : ok(dom))
    )
  );
}

// the shortcode's table under its Elementor heading, with the given body
const table = body =>
  '<div class="elementor-widget-heading"><h2>Alpine Lift Status</h2></div>' +
  '<div class="elementor-widget-shortcode"><div id="mpw-lifts"><table class="item">' +
  `<thead><tr><th>Name</th><th>Status</th></tr></thead><tbody>${body}</tbody></table></div></div>`;

const NOW = Date.parse('2026-12-03T20:00:00Z');
const HEADING = 'Alpine Lift Status';

test('reads the announced alpine opening day', async () => {
  const cases = [
    '<p>Tentative <strong>ALPINE</strong> Opening <strong>December 12th</strong></p>',
    '<p>Opening Day: Saturday, Dec. 12</p>',
    '<h3>Alpine opens Dec 12</h3>'
  ];
  for (const html of cases) {
    assert.equal(openingDay(await domOf(html), NOW), '2026-12-12', html);
  }
});

test('ignores a Nordic opening notice', async () => {
  const dom = await domOf('<p>Nordic Opening December 5th</p><p>Cross-country opens Dec 5</p>');
  assert.equal(openingDay(dom, NOW), undefined);
});

test('marks only an empty table that is on the page, before the day', async () => {
  const notice = '<p>Tentative ALPINE Opening December 12th</p>';
  const empty = await domOf(table('') + notice);
  assert.deepEqual(beforeOpening({}, empty, HEADING, NOW).suppressed, { reason: 'beforeOpening', date: '2026-12-12' });
  // the day has come and the table is still empty: unexplained
  assert.equal(beforeOpening({}, empty, HEADING, Date.parse('2026-12-12T09:00:00Z')).suppressed, undefined);
  // real rows are never marked
  const full = await domOf(table('<tr><td>Bear Chair</td><td>Closed</td></tr>') + notice);
  assert.equal(beforeOpening({ 'Bear Chair': 'closed' }, full, HEADING, NOW).suppressed, undefined);
  // no table at all is a redesign, not a pre-season page
  assert.equal(beforeOpening({}, await domOf(notice), HEADING, NOW).suppressed, undefined);
  // no announced day
  assert.equal(beforeOpening({}, await domOf(table('')), HEADING, NOW).suppressed, undefined);
});
