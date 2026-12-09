import select from '../../select.js';
import coerce from '../../tools/coerce.js';
import { findText } from '../../tools/domutil.js';
import status, { label, modifier } from './status.js';

// 本日の営業内容 at /today/. In autumn 2026 the site moved to Next.js and the
// old flat .today-w2 .TdayL/.TdayR board went away (the feed has been empty
// since 2026-12-01). The lift board (リフト運行状況) is now server-rendered as
//
//   <li class="today-page__lift-item">
//     <span class="today-page__lift-name">第1リフト</span>
//     <span class="today-page__lift-status today-page__lift-status--closed">
//       <span class="today-page__lift-mark" aria-hidden="true"></span>運休</span></li>
//
// The --modifier is the app's own status key (running / caution / closed,
// labelled 運行中 / 一時見合わせ / 運休 in the page's RSC payload), so it is
// read first; the visible label is the fallback. The same rows also appear as
// aria-labels on the SVG course map ("第1リフト：運休"); the list is used
// because it carries the machine key. The old whole-area スキー場 row is gone.
export default function parse(dom) {
  const liftStatus = {};
  for (const item of select(dom, 'li.today-page__lift-item')) {
    const name = findText(select(item, '.today-page__lift-name')[0])?.trim();
    const cell = select(item, '.today-page__lift-status')[0];
    if (!name || !cell) {
      continue;
    }
    const state = modifier(cell, 'today-page__lift-status') ?? status(label(cell));
    liftStatus[name] = coerce(state);
  }
  return liftStatus;
}
