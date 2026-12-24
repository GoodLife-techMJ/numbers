// 民數記第四章：四幕。用毯子蒙上 → 只是不可摸 → 幔子和板 → 八千五百八十名
import { Actor, age, bg, play, tally } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { arrive, camp, carryTogether, cast, cut, dark, deliver, goTo, heavenly, holyPlace, LIFT, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';

const cover = (item, art) => { item.setArt(art); play('breath'); sparkle(item, '#a8c8ff', 18, 1.2); };
// ═════════ 一　用毯子蒙上 ═════════
async function coverThem() {
  camp('morning', { sanctuary: 11, mood: 'light' }); const moses = cast('摩西', 9.4, { named: true }), aaron = cast('亞倫', 12.8, { flip: true, named: true }); heavenly(11); await arrive(1, { x: 0, to: 6, text: '走到會幕前面', focus: 11, up: LIFT });
  await tell(1, 4, { '1耶和華': () => { moses.face('up'); aaron.face('up'); }, '3三十歲': () => bg(tally('任職的年紀', 30, 50, '歲', 2.4)), '4至聖之物': () => { age(); play('light'); } }); await dark();
  const holy = holyPlace({ behind: true }), father = cast('亞倫', 8.8), son = cast('以利亞撒', 13.4, { flip: true }), other = cast('以他瑪', 15, { flip: true }); await cut({ x: 5.4, focus: 11, up: [2.6, 2.2] }); bg(walkTo(father, 9.8, -2.6));
  await tell(5, 6, { '5蒙蓋法櫃': () => { cover(holy.ark, 'covenant:veiled'); holy.veil.setArt('veil:open'); }, '6海狗皮': () => play('thud'), '6純藍色': () => sparkle(holy.ark, '#a8c8ff', 24, 1), '6槓': () => play('clang') });
  await deliver('cloth:scarlet', 8.2, 14.2, '拿起朱紅色的毯子', '交給以利亞撒', { focus: 12.4 }); await tell(7, 8, { '7陳設餅': () => sparkle(holy.table), '8朱紅色': () => cover(holy.table, 'showbread:veiled'), '8槓': () => play('clang') });
  bg(walkTo(father, 8.2, -1.8)); await tell(9, 12, { '9燈臺': () => sparkle(holy.menorah), '10包在': () => { cover(holy.menorah, 'cloth:blue'); holy.lit.k = 0.6; }, '11金壇': () => cover(holy.incense, 'goldaltar:veiled'), '12抬架': () => play('thud') }); await dark();
  camp('day', { sanctuary: 17, cloud: 1, mood: 'land' }); const block = new Actor('bronzealtar:x', 11, -2.8, { sink: 0 }), priest = cast('以他瑪', 7.4); await cut({ x: 4, focus: 10.4, up: [3, 2.6] }); await tell(13, 14, { '13灰': () => play('step'), '13紫色': () => cover(block, 'bronzealtar:veiled'), '14火鼎': () => play('clang'), '14槓': () => play('clang') }, { last: 1.6 }); await dark();
}
// ═════════ 二　只是不可摸 ═════════
async function doNotTouch() {
  camp('dusk', { sanctuary: 19, mood: 'rest' }); const ark = carryTogether('covenant:veiled', 8.4), table = carryTogether('showbread:veiled', 2.4, { count: 2, scale: 0.86, z: -2 }), priest = cast('以利亞撒', 13.8, { flip: true }); await arrive(2, { x: -1, to: 3.6, text: '走到抬聖物的人旁邊', focus: 9.4, up: [3, 2.6] });
  await tell(15, 16, { '15哥轄的子孫': () => { play('step'); bg(ark.go(11)); bg(table.go(5)); }, '15不可摸': () => { play('low'); sparkle(ark, '#a8c8ff', 26, 0.8); }, '16以利亞撒': () => { priest.named(); play('chime'); }, '16點燈的油': () => vision([['jar', -2.2, 0.8], ['basket', 0], ['dish:plate', 2.2]], 9.4).show() }); heavenly(9.4);
  await tell(17, 20, { '18不可將': () => play('low'), '19活著': () => { play('harp'); ark.crew.forEach(person => person.face('down')); }, '20連片時': () => { play('low'); ark.crew.forEach(person => person.face('side')); } }, { last: 2 }); await dark();
}
// ═════════ 三　幔子和板 ═════════
async function curtainsAndBoards() {
  const place = camp('day', { sanctuary: 13, mood: 'land' }), gershon = carryTogether('curtainroll', 5.6, { count: 2, garbs: ['wool'], spread: 1.9 }), men = israelites(3, 8.4, { adultsOnly: true, spacing: 1 }); faceEveryone(men, 'side', true); heavenly(8); await arrive(3, { x: -1, to: 2, text: '走到革順的子孫那裡', focus: 8, up: LIFT });
  await tell(21, 28, { '23三十歲': () => bg(tally('革順', 30, 50, '歲', 1.8)), '25幔子': () => { age(); play('step'); bg(gershon.go(7)); place.tabernacle.setArt('tabernacle:frame'); play('breath'); }, '26帷子': () => play('breath'), '28以他瑪': () => cast('以他瑪', 12, { flip: true, named: true }) }); await dark();
  camp('dusk', { sanctuary: 17, mood: 'land' }); const boards = carryTogether('boards', 6.2, { count: 4, garbs: ['teal', 'ochre'], spread: 2.4 }), stack = new Actor('boards', 13.4, -2.4, { scale: 1.1, sink: 0 }); await cut({ x: 1.4, focus: 8.6, up: [3, 2.6] });
  await tell(29, 32, { '29米拉利': () => play('chime'), '31板': () => { play('clang'); bg(boards.go(9)); }, '32橛子': () => play('thud'), '32按名指定': () => boards.crew.forEach(person => sparkle(person, '#ffe2a0', 6)) }); await deliver('boards', 6, 13.4, '幫忙抬一塊板', '放在一起', { scale: 0.7, focus: 10 }); await tell(33, 33, { '33以他瑪': () => play('harp') }, { last: 1.6 }); await dark();
}
// ═════════ 四　八千五百八十名 ═════════
async function eightThousand() {
  camp('dusk', { sanctuary: 11, mood: 'rest', w: 130 }); const moses = cast('摩西', 4.6), aaron = cast('亞倫', 5.9), groups = [['sky', 8], ['wool', 15], ['teal', 22]].map(([garb, x], index) => israelites(5, x, { spacing: 1, adultsOnly: true, offset: index * 4 })); groups.forEach(group => faceEveryone(group, 'side', true));
  const show = (name, number, group) => () => { bg(tally(name, 0, number, '名', 2.2)); group.forEach((person, index) => { person.face('down'); sparkle(person, '#ffe2a0', 5); }); play('chime'); }; await arrive(4, { x: 0, to: 2.6, text: '走到摩西和亞倫身邊', focus: 8, bounds: [-6, 44], up: LIFT });
  await tell(34, 37, { '34摩西': () => { moses.named(); aaron.named(); }, 36: show('哥轄', 2750, groups[0]) }); age(); await goTo(11.4, '走到革順子孫那裡', { focus: 16, up: LIFT }); await tell(38, 41, { '39共有': show('革順', 2630, groups[1]) }); age(); await goTo(18.4, '走到米拉利子孫那裡', { focus: 23, up: LIFT }); await tell(42, 45, { '43共有': show('米拉利', 3200, groups[2]) }); age();
  await tell(46, 49, { '47共有': () => { bg(tally('利未人', 0, 8580, '名', 3)); play('rise'); turnSky('night', 4); }, '49摩西': () => { age(); play('harp'); } }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [coverThem, doNotTouch, curtainsAndBoards, eightThousand];
