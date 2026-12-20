// December 2026: /mtn-xml/ (the old per-lift feed) answers 403 at the origin,
// and the site sits behind a Cloudflare challenge, so the conditions page is
// fetched through FlareSolverr ("via": "flaresolverr"). Its newsletter block
// holds the run table, one row per run: [0] name, [1] Open | Closed,
// [2] Groomed | Ungroomed. Lifts appear only as a total ("7 / 8"), so the
// resort publishes no lifts ("no": {"lifts": true}).
// Difficulty is baked into the name as a trailing parenthetical
// ("Kelly's Alley (Blue)", "Belly Roll (Double Black)") - stripped from the
// name and fed to normalizeLevel, which knows green/blue/black/doubleblack.
// Rows without a parenthetical simply come back without a level.
// Column 2 (Groomed | Ungroomed) is NOT a status - 'ungroomed' is unknown to
// coerce and would silently become 'scheduled'.
export default {
  selector: '.skm_snowreport_row_newsletter table tbody tr',
  parse: {
    name: { child: 0, fn: s => s.replace(/\s*\([^)]*\)\s*$/, '').trim() },
    status: 1,
    level: { child: 0, regex: /\(([^)]+)\)\s*$/ }
  }
};
