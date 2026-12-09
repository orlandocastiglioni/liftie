import select from '../../select.js';
import coerce from '../../tools/coerce.js';
import { cells, deepText, textLines } from './dom.js';
import { beforeOpening } from './opening.js';

/**
 * STATUS 2026-12-09: the club publishes no per-lift or per-trail status
 * anywhere on its new site. /conditions redirects to /hours, whose "Current
 * Slope Conditions" section (section#slope-conditions) reads only "Check back
 * for current slope conditions"; /our-mountain describes a "Trail Conditions"
 * report but links nowhere, and /The_Mountain is a 404. So resort.json points
 * at /hours, nothing parses, and opening.js marks the empty board
 * 'beforeOpening' off the /hours calendar until the first operating day. Once
 * rows appear in #slope-conditions this parser needs that markup.
 *
 * Until autumn 2026 Hunt Hollow published lift status in the right-hand column of /The_Mountain
 * as a run of sibling <table>s: a "Lifts | Open" header, one table per lift,
 * then a "Current Conditions" header followed by the condition-code and
 * difficulty legends. Walking the tables in document order and stopping at
 * "Current Conditions" keeps the legend rows ("Packed Powder | PP") from
 * parsing as phantom lifts; the lift count itself can change, so this is a
 * function rather than a fixed selector.
 *
 * The status cells are empty out of season (a bare &nbsp;), which coerces to
 * 'scheduled'. In season they are expected to carry a token or a glyph image,
 * so an <img> in the cell falls back to its alt text / file name.
 */
export default function parse(dom) {
  const status = {};
  for (const table of select(dom, 'div[id$="_TextArea_Large_divCol2"] table')) {
    const text = deepText(table);
    if (/current conditions/i.test(text)) {
      break;
    }
    // section headers ("Lifts | Open", "LEGEND") are the tables carrying an h2
    if (select(table, 'h2').length > 0) {
      continue;
    }
    for (const row of select(table, 'tr')) {
      const [nameCell, statusCell] = cells(row);
      const name = deepText(nameCell);
      if (!name || !statusCell) {
        continue;
      }
      status[name] = liftStatus(statusCell);
    }
  }
  // the new site's pre-opening page (opening.js)
  return beforeOpening(status, dom);
}

function liftStatus(cell) {
  const raw = statusToken(cell);
  const status = coerce(raw);
  // trail statuses on this page read "OPEN - SC" (status + condition code);
  // if the lifts ever do the same, retry on the part before the dash rather
  // than letting the whole string degrade to 'scheduled' - but only then, so
  // a hyphenated token coerce already knows (wind-hold) keeps its meaning
  if (status === 'scheduled' && raw?.includes('-')) {
    return coerce(raw, 0, '-');
  }
  return status;
}

function statusToken(cell) {
  const [text] = textLines(cell);
  if (text) {
    return text;
  }
  const img = select(cell, 'img')[0];
  if (!img) {
    return;
  }
  return img.attribs.alt?.trim() || img.attribs.src?.match(/([^/]+?)\.\w+$/)?.[1];
}
