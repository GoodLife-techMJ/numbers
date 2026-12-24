// 民數記第三十章：三幕。在父家 → 出了嫁 → 都要為定
import { Actor, age, bg, figure, glow, lampV, play, setMood, tally, tentroom } from './kit.js';
import { arrive, camp, cast, chieftain, CLOSE, cut, dark, LIFT, sparkle, vision } from './camp.js';
import { tell } from './tell.js';

// 帳棚裡面：燈下的一家人。許的願是一盞燈，不應承就熄了
function insideTheTent(warmth = {}) { const place = tentroom({ ...warmth }, { x1: 24 }); return place; }
const vow = person => { const light = figure('lamp', person.p.x, person.p.y + 2.7, person.p.z + 0.1, { k: 0.62, color: '#ffe2a0' }); return { light: () => { bg(light.form(0.8)); play('light'); sparkle(person, '#ffe2a0', 16, 2); }, hold: () => { bg(light.to(1.4, 0.8)); play('chime'); sparkle(person, '#ffd070', 24, 2.2); }, out: () => { bg(light.fade(1)); play('breath'); } }; };
// ═════════ 一　在父家 ═════════
async function inHerFathersHouse() {
  camp('dusk', { sanctuary: 11, mood: 'rest' }); const moses = cast('摩西', 8.6, { face: 'down' }), heads = [0, 2, 5, 8].map((tribe, index) => chieftain(tribe, 10.8 + index * 1.5, { face: 'side', flip: true })); await arrive(1, { x: 0, to: 4.6, text: '走到摩西和首領身邊', focus: 10.6, up: LIFT }); await tell(1, 2, { '1摩西': () => { moses.named(); moses.face('side'); }, '2許願': () => { play('light'); vision([['lamp', 0, 1.4]], 10.6).show(); }, '2食言': () => play('low'), '2口中所出': () => { heads.forEach(head => head.face('up')); play('chime'); } }, { last: 1.6 }); await dark();
  insideTheTent(); setMood('night'); const father = cast('父親', 6.6, { garb: 'ochre' }), daughter = cast('女兒', 10.6, { garb: 'sun', flip: true, scale: 0.9 }); daughter.kind = 'girl'; daughter.look('side', true); father.kind = 'elder'; father.look('side'); await cut({ x: 3.4, focus: 8.4, shot: CLOSE, up: [2.6, 2.2] }); const promise = vow(daughter);
  await tell(3, 5, { '3女子年幼': () => { daughter.named(); play('chime'); }, '3許願': () => { daughter.face('up'); promise.light(); }, '4父親': () => father.named(), '4默默不言': () => { father.face('down'); play('breath'); }, '4為定': () => { promise.hold(); play('harp'); }, '5不應承': () => { father.face('side'); play('low'); }, '5不得為定': () => promise.out(), '5赦免': () => { play('light'); sparkle(daughter, '#ffffff', 26, 1.6); daughter.face('side', true); } }, { last: 2 }); await dark();
}
// ═════════ 二　出了嫁 ═════════
async function whenSheMarries() {
  insideTheTent({ hemi: '#d8c0a8' }); setMood('rest'); const husband = cast('丈夫', 6.4, { garb: 'moss' }), wife = cast('妻子', 10.4, { garb: 'rose', flip: true }); wife.kind = 'wife'; wife.look('side', true); await arrive(2, { x: 0.4, to: 3.4, text: '走進另一個帳棚', focus: 8.4, shot: CLOSE, up: [2.6, 2.2] }); const promise = vow(wife);
  await tell(6, 8, { '6出了嫁': () => { wife.named(); husband.named(); }, '6冒失話': () => { wife.face('up'); promise.light(); }, '7默默不言': () => { husband.face('down'); play('breath'); }, '7為定': () => { promise.hold(); play('harp'); }, '8不應承': () => { husband.face('side'); play('low'); }, '8廢了': () => promise.out(), '8赦免': () => { play('light'); sparkle(wife, '#ffffff', 26, 1.6); wife.face('side', true); } }, { last: 2 }); await dark();
}
// ═════════ 三　都要為定 ═════════
async function itShallStand() {
  camp('night', { sanctuary: 22, mood: 'night' }); new Actor('tent:3', 7, -3, { scale: 0.9 }); const widow = cast('寡婦', 7.4, { garb: 'ash', face: 'down' }); widow.kind = 'crone'; widow.look('down'); lampV(9.4, -1.8); glow(9.4, 3, 0, () => 1, { k: 22, dist: 14 }); await arrive(3, { x: -1, to: 3.2, text: '走到一個寡婦的帳棚前', focus: 7.6, up: [3, 2.6] }); const own = vow(widow); await tell(9, 9, { '9寡婦': () => { widow.named(); play('chime'); }, '9約束自己': () => { widow.face('up'); own.light(); }, '9為定': () => { own.hold(); play('harp'); } }, { last: 1.8 }); await dark();
  insideTheTent(); setMood('rest'); const husband = cast('丈夫', 6.4, { garb: 'clay' }), wife = cast('妻子', 10.4, { garb: 'teal', flip: true }), promise = vow(wife); wife.kind = 'woman'; wife.look('side', true); await cut({ x: 3.4, focus: 8.4, shot: CLOSE, up: [2.6, 2.2] });
  await tell(10, 15, { '10許了願': () => { wife.face('up'); promise.light(); }, '11默默': () => { husband.face('down'); play('breath'); }, '11為定': () => promise.hold(), '12全廢了': () => { husband.face('side'); promise.out(); }, '12赦免': () => { play('light'); sparkle(wife, '#ffffff', 20, 1.6); }, '13堅定': () => play('chime'), '13廢去': () => play('low'), '14天天': () => { bg(tally('默默不言', 1, 7, '天', 1.4)); }, '14就使': () => { age(); promise.light(); }, '15擔當': () => { husband.face('glum'); play('low'); } }, { hold: 0.35 }); await tell(16, 16, { '16丈夫待妻子': () => { husband.face('side'); wife.face('side', true); play('harp'); }, '16律例': () => play('chime') }, { last: 2.6 }); await dark(1.8);
}
export const SCENES = [inHerFathersHouse, whenSheMarries, itShallStand];
