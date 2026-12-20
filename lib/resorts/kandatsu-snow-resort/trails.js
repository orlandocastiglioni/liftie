import { rows } from './index.js';

// facilityType=course: 21 courses on 2026-12-20, ミルキーウェイ to ポラリス
// (numbered halves such as オリオン① / オリオン② are separate rows). The API
// carries no difficulty, so no level. `comment` is a note
// ('※ナイターエリア' - night area), not a status; it is only the fallback when
// the status token is unknown, through the Japanese wording jp-status knows.
export default function parse(body) {
  return rows(body);
}
