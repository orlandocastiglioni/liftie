import report from './report.js';

/*
 * PARTIAL BY DESIGN: Blacktail publishes which runs were groomed today, not
 * which are open, and no difficulty. A groomed run is open; an ungroomed one
 * may be open or closed, so it is left out rather than called closed. The
 * status is the literal 'Groomed', which coerce.js maps to 'open'. The feed is
 * described in report.js.
 */
export default function parse(json) {
  return (report(json)?.grooming ?? [])
    .filter(run => run.groomed === true && run.name)
    .map(run => ({ name: run.name.trim(), status: 'Groomed' }));
}
