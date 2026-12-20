import select from '../../select.js';

/**
 * montgleason.ca/montagne/montagne/conditions/ (WordPress, Toolset Views) has
 * one table per kind of terrain, every row the same shape, the kind in the
 * second class of each cell:
 *
 *   <tr><td class="titre">NAME</td>
 *     <td class="niveau pistes"><img alt="Très difficile"></td>
 *     <td class="ouverture pistes"><img alt="Non|Oui"></td>
 *     <td class="travaillee pistes">...  <- groomed, not status
 *
 * Kinds on 2026-12-20: pistes, sous-bois (glades), parcs, glissades (tubing)
 * and sentiers-de-raquette (snowshoe). The ski terrain - pistes, sous-bois and
 * parcs - is read; tubing and snowshoe are not. The page publishes no lift
 * status at all, hence "no": { "lifts": true }.
 *
 * Ouverture is an Oui / Non icon; coerce() knows neither French word. The
 * grade is Quebec's: Facile (green), Difficile (blue), Très difficile (black),
 * Extrême (double black). Parks are published as terrainPark; two of them share
 * a name with a piste (DM2 SHOP, 4 (Adrénaline Urbaine)), and those park rows
 * are suffixed ' (parc)' so neither row hides the other.
 */
const KINDS = ['pistes', 'sous-bois', 'parcs'];

const STATES = { oui: 'open', non: 'closed' };

const LEVELS = {
  facile: 'green',
  difficile: 'blue',
  'très difficile': 'black',
  'tres difficile': 'black',
  extrême: 'doubleBlack',
  extreme: 'doubleBlack'
};

function text(node) {
  if (!node) {
    return '';
  }
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(text).join('');
}

function alt(cell) {
  const img = cell && select(cell, 'img')[0];
  return (img?.attribs.alt ?? '').trim().toLowerCase();
}

export default function parse(dom) {
  const list = [];
  const pistes = new Set();
  for (const kind of KINDS) {
    for (const row of select(dom, 'tr')) {
      const cells = select(row, `td.${kind}`);
      const title = select(row, 'td.titre')[0];
      const open = cells.find(c => /\bouverture\b/.test(c.attribs.class));
      if (!title || !open) {
        continue;
      }
      let name = text(title).replace(/\s+/g, ' ').trim();
      const status = STATES[alt(open)];
      if (!name || !status) {
        continue;
      }
      if (kind === 'parcs') {
        if (pistes.has(name)) {
          name = `${name} (parc)`;
        }
        list.push({ name, status, level: 'terrainPark' });
        continue;
      }
      pistes.add(name);
      const grade = alt(cells.find(c => /\bniveau\b/.test(c.attribs.class)));
      list.push({ name, status, level: LEVELS[grade] });
    }
  }
  return list;
}
