import suppressed, { REASONS } from '../../tools/suppressed.js';
import isFresh, { reportDate } from './fresh.js';
import groups from './rows.js';
import closedForSeason from './season.js';

// trail rows share the /baldy-weather-cams/ page with the lifts (trails: true);
// flatten each lift-group's runs in page order. status ('open'/'closed') and
// level ('green'/'blue'/'black'/'doubleBlack') are already canonical liftie
// tokens - see rows.js.
export default function parse(dom) {
  const rows = [];
  // last season's report left up all summer publishes nothing - see fresh.js
  if (!isFresh(dom)) {
    return suppressed(rows, REASONS.stale, reportDate(dom));
  }
  const all = groups(dom);
  // "We're closed for the 25/26 season" over a leftover open run - see season.js
  const shut = closedForSeason(dom, all);
  for (const g of all) {
    for (const r of g.runs) {
      rows.push({ name: r.name, status: shut ? 'closed' : r.status, level: r.level });
    }
  }
  return rows;
}
