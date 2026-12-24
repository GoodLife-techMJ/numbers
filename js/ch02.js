// 民數記第二章：四幕。東邊 → 南邊 → 會幕在中間 → 北邊
import { age, bg, play, tally } from './kit.js';
import { faceEveryone, israelites, shiftEveryone } from './troupe.js';
import { arrive, banner, camp, cast, chieftain, cut, dark, deliver, goTo, heavenly, LIFT, sparkle, TRIBES, turnSky, VAST } from './camp.js';
import { tell } from './tell.js';

const PEOPLE_UP = [3, 2.6];
// 一邊三個支派，每個支派兩節：首領站到旗下，人數往上數；最後一節是這一營的總數
function sideOfCamp(order, startX) { return order.map((tribe, index) => { const x = startX + index * 9, head = chieftain(tribe, x, { flag: false }), pole = banner(tribe, x + 1.5, -2.7), crowd = israelites(6, x - 4.6, { spacing: 0.82, z: -1.6, spread: 1.4, adultsOnly: true, offset: tribe * 3 }); head.face('side', true); faceEveryone(crowd, 'side'); return { head, pole, crowd, x, tribe: TRIBES[tribe] }; }); }
async function walkTheSide(groups, firstVerse, total, totalName) {
  for (let index = 0; index < groups.length; index++) {
    const { head, pole, crowd, x, tribe } = groups[index], verse = firstVerse + index * 2; if (index) { age(); await goTo(x - 7, `走到${tribe.name}支派`, { focus: x - 1.4, up: PEOPLE_UP }); }
    await tell(verse, verse + 1, { [`${verse}兒子`]: () => { head.named(3); sparkle(pole, '#ffe2a0', 14, 3); play('chime'); }, [`${verse + 1}共有`]: () => { bg(tally(tribe.name, 0, tribe.first, '名', 2.2)); crowd.forEach(person => person.face('down')); } }, { hold: 0.4, last: 0.8 });
  }
  const last = firstVerse + groups.length * 2; age(); await tell(last, last, { [`${last}共有`]: () => { bg(tally(totalName, 0, total, '名', 3)); play('rise'); } }, { last: 1.6 }); age();
}

// ═════════ 一　東邊 ═════════
async function east() {
  camp('morning', { sanctuary: 11, mood: 'light' }); const moses = cast('摩西', 9.6, { named: true }), aaron = cast('亞倫', 12.6, { flip: true, named: true }); heavenly(11);
  await arrive(1, { x: 0, to: 6, text: '走到摩西和亞倫身邊', focus: 11, up: LIFT }); await tell(1, 2, { '1耶和華': () => { moses.face('up'); aaron.face('up'); }, '2旗號': () => { [2, 0, 5, 8].forEach((tribe, index) => sparkle(banner(tribe, 5.6 + index * 3.6, -3.6, 0.9), '#ffe2a0', 12, 3)); play('chime'); } }); await dark();
  camp('morning', { sanctuary: -18, w: 130, mood: 'land' }); const groups = sideOfCamp([2, 3, 4], 9); groups[0].pole.mesh.visible = false; await cut({ x: 1, focus: 6, bounds: [-6, 60], up: PEOPLE_UP });
  await deliver('standard:2', 3.6, 9.2, '拿起猶大營的纛', '立在向日出之地', { scale: 1, lift: 0.4, onPut: () => { groups[0].pole.mesh.visible = true; sparkle(groups[0].pole, '#ffe2a0', 22, 3); }, focus: 7.6 }); await walkTheSide(groups, 3, 186400, '猶大營'); await dark();
}
// ═════════ 二　南邊 ═════════
async function south() {
  camp('noon', { sanctuary: -18, w: 130, mood: 'land' }); const groups = sideOfCamp([0, 1, 11], 9); await arrive(2, { x: 0, to: 2.4, text: '繞到南邊的營', focus: 7.4, bounds: [-6, 60], up: PEOPLE_UP }); await walkTheSide(groups, 10, 151450, '流便營'); await dark();
}
// ═════════ 三　會幕在中間 ═════════
async function middle() {
  const place = camp('day', { sanctuary: 11, mood: 'rest' }), levites = [['levi', 7.6, 'sky'], ['man', 14.4, 'wool'], ['youth', 15.8, 'teal']].map(([, x, garb]) => cast('利未人', x, { garb, face: 'down' }));
  await arrive(3, { x: 0, to: 6, text: '走到諸營的中間', focus: 11, up: LIFT, turn: 'up' }); await tell(17, 17, { '17會幕': () => sparkle({ x: 11, y: 3, z: -5 }, '#ffe2a0', 30), '17利未營': () => { levites.forEach(person => { person.named(); person.face('side'); }); play('chime'); }, '17往前行': () => { play('step'); shiftEveryone(levites, 1.2); } }, { last: 1.8 }); await dark();
  camp('dusk', { sanctuary: -18, w: 130, mood: 'land' }); const groups = sideOfCamp([5, 6, 7], 9); await cut({ x: 2, focus: 7.4, bounds: [-6, 60], up: PEOPLE_UP }); await walkTheSide(groups, 18, 108100, '以法蓮營'); await dark();
}
// ═════════ 四　北邊 ═════════
async function north() {
  camp('dusk', { sanctuary: -18, w: 130, mood: 'night' }); const groups = sideOfCamp([8, 9, 10], 9); await arrive(4, { x: 0, to: 2.4, text: '走到北邊的營', focus: 7.4, bounds: [-6, 60], up: PEOPLE_UP }); await walkTheSide(groups, 25, 157600, '但營'); await dark();
  // 全營安靜下來：旗在四面，火柱在中間
  const place = camp('dusk', { sanctuary: 11, mood: 'light' }); [2, 3, 4, 0, 1, 11, 5, 6, 7, 8, 9, 10].forEach((tribe, index) => banner(tribe, 1.2 + index * 1.78, -3.5, 0.84)); const crowd = israelites(9, 6.2, { spacing: 1.1, z: -0.9 }); faceEveryone(crowd, 'up');
  await cut({ x: 4.6, focus: 11, shot: VAST, up: LIFT, turn: 'up' }); await tell(32, 34, { '32共有': () => { bg(tally('以色列人', 0, 603550, '名', 3)); play('rise'); }, '33利未人': () => { age(); play('low'); }, '34歸於本纛': () => { turnSky('night', 3.6); bg(place.column.morph(1, 3.6)); }, '34起行': () => play('harp') }, { last: 2.6 }); await dark(1.8);
}
export const SCENES = [east, south, middle, north];
