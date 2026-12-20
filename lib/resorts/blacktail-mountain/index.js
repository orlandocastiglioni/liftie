import coerce from '../../tools/coerce.js';
import report from './report.js';

// one row per lift with its own status, since the December 2026 feed (report.js)
export default function parse(json) {
  const lifts = {};
  for (const { name, status } of report(json)?.lifts ?? []) {
    if (name && status) {
      lifts[name.trim()] = coerce(status);
    }
  }
  return lifts;
}
