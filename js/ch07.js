// 民數記第七章：五幕。六輛篷子車 → 十二天、十二個首領 → 施恩座上的聲音
import { Actor, age, Beast, bg, cart, play, stage, tally } from './kit.js';
import { walkTo } from './troupe.js';
import { altar, arrive, camp, cast, chieftain, cut, dark, goTo, heavenly, holyPlace, later, LIFT, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　六輛篷子車 ═════════
async function sixWagons() {
  const place = camp('morning', { sanctuary: 11, mood: 'light' }), moses = cast('摩西', 9.6, { named: true }), aaron = cast('亞倫', 12.4, { flip: true }); await arrive(1, { x: 0, to: 6, text: '走到立好的帳幕前', focus: 11, up: LIFT });
  await tell(1, 2, { '1用膏抹了': () => { sparkle({ x: 11, y: 4, z: -5 }, '#ffe2a0', 40); play('light'); bg(walkTo(moses, 10.4, -2.4)); }, '1器具': () => sparkle({ x: 11, y: 2, z: -5 }, '#ffe2a0', 24), '2首領': () => { [2, 0, 5].forEach((tribe, index) => chieftain(tribe, 14.4 + index * 1.6, { flip: true, face: 'side' })); play('chime'); } }); await dark();
  camp('day', { sanctuary: 30, mood: 'land', w: 130 }); const wagons = Array.from({ length: 6 }, (_, index) => cart('wain', -2 - index * 8.4, -1.6 - (index % 2) * 0.9, { sp: 3, s: 0.72 })); wagons.forEach((wagon, index) => bg(wagon.go(41 - index * 8.4))); heavenly(24, { rest: 0.4 }); await cut({ x: 7, focus: 12, bounds: [-6, 60], shot: [6.6, 11, 8.4], up: [3, 2.6] });
  await tell(3, 5, { '3六輛': () => { bg(tally('篷子車', 0, 6, '輛', 1.6)); play('step'); }, '3十二隻': () => bg(tally('公牛', 0, 12, '隻', 1.6)), '3帳幕前': () => { age(); play('chime'); }, '5利未人': () => play('chime') });
  const giver = cast('摩西', 23, { named: true }), gershon = cast('革順', 26, { garb: 'wool', flip: true }), merari = cast('米拉利', 28, { garb: 'teal', flip: true }), kohath = cast('哥轄', 20.4, { garb: 'sky' }); await goTo(19.4, '跟著車走到利未人那裡', { focus: 24, up: LIFT });
  await tell(6, 9, { '7革順': () => { gershon.named(); sparkle(gershon); bg(tally('革順', 0, 2, '輛', 1)); }, '8米拉利': () => { merari.named(); sparkle(merari); bg(tally('米拉利', 0, 4, '輛', 1.2)); }, '9哥轄': () => { age(); kohath.named(); play('low'); }, '9肩頭': () => { vision([['covenant:veiled', 0, 1]], 24).show(); play('light'); } }, { last: 1.8 }); await dark();
}

// 一天一個首領：他拿著旗走到壇前，擺上盤子、碗、金盂，牽來牲畜；太陽下山，換下一天
const HUES = ['morning', 'day', 'noon', 'dusk'];
function offeringPlace(day) { const place = camp(HUES[(day - 1) % 4], { sanctuary: 13, mood: day % 3 ? 'land' : 'rest' }), block = altar(13, -3.1, { burning: 0.4 }), aaron = cast('亞倫', 16.6, { flip: true }), earlier = Math.min(day - 1, 11); for (let index = 0; index < earlier; index++) { new Actor('dish:plate', 5 + (index % 6) * 0.95, -3.6 + Math.floor(index / 6) * 0.9, { scale: 0.5, sink: 0, shadow: false }); } return { place, block, aaron }; }
async function offeringDay(stage, day, tribe, firstVerse) {
  const head = chieftain(tribe, 1.4, { face: 'side', speed: 3.4 }), x = 9.4; bg(walkTo(head, x, -1.3)); const herd = [new Beast('ox', -1.4, -1.4, { sp: 3.4, s: 0.86 }), new Beast('ram', -3, -0.7, { sp: 3.4 }), new Beast('sheep', -4.2, -1.5, { sp: 3.4, s: 0.7 }), new Beast('goat', -5.4, -0.6, { sp: 3.4 })]; herd.forEach((animal, index) => bg(animal.go(7.8 - index * 1.5, animal.p.z)));
  const gifts = vision([['dish:plate', -2, 1.4], ['dish:bowl', 0, 1.4], ['dish:spoon', 2, 1.4]], 10.6), v = firstVerse;
  await tell(v, v + 5, { [`${v}`]: () => { bg(tally('第', day, day, '日', 0.1)); head.named(3.4); play('chime'); }, [`${v + 1}銀盤子`]: () => gifts.one(0), [`${v + 1}銀碗`]: () => gifts.one(1), [`${v + 1}素祭`]: () => play('chime'), [`${v + 2}金盂`]: () => gifts.one(2), [`${v + 2}香`]: () => play('breath'), [`${v + 3}燔祭`]: () => { bg(stage.block.burn(1, 0.8)); }, [`${v + 4}公山羊`]: () => { herd[3].jump(); play('sheep'); }, [`${v + 5}兩隻公牛`]: () => { herd[0].jump(); play('step'); }, [`${v + 5}供物`]: () => { head.face('up'); sparkle(head); play('harp'); } }, { hold: 0.2, last: 0.7 }); age();
}
async function offeringDays(part, days, text) {
  let stage = offeringPlace(days[0][0]); await arrive(part, { x: 0, to: 4.4, text, focus: 9.4, up: LIFT }); if (part === 2) await tell(10, 11, { '10首領': () => play('chime'), '11每天': () => play('light') });
  for (let index = 0; index < days.length; index++) { if (index) { await dark(0.7); stage = offeringPlace(days[index][0]); await cut({ x: 3.6, focus: 9.4, up: LIFT }); } await offeringDay(stage, ...days[index]); } await dark();
}
// ═════════ 二、三、四　十二天的首領 ═════════（第幾天、哪個支派、從第幾節）
const firstThreeDays = () => offeringDays(2, [[1, 2, 12], [2, 3, 18], [3, 4, 24]], '走到壇前');
const nextFourDays = () => offeringDays(3, [[4, 0, 30], [5, 1, 36], [6, 11, 42], [7, 5, 48]], '又一天，走到壇前');
const lastFiveDays = () => offeringDays(4, [[8, 6, 54], [9, 7, 60], [10, 8, 66], [11, 9, 72], [12, 10, 78]], '再一天，走到壇前');

// ═════════ 五　施恩座上的聲音 ═════════
async function theVoice() {
  camp('dusk', { sanctuary: 11, mood: 'rest' }); altar(11, -3); const gifts = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].flatMap(index => { const x = 5.6 + (index % 6) * 2.1, z = -1.6 + Math.floor(index / 6) * 0.9; return ['plate', 'bowl', 'spoon'].map((kind, order) => new Actor('dish:' + kind, x + order * 0.56, z, { scale: 0.42, sink: 0, shadow: false })); }); await arrive(5, { x: 0, to: 3.6, text: '看看十二天的供物', focus: 11, up: LIFT, turn: 'up' });
  await tell(84, 88, { '84銀盤子': () => { bg(tally('首領', 0, 12, '個', 1.4)); gifts.forEach((gift, index) => later(index * 0.05, () => sparkle(gift, '#ffffff', 2, 0.3))); play('chime'); }, '85二千四百': () => bg(tally('銀子', 0, 2400, '舍客勒', 2)), '86一百二十': () => bg(tally('金子', 0, 120, '舍客勒', 2)), '87公牛十二': () => { age(); play('step'); }, '88所獻的': () => { play('harp'); turnSky('night', 4); } }, { last: 1.8 }); await dark();
  const holy = holyPlace({ behind: true }), moses = cast('摩西', 7.6); await cut({ x: 5.2, focus: 11, up: [2.6, 2.2] }); bg(walkTo(moses, 9.4, -1.4)); const light = heavenly(11, { z: -3.9, rest: 0.2, width: 0.5 });
  await tell(89, 89, { '89摩西進': () => { moses.named(); play('step'); }, '89施恩座': () => { bg(light.to(1.4, 3)); play('light'); sparkle(holy.ark, '#fff0b8', 40, 1.6); }, '89聲音': () => { moses.face('up'); play('breath'); }, '89與他說話。': () => play('rise') }, { last: 3.4 }); await dark(2);
}
export const SCENES = [sixWagons, firstThreeDays, nextFourDays, lastFiveDays, theVoice];
