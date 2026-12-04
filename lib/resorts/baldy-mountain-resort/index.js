import suppressed, { REASONS } from '../../tools/suppressed.js';
import isFresh, { reportDate } from './fresh.js';
import groups from './rows.js';
import closedForSeason from './season.js';

// Baldy publishes no per-lift status and no aggregate counts. Infer each lift's
// status from its grouped runs: a lift is open iff at least one of its runs is
// open (matched the Jan-2026 winter snapshot).
export default function parse(dom) {
  const lifts = {};
  // last season's report left up all summer publishes nothing - see fresh.js
  if (!isFresh(dom)) {
    return suppressed(lifts, REASONS.stale, reportDate(dom));
  }
  const all = groups(dom);
  // "We're closed for the 25/26 season" over a leftover open run - see season.js
  const shut = closedForSeason(dom, all);
  for (const g of all) {
    lifts[g.lift] = !shut && g.runs.some(r => r.status === 'open') ? 'open' : 'closed';
  }
  return lifts;
}
