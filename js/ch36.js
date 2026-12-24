// 民數記第三十六章：三幕。約瑟的後裔 → 說得有理 → 約旦河邊（全卷的結尾）
import { bg, glow, lampV, people, petals, play, setMood, valley } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { pillar } from './signs.js';
import { arrive, banner, camp, cast, chieftain, cut, dark, heavenly, later, LIFT, pickUp, rig, SKY, sparkle, tentRows, turnSky, VAST, vision, wilderness } from './camp.js';
import { tell } from './tell.js';

const SISTERS = ['瑪拉', '挪阿', '曷拉', '密迦', '得撒'];
// ═════════ 一　約瑟的後裔 ═════════
async function sonsOfJoseph() {
  camp('day', { sanctuary: 18, mood: 'rest' }); const elders = people([0, 1, 2].map(index => ['elder', 5 + index * 1.2, -1 - (index % 2) * 0.5, ['ochre', 'moss', 'clay'][index]]), { sp: 2.2 }), flag = banner(6, 4, -2.8, 0.9), moses = cast('摩西', 11.4, { flip: true }), heads = [2, 8].map((tribe, index) => chieftain(tribe, 13.2 + index * 1.5, { face: 'side', flip: true })); faceEveryone(elders, 'side'); await arrive(1, { x: -2, to: 1.6, text: '跟著瑪拿西的族長走', focus: 8.6, up: LIFT }); const land = vision([['house:2', -2.4, 0.42], ['human:girl:down:sun', 0, 1], ['standard:2', 2.6, 0.7]], 8.6);
  await tell(1, 4, { '1瑪拿西': () => { sparkle(flag, '#ffe2a0', 16, 3); play('chime'); }, '1摩西': () => { moses.named(); elders.forEach(person => bg(walkTo(person, person.p.x + 1.4))); play('step'); }, '2西羅非哈': () => land.one(1), '2產業': () => land.one(0), '3別支派': () => { land.one(2); play('low'); }, '4禧年': () => play('rise'), '4減少': () => { bg(land[0].fade(1.4)); play('low'); } }, { last: 1.8 }); await dark();
}
// ═════════ 二　說得有理 ═════════
async function alsoRight() {
  camp('dusk', { sanctuary: 13, mood: 'light' }); const moses = cast('摩西', 11, { face: 'down' }), sisters = SISTERS.map((name, index) => cast(name, 4.6 + index * 1.15, { z: -0.9 - (index % 2) * 0.5 })), elders = people([0, 1, 2].map(index => ['elder', 13.4 + index * 1.2, -1 - (index % 2) * 0.5, ['ochre', 'moss', 'clay'][index]]), { sp: 2.2 }); faceEveryone(elders, 'side', true); heavenly(12, { rest: 0.5 }); await arrive(2, { x: -1, to: 3, text: '走到五個姊妹身邊', focus: 9.4, up: LIFT });
  await tell(5, 9, { '5說得有理': () => { moses.named(); elders.forEach(person => sparkle(person)); play('chime'); }, '6隨意嫁人': () => { sisters.forEach((person, index) => later(index * 0.14, () => { person.face('up'); sparkle(person, '#ff9eb0', 12); })); play('harp'); }, '6同宗支派': () => play('chime'), '7各守': () => { vision([['standard:6', 0, 0.8]], 9.4).show(); play('chime'); }, '8祖宗的產業': () => play('chime'), '9不從這支派': () => { sisters.forEach(person => person.face('side')); play('harp'); } }, { last: 2 }); await dark();
}
// ═════════ 三　約旦河邊 ═════════
async function besideTheJordan() {
  // 五家的喜事
  wilderness('dusk', { mood: 'rest', n: 700, fl: 0.4, plants: [[-8, -5.4, 'olive'], [27, -5.6, 'palm']] }); tentRows({ night: true, rows: [-9.4, -13, -17.4] }); const couples = SISTERS.map((name, index) => { const x = 4.6 + index * 2.3, bride = cast(name, x, { face: 'side', z: -0.9 }), groom = people([[['man', 'youth', 'manasseh', 'man', 'youth'][index], x + 1.7, -1, ['ochre', 'moss', 'sky', 'clay', 'wool'][index]]], { sp: 1.6 })[0]; groom.face('side', true); return { bride, groom, x }; }); [3, 10, 17].forEach(x => lampV(x, -2.6)); glow(11, 3.4, 0, () => 1, { k: 34, dist: 20 }); await arrive(3, { x: -2, to: 1.8, text: '走進五個姊妹的喜事', focus: 9.6, up: [3, 2.6] });
  await pickUp('lily', [[4.6, 2.4], [8, 1.6], [11.4, 2.6], [14.6, 1.6]], '採花送給新娘', { scale: 0.8, onGet: index => { sparkle(couples[index].bride, '#ff9eb0', 16); play('harp'); }, focus: 10 }); const join = index => () => { const { bride, groom, x } = couples[index]; bride.named(3); bg(walkTo(groom, x + 0.9, -1, true)); bg(rig.target.pan(8.2 + index * 0.9, 1.2)); sparkle(bride, '#ff9eb0', 20); play('star'); };
  await tell(10, 12, { '10眾女兒': () => play('chime'), '11瑪拉': join(0), '11得撒': join(4), '11曷拉': join(2), '11密迦': join(3), '11挪阿': join(1), '11嫁了': () => { petals(50, 10, 18, ['#ffc6c4', '#fff0f0', '#ffe3a0']); play('harp'); }, '12產業': () => { couples.forEach(({ bride, groom }) => { bride.face('down'); groom.face('down'); }); play('chime'); } }, { last: 2.4 }); await dark(1.6);
  // 天亮了：全營站在約旦河東，望著對岸
  valley({ ...SKY.night[0], stars: 0.8 }); setMood('light'); const leaders = [cast('摩西', 8.2, { z: -2.4, face: 'up' }), cast('約書亞', 10, { z: -2.2, face: 'up' }), cast('以利亞撒', 11.6, { z: -2.4, face: 'up', garb: 'ephod' }), cast('迦勒', 6.6, { z: -2.2, face: 'up' })], crowd = israelites(9, 3.6, { spacing: 1.5, z: -1, spread: 0.6 }), children = [cast('孩子', 5.4, { z: -0.2, garb: 'sky', scale: 0.66, face: 'up' }), cast('孩子', 12.8, { z: -0.2, garb: 'sun', scale: 0.66, face: 'up' })]; children[0].kind = 'boy'; children[1].kind = 'girl'; children.forEach(child => child.look('up')); crowd.forEach(person => person.face('up')); [2, 5, 0, 8].forEach((tribe, index) => banner(tribe, [2.6, 5, 13.4, 15.6][index], -3, 0.9)); const column = pillar(17, -7, { width: 4.4, height: 13, heat: 1, y: 4 }); bg(column.to(1, 0.3)); await cut({ x: 7.6, focus: 9.6, shot: VAST, up: [2.8, 2.4], turn: 'up' });
  await tell(13, 13, { '13摩押平原': () => { turnSky('morning', 7); bg(column.morph(0, 7)); play('rise'); }, '13約旦河邊': () => { play('splash'); play('light'); }, '13耶利哥': () => { sparkle({ x: 9.6, y: 7, z: -9 }, '#ffe2a0', 60); play('harp'); }, '13命令典章': () => { leaders[0].named(4); leaders[1].named(4); petals(40, 9.6, 20, ['#ffe9b0', '#fff6dc', '#ffd0a0']); play('chime'); } }, { last: 6 }); await dark(3);
}
export const SCENES = [sonsOfJoseph, alsoRight, besideTheJordan];
