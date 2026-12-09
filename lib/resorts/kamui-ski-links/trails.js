import select from '../../select.js';
import { findText } from '../../tools/domutil.js';
import status, { label, modifier } from './status.js';

// the page's own legend: beginner 初級 / intermediate 中級 / advanced 上級
const levels = {
  beginner: 'green',
  intermediate: 'blue',
  advanced: 'black'
};

// コース開放状況 on the 2026 Next.js /today/ page (the old .today-w3 /
// #course_calc join is gone with the redesign):
//
//   <li class="today-page__course-item">
//     <span class="today-page__course-number today-page__course-number--beginner">1</span>
//     <span class="today-page__course-names"><span class="today-page__course-name">ちびっこ</span>
//       <span class="today-page__course-name-en" lang="en">Kids Garden</span></span>
//     <span class="today-page__course-status today-page__course-status--closed">
//       <span class="today-page__course-mark" aria-hidden="true"></span>CLOSED</span></li>
//
// Difficulty is the number badge's modifier. Status is the status cell's
// modifier (open / closed); anything unrecognised is published closed rather
// than coercing to 'scheduled' and advertising a shut run as about to open.
export default function parse(dom) {
  const rows = [];
  for (const item of select(dom, 'li.today-page__course-item')) {
    const name = findText(select(item, '.today-page__course-name')[0])?.trim();
    const cell = select(item, '.today-page__course-status')[0];
    if (!name || !cell) {
      continue;
    }
    const state = modifier(cell, 'today-page__course-status') ?? status(label(cell));
    const number = select(item, '.today-page__course-number')[0];
    const level = levels[number?.attribs?.class?.match(/today-page__course-number--([a-z]+)/)?.[1]];
    rows.push({ name, status: state === 'open' ? 'open' : 'closed', level });
  }
  return rows;
}
