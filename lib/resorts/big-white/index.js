import coerce from '../../tools/coerce.js';
import { childText } from '../../tools/domutil.js';

// each lift is a panel: <strong>NAME</strong> - hours <br> <i>STATUS</i>.
//
// The status is free text, and coerce reads anything it does not know as
// 'scheduled'. Before the 2026/27 opening the page carried two phrases:
//   'Opening Fri, Dec 4'                      - a dated opening: scheduled
//   'Closed - opening date to be confirmed'   - no date at all: closed
// and the second one reached 'scheduled' through that fallback, so nine
// idle lifts read as about to open. Anything that starts with "Closed" is
// closed, whatever follows the dash; an "Opening ..." phrase stays scheduled
// only while it names a day.
const WEEKDAY = /\b(mon|tue|wed|thu|fri|sat|sun)[a-z]*\b/i;
const MONTH_DAY = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}\b/i;
const NUMERIC_DAY = /\b\d{1,2}[/.-]\d{1,2}\b/;

export function liftStatus(text) {
  const s = (text ?? '').trim();
  if (/^closed\b/i.test(s)) {
    return 'closed';
  }
  if (/^open\b/i.test(s)) {
    return 'open';
  }
  if (/^opening\b/i.test(s)) {
    return WEEKDAY.test(s) || MONTH_DAY.test(s) || NUMERIC_DAY.test(s) ? 'scheduled' : 'closed';
  }
  return coerce(s);
}

export default {
  selector: '.row.panel > .small-12',
  parse: {
    name: 0,
    status: node => liftStatus(childText(node, 3))
  }
};
