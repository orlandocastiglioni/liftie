import { rows } from './report.js';

/**
 * The piste icon's title is the Austrian three-tier grade - leicht (blue),
 * mittel (red), schwer (black) - or 'Skiroute'. normalizeLevel knows none of
 * them, so map them here one step down, as the other blau/rot/schwarz resorts
 * do (lib/resorts/heuberg, fellhorn-kanzelwand): leicht -> blue, mittel ->
 * black, schwer -> doubleBlack, and a Skiroute (unprepared) at black like
 * heuberg's plain 'Route'. The German word rides along as `grade`.
 */
const levels = {
  leicht: 'blue',
  mittel: 'black',
  schwer: 'doubleBlack',
  skiroute: 'black'
};

export default function parse(dom) {
  const list = rows(dom, 'pisten');
  if (list.suppressed) {
    return list;
  }
  return list.map(({ name, status, type }) => ({
    name,
    status,
    level: levels[type?.toLowerCase()],
    grade: type
  }));
}
