import select from '../../select.js';

/**
 * togari.jp/winter/en/course_map/ server-renders "Lift Status" and "Course
 * Status" (WordPress theme togari_ski) as tables of td.specT rows, grouped by
 * field (Earth Dragon / Sky Dragon). A row is the name - bare text for a lift,
 * div.specTBox for a course - and a state icon: span.on with icon_maru.svg
 * (running / open) or span.off with icon_batsu.svg (closed).
 *
 * SEASON GATE. The page has no update stamp. It is reset to all-closed after
 * the season, but nothing proves it always will be, so the page's own
 * "Operating Period" (2025.12.20（Sat）～2026.3.29（Sun）) is the guard: once
 * that season has ended, nothing is published from April through November.
 * December onward always publishes - if the period is not updated for the new
 * season, the gate must fail open rather than blank the resort in winter.
 *
 * 2026-12 REDESIGN (theme togari_ski_2026, live by 2026-12-18). The tables are
 * gone: section#status holds one div.fstat per field, each an h4.fstat__kind
 * ('Lifts' / 'Courses') followed by ul.fstat__list of
 * <li class="is-off"><span>Earth Top Lift</span><em>Closed</em></li>. The
 * Operating Period moved to a <dt>/<dd> pair in words ('December 19, 2026 (Sat)
 * - March 28, 2027 (Sun)'). Both layouts are read, the new one first; the old
 * one stays for the 2026-02 fixtures.
 */
function text(node) {
  if (!node) {
    return '';
  }
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(text).join('');
}

function clean(s) {
  return s.normalize('NFKC').replace(/\s+/g, ' ').trim();
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

function periodText(dom) {
  const th = select(dom, 'th.title').find(n => /Operating Period/i.test(text(n)));
  if (th) {
    return clean(text(select(th.parent, 'td')[0]));
  }
  const dt = select(dom, 'dt').find(n => /Operating Period/i.test(text(n)));
  const dd = dt?.parent && select(dt.parent, 'dd')[0];
  return dd ? clean(text(dd)) : '';
}

export function seasonEnd(dom) {
  const value = periodText(dom);
  // '2025.12.20（Sat）～2026.3.29（Sun）' or 'December 19, 2026 (Sat) - March 28, 2027 (Sun)'
  const dotted = [...value.matchAll(/(\d{4})\.(\d{1,2})\.(\d{1,2})/g)].map(([, y, m, d]) => [y, Number(m), Number(d)]);
  const words = [...value.matchAll(/([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),\s*(\d{4})/g)]
    .map(([, mon, d, y]) => [y, MONTHS.indexOf(mon.toLowerCase()) + 1, Number(d)])
    .filter(([, m]) => m > 0);
  const last = (dotted.length ? dotted : words).at(-1);
  if (!last) {
    return;
  }
  const [y, m, d] = last;
  return new Date(`${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}T23:59:59+09:00`);
}

export function offSeason(dom, now = new Date()) {
  const end = seasonEnd(dom);
  if (!end || Number.isNaN(end.getTime())) {
    return false;
  }
  const month = now.getMonth();
  return now > end && month >= 3 && month <= 10;
}

const STATES = { maru: 'open', batsu: 'closed', sankaku: 'hold' };

// the 2026 layout's row class, then its word, for the one state it shows today
// ('is-off' / 'Closed'); anything not recognised publishes as 'scheduled'
const CLASSES = { 'is-on': 'open', 'is-open': 'open', 'is-off': 'closed', 'is-hold': 'hold', 'is-stop': 'hold' };

function wordState(word) {
  if (/\bclosed\b|\bnot\s+(open|operat|running)|\bstopped\b/i.test(word)) {
    return 'closed';
  }
  if (/\b(hold|standby|suspend|paused)/i.test(word)) {
    return 'hold';
  }
  if (/\b(open|operat|running)/i.test(word)) {
    return 'open';
  }
}

const KINDS = { 'Lift Status': 'Lifts', 'Course Status': 'Courses' };

function fieldRows(dom, title) {
  const kind = KINDS[title];
  const out = [];
  for (const field of select(dom, '#status .fstat')) {
    let current;
    for (const child of field.children ?? []) {
      if (child.type !== 'tag') {
        continue;
      }
      if (child.name === 'h4') {
        current = clean(text(child));
      } else if (child.name === 'ul' && current === kind) {
        for (const li of select(child, 'li')) {
          const name = clean(text(select(li, 'span')[0]));
          const word = clean(text(select(li, 'em')[0]));
          const cls = (li.attribs.class ?? '')
            .split(/\s+/)
            .map(c => CLASSES[c])
            .find(Boolean);
          if (name) {
            out.push({ name, status: wordState(word) ?? cls ?? 'scheduled' });
          }
        }
      }
    }
  }
  return out;
}

export function rows(dom, title) {
  if (offSeason(dom)) {
    return [];
  }
  if (select(dom, '#status .fstat').length) {
    return fieldRows(dom, title);
  }
  const heading = select(dom, 'h2.mTitle').find(h => clean(text(h)) === title);
  const section = heading?.parent;
  return (section ? select(section, 'td.specT') : []).flatMap(td => {
    const box = select(td, '.specTBox')[0];
    const name = clean(
      box
        ? text(box)
        : td.children
            .filter(c => c.type === 'text')
            .map(text)
            .join('')
    );
    const icon = select(td, 'img')[0]?.attribs.src ?? '';
    const state = STATES[icon.match(/icon_([a-z]+)\.svg/)?.[1]];
    return name ? [{ name, status: state ?? 'scheduled' }] : [];
  });
}

/** the Course Guide boxes: h4.title and a span.levelN with the grade word */
export function levels(dom) {
  const map = new Map();
  for (const box of select(dom, '.whiteCol__Box--Col3Con')) {
    const name = clean(text(select(box, 'h4.title')[0]));
    const span = select(box, 'span').find(s => /^level\d$/.test(s.attribs.class ?? ''));
    if (name && span) {
      map.set(name, { cls: span.attribs.class, grade: clean(text(span)) });
    }
  }
  return map;
}
