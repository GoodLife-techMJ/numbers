// 民數記第三章：五幕。亞倫的兒子 → 代替頭生的 → 革順、哥轄、米拉利 → 圍在四面 → 贖銀
import { age, bg, lampV, play, tally } from './kit.js';
import { faceEveryone, israelites, walkEveryone } from './troupe.js';
import { arrive, camp, cast, cut, dark, heavenly, later, LIFT, pickUp, rig, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';

const levites = (count, x, options) => israelites(count, x, { spacing: 1, adultsOnly: true, offset: 5, ...options });
// ═════════ 一　亞倫的兒子 ═════════
async function sonsOfAaron() {
  camp('dusk', { sanctuary: 11, mood: 'grief' }); const aaron = cast('亞倫', 8, { named: true }), eleazar = cast('以利亞撒', 13.2, { face: 'down' }), ithamar = cast('以他瑪', 14.8, { face: 'down' }), lamps = [9.8, 11, 13.2, 14.8].map(x => lampV(x, -2.6));
  await arrive(1, { x: 0, to: 5, text: '走到亞倫身邊', focus: 11, up: LIFT });
  await tell(1, 4, { '2拿答': () => sparkle({ x: 9.8, y: 1, z: -2.6 }), '2亞比戶': () => sparkle({ x: 11, y: 1, z: -2.6 }), '2以利亞撒': () => { eleazar.named(3); sparkle(eleazar); }, '2以他瑪': () => { ithamar.named(3); sparkle(ithamar); }, '3受膏': () => play('chime'), '4獻凡火': () => { play('low'); lamps.slice(0, 2).forEach(lamp => bg(lamp.to(0, 1.4))); aaron.face('glum'); }, '4供祭司': () => { play('harp'); eleazar.face('up'); ithamar.face('up'); } }, { last: 2 }); await dark();
}
// ═════════ 二　代替頭生的 ═════════
async function insteadOfFirstborn() {
  camp('morning', { sanctuary: 13, mood: 'light' }); const moses = cast('摩西', 6.6), aaron = cast('亞倫', 13.6, { flip: true }), men = levites(6, 1.4), light = heavenly(12); faceEveryone(men, 'side');
  await arrive(2, { x: 0, to: 4.4, text: '走到摩西身邊', focus: 10.4, up: LIFT }); await tell(5, 10, { '5耶和華': () => moses.face('up'), '6近前來': () => { moses.face('side', true); play('step'); bg(walkEveryone(men, 7.2, { spacing: 1, delay: 0.1 })); }, '7帳幕的事': () => sparkle({ x: 13, y: 3, z: -5 }, '#ffe2a0', 26), '9給亞倫': () => { aaron.named(); play('chime'); }, '10外人': () => play('low') });
  const firstborn = vision([['human:boy:down:sky', -2.6, 0.7], ['human:woman:down:rose', -1.2], ['lamb', 0.9], ['beast:ox', 3, 0.8]], 10.4); await tell(11, 13, { '12揀選': () => { play('harp'); men.forEach(person => person.face('up')); }, '12頭生的': () => firstborn.show(), '13埃及地': () => play('low'), '13屬我': () => play('rise') }, { last: 2 }); await dark();
}
// 一族一族：人站在會幕旁邊，看守的東西浮在天上
async function clan(verses, cues, { name, number, people }) { await tell(...verses, { ...cues, [`${number[0]}共有`]: () => { bg(tally(name, 0, number[1], '名', 2.4)); people.forEach(person => person.face('down')); play('chime'); } }); age(); }
// ═════════ 三　革順、哥轄、米拉利 ═════════
async function threeClans() {
  camp('day', { sanctuary: 11, mood: 'land' }); const moses = cast('摩西', 6.4), light = heavenly(12), groups = ['wool', 'sky', 'teal'].map((garb, index) => { const men = levites(4, 8.6 + index * 5.4, { spacing: 0.95, offset: index * 2 }); men.forEach(person => person.face('down')); men.tag = cast(['革順', '哥轄', '米拉利'][index], 10 + index * 5.4, { z: -0.6, garb, face: 'down' }); return men; });
  await arrive(3, { x: 0, to: 4, text: '走到利未人那裡', focus: 11, up: LIFT }); const call = index => () => { groups[index].tag.named(3); sparkle(groups[index].tag); play('star'); };
  await tell(14, 20, { '15一個月': () => play('chime'), '16摩西': () => { moses.face('side'); play('step'); }, '17革順': call(0), '17哥轄': call(1), '17米拉利': call(2), 18: call(0), 19: () => { call(1)(); }, 20: () => { bg(rig.target.pan(16, 2)); call(2)(); } }); await dark();
  camp('dusk', { sanctuary: 15, mood: 'rest' }); const men = levites(6, 3.6); faceEveryone(men, 'side'); await cut({ x: 2.4, focus: 8.6, up: LIFT }); const things = vision([['curtainroll', -2.4], ['tabernacle:shut', 1.6, 0.42]], 8.6);
  await clan([21, 24], { '23西邊': () => play('step'), '24以利雅薩': () => men[2].face('down') }, { name: '革順', number: [22, 7500], people: men }); await tell(25, 26, { '25帳幕': () => { things.one(1); play('chime'); }, '25罩棚': () => things.one(0), '26帷子': () => play('breath') }, { last: 1.8 }); await dark();
}
// ═════════ 四　圍在四面 ═════════
async function onEverySide() {
  camp('night', { sanctuary: 15, mood: 'night' }); const kohath = levites(6, 4), light = heavenly(15, { rest: 0.5 }); faceEveryone(kohath, 'side'); await arrive(4, { x: -1, to: 2, text: '繞到帳幕的南邊', focus: 8.4, up: LIFT }); const holy = vision([['covenant:x', -3.2, 0.72], ['showbread:x', -0.9, 0.7], ['menorah:lit', 1.4, 0.72], ['goldaltar:x', 3.4, 0.8]], 8.4);
  await clan([27, 30], { '29南邊': () => play('step') }, { name: '哥轄', number: [28, 8600], people: kohath }); await tell(31, 32, { '31約櫃': () => { holy.one(0); play('light'); }, '31桌子': () => holy.one(1), '31燈臺': () => holy.one(2), '31兩座壇': () => holy.one(3), '32以利亞撒': () => { cast('以利亞撒', 11.4, { flip: true, named: true }); play('chime'); } }, { last: 1.8 }); await dark();
  const place = camp('day', { sanctuary: 15, mood: 'land' }), merari = levites(6, 4, { offset: 8 }); faceEveryone(merari, 'side'); await cut({ x: 2.4, focus: 8.4, up: LIFT }); const boards = vision([['tabernacle:frame', -1.8, 0.42], ['boards', 2.6]], 8.4);
  await clan([33, 35], { '35北邊': () => play('step') }, { name: '米拉利', number: [34, 6200], people: merari }); await tell(36, 37, { '36板': () => { boards.one(0); play('clang'); }, '36柱子': () => boards.one(1), '37橛子': () => play('thud') }, { last: 1.6 }); await dark();
  camp('morning', { sanctuary: 11, mood: 'light' }); const [moses, aaron, eleazar, ithamar] = ['摩西', '亞倫', '以利亞撒', '以他瑪'].map((name, index) => cast(name, 8.6 + index * 1.7, { face: 'down' })); await cut({ x: 5.6, focus: 11, up: LIFT });
  await tell(38, 39, { '38日出': () => play('rise'), '38摩西': () => moses.named(), '38亞倫，': () => aaron.named(), '38亞倫的兒子': () => { eleazar.named(); ithamar.named(); }, '38外人': () => play('low'), '39共有': () => { bg(tally('利未人', 0, 22000, '名', 3)); play('harp'); } }, { last: 2 }); age(); await dark();
}
// ═════════ 五　贖銀 ═════════
async function silverOfRedemption() {
  camp('day', { sanctuary: 13, mood: 'land' }); const moses = cast('摩西', 6.8), sons = israelites(7, 8.6, { spacing: 1, offset: 4 }), light = heavenly(12); sons.forEach(person => person.face('down')); await arrive(5, { x: 0, to: 4.4, text: '走到摩西身邊', focus: 10.4, up: LIFT });
  await tell(40, 43, { '40頭生的': () => { sons.forEach((person, index) => later(index * 0.14, () => sparkle(person, '#ffe2a0', 6))); }, '41揀選利未人': () => play('chime'), '42數點': () => play('step'), '43共有': () => { bg(tally('頭生的', 0, 22273, '名', 3)); } }); age();
  await tell(44, 48, { '46二百七十三': () => { bg(tally('多出來的', 0, 273, '個', 1.6)); play('low'); }, '47五舍客勒': () => { age(); vision([0, 1, 2, 3, 4].map(index => ['shekel', (index - 2) * 1.2, 1.5]), 10.4).show(); play('clang'); }, '48亞倫': () => cast('亞倫', 14.4, { flip: true, named: true }) });
  await pickUp('shekel', [[7.6, 1.4], [9.8, 2.6], [11.6, 1.2], [13.4, 2.4], [15.4, 1.4]], '幫摩西收起贖銀', { scale: 1.1, onGet: () => play('clang'), focus: 12 });
  await tell(49, 51, { '50一千三百': () => { bg(tally('贖銀', 0, 1365, '舍客勒', 2.4)); play('clang'); }, '51亞倫': () => { age(); moses.face('side'); play('harp'); turnSky('dusk', 4); } }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [sonsOfAaron, insteadOfFirstborn, threeClans, onEverySide, silverOfRedemption];
