import { trails } from '../../tools/mtnmanager.js';

// the MtnManager runs iframe (resort.json "trails"); see index.js
export default function parse(dom) {
  return trails(dom);
}
