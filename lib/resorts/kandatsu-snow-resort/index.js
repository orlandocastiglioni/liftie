import coerce from '../../tools/coerce.js';
import status from '../tangram-ski-circus/status.js';

/**
 * kandatsu.com runs on the Yukiyama platform, like Tangram. Its course-guide
 * page fills the lift and course tables in the browser from Yukiyama's public
 * web API, which liftie reads directly:
 *
 *   GET https://web-api.yukiyama.biz/web-api/latest-facility/backward
 *       ?skiareaId=153&facilityType=lift|course
 *   { results: [{ id, name, status, comment, groomed, updateDate, ... }] }
 *
 * `status` is the same machine enum Tangram's page carries as a CSS class
 * (OPERATING, TODAY_CLOSED, CLOSED, STANDBY, ...); Tangram's status.js maps
 * it, falling back to the Japanese wording. Five lifts, A to E.
 */
export function rows(body) {
  return (body?.results ?? [])
    .filter(r => r?.name?.trim())
    .map(r => ({ name: r.name.trim(), status: coerce(status(r.status ?? '', r.comment ?? '')) }));
}

export default function parse(body) {
  return Object.fromEntries(rows(body).map(({ name, status }) => [name, status]));
}
