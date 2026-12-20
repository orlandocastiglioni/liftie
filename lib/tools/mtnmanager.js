import select from '../select.js';
import { allText } from './domutil.js';

/**
 * MtnManager's embeddable snow report (https://<resort>.mtnmanager.net/_mtn/
 * snow-report?sections=lifts|runs), the iframe a resort's own page shows. It is
 * server-rendered, one section#lifts or section#runs of div.mtn-area groups,
 * each row an li with the state as data-status and the name in
 * .mtn-list__name:
 *
 *   <li data-status="open"> ... <span class="mtn-list__name">Blue Chair</span>
 *     <span class="mtn-note" data-note="hours">9:30 AM - 4:00 PM</span> ...
 *
 * A run's difficulty is its sign: span.mtn-sign with data-color
 * beginner / intermediate / advanced (and a title saying the same), data-shape
 * circle / square / diamond. First seen on Manning Park (2026-12, replacing the
 * site's own tables).
 */
const STATES = { open: 'open', closed: 'closed', hold: 'hold', scheduled: 'scheduled', groomed: 'open' };

const LEVELS = {
  beginner: 'green',
  easy: 'green',
  intermediate: 'blue',
  'more-difficult': 'blue',
  advanced: 'black',
  difficult: 'black',
  expert: 'doubleBlack',
  'most-difficult': 'doubleBlack',
  'terrain-park': 'terrainPark',
  park: 'terrainPark'
};

function clean(s) {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

export function rows(dom, section) {
  return select(dom, `section#${section} li[data-status]`).flatMap(li => {
    const name = clean(allText(select(li, '.mtn-list__name')[0] ?? { children: [] }));
    if (!name) {
      return [];
    }
    const raw = (li.attribs['data-status'] ?? '').toLowerCase();
    const sign = select(li, '.mtn-sign')[0];
    const color = sign?.attribs['data-color']?.toLowerCase();
    return [
      {
        name,
        status: STATES[raw] ?? 'scheduled',
        level: LEVELS[color],
        grade: sign?.attribs.title
      }
    ];
  });
}

export function lifts(dom) {
  return Object.fromEntries(rows(dom, 'lifts').map(({ name, status }) => [name, status]));
}

export function trails(dom) {
  return rows(dom, 'runs').map(({ name, status, level, grade }) => ({ name, status, level, grade }));
}
