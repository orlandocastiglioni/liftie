import select from '../../select.js';
import { findText } from '../../tools/domutil.js';
import status from './status.js';

// UK runs use a red grade that liftie's global level map does not know;
// map it locally (red sits between blue and black, black by local convention)
function level(str) {
  if (str === 'red') {
    return 'black';
  }
  return str || undefined;
}

// RUN STATUS block of /snow-report/ (December 2026 markup, replacing the old
// malformed "Difficulty:" table):
//   <div class="glencoe-runs-grid"><div class="glencoe-run-row">
//     <div class="glencoe-run-name">Plateau Run</div>
//     <div class="glencoe-run-difficulty">green</div>
//     <div class="glencoe-run-status closed">Closed</div></div> ...
// Sledging Area has an empty difficulty cell and so carries no level.
export default function parse(dom) {
  const rows = [];
  for (const row of select(dom, '.glencoe-runs-grid .glencoe-run-row')) {
    const name = findText(select(row, '.glencoe-run-name')[0])?.trim();
    const cell = select(row, '.glencoe-run-status')[0];
    if (!name || !cell) {
      continue;
    }
    const lvl = level(findText(select(row, '.glencoe-run-difficulty')[0])?.trim().toLowerCase());
    rows.push(lvl ? { name, status: status(cell), level: lvl } : { name, status: status(cell) });
  }
  return rows;
}
