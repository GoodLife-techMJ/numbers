// 民數記第十三章：四幕。十二個人 → 放開膽量 → 以實各谷 → 惡信
import { Actor, age, bg, play, tally, title } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { openMap, travel } from './routemap.js';
import { arrive, camp, carryTogether, cast, cityAt, cut, dark, deliver, goTo, heavenly, later, LIFT, pickUp, rig, sparkle, TRIBES, turnSky, vision, wait, wilderness } from './camp.js';
import { tell } from './tell.js';

const SCOUTS = [['沙母亞', 0], ['沙法', 1], ['迦勒', 2], ['以迦', 3], ['約書亞', 5], ['帕提', 7], ['迦疊', 4], ['迦底', 6], ['亞米利', 8], ['西帖', 9], ['拿比', 10], ['臼利', 11]];
function scout(name, tribe, x, options = {}) { if (name === '迦勒' || name === '約書亞') return cast(name, x, { z: -1.2 - (x * 7 % 3) * 0.3, ...options }); const { kind, garb } = TRIBES[tribe], person = cast(name, x, { garb, z: -1.2 - (x * 7 % 3) * 0.3, ...options }); person.kind = kind; person.look(...person.rest); return person; }
// ═════════ 一　十二個人 ═════════
async function twelveMen() {
  camp('morning', { sanctuary: 4, mood: 'light', w: 130 }); const moses = cast('摩西', 5.6), men = SCOUTS.map(([name, tribe], index) => scout(name, tribe, 10 + index * 1.7, { face: 'down' })); heavenly(4); await arrive(1, { x: -3, to: 1.4, text: '走到摩西身邊', focus: 5.6, up: LIFT }); await tell(1, 3, { '1耶和華': () => moses.face('up'), '2迦南地': () => { vision([['cluster', -1.6, 0.9], ['wheat:2', 1.4, 1]], 5.6).show(); play('harp'); }, '3打發': () => { moses.face('side'); play('step'); } });
  await goTo(8.4, '看看被選出來的人', { focus: 13, up: [3, 2.6] }); const call = index => () => { men[index].named(2.6); sparkle(men[index], '#ffe2a0', 12); play('star'); if (index > 3) bg(rig.target.pan(Math.min(25, 10 + index * 1.7), 1.2)); };
  await tell(4, 16, Object.fromEntries([...Array.from({ length: 12 }, (_, index) => [`${index + 4}兒子`, call(index)]), ['16約書亞', () => { bg(rig.target.pan(16.8, 1.6)); men[4].named(4); men[4].face('up'); sparkle(men[4], '#ffd070', 30); play('harp'); }]]), { hold: 0.3, last: 2 }); await dark();
}
// ═════════ 二　放開膽量 ═════════
async function beCourageous() {
  wilderness('day', { mood: 'land' }); const moses = cast('摩西', 8.2, { named: true }), men = [2, 4, 0, 5, 8].map((index, order) => scout(...SCOUTS[index], 10.6 + order * 1.2, { flip: true })), caleb = men[0], joshua = men[1]; await arrive(2, { x: 0, to: 4.6, text: '走到要出發的人那裡', focus: 11, up: LIFT }); const land = vision([['human:man:down:clay', -3.4, 1.1], ['citywall:gate', -0.6, 0.3], ['tree:fig:1', 2, 0.4], ['fruit:x', 3.8, 1.3]], 11);
  await tell(17, 20, { '17南地': () => play('chime'), '18民': () => land.one(0), '19營盤': () => land.one(1), '20樹木': () => land.one(2), '20放開膽量': () => { play('rise'); caleb.named(); joshua.named(); men.forEach(person => sparkle(person)); }, '20果子': () => land.one(3) }, { last: 1.4 });
  await deliver('skinbag', 7, 10.2, '拿起水袋', '交給迦勒', { scale: 0.9, onPut: () => sparkle(caleb), focus: 12 }); men.forEach((person, index) => later(index * 0.16, () => bg(walkTo(person, person.p.x + 14)))); play('step'); await wait(2); await dark();
}
// ═════════ 三　以實各谷 ═════════
async function valleyOfEshcol() {
  const map = openMap([34.45, 30.7]); await title(3); const party = travel(map, [[34.45, 30.7], [34.6, 31.1], [35.1, 31.53], [35.2, 32.2], [35.55, 33.1], [35.85, 34.1]], { crowd: ['human:man:side:ochre', 'human:man:side:clay', 'human:youth:side:sky', 'human:man:side:moss'], cloud: false }), kadesh = map.name('加低斯', [34.45, 30.65]), hebron = map.name('希伯崙', [35.1, 31.53]), hamath = map.name('利合、哈馬口', [35.7, 33.4]); kadesh.flash(3); map.line([[34.45, 30.7], [34.6, 31.1], [35.1, 31.53], [35.2, 32.2], [35.55, 33.1]], 7);
  await tell(21, 21, { '21尋的曠野': () => { bg(party.to(4, 7)); play('step'); }, '21哈馬口': () => { hamath.flash(3); play('chime'); } }, { last: 1.6 }); await dark();
  wilderness('dusk', { mood: 'city', fl: 0.2, n: 500 }); cityAt(11); const giants = [['亞希幔', 7.6], ['示篩', 11], ['撻買', 14.4]].map(([name, x]) => { const giant = cast(name, x, { z: -3.2, garb: 'clay', face: 'down', scale: 1.7 }); giant.kind = 'anak'; giant.look('down'); return giant; }), hidden = [2, 4].map((index, order) => scout(...SCOUTS[index], 4.6 + order * 1.1, { scale: 0.9 })); new Actor('rock:1', 6.4, -0.2, { scale: 1.2 }); await cut({ x: 3.2, focus: 9.6, up: [3, 2.6] });
  await tell(22, 22, { '22希伯崙': () => { hidden[0].named(); play('low'); }, '22亞希幔': () => { giants[0].named(3); play('thud'); }, '22示篩': () => { giants[1].named(3); play('thud'); }, '22撻買': () => { giants[2].named(3); play('thud'); }, '22原來': () => play('chime') }, { last: 1.4 }); await dark();
  wilderness('green', { mood: 'eden', n: 1100, fl: 0.4, plants: [[-6, -5.4, 'olive'], [2, -5.6, 'pomegranate'], [22, -5.4, 'fig'], [27, -5.8, 'pomegranate']], cr: 0.1 }); [5, 10, 15, 20].forEach(x => new Actor('wallvine:x', x, -4.2, { scale: 0.86 })); await cut({ x: 2, focus: 8, up: [3, 2.6] });
  await pickUp('fruit:x', [[5.4, 1.2], [8, 2.6], [10.6, 1.4], [13, 2.4]], '摘石榴和無花果', { scale: 1.2, onGet: () => play('pop'), focus: 11 }); const pole = carryTogether('cluster', 11, { count: 2, spread: 2.2, scale: 1.15, height: 0.7, garbs: ['clay', 'sky'], z: -0.9 }); pole.item.mesh.visible = false;
  await tell(23, 24, { '23砍了': () => { play('clang'); }, '23一掛葡萄': () => { pole.item.mesh.visible = true; sparkle(pole, '#e0b0f0', 30, 1.4); play('harp'); }, '23兩個人': () => { bg(pole.go(14)); play('step'); }, '23石榴': () => play('chime'), '24以實各谷': () => play('rise') }, { last: 2.4 }); await dark();
}
// ═════════ 四　惡信 ═════════
async function badReport() {
  camp('day', { sanctuary: 19, mood: 'land' }); const moses = cast('摩西', 13.4, { flip: true }), aaron = cast('亞倫', 14.8, { flip: true }), crowd = israelites(8, 16, { spacing: 1, z: -0.6 }), caleb = cast('迦勒', 6.4), joshua = cast('約書亞', 7.6), pole = carryTogether('cluster', 3, { count: 2, spread: 2.2, scale: 1.1, height: 0.7, z: -1 }); faceEveryone(crowd, 'side', true); await arrive(4, { x: 1, to: 5, text: '他們回來了，走過去看', focus: 10.4, up: LIFT });
  await tell(25, 27, { '25四十天': () => { bg(tally('窺探', 0, 40, '天', 2)); bg(pole.go(9.6)); bg(walkTo(caleb, 11)); bg(walkTo(joshua, 12)); }, '26回報': () => { age(); moses.named(); play('step'); }, '26果子': () => { sparkle(pole, '#e0b0f0', 24, 1.4); play('chime'); crowd.forEach(person => person.face('side', true)); }, '27流奶與蜜': () => play('harp') }); const men = [0, 1, 3].map((index, order) => scout(...SCOUTS[index], 5.4 + order * 1.1));
  await tell(28, 30, { '28強壯': () => { play('low'); turnSky('grey', 4); }, '28堅固': () => vision([['citywall:gate', 0, 0.42]], 10.4).show(), '28亞衲': () => play('thud'), '29亞瑪力人': () => tremble(crowd), '30迦勒': () => { caleb.named(3); caleb.face('side'); sparkle(caleb, '#ffd070', 24); play('chime'); }, '30得勝': () => play('rise') });
  const giants = vision([['human:anak:down:clay', -3, 3], ['human:anak:down:ash', 0, 3.4], ['human:anak:down:clay', 3, 3]], 10.4, { colour: '#e8a070', height: 4.6 }); await tell(31, 33, { '31不能': () => { men.forEach(person => person.face('down')); play('low'); }, '32惡信': () => { play('low'); turnSky('wrath', 3); }, '32身量高大': () => { giants.show(0.4); play('thunder'); }, '33偉人': () => tremble(crowd, 0.1), '33蚱蜢': () => { vision([['locust', 0, 0.8]], 10.4, { height: 2.9 }).show(); crowd.forEach(person => person.face('glum')); play('low'); }, '33也是如此': () => giants.hide(2) }, { last: 2.6 }); await dark(1.8);
}
export const SCENES = [twelveMen, beCourageous, valleyOfEshcol, badReport];
