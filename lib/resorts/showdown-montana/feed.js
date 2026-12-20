import request from '../../lifts/request.js';
import isStale from '../../tools/stale.js';
import suppressed, { REASONS } from '../../tools/suppressed.js';

/**
 * showdownmontana.com/grooming-report-trail-status is Squarespace with a Code
 * block that loads https://showdown-task.web.app/trail-status.js. That script
 * reads one Firestore document, trailstatus/current, written from the
 * operator's own admin tool:
 *
 *   fields.lifts.arrayValue.values[].mapValue.fields  { name, open: bool, ... }
 *   fields.areas.arrayValue.values[].mapValue.fields  { name, runs: [...] }
 *     runs[].mapValue.fields                          { name, open: bool,
 *                                                       groomed: bool,
 *                                                       level: 'g'|'b'|'k' }
 *   fields.at                                         epoch ms of the last edit
 *
 * The REST URL carries the project's public web API key. It is not copied into
 * this repository: resort.json points liftie at the script itself (dataUrl and
 * trails), and each fetch reads the document URL, key included, out of the
 * script it just loaded - so a rotated key is picked up by itself. The script
 * comes back through the HTML parser, where its '<div ...>' string literals
 * turn into elements; the URL sits in plain text before any of them, and the
 * whole text of the tree is searched anyway.
 *
 * The document also names the staff member who saved it (`by`, `byName`);
 * nothing here reads those fields.
 */
const DOCUMENT =
  /https:\/\/firestore\.googleapis\.com(\/v1\/projects\/[\w-]+\/databases\/\(default\)\/documents\/trailstatus\/current)\?key=([\w-]+)/;

function text(node) {
  if (!node) {
    return '';
  }
  if (node.type === 'text') {
    return node.data;
  }
  return (node.children ?? []).map(text).join('');
}

// the document's url descriptor, or undefined when the script no longer
// carries one in the expected form
export function documentUrl(dom) {
  const nodes = Array.isArray(dom) ? dom : [dom];
  const m = DOCUMENT.exec(nodes.map(text).join(''));
  if (!m) {
    return;
  }
  return {
    host: 'https://firestore.googleapis.com',
    pathname: m[1],
    query: { key: m[2] }
  };
}

// the document for the script in `dom`. request() goes through fetchOnce, so
// the lifts and trails halves share one read.
export async function fetchDocument(dom) {
  const url = documentUrl(dom);
  if (!url) {
    throw new Error('showdown-montana: no trailstatus document URL in trail-status.js');
  }
  const res = await request(url);
  if (res.status < 200 || res.status >= 300) {
    // the status only: the URL carries the key
    throw new Error(`showdown-montana: trailstatus document HTTP ${res.status}`);
  }
  return res.json();
}

// Firestore REST value -> plain value, the same decoding trail-status.js does
export function value(v) {
  if (!v) {
    return null;
  }
  if ('stringValue' in v) {
    return v.stringValue;
  }
  if ('integerValue' in v) {
    return Number(v.integerValue);
  }
  if ('doubleValue' in v) {
    return v.doubleValue;
  }
  if ('booleanValue' in v) {
    return v.booleanValue;
  }
  if ('timestampValue' in v) {
    return Date.parse(v.timestampValue);
  }
  if ('arrayValue' in v) {
    return (v.arrayValue.values ?? []).map(value);
  }
  if ('mapValue' in v) {
    return fields(v.mapValue.fields ?? {});
  }
  return null;
}

function fields(f) {
  return Object.fromEntries(Object.entries(f).map(([k, v]) => [k, value(v)]));
}

// the board's own date (epoch ms), or undefined
export function reportDate(doc) {
  const at = value(doc?.fields?.at);
  return Number.isFinite(at) && at > 0 ? at : undefined;
}

function report(doc) {
  const at = reportDate(doc);
  return {
    at,
    stale: isStale(at),
    lifts: value(doc?.fields?.lifts) ?? [],
    areas: value(doc?.fields?.areas) ?? []
  };
}

function dated(result, at) {
  if (at) {
    Object.defineProperty(result, 'reportedAt', { value: new Date(at).toISOString() });
  }
  return result;
}

// { name: 'open' | 'closed' } - `open` is a boolean
export function liftStatus(doc) {
  const { at, stale, lifts } = report(doc);
  if (stale) {
    return suppressed({}, REASONS.stale, at);
  }
  const status = {};
  for (const lift of lifts) {
    const name = lift?.name?.trim();
    if (name) {
      status[name] = lift.open ? 'open' : 'closed';
    }
  }
  return dated(status, at);
}

// g / b / k are the script's own legend: Easier, More difficult, Most difficult.
// `groomed` is grooming, not status, and is never read.
const LEVELS = { g: 'green', b: 'blue', k: 'black' };

export function trailRows(doc) {
  const { at, stale, areas } = report(doc);
  if (stale) {
    return suppressed([], REASONS.stale, at);
  }
  const rows = [];
  for (const area of areas) {
    for (const run of area?.runs ?? []) {
      if (run?.name) {
        rows.push({ name: run.name, status: run.open ? 'open' : 'closed', level: LEVELS[run.level] });
      }
    }
  }
  return dated(rows, at);
}
