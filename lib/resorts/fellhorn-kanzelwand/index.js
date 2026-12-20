import coerce from '../../tools/coerce.js';
import { isOkbLayout, okbLifts } from '../../tools/okb.js';
import { name, reportedAt, rows, status } from './rows.js';

/**
 * 13 lifts tagged data-berg="fellhorn" in the shared #lifte box: the two
 * Fellhornbahn sections and the Gipfelbahn, the Kanzelwandbahn and the
 * Zweiländerbahn that links the two countries, six more chairs and three tows.
 * Names are unique within the sector, so they key the map directly; the lift
 * number in span.zeichen and the type in span.typ are left out, as elsewhere in
 * the registry. Rows come out grouped by status rather than by number - that is
 * the order the CMS emits them in, and it is not stable, so nothing here may
 * depend on position.
 */
export default function parse(dom) {
  // 2026-12 redesign: lib/tools/okb.js (the #lifte/#pisten reader below is the old page)
  if (isOkbLayout(dom)) {
    return okbLifts(dom, ['fhb', 'kwb']);
  }
  const lifts = {};
  for (const node of rows(dom, 'lifte')) {
    const n = name(node);
    if (n) {
      lifts[n] = coerce(status(node));
    }
  }
  const at = reportedAt(dom);
  if (at) {
    // non-enumerable: metadata about the report, not a lift - lib/lifts/stats.js
    // counts Object.keys and would otherwise report a 14th lift
    Object.defineProperty(lifts, 'reportedAt', { value: at });
  }
  return lifts;
}
