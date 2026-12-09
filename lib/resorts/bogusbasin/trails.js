import widgetData from './data.js';

/**
 * Runs come from the same widget as the lifts: every entry of data.lifts
 * carries a nested trails[] of TE2 trail objects
 *
 *   { id, title, openingStatus: 'CLOSED', trailType: 'DOWNHILL_SKIING',
 *     trailLevel: 'BLUE_SQUARE', doNotCountInTotals: false, ... }
 *
 * A run served by two lifts is listed under both (15 of them on 2026-12-09),
 * so rows are deduplicated by id, keeping first-seen order. The resort flags
 * what it does not count as a run with doNotCountInTotals - the five terrain
 * parks (SNOWPARK) and two uphill skin tracks (SKI_TOURING) - and those are
 * left out, which leaves the 92 counted runs. The pseudo-lifts "Terrain Parks"
 * and "Uphill Access Routes" hold only such rows.
 *
 * trailLevel is TE2's GREEN_CIRCLE / BLUE_SQUARE / BLACK_DIAMOND /
 * DOUBLE_BLACK_DIAMOND (UNDEF -> no level), all known to normalizeLevel.
 * openingStatus goes through coerce like the lifts' does.
 */
export default function parse(dom) {
  const seen = new Set();
  const rows = [];
  for (const lift of widgetData(dom).lifts ?? []) {
    for (const trail of lift.trails ?? []) {
      if (!trail?.title || trail.doNotCountInTotals || seen.has(trail.id)) {
        continue;
      }
      seen.add(trail.id);
      rows.push({
        name: trail.title,
        status: trail.openingStatus,
        level: trail.trailLevel === 'UNDEF' ? undefined : trail.trailLevel
      });
    }
  }
  return rows;
}
