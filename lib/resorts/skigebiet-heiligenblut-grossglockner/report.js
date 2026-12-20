import select from '../../select.js';
import isStale from '../../tools/stale.js';
import suppressed, { REASONS } from '../../tools/suppressed.js';

/**
 * heiligenblut.at's ski area page embeds two tables from the operator's
 * lift/piste system (div.cs4-bergfex), one per kind:
 *
 *   div.lifte-container                     div.pisten-container
 *     span.lifte-datum / span.lifte-zeit      span.pisten-datum / span.pisten-zeit
 *     tr.lifte-tabelle-zeile1|2               tr.pisten-tabelle-zeile1|2
 *       td.lifte-name                           td.pisten-name
 *         (+ div.lifte-anmerkung-name note)
 *       i.icon-status.icon-status1|0            i.icon-status.icon-status1|0
 *                                               i.icon-pisten[title]
 *
 * The header rows carry only <th> and never match the row classes. The lift
 * name cell also holds a note (div.lifte-anmerkung-name, e.g. "Summer: 9:30
 * a.m.-4:00 p.m.") that is not part of the name.
 *
 * Each table is dated ("Last updated: December 20, 2026 4:23:23 PM", English
 * on the /en/ page) and gated on that date (lib/tools/stale.js, fails open).
 */
const STATES = { 0: 'closed', 1: 'open' };

function text(node) {
  if (!node) {
    return '';
  }
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(text).join('');
}

function clean(node) {
  return text(node).replace(/\s+/g, ' ').trim();
}

// epoch ms of the table's own stamp, or undefined
export function reportDate(dom, kind) {
  const date = clean(select(dom, `div.${kind}-container span.${kind}-datum`)[0]);
  const time = clean(select(dom, `div.${kind}-container span.${kind}-zeit`)[0]);
  const at = Date.parse(`${date} ${time}`.trim());
  return Number.isFinite(at) ? at : Date.parse(date) || undefined;
}

function status(row) {
  for (const icon of select(row, 'i.icon-status')) {
    const m = /\bicon-status(\d+)\b/.exec(icon.attribs.class ?? '');
    if (m && Object.hasOwn(STATES, m[1])) {
      return STATES[m[1]];
    }
  }
}

function name(row, kind) {
  const cell = select(row, `td.${kind}-name`)[0];
  if (!cell) {
    return '';
  }
  const note = new Set(select(cell, `div.${kind === 'lifte' ? 'lifte-anmerkung-name' : 'pisten-anmerkung-name'}`));
  const own = n => (note.has(n) ? '' : n.type === 'text' ? n.data : (n.children ?? []).map(own).join(''));
  return own(cell).replace(/\s+/g, ' ').trim();
}

/**
 * kind: 'lifte' | 'pisten'. Rows without a known status icon are left out
 * rather than guessed.
 */
export function rows(dom, kind) {
  const at = reportDate(dom, kind);
  if (isStale(at)) {
    return suppressed(kind === 'lifte' ? {} : [], REASONS.stale, at);
  }
  const list = [];
  for (const row of select(dom, `tr[class*="${kind}-tabelle-zeile"]`)) {
    const n = name(row, kind);
    const s = status(row);
    if (!n || !s) {
      continue;
    }
    const icon = select(row, `i.icon-${kind}`)[0];
    list.push({ name: n, status: s, type: icon?.attribs.title?.trim() });
  }
  return list;
}
