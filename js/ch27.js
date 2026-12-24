// 民數記第二十七章：四幕。站在會幕門口 → 說得有理 → 亞巴琳山 → 按手
import { bg, play, setMood, valley } from './kit.js';
import { faceEveryone, israelites, walkEveryone, walkTo } from './troupe.js';
import { arrive, camp, cast, chieftain, dark, heavenly, later, LIFT, P2, SKY, sparkle, VAST, vision } from './camp.js';
import { tell } from './tell.js';

const SISTERS = ['瑪拉', '挪阿', '曷拉', '密迦', '得撒'];
// ═════════ 一　站在會幕門口 ═════════
async function fiveSisters() {
  camp('day', { sanctuary: 14, mood: 'rest' }); const sisters = SISTERS.map((name, index) => cast(name, 5.4 + index * 1.15, { z: -0.9 - (index % 2) * 0.5 })), moses = cast('摩西', 13.6, { flip: true }), priest = cast('以利亞撒', 15.2, { flip: true, garb: 'ephod' }), heads = [0, 5].map((tribe, index) => chieftain(tribe, 16.8 + index * 1.4, { face: 'side', flip: true })), light = heavenly(14, { rest: 0.3 }); await arrive(1, { x: 0, to: 4, text: '走到五個姊妹身邊', focus: 10, up: LIFT }); const call = index => () => { sisters[index].named(3); sparkle(sisters[index], '#ffe2a0', 12); play('star'); };
  await tell(1, 4, { '1瑪拉': call(0), '1挪阿': call(1), '1曷拉': call(2), '1密迦': call(3), '1得撒': call(4), '1前來': () => { bg(walkEveryone(sisters, 6.8, { spacing: 1.1 })); play('step'); }, '2摩西': () => { moses.named(); priest.named(); }, '3死在曠野': () => { vision([['human:elder:down:ochre', 0, 1.1]], 10, { colour: '#c8d0e8' }).show(); play('low'); }, '3沒有兒子': () => sisters.forEach(person => person.face('down')), '4除掉': () => play('low'), '4產業': () => { sisters.forEach(person => person.face('side')); play('chime'); } }); await tell(5, 5, { '5摩西': () => { bg(walkTo(moses, 14, -3)); play('step'); }, '5面前': () => { moses.face('up'); play('light'); bg(light.to(1.2, 1.4)); } }, { last: 2 }); await dark();
}
// ═════════ 二　說得有理 ═════════
async function theySpeakRight() {
  camp('dusk', { sanctuary: 13, mood: 'light' }); const moses = cast('摩西', 13, { z: -2.6, face: 'up' }), sisters = SISTERS.map((name, index) => cast(name, 5.6 + index * 1.15, { z: -0.9 - (index % 2) * 0.5 })); heavenly(13); await arrive(2, { x: 0.4, to: 4.2, text: '一起等候回答', focus: 10, up: LIFT }); const line = vision([['human:youth:down:sky', -3.4], ['human:girl:down:sun', -1.7], ['human:man:down:clay', 0], ['human:elder:down:moss', 1.7], ['human:man:down:plum', 3.4]], 10);
  await tell(6, 11, { '7說得有理': () => { play('rise'); play('harp'); moses.face('down'); sisters.forEach((person, index) => later(index * 0.14, () => { person.face('up'); sparkle(person, '#ffd070', 16); })); }, '7分給她們': () => play('chime'), '8兒子': () => line.one(0), '8女兒': () => { line.one(1); play('chime'); }, '9弟兄': () => line.one(2), '10父親的弟兄': () => line.one(3), '11親屬': () => line.one(4), '11律例': () => { play('harp'); sisters.forEach(person => person.face('down')); } }, { last: 2.2 }); await dark();
}
// ═════════ 三　亞巴琳山 ═════════
async function mountAbarim() {
  valley({ ...SKY.day[0], stars: 0 }); setMood('sky'); const moses = cast('摩西', 8.4, { z: -2.2, face: 'up' }); await arrive(3, { x: 0, to: 4.2, text: '陪摩西上亞巴琳山', focus: 8.6, shot: VAST, up: [2.6, 2.2], turn: 'up' }); heavenly(10, { rest: 0.4 });
  await tell(12, 14, { '12觀看': () => { moses.named(); play('harp'); sparkle({ x: 10, y: 7, z: -8 }, '#ffe2a0', 40); }, '13列祖': () => play('low'), '13亞倫': () => vision([['human:aaron:down:ephod', 0, 1.1]], 8.6, { height: P2() ? 13 : 11 }).show(), '14違背': () => { moses.face('glum'); play('low'); }, '14湧水': () => play('splash') });
  await tell(15, 17, { '15摩西': () => { moses.face('pray'); play('light'); }, '16立一個人': () => play('chime'), '17引導': () => play('step'), '17羊群': () => { vision([['beast:sheep', -2.4, 0.9], ['beast:sheep', -0.6, 0.8], ['beast:sheep', 1.2, 0.9], ['beast:goat', 3, 0.9]], 8.6, { height: P2() ? 12.4 : 10.6 }).show(); play('sheep'); play('harp'); } }, { last: 2.6 }); await dark();
}
// ═════════ 四　按手 ═════════
async function layingOnOfHands() {
  const place = camp('morning', { sanctuary: 12, mood: 'light' }), moses = cast('摩西', 9.4), joshua = cast('約書亞', 15.6, { flip: true }), priest = cast('以利亞撒', 13.6, { z: -2.2, face: 'down', garb: 'ephod' }), crowd = [israelites(4, 2.6, { spacing: 1 }), israelites(5, 17.4, { spacing: 1, offset: 4 })]; faceEveryone(crowd[0], 'side'); faceEveryone(crowd[1], 'side', true); const light = heavenly(12, { rest: 0.5 }); await arrive(4, { x: 1, to: 6, text: '走進全會眾中間', focus: 11.4, up: LIFT });
  await tell(18, 21, { '18約書亞': () => { joshua.named(3); sparkle(joshua, '#ffd070', 30, 1.8); play('light'); }, '19以利亞撒': () => priest.named(), '20尊榮': () => play('rise'), '20聽從': () => crowd.flat().forEach(person => person.face('up')), '21烏陵': () => { vision([['breastplate', 0, 1.2]], 11).show(); play('chime'); }, '21出入': () => play('step') });
  await tell(22, 23, { '22領來': () => { bg(walkTo(joshua, 11, -1.1, true)); bg(walkTo(moses, 9.8)); play('step'); }, '23按手': () => { joshua.face('bow'); moses.face('side'); play('light'); play('harp'); bg(light.to(1.8, 2)); sparkle(joshua, '#ffd070', 50, 1.6); }, '23囑咐': () => { joshua.face('side', true); play('chime'); }, '23所說的話': () => { play('rise'); crowd.flat().forEach((person, index) => later(index * 0.1, () => sparkle(person, '#ffe2a0', 5))); } }, { last: 3 }); await dark(1.8);
}
export const SCENES = [fiveSisters, theySpeakRight, mountAbarim, layingOnOfHands];
