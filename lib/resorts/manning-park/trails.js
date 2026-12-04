import select from '../../select.js';
import { findText } from '../../tools/domutil.js';
import { beforeOpening, tableUnder } from './opening.js';

const HEADING = 'Alpine run Status';

// columns are Name | Status | Accessed from | Grade; an empty body before
// opening day (opening.js)
export default function parse(dom) {
  const rows = [];
  for (const row of select(dom, `${tableUnder(HEADING)} tbody tr`)) {
    const tds = row.children.filter(c => c.name === 'td');
    const byClass = cls => tds.find(td => td.attribs?.class === cls);
    const name = findText(byClass('name'));
    const status = findText(byClass('status'));
    const level = findText(byClass('grade'));
    if (name && status) {
      rows.push({ name, status, level });
    }
  }
  return beforeOpening(rows, dom, HEADING);
}
