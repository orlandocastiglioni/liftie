import select from '../../select.js';
import coerce from '../../tools/coerce.js';

/**
 * skithrillhills.com's home page carries the hill report as a shortcode:
 *
 *   div.ts-report__rows > div.ts-report__row
 *     <b>Chairlift</b><span class="ts-st ts-st--off"><i></i>Closed</span>
 *
 * On 2026-12-20 the rows were Chairlift, Rope tow, Snow tubing, Terrain park,
 * Rentals and Lodge bar (whose "status" is its opening hours). Only the two
 * lifts are published: the rest are services, and the page gives trails only
 * as a total (div.ts-report__big, "0/7"), never per run, so there is no
 * trails.js.
 *
 * The status is the label text; when that is not a known word the modifier
 * class decides (ts-st--on / ts-st--off).
 */
const LIFT = /\b(chair\s*lift|chair|rope\s*tow|tow|t-bar|j-bar|platter|carpet|lift)\b/i;

function text(node) {
  if (!node) {
    return '';
  }
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(text).join('');
}

function clean(str) {
  return str.replace(/\s+/g, ' ').trim();
}

function state(span) {
  const label = clean(text(span)).toLowerCase();
  if (/^(open|closed|hold|on hold)$/.test(label)) {
    return coerce(label);
  }
  const mod = (span?.attribs.class ?? '').match(/\bts-st--(\w+)/)?.[1];
  if (mod === 'on' || mod === 'open') {
    return 'open';
  }
  if (mod === 'off' || mod === 'closed') {
    return 'closed';
  }
}

export default function parse(dom) {
  const status = {};
  for (const row of select(dom, 'div.ts-report__rows > div.ts-report__row')) {
    const name = clean(text(select(row, 'b')[0]));
    if (!LIFT.test(name) || /tubing/i.test(name)) {
      continue;
    }
    const s = state(select(row, 'span.ts-st')[0]);
    if (s) {
      status[name] = s;
    }
  }
  return status;
}
