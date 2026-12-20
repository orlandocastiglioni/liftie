import { fetchDocument, liftStatus } from './feed.js';

// dom is trail-status.js (resort.json dataUrl); the lifts are read from the
// Firestore document it names - see feed.js. Returning a promise is fine:
// lib/lifts/index.js resolves the parser's result before publishing, and a
// rejection keeps the last good board.
export default function parse(dom) {
  return fetchDocument(dom).then(liftStatus);
}
