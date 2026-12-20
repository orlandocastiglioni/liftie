import { fetchDocument, trailRows } from './feed.js';

// 39 runs in three areas (Northside, Main Face, Ruby Bowl) on 2026-12-20, each
// graded g / b / k. dom is trail-status.js; the async (dom, fn) form lets
// lib/trails/index.js wait for the Firestore document it names (feed.js).
export default function parse(dom, fn) {
  fetchDocument(dom).then(
    doc => fn(null, trailRows(doc)),
    err => fn(err)
  );
}
