import lifts from '../lifts/index.js';

// web-api.yukiyama.biz latest-facility, skiareaId=153, facilityType=lift, on
// 2026-12-20, before opening: all five lifts TODAY_CLOSED
lifts('kandatsu-snow-resort', 'json', {
  'Aリフト': 'closed',
  'Bリフト': 'closed',
  'Cリフト': 'closed',
  'Dリフト': 'closed',
  'Eリフト': 'closed'
});
