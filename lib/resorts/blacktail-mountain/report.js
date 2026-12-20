import isStale from '../../tools/stale.js';

/*
 * December 2026: blacktailmountain.com/snow-report/ redirects to
 * adventure.blacktailmountain.com/mountain-report/, a page that fills itself
 * from the WordPress endpoint /wp-json/blacktail/v1/mountain-report:
 *
 *   { success, conditions: { reportDate: "2026-12-20", mountainStatus, ... },
 *     lifts: [{ name, status: "Open" }],
 *     grooming: [{ name, area, groomed: true|false }] }
 *
 * The page treats `success !== true` or mountainStatus "not_live" as
 * preseason, and so does this. A reportDate older than lib/tools/stale.js's
 * window publishes nothing.
 */
export default function report(json) {
  if (json?.success !== true || /not_live/i.test(json.conditions?.mountainStatus ?? '')) {
    return;
  }
  const date = /^\d{4}-\d{2}-\d{2}$/.test(json.conditions?.reportDate ?? '')
    ? new Date(`${json.conditions.reportDate}T12:00:00`)
    : undefined;
  if (isStale(date)) {
    return;
  }
  return json;
}
