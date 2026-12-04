import select from '../../select.js';
import coerce from '../../tools/coerce.js';
import { findText } from '../../tools/domutil.js';
import { beforeOpening, tableUnder } from './opening.js';

const HEADING = 'Alpine Lift Status';

// columns are Name | Status; an empty body before opening day (opening.js)
export default function parse(dom) {
  const lifts = {};
  for (const row of select(dom, `${tableUnder(HEADING)} tbody tr`)) {
    const [name, status] = row.children.filter(c => c.name === 'td').map(findText);
    if (name && status) {
      lifts[name.trim()] = coerce(status);
    }
  }
  return beforeOpening(lifts, dom, HEADING);
}
