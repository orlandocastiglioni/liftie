import select from '../../select.js';
import { findText } from '../../tools/domutil.js';
import status from './status.js';

/**
 * The LIFT STATUS block of /snow-report/ is a shortcode-rendered list (the old
 * table.snow-lift with 0/1/2.jpg status images went away in December 2026,
 * which is why the feed was empty from 2026-12-07):
 *
 *   <div class="glencoe-lifts-list">
 *     <div class="glencoe-lift-row"><div class="glencoe-lift-name">Access Chairlift</div>
 *       <div class="glencoe-lift-status closed">Closed</div></div> ...
 *
 * The list is two lists run together with no separator: the ten winter lifts
 * (alphabetical), then a second group that starts with "Access Chairlift"
 * AGAIN and goes on with non-lift activities ("Log cabin restaurant",
 * "Mountain biking", "Tubing"). So the first repeated name ends the lift
 * roster: after it, only rows for lifts already seen are read - the access
 * chair can run in either role, so the more-open of its two rows wins - and
 * every new name (the activities) is dropped.
 */
const RANK = { open: 3, hold: 2, scheduled: 1, closed: 0 };

export default function parse(dom) {
  const liftStatus = {};
  let extras = false;
  for (const row of select(dom, '.glencoe-lifts-list .glencoe-lift-row')) {
    const name = findText(select(row, '.glencoe-lift-name')[0])?.trim();
    const cell = select(row, '.glencoe-lift-status')[0];
    if (!name || !cell) {
      continue;
    }
    const s = status(cell);
    if (name in liftStatus) {
      extras = true;
      if ((RANK[s] ?? 0) > (RANK[liftStatus[name]] ?? 0)) {
        liftStatus[name] = s;
      }
      continue;
    }
    if (!extras) {
      liftStatus[name] = s;
    }
  }
  return liftStatus;
}
