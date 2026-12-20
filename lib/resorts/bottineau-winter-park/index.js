import { rows } from './report.js';

// the Lifts group: two magic carpets, the Pearson Triple Chair and the Fox
// T-Bar; the tubing hill's own carpet and handle lift are in Tubing and are
// not read (report.js)
export default function parse(dom) {
  const { stale, list } = rows(dom, ['lifts'], {});
  return stale ?? Object.fromEntries(list.map(({ name, status }) => [name, status]));
}
