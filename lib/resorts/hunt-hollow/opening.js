import select from '../../select.js';
import suppressed, { REASONS } from '../../tools/suppressed.js';
import { deepText } from './dom.js';

/**
 * In autumn 2026 Hunt Hollow moved from the Kentico club site (the
 * /The_Mountain tables index.js and trails.js read) to a new Next.js + Payload
 * CMS site, and the report moved to /conditions. Before opening that page
 * carries no lift or trail data at all - just "Check back for the latest
 * conditions" - and a header badge that says when the hill opens:
 *
 *   <div data-slot="live-conditions-badge" ...><span class="sr-only">Opens Dec 5 · 48°</span>...
 *
 * In December 2026 /conditions started redirecting (308) to /hours, and the
 * badge became a link whose screen-reader span is only a label; the date moved
 * into the visible spans, once with the temperature and once without:
 *
 *   <a data-slot="live-conditions-badge" href="/hours"><span class="sr-only">Hours and conditions: </span>
 *     <span class="hidden xl:inline">Opens Dec 12 · 52°</span><span class="inline xl:hidden">Opens Dec 12</span></a>
 *
 * So the whole badge is read, not one span of it, and the wording is matched
 * loosely: "Opens"/"Opening"/"Opening day", an optional weekday, the month
 * abbreviated or spelled out, an optional ordinal ("Dec. 12th").
 *
 * By 2026-12-09 the badge had dropped the date altogether ("Opens Sat 8:30 AM
 * · 37°" / "Opens Sat"), so the marker stopped and the empty board read as a
 * broken parser again. /hours, though, carries the whole season's operating
 * calendar with machine-readable days:
 *
 *   <td class="calendar-module__…__day" data-status="open">…
 *     <time dateTime="2026-12-12">12</time>…</td>
 *
 * The earliest data-status="open" day on it is the season's opening day, and
 * it is read first; the badge is the fallback for a page without the calendar.
 *
 * While the badge announces an opening day still ahead, an empty board is the
 * club not reporting yet, so it is marked 'beforeOpening' with that day
 * (lib/tools/suppressed.js). Once the day passes the marker stops: an empty
 * board after opening is a parser that needs the in-season /conditions markup,
 * which nobody has seen yet (the site is new this season), and the watchdog
 * should say so.
 */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// "Opens Dec 12", "Opening day: Sat, December 12th", "Opens Dec. 12"
const OPENS =
  /\bopen(?:s|ing)(?:\s+day)?\s*:?\s+(?:on\s+)?(?:[a-z]{3,9}\.?,?\s+)??([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/i;

// the earliest operating day on the /hours calendar, as YYYY-MM-DD
export function calendarOpening(dom) {
  let first;
  for (const day of select(dom, 'td[data-status="open"] time')) {
    // the parser keeps attribute case, so React's dateTime arrives camel-cased
    const date = (day.attribs.dateTime ?? day.attribs.datetime)?.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && (!first || date < first)) {
      first = date;
    }
  }
  return first;
}

export function openingDay(dom, now = Date.now()) {
  const fromCalendar = calendarOpening(dom);
  if (fromCalendar) {
    return fromCalendar;
  }
  let m;
  for (const badge of select(dom, '[data-slot="live-conditions-badge"]')) {
    m = deepText(badge).match(OPENS);
    if (m) {
      break;
    }
  }
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1;
  if (month < 0) {
    return;
  }
  // no year on the badge: the next such day, allowing for a badge a few weeks
  // stale (a date up to ~2 months back still reads as this season's)
  const today = new Date(now);
  let year = today.getFullYear();
  if (Date.UTC(year, month, Number(m[2])) < now - 60 * 86400000) {
    year++;
  }
  const pad = n => String(n).padStart(2, '0');
  return `${year}-${pad(month + 1)}-${pad(Number(m[2]))}`;
}

export function beforeOpening(empty, dom, now = Date.now()) {
  const isEmpty = Array.isArray(empty) ? !empty.length : !Object.keys(empty).length;
  const day = openingDay(dom, now);
  // local midnight of the opening day, America/New_York (EST)
  if (isEmpty && day && now < Date.parse(`${day}T00:00:00-05:00`)) {
    return suppressed(empty, REASONS.beforeOpening, day);
  }
  return empty;
}
