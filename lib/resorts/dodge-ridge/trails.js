import Debug from 'debug';
import { parseHtml } from '../../lifts/parser.js';
import request from '../../lifts/request.js';
import select from '../../select.js';
import { child, childText, collect } from '../../tools/domutil.js';
import lifts from './index.js';
import resort from './resort.json' with { type: 'json' };
import te2status from './status.js';

const debug = Debug('liftie:dodge-ridge');

// same plugin/endpoint as the lifts, action=fetch_trail_data:
//   <div class="trail"><span style="color:#A02040;">
//     <img src=".../difficulty_icons/blue_square.png" alt="NAME difficulty icon">
//     <div class="trail-details"><p class="trail-name">..</p>
//       <p class="trail-status">..</p><p class="trail-area">Area: ..</p></div>
// the level comes from the icon filename - green_circle | blue_square |
// black_diamond | double_black_diamond - all four already known to
// normalizeLevel, which strips the underscores
export function rows(dom) {
  return select(dom, 'div.trail')
    .map(node => {
      const name = childText(node, '0/1/0');
      if (!name) {
        return;
      }
      return {
        name,
        status: te2status(childText(node, '0/1/1'), child(node, 0)?.attribs?.style),
        level: child(node, '0/0')?.attribs?.src?.match(/difficulty_icons\/([a-z_]+)\./)?.[1]
      };
    })
    .filter(Boolean);
}

// a lift that is running, or stopped for a moment on a running day
const RUNNING = new Set(['open', 'hold']);

/**
 * The run board is not reset on closed days. Dodge Ridge runs Friday to
 * Sunday early in the season ("WE ARE CLOSED MONDAY – THURSDAY"), and on
 * Thursday 2026-12-03 the fragment still had 67 of 69 runs open from the last
 * operating day while all 11 lifts read closed. So, as for beaver-mountain and
 * sasquatch-mountain, an open run only counts while some lift is running;
 * with none, every run publishes closed. The rows themselves stay.
 *
 * trails - rows() output; liftStatus - { name: status } from the lift fragment
 */
export function gate(trails, liftStatus) {
  const running = Object.values(liftStatus ?? {}).some(s => RUNNING.has(s));
  if (running) {
    return trails;
  }
  return trails.map(t => (t.status === 'closed' ? t : { ...t, status: 'closed' }));
}

// liftie fetches lifts and trails separately; the lift fragment is fetched
// again here (request() coalesces it with the lift pipeline's own fetch of the
// same URL) and read with the lift descriptor. If it cannot be read the trail
// fetch fails too, so the last good board stays up rather than ungated runs.
export default function parse(dom, fn) {
  const list = rows(dom);
  request(resort.dataUrl)
    .then(async res => {
      if (res.status < 200 || res.status >= 300) {
        return fn(res.status);
      }
      parseHtml(
        await res.text(),
        liftDom => collect(liftDom, lifts.selector, lifts.parse),
        (err, liftStatus) => {
          if (err) {
            return fn(err);
          }
          debug('gating %d runs on lifts %j', list.length, liftStatus);
          fn(null, gate(list, liftStatus));
        }
      );
    })
    .catch(fn);
}
