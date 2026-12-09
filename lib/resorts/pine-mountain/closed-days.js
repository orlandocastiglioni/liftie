/**
 * Pine Mountain does not clear its board on the days the hill is shut. Its home
 * page says "Ski Hill Closed Monday-Wednesday, Except on Holidays", yet on
 * Wednesday 2026-12-09 the snow report still listed all 3 lifts and 25 runs
 * open from the last operating day. That is the Dodge Ridge problem (open on a
 * closed day; lib/resorts/dodge-ridge/trails.js), and it gets the same answer:
 * on a closed day every row still publishes, but as 'closed'.
 *
 * The weekday is read in the hill's own zone. Pine Mountain is in Iron
 * Mountain, Dickinson County - one of the four Upper Peninsula counties on
 * Central time - whose IANA zone is America/Menominee (same offsets as
 * America/Chicago).
 *
 * HOLIDAYS: the resort publishes no list of the Monday-Wednesday holidays it
 * opens on, so none are known here and those days read closed. Add a day the
 * hill is announced open as 'YYYY-MM-DD' (local date) to OPEN_ON.
 */
const ZONE = 'America/Menominee';

// Monday, Tuesday, Wednesday
const CLOSED_WEEKDAYS = new Set(['Mon', 'Tue', 'Wed']);

// Monday-Wednesday holidays the hill is announced open on, local 'YYYY-MM-DD'
const OPEN_ON = new Set([]);

const weekdayOf = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, weekday: 'short' });
// en-CA formats as YYYY-MM-DD
const dateOf = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });

export function closedDay(now = Date.now()) {
  const date = new Date(now);
  return CLOSED_WEEKDAYS.has(weekdayOf.format(date)) && !OPEN_ON.has(dateOf.format(date));
}

// lifts: { name: status } -> every lift closed
export function closeLifts(liftStatus) {
  return Object.fromEntries(Object.keys(liftStatus).map(name => [name, 'closed']));
}

// trails: [{ name, status }] -> every run closed, rows kept
export function closeTrails(trails) {
  return trails.map(t => (t.status === 'closed' ? t : { ...t, status: 'closed' }));
}
