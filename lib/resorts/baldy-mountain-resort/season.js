import select from '../../select.js';

/**
 * Baldy's report page carries its own season banner above the grooming
 * report: "We're closed for the 25/26 season." The grooming table under it is
 * not reset when the season ends, and on 2026-12-03 - the day before the
 * 26/27 opening - it still marked Baldy Trail open from last season's closing
 * day, so Eagle Chair read open (1 of 3 lifts) while the resort was shut and
 * Eagle is not even on the opening-weekend schedule. The stale gate (fresh.js)
 * could not catch it: the theme's span.updated stamp moves whenever the snow
 * numbers are edited, and they are edited daily.
 *
 * So the banner is the resort's own word for "closed": while it is up, every
 * lift and run publishes closed - the rows stay, the statuses do not.
 *
 * The banner is hand-edited too, and could outlive opening day. A closing-day
 * leftover is a run or so; an operating day opens a lift's worth. So the
 * banner is trusted only while at most LEFTOVER runs are open. Past that, the
 * table has plainly been updated for a new season and wins - failing open,
 * never closing a mountain that is running.
 */
const BANNER = /\bclosed\s+for\s+the\s+\d{2}(?:\d{2})?\s*\/\s*\d{2}(?:\d{2})?\s+season\b/i;
const LEFTOVER = 1;

// the whole paragraph, so a banner set in <strong> or <a> still reads
function deepText(node) {
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(deepText).join('');
}

export function seasonBanner(dom) {
  for (const p of select(dom, 'p')) {
    const match = deepText(p).match(BANNER);
    if (match) {
      return match[0];
    }
  }
}

/**
 * @param dom     the report page
 * @param groups  rows.js's lift groups for the same page
 * @returns true when every lift and run should publish closed
 */
export default function closedForSeason(dom, groups) {
  if (!seasonBanner(dom)) {
    return false;
  }
  const open = groups.flatMap(g => g.runs).filter(r => r.status === 'open').length;
  return open <= LEFTOVER;
}
