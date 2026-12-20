import rows from './rows.js';

// two lifts on 2026-12-20: Lift 4 and the Magic Carpet
export default function parse(dom) {
  return Object.fromEntries(rows(dom, 'lifts').map(({ name, status }) => [name, status]));
}
