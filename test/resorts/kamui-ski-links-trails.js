import trails from '../trails/index.js';

// same 2026-12-09 capture as the lift test: the 26-course list, all CLOSED
// before the season, with difficulty from the number badge's modifier
const course = (name, level) => ({ name, status: 'closed', level });

trails('kamui-ski-links', [
  course('ちびっこ', 'green'),
  course('レッスン', 'green'),
  course('センター', 'green'),
  course('ファミリー', 'green'),
  course('初心者コース', 'green'),
  course('Jr.チャレンジ大岩', 'green'),
  course('白樺1', 'green'),
  course('バンク', 'green'),
  course('ゴールド1', 'green'),
  course('ゴールド3', 'blue'),
  course('Jr.チャレンジ森道', 'blue'),
  course('ゴールド2', 'blue'),
  course('白樺2', 'blue'),
  course('ロイヤル中級', 'blue'),
  course('連絡', 'blue'),
  course('スラロームバーン', 'blue'),
  course('林道', 'blue'),
  course('ロイヤル上級', 'black'),
  course('シルキー', 'black'),
  course('ダイナミック', 'black'),
  course('ディープパウダー', 'black'),
  course('フレッシュパウダー', 'black'),
  course('ツリーラン', 'black'),
  course('バンプス', 'black'),
  course('トド松', 'black'),
  course('ロイヤルパウダー', 'black')
]);
