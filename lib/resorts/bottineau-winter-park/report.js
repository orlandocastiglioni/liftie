import select from '../../select.js';
import coerce from '../../tools/coerce.js';
import isStale from '../../tools/stale.js';
import suppressed, { REASONS } from '../../tools/suppressed.js';

/**
 * skibwp.com/conditions/ renders the report as div.bwp-snow, one
 * section.bwp-snow-g per group:
 *
 *   <section class="bwp-snow-g"><h4>Lifts<span>3 of 4 open</span></h4>
 *     <ul><li class="is-open"><i></i>Pearson Triple Chair<b>Open</b></li> ...
 *
 * On 2026-12-20 the groups were Lifts, Tubing, Runs, Terrain Parks and
 * Snowshoe. Tubing and Snowshoe are not ski terrain and are never read. The
 * name is the li's own text, without the <b> status label; the status is the
 * is-<state> class.
 *
 * span.bwp-snow-upd dates the report ("Updated Friday, Dec 18 at 8:44 AM"),
 * without a year: it is taken as the latest such day not after today. Rows are
 * gated on it (lib/tools/stale.js, fails open).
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
  const stamp = clean(text(select(dom, '.bwp-snow-upd')[0]));
  const m = /\b([a-z]{3})[a-z]*\.?\s+(\d{1,2})\b/i.exec(stamp);
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1;
  if (month < 0) {
    return;
  }
  let date = new Date(now.getFullYear(), month, Number(m[2]));
  // a day ahead of today is last year's (a "Dec 30" read on Jan 2)
  if (date.getTime() - now.getTime() > 86400000) {
    date = new Date(now.getFullYear() - 1, month, Number(m[2]));
  }
  return date.getTime();
}

// the group's heading, without its "3 of 4 open" counter
function title(section) {
  const h4 = select(section, 'h4')[0];
  return clean(
    (h4?.children ?? [])
      .filter(n => n.type === 'text')
      .map(n => n.data)
      .join('')
  ).toLowerCase();
}

function state(li) {
  const cls = (li.attribs.class ?? '').split(/\s+/).find(c => c.startsWith('is-'));
  return cls ? coerce(cls.slice(3)) : undefined;
}

/**
 * groups: the h4 titles to read, lowercase, e.g. ['lifts']. Returns
 * [{ name, status, group }].
 */
export function rows(dom, groups, empty) {
  const at = reportDate(dom);
  if (isStale(at)) {
    return { stale: suppressed(empty, REASONS.stale, at) };
  }
  const list = [];
  for (const section of select(dom, 'section.bwp-snow-g')) {
    const group = title(section);
    if (!groups.includes(group)) {
      continue;
    }
    for (const li of select(section, 'li')) {
      const name = clean(
        li.children
          .filter(n => n.type === 'text')
          .map(n => n.data)
          .join('')
      );
      const status = state(li);
      if (name && status) {
        list.push({ name, status, group });
      }
    }
  }
  return { list };
}
