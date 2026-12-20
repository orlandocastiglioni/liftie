import rows from './rows.js';

// The third column is "Difficulty / grooming": 'Blue', 'Black', or
// 'Green · Groomed' when groomed. The grade is the part before the dot; the
// grooming note is not a status and is dropped.
export default function parse(dom) {
  return rows(dom, 'trails').map(({ name, status, detail }) => ({
    name,
    status,
    level: detail.split('·')[0].trim()
  }));
}
