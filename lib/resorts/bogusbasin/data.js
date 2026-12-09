import select from '../../select.js';

// the lift/trail widget's JSON, carried in the data-data attribute of
// <x-filterable-lift-trail-status> (TE2 field names: title, openingStatus,
// liftType, and per lift a nested trails[])
export default function widgetData(dom) {
  const raw = select(dom, 'x-filterable-lift-trail-status')[0]?.attribs['data-data'];
  return raw ? JSON.parse(raw.trim()) : { lifts: [] };
}
