// 民數記第一章：四幕。計算所有的男丁 → 從流便數起 → 一個支派都不少 → 謹守帳幕
import { age, bg, pitch, play, tally } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { arrive, banner, camp, cast, chieftain, cut, dark, deliver, goTo, heavenly, later, LIFT, rig, sparkle, TRIBES, turnSky, VAST } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　計算所有的男丁 ═════════
async function countThemAll() {
  camp('morning', { sanctuary: 11, mood: 'light' }); const moses = cast('摩西', 9.4), light = heavenly(12);
  await arrive(1, { x: 0, to: 6, text: '走到會幕前面', focus: 11, up: LIFT });
  await tell(1, 4, { '1耶和華': () => moses.face('up'), '2男丁': () => moses.face('side'), '3亞倫': () => { const aaron = cast('亞倫', 13.4, { flip: true }); aaron.named(); sparkle(aaron); }, '4族長': () => play('chime') });
  await dark();
  // 十二個族長一個一個站出來
  camp('morning', { sanctuary: 26, tents: true, mood: 'land' }); const heads = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((tribe, order) => chieftain(tribe, 3 + order * 2.1, { z: -1.2 - (order % 2) * 0.9 })); heads.forEach(head => head.a.mat.color.set('#5c5c6c'));
  const call = (index, centre) => () => { heads[index].named(3); sparkle(heads[index]); play('star'); heads[index].a.mat.color.set('#ffffff'); if (centre) pan(centre); };
  await cut({ x: 2, focus: 6, bounds: [-4, 30] });
  await tell(5, 15, { '5流便': call(0), 6: call(1), 7: call(2, 8), 8: call(3, 10), 9: call(4, 12), '10以法蓮': call(5, 14), '10瑪拿西': call(6, 16), 11: call(7, 18), 12: call(8, 20), 13: call(9, 22), 14: call(11, 24), 15: call(10, 25) }, { hold: 0.35 });
  pan(15, 2.6); await tell(16, 16, { '16統領': () => { play('harp'); faceEveryone(heads, 'side'); } }); await dark();
}
const pan = (x, seconds = 1.6) => bg(rig.target.pan(x, seconds));

// 一個支派一面旗：族長拿著名冊，人站成一排，天上的數字往上數
function muster(tribe, x) { const head = chieftain(tribe, x, { flag: false }), pole = banner(tribe, x + 1.5, -2.6), crowd = israelites(7, x - 5.6, { spacing: 0.86, z: -1.5, spread: 1.5, adultsOnly: true, offset: tribe * 3, hidden: true }); head.face('side', true); faceEveryone(crowd, 'side'); return { head, pole, crowd, tribe: TRIBES[tribe], x }; }
const count = group => () => { group.head.named(2.6); group.crowd.appear(0.5, 0.09); sparkle(group.pole, '#ffe2a0', 16, 3); play('chime'); bg(tally(group.tribe.name, 0, group.tribe.first, '名', 2.6)); };

async function tribes(verses, order, first) {
  const groups = order.map((tribe, index) => muster(tribe, first + index * 11));
  for (let index = 0; index < groups.length; index++) {
    const group = groups[index]; if (index) { age(); await goTo(group.x - 8, `往${group.tribe.name}的營走`, { focus: group.x - 2, up: [3, 2.6] }); }
    await tell(verses[index], verses[index], { [`${verses[index]}共有`]: count(group) }, { last: 1 });
  }
  age();
}
// ═════════ 二　從流便數起 ═════════
async function fromReuben() {
  camp('day', { sanctuary: -14, mood: 'land', w: 130 }); const moses = cast('摩西', 6.2), aaron = cast('亞倫', 7.6), crowd = israelites(9, 10, { spacing: 1.05 }); faceEveryone(crowd, 'side', true);
  await arrive(2, { x: 0, to: 4, text: '走到招聚的百姓那裡', focus: 9.4 });
  await tell(17, 19, { '17摩西': () => { moses.named(); aaron.named(); }, '18家譜': () => { crowd.forEach((person, index) => later(index * 0.12, () => person.face(index % 2 ? 'down' : 'side'))); play('chime'); }, '19數點': () => play('step') }); await dark();
  camp('day', { sanctuary: -20, mood: 'land', w: 130 }); const setUp = tribes([20, 22, 24, 26, 28, 30], [0, 1, 11, 2, 3, 4], 9); await cut({ x: 2, focus: 7, bounds: [-6, 70], up: [3, 2.6] }); await setUp; await dark();
}
// ═════════ 三　一個支派都不少 ═════════
async function noneMissing() {
  camp('noon', { sanctuary: -20, mood: 'land', w: 130 }); const run = async () => tribes([32, 34, 36, 38, 40, 42], [5, 6, 7, 8, 9, 10], 9);
  const groups = run; await arrive(3, { x: 0, to: 2.6, text: '繼續往前數', focus: 7, bounds: [-6, 70], up: [3, 2.6] }); await groups(); await dark();
  // 全數：旗子排成一列
  camp('dusk', { sanctuary: 11, mood: 'light' }); const moses = cast('摩西', 10), aaron = cast('亞倫', 12, { flip: true }); [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((tribe, index) => banner(tribe, 1.2 + index * 1.8 + (index > 5 ? 0.2 : 0), -3.5, 0.86)); moses.face('down'); aaron.face('down');
  await cut({ x: 6, focus: 11, shot: VAST, up: LIFT }); await tell(44, 46, { '44首領': () => play('chime'), '45共有': () => { bg(tally('以色列人', 0, 603550, '名', 4)); play('rise'); play('harp'); } }, { last: 2.4 }); age(); await dark();
}
// ═════════ 四　謹守帳幕 ═════════
async function keepTheTabernacle() {
  const place = camp('dusk', { sanctuary: 12, mood: 'rest' }), moses = cast('摩西', 8.6), light = heavenly(13), levites = [['levi', 14.6], ['man', 16], ['youth', 17.4]].map(([kind, x], index) => cast('利未人', x, { flip: true, garb: ['sky', 'wool', 'teal'][index] }));
  await arrive(4, { x: 0, to: 6, text: '走到會幕前面', focus: 12, up: LIFT }); await tell(47, 49, { '47利未人': () => { levites[0].named(); sparkle(levites[0]); }, '49不可數點': () => play('low') });
  await tell(50, 51, { '50法櫃': () => sparkle({ x: 12, y: 2, z: -5 }, '#ffe2a0', 30), '50抬': () => levites.forEach((person, index) => bg(walkTo(person, 13.6 + index * 1.2, -2.4))), '50四圍安營': () => play('chime'), '51拆卸': () => { place.tabernacle.setArt('tabernacle:frame'); play('clang'); }, '51豎起': () => { place.tabernacle.setArt('tabernacle:shut'); play('thud'); }, '51外人': () => play('low') });
  // 利未人的帳棚圍在四面：玩家幫忙搭起來
  const spots = [[4.6, -2.6], [19.6, -2.6]], tents = spots.map(([x, z], index) => pitch(x, z, 1 + index, 0.62));
  await deliver('bundle', 7.4, 4.6, '拿起帳棚', '搭在會幕這一邊', { onPut: () => bg(tents[0].up()) }); await deliver('bundle', 16.4, 19.6, '再拿一頂', '搭在會幕那一邊', { onPut: () => bg(tents[1].up()), focus: 12, turn: 'up' });
  await tell(52, 54, { '52支搭': () => play('chime'), '52本纛': () => { banner(2, 6.6, -3.6, 0.9); banner(5, 17.6, -3.6, 0.9); play('step'); }, '53四圍安營': () => { play('fire'); sparkle({ x: 5.6, y: 1, z: -1 }); sparkle({ x: 18.6, y: 1, z: -1 }); }, '54照樣行': () => { turnSky('night', 4); play('harp'); bg(place.column.morph(1, 4)); moses.face('up'); } }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [countThemAll, fromReuben, noneMissing, keepTheTabernacle];
