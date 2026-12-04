import select from '../../select.js';
import suppressed, { REASONS } from '../../tools/suppressed.js';

/**
 * Manning Park's trail-stats page renders both tables server-side from its
 * own "mpw" WordPress shortcode. Before the alpine area opens the shortcode
 * still prints the tables, headings and <thead>, but with an empty <tbody>,
 * and the page carries the announced day in a text block:
 *
 *   <p>Tentative <strong>ALPINE</strong> Opening <strong>December 12th</strong></p>
 *
 * (2026-12-03: empty tables, "Opening December 12th".) While that day is
 * still ahead, an empty table that IS on the page is the resort not reporting
 * yet, so the board is marked 'beforeOpening' with that day
 * (lib/tools/suppressed.js). Everything else stays unmarked, so the watchdog
 * still sees it: a page with rows, a missing table (a redesign), no announced
 * day, or the day passed with the tables still empty.
 *
 * The Nordic area is a separate resort (manning-park-xc, Nordic Pulse), so a
 * block that is about Nordic / cross-country opening is never read here.
 */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// "Opening December 12th", "Opening Day: Saturday, Dec. 12", "Opens Dec 12"
const OPENING =
  /\bopen(?:s|ing)(?:\s+day)?\s*:?\s+(?:on\s+)?(?:[a-z]{3,9}\.?,?\s+)??([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/i;
const NOT_ALPINE = /nordic|cross[\s-]*country|\bxc\b|snowshoe|tub(?:e|ing)/i;

function textOf(node) {
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(textOf).join('');
}

export function openingDay(dom, now = Date.now()) {
  for (const block of select(dom, 'p, h1, h2, h3, h4, h5, h6')) {
    const text = textOf(block).replace(/\s+/g, ' ');
    const m = text.match(OPENING);
    if (!m || NOT_ALPINE.test(text)) {
      continue;
    }
    const month = MONTHS.indexOf(m[1].toLowerCase());
    if (month < 0) {
      continue;
    }
    // no year on the page: the next such day, allowing for a notice a few
    // weeks stale (a date up to ~2 months back still reads as this season's)
    let year = new Date(now).getFullYear();
    if (Date.UTC(year, month, Number(m[2])) < now - 60 * 86400000) {
      year++;
    }
    const pad = n => String(n).padStart(2, '0');
    return `${year}-${pad(month + 1)}-${pad(Number(m[2]))}`;
  }
}

/**
 * @param empty    the {} / [] the parser read
 * @param heading  the h2 above the table ("Alpine Lift Status")
 */
export function beforeOpening(empty, dom, heading, now = Date.now()) {
  const isEmpty = Array.isArray(empty) ? !empty.length : !Object.keys(empty).length;
  if (!isEmpty || !emptyTable(dom, heading)) {
    return empty;
  }
  const day = openingDay(dom, now);
  // local midnight of the opening day, America/Vancouver (PST)
  if (day && now < Date.parse(`${day}T00:00:00-08:00`)) {
    return suppressed(empty, REASONS.beforeOpening, day);
  }
  return empty;
}

// the table is on the page under its heading, and its body has no row at all
function emptyTable(dom, heading) {
  const [table] = select(dom, tableUnder(heading));
  return Boolean(table) && select(table, 'tbody tr').length === 0 && select(table, 'thead').length > 0;
}

// both the lifts and the runs table have id="mpw-lifts" - anchor on the heading
export function tableUnder(heading) {
  return `.elementor-widget-heading:contains(${heading}) + .elementor-widget-shortcode #mpw-lifts table`;
}
