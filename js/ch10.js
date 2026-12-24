// 民數記第十章：四幕。兩枝銀號 → 初次往前行 → 和我們同去 → 約櫃在前頭
import { age, Beast, bg, carry, cart, enter, fade, look, onUpdate, play, release, tally, title, toMarker, tween, until, wind } from './kit.js';
import { faceEveryone, israelites, procession, walkEveryone, walkTo } from './troupe.js';
import { pillar } from './signs.js';
import { openMap, travel } from './routemap.js';
import { arrive, camp, carryTogether, cast, chieftain, cut, dark, deliver, heavenly, later, LIFT, P2, rig, sparkle, turnSky, vision, WIDE, wilderness } from './camp.js';
import { tell } from './tell.js';

const blow = (priest, loud) => { priest.face('up'); play(loud ? 'rise' : 'flute'); play('chime'); sparkle(priest, '#ffffff', loud ? 26 : 12, 1.9); };
// ═════════ 一　兩枝銀號 ═════════
async function silverTrumpets() {
  camp('morning', { sanctuary: 12, mood: 'light' }); const moses = cast('摩西', 6.4), sons = [cast('以利亞撒', 11, { face: 'down' }), cast('以他瑪', 13, { face: 'down' })], light = heavenly(12), people = israelites(6, 15, { spacing: 1 }), heads = [0, 2, 5, 8].map((tribe, index) => chieftain(tribe, 17.4 + index * 1.5, { flip: true, face: 'side', z: -2 })); faceEveryone(people, 'side', true);
  await arrive(1, { x: -1, to: 3, text: '走到摩西身邊', focus: 9.8, up: LIFT }); await tell(1, 2, { '1耶和華': () => moses.face('up'), '2兩枝號': () => { vision([['silvertrumpet', -1.6, 1.2], ['silvertrumpet', 1.6, 1.2]], 9.8).show(); play('clang'); later(0.6, () => play('clang')); }, '2起行': () => play('chime') });
  sons.forEach(priest => priest.horn = null); const give = priest => { priest.horn = carry('silvertrumpet', priest, 0.62, 1.02, { scale: 0.52, sink: 0 }); sparkle(priest); }; await deliver('silvertrumpet', 7, 10.6, '拿起一枝銀號', '交給以利亞撒', { scale: 0.8, onPut: () => sons.forEach(give), focus: 12 });
  await tell(3, 4, { '3吹這號': () => { sons.forEach(priest => blow(priest)); bg(walkEveryone(people, 13.6, { spacing: 0.9, faceLeft: true })); }, '4單吹一枝': () => { blow(sons[0]); sons[1].face('down'); }, '4首領': () => { heads.forEach((head, index) => { head.named(2.6); bg(walkTo(head, 12.6 + index * 1.4, -2.2, true)); }); play('step'); } });
  await tell(5, 8, { '5大聲': () => sons.forEach(priest => blow(priest, true)), '5東邊': () => play('step'), '6二次': () => sons.forEach(priest => blow(priest, true)), '7卻不要': () => sons.forEach(priest => blow(priest)), '8亞倫子孫': () => sons.forEach(priest => priest.named()) }); const memory = vision([['spear', -2.4], ['shield', -0.8, 0.9], ['lamb', 1.2], ['moon', 3, 0.8]], 11);
  await tell(9, 10, { '9打仗': () => { memory.one(0); memory.one(1); play('clang'); }, '9蒙紀念': () => play('light'), '10快樂': () => { memory.one(2); play('harp'); }, '10月朔': () => memory.one(3), '10我是耶和華': () => { play('light'); play('rise'); } }, { last: 2 }); await dark();
}
// ═════════ 二　初次往前行 ═════════
async function firstMarch() {
  const place = camp('morning', { sanctuary: 11, mood: 'sky' }), people = israelites(8, 6, { spacing: 1.2 }); faceEveryone(people, 'up'); await arrive(2, { x: 0, to: 5, text: '走到會幕前面', focus: 11, up: LIFT, turn: 'up' });
  await tell(11, 13, { '11二月二十日': () => play('chime'), '11收上去': () => { play('breath'); play('rise'); const from = place.column.p.y; bg(tween(4, t => place.column.p.y = from + t * 5)); }, '12離開西奈': () => { place.tabernacle.setArt('tabernacle:frame'); play('clang'); faceEveryone(people, 'side'); }, '13初次': () => { play('harp'); play('step'); } }, { last: 1.8 }); await dark();
  // 隊伍照著次序走過去：旗子在前，帳幕在中間
  wilderness('day', { w: 150, mood: 'dust', plants: [[-10, -5.4, 'rock:1', 0.9], [18, -5.6, 'olive'], [40, -5.4, 'rock:1', 0.8], [60, -5.6, 'olive']] }); enter(0, 2.3, -6, 90, 3.6); const column = pillar(9, -8, { width: 5.4, height: 16, heat: 0 }); bg(column.to(1, 0.4)); const march = procession(14, { animals: ['ox', 'sheep', 'donkey', 'goat'], loads: [{ art: 'sack:1' }, null, { art: 'bundle' }], adultsOnly: true, spread: 2.2 }); onUpdate(dt => { column.p.x += (rig.x + (P2() ? 2.8 : 6) - column.p.x) * Math.min(1, dt * 2.4); });
  const leaders = {}, send = tribe => { const head = leaders[tribe] = chieftain(tribe, rig.x - (P2() ? 5.4 : 9), { face: 'side', z: -0.4, speed: 2.3 }); head.named(3.6); play('chime'); bg(walkTo(head, rig.x + 26, -0.4)); }; const step = tribe => () => send(tribe); release(1.4, [6, 9.4, 8], { up: 3 }); await fade(0, 1.2); let spoken = false;
  bg((async () => { await tell(14, 16, { '14猶大': step(2), 15: step(3), 16: step(4) }); await tell(17, 21, { '17帳幕拆卸': () => { const wagon = cart('wain', rig.x - 9, -1, { sp: 2.4, s: 0.72 }); bg(wagon.go(rig.x + 30)); const boards = carryTogether('boards', rig.x - 13, { speed: 2.3, garbs: ['teal', 'wool'] }); bg(boards.go(rig.x + 30)); play('step'); }, '18流便': step(0), 19: step(1), 20: step(11), '21哥轄人': () => { const ark = carryTogether('covenant:veiled', rig.x - (P2() ? 6 : 10), { speed: 2.2 }); bg(ark.go(rig.x + 30)); play('light'); } }); await tell(22, 27, { '22以法蓮': step(5), 23: step(6), 24: step(7), '25但營': step(8), 26: step(9), 27: step(10) }); spoken = true; })());
  await toMarker(18, 2.3, '跟著隊伍往前走', { color: '#fff6e0' }); await toMarker(36, 2.3, '往巴蘭的曠野', { color: '#fff6e0' }); await until(() => spoken); march.halt('side'); look(rig.x, WIDE, { turn: 'side', up: LIFT }); await tell(28, 28, { '28就是這樣': () => { play('harp'); turnSky('dusk', 3); } }, { last: 2 }); await dark();
}
// ═════════ 三　和我們同去 ═════════
async function comeWithUs() {
  wilderness('dusk', { mood: 'rest' }); const moses = cast('摩西', 8.6, { named: true }), hobab = cast('何巴', 11.8, { flip: true, named: true }), donkey = new Beast('donkey', 14, -1.6, { flip: false }); await arrive(3, { x: 0, to: 5, text: '走到摩西身邊', focus: 10.4, up: LIFT }); const land = vision([['cluster', -2, 0.8], ['tree:fig:1', 0.4, 0.4], ['wheat:2', 2.4, 0.8]], 10.4);
  await tell(29, 30, { '29行路': () => play('step'), '29賜給': () => { land.show(); play('harp'); }, '29同去': () => { moses.face('side'); play('chime'); }, '30我不去': () => { hobab.face('side'); play('low'); }, '30本地': () => bg(walkTo(hobab, 13)) }); land.hide(1.6); await tell(31, 32, { '31不要離開': () => { bg(walkTo(moses, 10.8)); play('chime'); }, '31眼目': () => { hobab.face('side', true); sparkle(hobab); }, '32好處': () => { turnSky('night', 5); play('harp'); } }, { last: 2.4 }); await dark();
}
// ═════════ 四　約櫃在前頭 ═════════
async function arkInFront() {
  const map = openMap([34.1, 28.8]); await title(4); const party = travel(map, [[34, 28.55], [34.15, 28.85], [34.32, 29.1], [34.38, 29.5]], { crowd: ['human:levi:side:sky', 'human:man:side:ochre', 'beast:ox', 'human:woman:side:rose', 'beast:camel'] }), sinai = map.name('西奈山', [33.97, 28.55], 3), paran = map.name('巴蘭的曠野', [34.4, 29.6], 1.8); sinai.flash(4);
  await tell(33, 34, { '33離開': () => { bg(party.to(3, 9)); }, '33三天': () => bg(tally('走了', 0, 3, '天', 4)), '33安歇': () => { age(); paran.flash(4); play('chime'); }, '34雲彩': () => play('light') }, { last: 1.8 }); await dark();
  wilderness('morning', { w: 140, mood: 'sky' }); const ark = carryTogether('covenant:veiled', 9, { speed: 1.6 }), moses = cast('摩西', 5.6), people = israelites(7, -2.6, { spacing: 1 }), column = pillar(13, -7.4, { width: 5.4, height: 16, heat: 0 }); bg(column.to(1, 0.4)); faceEveryone(people, 'side'); await cut({ x: 4, focus: 9, up: LIFT, bounds: [-6, 60] });
  await tell(35, 35, { '35往前行': () => { play('step'); bg(ark.go(15)); bg(walkTo(moses, 11.6)); bg(walkEveryone(people, 3.4, { spacing: 1 })); bg(rig.target.pan(14.4, 5)); }, '35興起': () => { moses.named(); play('rise'); sparkle(ark, '#fff0b8', 30, 1); }, '35四散': () => { play('wind'); wind(60, 20); } }, { last: 1.6 });
  await tell(36, 36, { '36停住': () => { ark.crew.forEach(person => person.face('down')); play('chime'); turnSky('dusk', 3); }, '36回到': () => { moses.face('up'); bg(column.morph(1, 4)); turnSky('night', 4); play('harp'); }, '36千萬人': () => { people.forEach(person => person.face('pray')); play('light'); } }, { last: 3 }); await dark(2);
}
export const SCENES = [silverTrumpets, firstMarch, comeWithUs, arkInFront];
