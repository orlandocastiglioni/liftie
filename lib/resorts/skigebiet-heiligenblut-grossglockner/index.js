import { rows } from './report.js';

// eleven lifts, from the Rossbach and Schareck trams to the Snowland rope tow;
// see report.js for the table and the date gate
export default function parse(dom) {
  const list = rows(dom, 'lifte');
  if (!Array.isArray(list)) {
    return list; // withheld as stale
  }
  return Object.fromEntries(list.map(({ name, status }) => [name, status]));
}
