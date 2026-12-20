import select from '../select.js';
import { allText } from './domutil.js';

/**
 * Oberstdorf Kleinwalsertal Bergbahnen, 2026-12 redesign
 * (ok-bergbahnen.com/info-service/anlagen-pistenstatus/; the old
 * /skigebiete/status-anlagen-pisten-wege/ 301s there). The #lifte / #pisten
 * boxes the six area parsers were written for are gone. Each mountain is now
 * an article.okb-status__card[data-berg] whose collapsible
 * div.okb-status__panel#okb-status-panel-<group>-<berg> holds labelled groups
 * ('Lifte:', 'Pisten:', 'Rodeln:', ...) of rows:
 *
 *   <li class="okb-status__panel-row [okb-status__panel-row--closed]">
 *     <span class="okb-status__panel-name">
 *       <span class="okb-status__panel-badge okb-status__panel-badge--mittel">7</span>
 *       Talabfahrt Oberstdorf Skiroute</span>
 *     <span class="okb-tag okb-status__tag okb-status__tag--green">geöffnet</span>
 *   </li>
 *
 * Sector ids changed with it: Fellhorn and Kanzelwand are two cards now
 * ('fhb', 'kwb'), the others keep their names. Before 08:30 the page shows the
 * day's forecast ('Vorhersage für 21.12.2026 / Live-Status ab 08:30 Uhr'), the
 * same rows the old page's 'prognose' text described.
 */
export function isOkbLayout(dom) {
  return select(dom, '.okb-status__panel').length > 0;
}

const WORDS = {
  geöffnet: 'open',
  'in betrieb': 'open',
  befahrbar: 'open',
  offen: 'open',
  geschlossen: 'closed',
  'außer betrieb': 'closed',
  'ausser betrieb': 'closed',
  'in vorbereitung': 'scheduled'
};
const TAGS = { green: 'open', red: 'closed', yellow: 'scheduled', orange: 'scheduled' };

function clean(s) {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

function panels(dom, bergs) {
  return select(dom, '.okb-status__panel').filter(p => bergs.some(b => p.attribs.id?.endsWith(`-${b}`)));
}

function groupRows(dom, bergs, label) {
  const out = [];
  for (const panel of panels(dom, bergs)) {
    for (const group of select(panel, '.okb-status__panel-group')) {
      const title = clean(allText(select(group, '.okb-status__panel-title')[0] ?? { children: [] }));
      if (title.replace(/:$/, '').toLowerCase() !== label) {
        continue;
      }
      out.push(...select(group, 'li.okb-status__panel-row'));
    }
  }
  return out;
}

function status(row) {
  const tag = select(row, '.okb-status__tag')[0];
  const word = clean(allText(tag ?? { children: [] })).toLowerCase();
  if (WORDS[word]) {
    return WORDS[word];
  }
  const mod = (tag?.attribs.class ?? '').match(/okb-status__tag--([a-z]+)/)?.[1];
  return TAGS[mod] ?? 'scheduled';
}

function badgeOf(row) {
  return select(row, '.okb-status__panel-badge')[0];
}

function name(row) {
  const el = select(row, '.okb-status__panel-name')[0];
  if (!el) {
    return;
  }
  const badge = badgeOf(row);
  const full = clean(allText(el));
  const number = badge ? clean(allText(badge)) : '';
  return clean(number && full.startsWith(number) ? full.slice(number.length) : full);
}

export function okbLifts(dom, bergs) {
  const lifts = {};
  for (const row of groupRows(dom, bergs, 'lifte')) {
    const n = name(row);
    if (n) {
      lifts[n] = status(row);
    }
  }
  return lifts;
}

// Same scale reading as the old parsers (one step down, blue/black/double
// black, ski routes beside the piste of the same badge), with the resort's own
// legend word as `grade`.
const PISTEN = {
  leicht: { level: 'blue', grade: 'Piste Leicht' },
  mittel: { level: 'black', grade: 'Piste Mittel' },
  schwer: { level: 'doubleBlack', grade: 'Piste Schwer' }
};
const ROUTEN = {
  leicht: { level: 'black', grade: 'Route' },
  mittel: { level: 'black', grade: 'Route' },
  schwer: { level: 'doubleBlack', grade: 'Route Schwer' }
};

export function okbTrails(dom, bergs) {
  const list = [];
  for (const row of groupRows(dom, bergs, 'pisten')) {
    const n = name(row);
    if (!n) {
      continue;
    }
    const tier = (badgeOf(row)?.attribs.class ?? '').match(/okb-status__panel-badge--([a-z]+)/)?.[1];
    const scale = /\b(ski)?route\b/i.test(n) ? ROUTEN : PISTEN;
    list.push({ name: n, status: status(row), ...(scale[tier] ?? {}) });
  }
  return list;
}
