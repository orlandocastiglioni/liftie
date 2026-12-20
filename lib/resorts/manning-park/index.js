import { lifts } from '../../tools/mtnmanager.js';

/**
 * Since 2026-12 manningpark.com/weather-webcams-trail-stats/ embeds MtnManager
 * iframes instead of its own "mpw" shortcode tables, so the lifts come from
 * the iframe's source (dataUrl in resort.json; lib/tools/mtnmanager.js). The
 * old table reader and its opening-day gate are in opening.js, kept for its
 * tests; the iframe shows every lift with its state, closed included, so an
 * empty board here is a real fault.
 */
export default function parse(dom) {
  return lifts(dom);
}
