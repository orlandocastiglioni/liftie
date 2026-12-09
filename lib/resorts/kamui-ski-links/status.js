import jp from '../../tools/jp-status.js';

// The status keys of the 2026 Next.js /today/ page, as its RSC payload names
// them (liftStatusLabels / courseStatusLabels):
//   lifts:   running 運行中 · caution 一時見合わせ · closed 運休
//   courses: open OPEN · closed CLOSED
// 'caution' (一時見合わせ, "temporarily suspended") is a lift stopped on a
// running day, i.e. liftie's 'hold'.
const KEYS = {
  running: 'open',
  open: 'open',
  caution: 'hold',
  closed: 'closed'
};

// the status key from a BEM modifier class, e.g.
// "today-page__lift-status today-page__lift-status--closed" -> 'closed'
export function modifier(node, block) {
  const key = node?.attribs?.class?.match(new RegExp(`\\b${block}--([a-z-]+)`))?.[1];
  return KEYS[key];
}

// the visible label of a status cell. It sits after an aria-hidden mark
// <span>, so findText would stop at the (empty) mark: join the cell's own
// text nodes instead.
export function label(node) {
  return (node?.children ?? [])
    .filter(c => c.type === 'text')
    .map(c => c.data)
    .join('')
    .trim();
}

// Fallback for the visible label (and the vocabulary of the pre-2026 board,
// kept so an older capture still reads):
//
//   a bare time range -> 'open'. The old board put the day's operating window
//     IN the status cell ('9:00-15:30') for every running lift.
//   'stop service' / '--' -> 'closed' (old board: 運休 in English, and the
//     pre-season placeholder).
//   一時見合わせ -> 'hold' (new board's 'caution' label).
//   OPEN / CLOSED / CLOSE are handled by coerce.js; 運行中 / 運休 by jp-status.
export default function status(text = '') {
  const t = String(text).trim();
  if (!t) {
    return t;
  }
  if (/\d{1,2}[:：]\d{2}\s*[-–~〜～]\s*\d{1,2}[:：]\d{2}/.test(t)) {
    return 'open';
  }
  if (/^stop\s*service$/i.test(t) || /^-{2,}$/.test(t)) {
    return 'closed';
  }
  if (/一時見合わせ/.test(t)) {
    return 'hold';
  }
  return jp(t) ?? t;
}
