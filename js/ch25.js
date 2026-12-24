// 民數記第二十五章：三幕。連合了別神 → 會幕門前的哭泣 → 平安的約
import { Actor, age, bg, carry, fire, glow, groundAt, people, play, tally, word } from './kit.js';
import { faceEveryone, israelites, walkTo, weep } from './troupe.js';
import { arrive, bow, camp, cast, dark, heavenly, later, LIFT, P2, sparkle, turnSky, wilderness } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　連合了別神 ═════════
async function baalPeor() {
  wilderness('dusk', { mood: 'dust', n: 500, plants: [[4, -5.8, 'olive'], [30, -5.4, 'olive']] }); const image = new Actor('idol', 14.4, -3, { scale: 1.7 }), flame = fire(17, -2.8, groundAt(17, -2.8), 1, 0.9), table = new Actor('spread:1', 11.6, -1.6, { scale: 1 }), hosts = people([['dauA', 12.8, -0.9, 'plum'], ['dauB', 16, -0.9, 'rose']], { sp: 2 }), guests = israelites(6, 1.6, { spacing: 1.1, adultsOnly: true }); faceEveryone(hosts, 'side', true); faceEveryone(guests, 'side'); glow(16, 3, 0, () => 1, { k: 26, dist: 14 }); await arrive(1, { x: -1, to: 3.4, text: '走進什亭的營邊', focus: 9.4, up: [3, 2.6] });
  await tell(1, 5, { '1什亭': () => play('step'), '1淫亂': () => play('low'), '2叫百姓來': () => { guests.forEach((person, index) => later(index * 0.2, () => bg(walkTo(person, 6.4 + index * 0.95)))); play('step'); }, '2祭物': () => sparkle(table, '#d8a0a0', 10, 0.8), '2跪拜': () => { bow(guests); play('low'); }, '3怒氣': () => { turnSky('wrath', 2.6); play('thunder'); }, '4耶和華': () => { const moses = cast('摩西', 4, { named: true }); moses.face('up'); }, '4日頭': () => play('low'), '5審判官': () => { guests.forEach(person => person.face('glum')); play('thud'); } }, { last: 1.8 }); await dark();
}
// ═════════ 二　會幕門前的哭泣 ═════════
async function weepingAtTheDoor() {
  const place = camp('grey', { sanctuary: 12, mood: 'grief' }), crowd = israelites(8, 5.4, { spacing: 1.1, z: -0.7 }), moses = cast('摩西', 14.4, { face: 'glum' }), phinehas = cast('非尼哈', 9.6, { z: -2, face: 'glum' }); crowd.forEach(person => person.face('bow')); await arrive(2, { x: 0, to: 4, text: '走到會幕門前', focus: 10.4, up: LIFT, turn: 'glum' });
  await tell(6, 9, { '6哭泣': () => { crowd.slice(0, 5).forEach(person => weep(person, 6)); play('low'); }, '6一個人': () => play('step'), '7非尼哈': () => { phinehas.named(3); phinehas.face('side'); play('chime'); }, '7槍': () => { carry('spear', phinehas, 0.42, 0.3, { scale: 0.85, sink: 0 }); play('clang'); }, '8跟隨': () => { phinehas.sp = 4.4; bg(walkTo(phinehas, 27, -1.8)); }, '8刺透': () => { turnSky('night', 2); bg(place.column.morph(1, 2)); play('low'); }, '8止息': () => { play('breath'); crowd.forEach((person, index) => later(index * 0.14, () => person.face('pray'))); }, '9二萬四千': () => { bg(tally('遭瘟疫死的', 0, 24000, '人', 3)); play('low'); } }, { last: 2.6 }); age(); await dark(1.6);
}
// ═════════ 三　平安的約 ═════════
async function covenantOfPeace() {
  const place = camp('dusk', { sanctuary: 12, mood: 'light' }), moses = cast('摩西', 7.8), phinehas = cast('非尼哈', 12.4, { face: 'down' }), light = heavenly(12), peace = word('平安', P2() ? 7.4 : 5.6, P2() ? 9.4 : 7.6, -3.3, { size: 0.17, color: '#ffe2a0' }); await arrive(3, { x: 0, to: 4.4, text: '走到摩西身邊', focus: 10.4, up: LIFT }); await tell(10, 13, { '10耶和華': () => moses.face('up'), '11非尼哈': () => { phinehas.named(3); play('chime'); }, '11怒消': () => { turnSky('morning', 5); play('breath'); }, '12平安的約': () => { peace.form(1.8); play('light'); play('harp'); sparkle(phinehas, '#ffd070', 40, 1.8); phinehas.face('pray'); }, '13永遠': () => { bg(light.to(1.7, 1.4)); play('rise'); }, '13贖罪': () => play('chime') }, { last: 2 }); peace.fade(1.6);
  await tell(14, 18, { '14心利': () => { moses.face('glum'); play('low'); turnSky('grey', 4); }, '15哥斯比': () => play('low'), '17米甸人': () => moses.face('up'), '18詭計': () => play('low'), '18瘟疫': () => { play('low'); turnSky('dusk', 4); } }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [baalPeor, weepingAtTheDoor, covenantOfPeace];
