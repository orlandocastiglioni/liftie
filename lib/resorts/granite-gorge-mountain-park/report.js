import select from '../../select.js';
import coerce from '../../tools/coerce.js';
import isStale from '../../tools/stale.js';
import suppressed, { REASONS } from '../../tools/suppressed.js';

/**
 * granitegorge.com/conditions/ (WordPress + Elementor) renders each list from a
 * shortcode as div.gg-condition-list.gg-group-<group>:
 *
 *   <div class="gg-condition-row [gg-trail-type-groomed|ungroomed|natural]">
 *     <div class="gg-condition-left">
 *       [<span class="gg-icon-group">] <span class="gg-icon gg-icon-blue-square">
 *         [<span class="gg-icon gg-icon-orange-dash">] [</span>]
 *       <div class="gg-condition-text"><span class="gg-condition-label">NAME</span>
 *     </div>
 *     <div class="gg-condition-pill is-closed"> CLOSED </div>
 *   </div>
 *
 * Groups on 2026-12-20: lifts, snowmaking ("Snowmaking + Night Skiing Terrain",
 * the main trails) and natural ("Natural Snow Dependent Terrain"). Both trail
 * groups are real trails and both are read. The lifts list also carries the
 * Tubing Carpet, which serves the tubing hill and is left out.
 *
 * div.gg-overview-block__updated dates the report ("Last Updated: Sunday,
 * December 6th at 11:11AM EST"), with no year: it is taken as the latest such
 * day not after today. Rows are gated on it (lib/tools/stale.js, fails open).
 */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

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

// epoch ms, or undefined
export function reportDate(dom, now = new Date()) {
  const stamp = clean(text(select(dom, '.gg-overview-block__updated')[0]));
  const m = /\b([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/i.exec(stamp.replace(/^last updated:?/i, ''));
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1;
  if (month < 0) {
    return;
  }
  let date = new Date(now.getFullYear(), month, Number(m[2]));
  if (date.getTime() - now.getTime() > 86400000) {
    date = new Date(now.getFullYear() - 1, month, Number(m[2]));
  }
  return date.getTime();
}

function state(row) {
  const pill = select(row, '.gg-condition-pill')[0];
  const cls = (pill?.attribs.class ?? '').split(/\s+/).find(c => c.startsWith('is-'));
  return cls ? coerce(cls.slice(3)) : undefined;
}

/**
 * groups: e.g. ['lifts'] or ['snowmaking', 'natural']. Returns
 * { list: [{ name, status, icons }] }, or { stale } with the marked empty
 * board when the report is provably old.
 */
export function rows(dom, groups, empty) {
  const at = reportDate(dom);
  if (isStale(at)) {
    return { stale: suppressed(empty, REASONS.stale, at) };
  }
  const list = [];
  for (const group of groups) {
    for (const row of select(dom, `div.gg-condition-list.gg-group-${group} div.gg-condition-row`)) {
      const name = clean(text(select(row, '.gg-condition-label')[0]));
      const status = state(row);
      if (!name || !status) {
        continue;
      }
      const icons = select(row, 'span.gg-icon')
        .flatMap(i => (i.attribs.class ?? '').split(/\s+/))
        .filter(c => c.startsWith('gg-icon-'))
        .map(c => c.slice('gg-icon-'.length));
      list.push({ name, status, icons });
    }
  }
  return { list };
}
