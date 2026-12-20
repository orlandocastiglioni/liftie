import select from '../../select.js';

/**
 * sandia.ski/snow-report/ is WordPress; its report plugin server-renders one
 * <section class="sf-report sf-view-<view>"> per view (snow, lifts, trails):
 *
 *   <tr data-status="closed"><th scope="row">NAME</th>
 *     <td><span class="sf-status sf-status-closed">Closed</span></td>
 *     <td>Blue</td></tr>                <- lifts: hours; trails: "Green · Groomed"
 *
 * Each view is followed by a <template class="sf-fallback"> copy the script
 * swaps in when the live one fails; it is empty ("Awaiting ...") and liftie's
 * selector does not look inside <template> anyway, so it never doubles a row.
 *
 * The same rows come from /wp-json/sandia/v1/feed-status?view=..., but only
 * with a config hash in the query; the page needs none and serves both views
 * in one fetch.
 *
 * data-status is the plugin's own enum: open, closed, hold, scheduled and
 * unknown ("Not reported" in its filter). The first four are liftie's own
 * states. An unknown row is left out: coerce() would make it 'scheduled', a
 * claim the source does not make.
 */
const STATES = new Set(['open', 'closed', 'hold', 'scheduled']);

function text(node) {
  if (!node) {
    return '';
  }
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(text).join('');
}

function clean(node) {
  return text(node).replace(/\s+/g, ' ').trim();
}

export default function rows(dom, view) {
  const list = [];
  for (const row of select(dom, `section.sf-view-${view} tbody tr[data-status]`)) {
    const status = row.attribs['data-status']?.trim().toLowerCase();
    const name = clean(select(row, 'th')[0]);
    if (!name || !STATES.has(status)) {
      continue;
    }
    const detail = clean(select(row, 'td')[1]);
    list.push({ name, status, detail });
  }
  return list;
}
