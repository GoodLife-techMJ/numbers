// 民數記第九章：三幕。守逾越節 → 等候吩咐 → 雲彩收上去
import { Actor, age, bg, enter, fade, fire, groundAt, look, onUpdate, people, play, release, tally, toMarker } from './kit.js';
import { faceEveryone, israelites, procession, walkTo } from './troupe.js';
import { pillar } from './signs.js';
import { arrive, camp, cast, cut, dark, deliver, heavenly, later, LIFT, P2, rig, sparkle, turnSky, vision, WIDE, wilderness } from './camp.js';
import { tell } from './tell.js';

// 一家人圍著火，吃羊羔、無酵餅、苦菜
function family(x, offset = 0) { const hearth = fire(x, -0.9, groundAt(x, -0.9), 0.85, 0.9), members = people([[['man', 'elder'][offset % 2], x - 1.7, -1.2, ['ochre', 'moss'][offset % 2]], ['woman', x + 1.6, -1.3, ['rose', 'teal'][offset % 2]], ['boy', x + 2.7, -0.8, 'sky', 0.7]], { sp: 2 }); members[0].face('side'); members[1].face('side', true); members[2].face('side', true); new Actor('meal', x + 0.1, 0.1, { scale: 0.7, shadow: false }); return { hearth, members, x }; }
// ═════════ 一　守逾越節 ═════════
async function keepPassover() {
  camp('day', { sanctuary: 11, mood: 'light' }); const moses = cast('摩西', 9.4, { named: true }); heavenly(11); await arrive(1, { x: 0, to: 5.8, text: '走到摩西身邊', focus: 10.6, up: LIFT }); await tell(1, 3, { '1耶和華': () => moses.face('up'), '2逾越節': () => { vision([['lamb', -2], ['bread', 0, 1.1], ['hyssop', 2]], 10.6).show(); play('chime'); }, '3黃昏': () => turnSky('dusk', 4) }); await dark();
  camp('dusk', { sanctuary: 24, mood: 'rest' }); const homes = [family(6.4), family(13.6, 1), family(20.8, 2)], teller = cast('摩西', 2.4); await cut({ x: 1, focus: 6.4, up: [3, 2.6] }); await tell(4, 4, { '4吩咐': () => { teller.face('side'); play('step'); } }); await deliver('bread', 2, 8.4, '拿起無酵餅', '送到這一家', { scale: 1, onPut: () => sparkle(homes[0].members[2]), focus: 10, shot: WIDE }); await tell(5, 5, { '5黃昏': () => { turnSky('night', 4); homes.forEach(home => home.members.forEach(person => sparkle(person, '#ffc870', 4))); }, '5照樣行': () => play('harp') }, { last: 2.4 }); await dark();
}
// ═════════ 二　等候吩咐 ═════════
async function waitForTheWord() {
  const place = camp('dusk', { sanctuary: 13, mood: 'rest' }), moses = cast('摩西', 11), aaron = cast('亞倫', 12.6, { flip: true }), men = people([['man', 6, -1, 'ash'], ['youth', 7.2, -1.4, 'dim'], ['elder', 5, -1.5, 'clay']], { sp: 2.2 }); faceEveryone(men, 'side'); await arrive(2, { x: -1, to: 3, text: '走到那幾個人旁邊', focus: 9.6, up: LIFT });
  await tell(6, 8, { '6幾個人': () => men.forEach(person => person.face('glum')), '6摩西、亞倫': () => { play('step'); men.forEach((person, index) => bg(walkTo(person, 7.4 + index * 1.05))); }, '7為何': () => play('low'), '8等候': () => { moses.named(); play('chime'); }, '8我可以去聽': () => { bg(walkTo(moses, 13, -3)); place.door('open'); } }); const light = heavenly(13, { rest: 0.6 }); later(1.5, () => moses.face('up'));
  await tell(9, 14, { '10遠方行路': () => { vision([['beast:camel', 0, 0.8]], 9.8).show(); play('step'); }, '11二月十四日': () => { bg(tally('二月', 1, 14, '日', 1.8)); men.forEach(person => person.face('up')); play('rise'); }, '11無酵餅': () => { age(); play('chime'); }, '12一根也不可': () => play('low'), '13剪除': () => play('low'), '14外人': () => { const stranger = cast('外人', 2.4, { garb: 'plum' }); stranger.named(); bg(walkTo(stranger, 6.2)); play('step'); }, '14同歸一例': () => { men.forEach(person => person.face('side')); play('harp'); } }, { last: 2.2 }); await dark();
}
// ═════════ 三　雲彩收上去 ═════════
async function whenTheCloudLifts() {
  const place = camp('dusk', { sanctuary: 11, mood: 'sky' }), crowd = israelites(8, 6.4, { spacing: 1.2 }); faceEveryone(crowd, 'up'); await arrive(3, { x: 0, to: 5, text: '走近帳幕看雲彩', focus: 11, up: LIFT, turn: 'up' });
  await tell(15, 16, { '15雲彩遮蓋': () => { play('light'); sparkle({ x: 11, y: 6, z: -6 }, '#ffffff', 40); }, '15從晚上': () => { turnSky('night', 3); bg(place.column.morph(1, 3)); }, '15形狀如火': () => play('fire'), '16夜間': () => play('fire') }, { last: 1.6 }); await dark();
  // 跟著雲走：收上去就走，停住就停
  wilderness('day', { w: 150, mood: 'dust', plants: [[-10, -5.4, 'rock:1', 0.9], [14, -5.6, 'olive'], [36, -5.4, 'rock:1', 0.8], [58, -5.6, 'olive']] }); enter(0, 2.3, -6, 84, 3.8); const cloud = pillar(4, -7.4, { width: 5.4, height: 15, heat: 0 }); bg(cloud.to(1, 0.4)); const march = procession(14, { animals: ['ox', 'sheep', 'donkey', 'goat'], loads: [{ art: 'sack:1' }, null, { art: 'bundle' }, null] }); let going = false; march.walking = false; march.crowd.forEach(person => person.face('up'));
  onUpdate(dt => { const lead = rig.x + (P2() ? 2.6 : 5.4); if (going) cloud.p.x += (lead - cloud.p.x) * Math.min(1, dt * 2.4); }); const lift = () => { going = true; march.walking = true; play('breath'); }, rest = pose => { going = false; march.halt(pose); play('chime'); }; look(3, WIDE, { d: 0.1, turn: 'up', up: [4, 3.3] }); await fade(0, 1.2);
  const walkOn = async (x, text) => { release(1.4, [6, 9.4, 8], { up: 3 }); lift(); await toMarker(x, 2.3, text, { color: '#fff6e0' }); rest('up'); look(x + 1, WIDE, { turn: 'up', up: [4, 3.3] }); };
  await tell(17, 17, { '17收上去': () => play('light') }); await walkOn(10, '雲彩收上去了，起行'); await tell(18, 19, { '18安營': () => play('step'), '18停住幾時': () => play('chime'), '19許多日子': () => { turnSky('dusk', 1.4); later(1.8, () => turnSky('day', 1.4)); }, '19不起行': () => play('low') });
  await walkOn(20, '又收上去了，跟著走'); await tell(20, 21, { '20幾天': () => play('chime'), '21從晚上到早晨': () => { turnSky('night', 1.6); bg(cloud.morph(1, 1.6)); }, '21早晨': () => { turnSky('morning', 1.6); bg(cloud.morph(0, 1.6)); play('light'); }, '21晝夜': () => play('fire') });
  await tell(22, 22, { '22兩天': () => bg(tally('停留', 0, 2, '天', 0.8)), '22一月': () => bg(tally('停留', 1, 30, '天', 1)), '22一年': () => bg(tally('停留', 30, 365, '天', 1.2)), '22住營': () => play('low'), '22但雲彩': () => { age(); play('breath'); } }); await walkOn(32, '雲彩收上去，他們就起行'); await tell(23, 23, { '23安營': () => { turnSky('dusk', 3); }, '23起行': () => { bg(cloud.morph(1, 4)); turnSky('night', 4); play('fire'); }, '23憑耶和華': () => { play('harp'); march.crowd.forEach(person => person.face('pray')); } }, { last: 3 }); await dark(2);
}
export const SCENES = [keepPassover, waitForTheWord, whenTheCloudLifts];
