// 民數記第二十三章：三幕。從高峰看他 → 毘斯迦山頂 → 毘珥山頂
import { age, bg, petals, play, tally } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { arrive, cast, dark, heavenly, overlook, P2, pickUp, sparkle, turnSky, VAST, vision } from './camp.js';
import { tell } from './tell.js';

const SKYLINE = [13, 11]; // 懸崖上天空比較高，圖要擺高一點
const signs = (list, centre) => vision(list, centre, { height: P2() ? SKYLINE[0] : SKYLINE[1] });
const pairOnTheHill = (balakX, balaamX) => [cast('巴勒', balakX, { z: -1.4 }), cast('巴蘭', balaamX, { z: -1.8 })];
const HIGH = { shot: VAST, up: [2.6, 2.2] };
// ═════════ 一　從高峰看他 ═════════
async function fromTheRocks() {
  const place = overlook('morning', { x: 9.6, altars: 7, burning: 0 }), [balak, balaam] = pairOnTheHill(7.4, 9.2); balak.face('side'); balaam.face('side', true); await arrive(1, { x: 0, to: 4, text: '走上巴力的高處', focus: 9.4, turn: 'up', ...HIGH }); await tell(1, 3, { '1七座壇': () => { balaam.named(); bg(tally('築壇', 0, 7, '座', 1.6)); play('clang'); }, '2獻': () => { age(); balak.named(); place.burn(); }, '3往前去': () => { bg(walkTo(balaam, 14.6, -1.4)); play('step'); } });
  heavenly(14.6, { rest: 0.9 }); await tell(4, 6, { '4神迎見': () => { balaam.face('up'); play('light'); }, '5將話': () => { sparkle(balaam, '#fff0b8', 30, 1.8); play('chime'); }, '6回到': () => { bg(walkTo(balaam, 10.4, -1.8, true)); play('step'); } }); balaam.face('up'); const poem = signs([['beast:camel', -2, 0.7], ['mount:1', 1.4, 0.24]], 9.4);
  await tell(7, 9, { '7詩歌': () => { play('flute'); poem.show(); }, '7咒詛': () => play('low'), '8沒有咒詛': () => { poem.hide(); play('chime'); balaam.face('down'); }, '9高峰': () => { balaam.face('up'); play('harp'); sparkle({ x: 9.6, y: 3, z: -8 }, '#fff0b8', 40); }, '9獨居': () => play('light') }); await tell(10, 12, { '10塵土': () => { petals(60, 9.4, 18, ['#e8c890', '#d8b070', '#fff0c0']); bg(tally('塵土', 0, 603550, '', 3)); play('star'); }, '10義人': () => { age(); play('harp'); }, '11巴勒': () => { balak.face('side'); tremble([balak]); play('low'); }, '12謹慎': () => { balaam.face('side', true); play('chime'); } }, { last: 2 }); await dark();
}
// ═════════ 二　毘斯迦山頂 ═════════
async function topOfPisgah() {
  const place = overlook('noon', { x: 11, altars: 7, burning: 0, density: 0.8 }), [balak, balaam] = pairOnTheHill(6.6, 8.2); await arrive(2, { x: -1, to: 3.4, text: '往別處去，上毘斯迦山頂', focus: 9.4, turn: 'up', ...HIGH }); await tell(13, 15, { '13別處': () => { balak.named(); play('step'); }, '14瑣腓田': () => play('chime'), '14七座壇': () => { bg(tally('又築', 0, 7, '座', 1.2)); play('clang'); }, '14獻': () => { age(); place.burn(); }, '15迎見': () => bg(walkTo(balaam, 15, -1.4)) }); heavenly(15, { rest: 0.9 });
  await tell(16, 17, { '16臨到': () => { balaam.face('up'); sparkle(balaam, '#fff0b8', 30, 1.8); }, '17回到': () => { bg(walkTo(balaam, 9.6, -1.8, true)); play('step'); }, '17甚麼話': () => balak.face('side') }); balaam.face('up'); const poem = signs([['beast:ox', -2, 1.1], ['beast:lioness', 0.4, 1.1], ['beast:lion', 3, 1.1]], 9.4);
  await tell(18, 21, { '18起來聽': () => { play('flute'); balak.face('up'); }, '19非人': () => { play('light'); play('chime'); }, '19成就': () => play('rise'), '20祝福': () => { sparkle({ x: 11, y: 3, z: -8 }, '#fff0b8', 50); play('harp'); }, '20不能翻轉': () => play('thud'), '21同在': () => { turnSky('morning', 3); play('light'); }, '21歡呼': () => play('rise') });
  await tell(22, 26, { '22領他們': () => play('step'), '22野牛': () => poem.one(0), '23法術': () => play('low'), '23何等的大事': () => play('harp'), '24母獅': () => poem.one(1), '24公獅': () => { poem.one(2); play('rumble'); }, '25巴勒': () => { balak.face('side'); play('low'); }, '26遵行': () => { balaam.face('side', true); balaam.named(); play('chime'); } }, { last: 2.2 }); await dark();
}
// ═════════ 三　毘珥山頂 ═════════
async function topOfPeor() {
  const place = overlook('dusk', { x: 9.6, altars: 7, burning: 0 }), [balak, balaam] = pairOnTheHill(7, 8.8); await arrive(3, { x: -1, to: 3.6, text: '再換一座山', focus: 9.4, turn: 'up', ...HIGH }); await tell(27, 28, { '27別處': () => { balak.face('side'); balak.named(); play('low'); }, '28毘珥': () => { balaam.face('up'); play('wind'); } }); await pickUp('rock:1', [[5, 1.2], [7.4, 2.6], [10.6, 1.4], [13, 2.6]], '第三次搬石頭築壇', { scale: 0.5, onGet: () => play('clang'), focus: 9.4, shot: VAST, turn: 'up' });
  await tell(29, 30, { '29七座壇': () => { bg(tally('第三次', 0, 7, '座', 1.4)); play('clang'); }, '30獻': () => { age(); place.burn(); turnSky('night', 5); bg(place.column.morph(1, 5)); play('low'); } }, { last: 3 }); await dark(1.8);
}
export const SCENES = [fromTheRocks, topOfPisgah, topOfPeor];
