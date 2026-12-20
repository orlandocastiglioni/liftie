import { rows } from './report.js';

// The grade is the row's first difficulty icon. A second, orange-dash icon
// beside it (Park Avenue, Paradise, ...) marks extra terrain on the run, not a
// grade, and is ignored. normalizeLevel does not know 'double-diamond', so the
// icons are mapped here.
const levels = {
  'green-circle': 'green',
  'blue-square': 'blue',
  'black-diamond': 'black',
  'double-diamond': 'doubleBlack',
  'double-black-diamond': 'doubleBlack'
};

export default function parse(dom) {
  const { stale, list } = rows(dom, ['snowmaking', 'natural'], []);
  return (
    stale ??
    list.map(({ name, status, icons }) => ({
      name,
      status,
      level: levels[icons.find(i => Object.hasOwn(levels, i))]
    }))
  );
}
