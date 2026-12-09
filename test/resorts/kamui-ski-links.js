import assert from 'node:assert/strict';
import test from 'node:test';
import status, { modifier } from '../../lib/resorts/kamui-ski-links/status.js';
import lifts from '../lifts/index.js';

// live capture of the redesigned (Next.js) /today/ page, 2026-12-09: all six
// lifts 運休 before the season. The old .today-w2 board this parser used to
// read is gone, which is why the feed had been empty since 2026-12-01.
lifts('kamui-ski-links', 'html', {
  カムイゴンドラ: 'closed',
  第1リフト: 'closed',
  第2リフト: 'closed',
  第3リフト: 'closed',
  第4リフト: 'closed',
  第5リフト: 'closed'
});

// the capture has only closed rows, so the other keys the page's RSC payload
// names (liftStatusLabels / courseStatusLabels) are checked directly
test('kamui-ski-links status modifiers and labels', () => {
  const cell = key => ({ attribs: { class: `today-page__lift-status today-page__lift-status--${key}` } });
  assert.equal(modifier(cell('running'), 'today-page__lift-status'), 'open');
  assert.equal(modifier(cell('caution'), 'today-page__lift-status'), 'hold');
  assert.equal(modifier(cell('closed'), 'today-page__lift-status'), 'closed');
  assert.equal(modifier(cell('unknown'), 'today-page__lift-status'), undefined);
  assert.equal(status('運行中'), 'open');
  assert.equal(status('一時見合わせ'), 'hold');
  assert.equal(status('運休'), 'closed');
});
