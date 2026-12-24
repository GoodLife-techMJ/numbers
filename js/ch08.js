// 民數記第八章：四幕。向前發光 → 潔淨利未人 → 歸我 → 二十五歲到五十歲
import { Actor, age, Beast, bg, play, splash, tally, tween } from './kit.js';
import { faceEveryone, israelites, shiftEveryone, walkEveryone, walkTo } from './troupe.js';
import { altar, arrive, camp, cast, cut, dark, deliver, heavenly, holyPlace, later, LIFT, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　向前發光 ═════════
async function shineForward() {
  const holy = holyPlace({ lamps: false }), aaron = cast('亞倫', 9.2, { face: 'side', flip: true }), moses = cast('摩西', 12.4, { flip: true }); await arrive(1, { x: 2, to: 5.6, text: '走進會幕', focus: 9.6, up: [2.6, 2.2], turn: 'up' }); await tell(1, 2, { '1耶和華': () => { moses.face('up'); play('light'); }, '2亞倫': () => { moses.face('side', true); aaron.named(); }, '2七盞燈': () => sparkle({ x: 7, y: 3.2, z: -2.8 }, '#ffe2a0', 14, 1) });
  await deliver('jar', 12.6, 7.4, '拿起點燈的油', '添在燈臺裡', { scale: 0.7, onPut: () => { bg(holy.light(2.4)); sparkle({ x: 7, y: 2.6, z: -2.6 }, '#ffd070', 40, 1.4); play('rise'); }, focus: 9.6, turn: 'up' });
  await tell(3, 4, { '3亞倫': () => { aaron.face('up'); play('harp'); }, '3向前': () => bg(tween(2, t => holy.lit.k = 1 + t * 0.35)), '4金子錘': () => { play('clang'); later(0.5, () => play('clang')); }, '4樣式': () => { play('light'); moses.face('up'); } }, { last: 2.4 }); await dark();
}
// ═════════ 二　潔淨利未人 ═════════
async function cleanseTheLevites() {
  camp('morning', { sanctuary: 17, mood: 'light' }); const moses = cast('摩西', 6), men = israelites(5, 9, { spacing: 1.1, adultsOnly: true, offset: 5 }), basin = new Actor('laver', 7.6, -2, { sink: 0 }); faceEveryone(men, 'side', true); heavenly(9); await arrive(2, { x: -1, to: 2.8, text: '走到利未人那裡', focus: 9.4, up: LIFT });
  await tell(5, 7, { '5耶和華': () => moses.face('up'), '6利未人': () => { moses.face('side'); play('chime'); }, '7除罪水': () => men.forEach((person, index) => later(index * 0.2, () => { splash(person.p.x, 0.2, 10, 0.7); sparkle(person, '#bfe8ff', 14, 1.7); play('splash'); })), '7洗衣服': () => men.forEach((person, index) => later(index * 0.25, () => bg(person.wear('linen', '#d8f0ff')))) }, { last: 1.6 }); await dark();
  camp('day', { sanctuary: 13, mood: 'land' }); const block = altar(18.6, -3.2, { burning: 0.4 }), clean = israelites(5, 9, { spacing: 1.2, adultsOnly: true, offset: 5 }), people = israelites(6, 1.6, { spacing: 0.9 }), aaron = cast('亞倫', 16, { flip: true }), bulls = [new Beast('ox', 14, 0.2, { s: 0.86, flip: true }), new Beast('ox', 16.4, 0.5, { s: 0.86, flip: true })]; clean.forEach(person => { person.garb = 'linen'; person.face('side'); }); faceEveryone(people, 'side'); heavenly(13, { rest: 0.4 }); await cut({ x: 5.6, focus: 11, up: LIFT });
  await tell(8, 14, { '8公牛犢': () => { bulls[0].jump(); play('step'); }, '9全會眾': () => bg(walkEveryone(people, 2.4, { spacing: 0.95 })), '10按手': () => { clean.forEach(person => person.face('bow')); people.forEach(person => person.face('side')); play('chime'); }, '11搖祭': () => { aaron.named(); aaron.face('up'); play('breath'); }, '12牛的頭': () => bg(shiftEveryone(clean, 0.8)), '12贖罪': () => bg(block.burn(1)), '13站在': () => clean.forEach(person => person.face('side')), '14歸我': () => { clean.forEach((person, index) => later(index * 0.15, () => sparkle(person))); play('rise'); } }, { last: 1.8 }); await dark();
}
// ═════════ 三　歸我 ═════════
async function theyAreMine() {
  const place = camp('night', { sanctuary: 13, mood: 'night' }), clean = israelites(5, 6.4, { spacing: 1.15, adultsOnly: true, offset: 5 }), aaron = cast('亞倫', 14.2, { flip: true }), son = cast('以利亞撒', 15.8, { flip: true }), light = heavenly(13); clean.forEach(person => { person.garb = 'linen'; person.face('up'); }); await arrive(3, { x: 0, to: 4.4, text: '站到利未人旁邊', focus: 10.4, up: LIFT, turn: 'up' }); const memory = vision([['doorway:marked', -1.4, 0.34], ['human:boy:down:sky', 1.6, 0.9]], 10.4, { colour: '#ffd0a0' });
  await tell(15, 19, { '16揀選': () => { play('light'); clean.forEach(person => sparkle(person)); }, '17埃及地': () => { memory.show(); play('low'); }, '17為聖': () => { memory.hide(1.4); play('chime'); }, '18代替': () => play('chime'), '19亞倫': () => { aaron.named(); clean.forEach(person => person.face('side')); }, '19災殃': () => play('low') }); turnSky('morning', 4); bg(place.column.morph(0, 4));
  await tell(20, 22, { '20如此行': () => play('step'), '21潔淨自己': () => { clean.forEach(person => sparkle(person, '#d8f0ff', 10)); play('splash'); }, '22進去': () => { place.door('open'); clean.forEach((person, index) => later(index * 0.5, () => bg(walkTo(person, 13, -4.4).then(() => person.a.mesh.visible = false)))); play('harp'); } }, { last: 3 }); await dark();
}
// ═════════ 四　二十五歲到五十歲 ═════════
async function yearsOfService() {
  camp('dusk', { sanctuary: 12, mood: 'rest' }); const moses = cast('摩西', 5.8), young = cast('二十五歲', 9.4, { garb: 'linen', face: 'down' }), old = cast('五十歲', 14.6, { garb: 'linen', face: 'down' }), light = heavenly(12, { rest: 0.4 }); young.kind = 'youth'; young.look('down'); old.kind = 'elder'; old.look('down'); await arrive(4, { x: -1, to: 3, text: '走到摩西身邊', focus: 10.4, up: LIFT });
  await tell(23, 25, { '23耶和華': () => moses.face('up'), '24二十五歲': () => { bg(tally('開始任職', 20, 25, '歲', 1.4)); young.named(); sparkle(young); play('chime'); }, '25五十歲': () => { bg(tally('停工退任', 25, 50, '歲', 2)); old.named(); sparkle(old); play('chime'); } }); const load = new Actor('curtainroll', 13, -0.6, { scale: 0.6, sink: 0 }); age();
  await tell(26, 26, { '26一同伺候': () => { bg(walkTo(old, 12.2, old.p.z, true)); bg(walkTo(young, 10.8)); play('step'); }, '26不再辦事': () => { young.face('side'); old.face('side', true); sparkle(young); sparkle(old); play('harp'); turnSky('night', 4); } }, { last: 2.6 }); await dark(1.8);
}
export const SCENES = [shineForward, cleanseTheLevites, theyAreMine, yearsOfService];
