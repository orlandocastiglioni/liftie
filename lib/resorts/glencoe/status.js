import coerce from '../../tools/coerce.js';
import { findText } from '../../tools/domutil.js';

// Since the 2026-27 site update the status is a pill whose class carries the
// state next to the visible word:
//   <div class="glencoe-lift-status closed">Closed</div>
//   <div class="glencoe-run-status open">Open</div>
// Read the class token first (open / closed, anything else coerce knows), and
// fall back to the word.
export default function status(node) {
  const classes = (node?.attribs?.class ?? '').split(/\s+/).filter(c => c && !c.startsWith('glencoe-'));
  for (const token of classes) {
    const s = coerce(token);
    if (s !== 'scheduled' || token === 'scheduled') {
      return s;
    }
  }
  return coerce(findText(node)?.trim());
}
