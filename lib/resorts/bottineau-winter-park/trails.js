import { rows } from './report.js';

// Runs and Terrain Parks (report.js). The site grades no run, so only the parks
// carry a level.
export default function parse(dom) {
  const { stale, list } = rows(dom, ['runs', 'terrain parks'], []);
  return (
    stale ??
    list.map(({ name, status, group }) => ({
      name,
      status,
      level: group === 'terrain parks' ? 'terrainPark' : undefined
    }))
  );
}
