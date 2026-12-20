import { rows } from './report.js';

// Kapiloff Beginner Carpet, Handle Tow (Park Ave) and Pinnacle Double; the
// Tubing Carpet serves the tubing hill and is not a ski lift (report.js)
export default function parse(dom) {
  const { stale, list } = rows(dom, ['lifts'], {});
  return stale ?? Object.fromEntries(list.filter(r => !/tubing/i.test(r.name)).map(r => [r.name, r.status]));
}
