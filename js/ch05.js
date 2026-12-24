// 民數記第五章：四幕。營外 → 如數賠還 → 苦水 → 站在耶和華面前。後兩幕只畫祭司和器皿
import { Actor, bg, fire, groundAt, people, play, tween } from './kit.js';
import { faceEveryone, walkTo } from './troupe.js';
import { altar, arrive, camp, cast, dark, deliver, goTo, heavenly, later, LIFT, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　營外 ═════════
async function outsideTheCamp() {
  camp('dusk', { sanctuary: 9, mood: 'grief', w: 130 }); const moses = cast('摩西', 6.6, { named: true }), leaving = people([['elder', 11.6, -0.9, 'ash'], ['woman', 12.8, -1.4, 'wool'], ['man', 14, -0.9, 'dim'], ['crone', 15.2, -1.5, 'ash']], { sp: 1.6 }); faceEveryone(leaving, 'side'); heavenly(9);
  await arrive(1, { x: 0, to: 4.4, text: '走到摩西身邊', focus: 10, bounds: [-6, 50], up: LIFT }); await tell(1, 3, { '1耶和華': () => moses.face('up'), '2出營外': () => { moses.face('side'); play('step'); leaving.forEach((person, index) => bg(walkTo(person, 30 + index * 1.4))); }, '3我所住': () => { play('light'); sparkle({ x: 9, y: 3, z: -5 }, '#ffe2a0', 30); } });
  await goTo(24, '陪他們走到營外', { focus: 31, up: [3, 2.6] }); const hearth = fire(33.6, -0.4, groundAt(33.6, -0.4), 0.8, 0); bg(tween(2, t => hearth.k = t)); play('fire'); faceEveryone(leaving, 'side'); await tell(4, 4, { '4營外': () => turnSky('night', 4), '4怎樣行': () => play('harp') }, { last: 2 }); await dark();
}
// ═════════ 二　如數賠還 ═════════
async function payItBack() {
  camp('morning', { sanctuary: 19, mood: 'rest' }); const debtor = cast('虧負人的', 8.2, { garb: 'clay', face: 'glum' }), wronged = cast('受虧負的', 13.4, { garb: 'moss', flip: true }), moses = cast('摩西', 5.4); heavenly(10); await arrive(2, { x: -1, to: 3, text: '走到那兩個人那裡', focus: 10, up: LIFT });
  await tell(5, 7, { '5耶和華': () => moses.face('up'), '6犯了': () => play('low'), '7承認': () => { debtor.face('side'); sparkle(debtor); play('chime'); }, '7如數賠還': () => play('step') }); const sacks = [12.2, 13, 13.8, 14.6].map(x => { const sack = new Actor('sack:1', x, 0.1, { scale: 0.7, birth: 0.001 }); return sack; }), arriveSack = index => { bg(sacks[index].birth(0.6)); play('thud'); };
  await deliver('sack:1', 8, 12.4, '拿起虧負人的那一份', '還給他', { scale: 0.7, onPut: () => [0, 1, 2].forEach(index => later(index * 0.18, () => arriveSack(index))) }); await deliver('sack:1', 8, 14.4, '再加上五分之一', '也歸給他', { scale: 0.42, onPut: () => { arriveSack(3); wronged.face('down'); sparkle(wronged); }, focus: 11 });
  const priest = cast('祭司', 17, { flip: true }); await tell(8, 10, { '8祭司': () => { priest.named(); sparkle(priest); }, '8公羊': () => vision([['beast:ram', 0, 0.9]], 11).show(), '9舉祭': () => { priest.face('up'); play('rise'); }, '10歸給祭司': () => play('chime') }, { last: 1.8 }); await dark();
}
// ═════════ 三　苦水 ═════════
async function bitterWater() {
  camp('grey', { sanctuary: 12, mood: 'grief' }); const block = altar(5.6, -3.4, { burning: 0.7 }), priest = cast('祭司', 9.4, { named: true }), basin = new Actor('laver', 13.6, -2, { sink: 0 }), light = heavenly(12, { rest: 0.4 }); await arrive(3, { x: 0, to: 6.4, text: '走到會幕門前', focus: 11, up: LIFT }); const things = vision([['basket', -2.4, 1.1], ['pot', 0, 0.8], ['scroll:x', 2.6, 1.3]], 11, { colour: '#d8dcec' });
  await tell(11, 16, { '12丈夫': () => play('low'), '14疑恨': () => play('low'), '15大麥麵': () => things.one(0), '16耶和華面前': () => { play('chime'); priest.face('up'); } }); await tell(17, 22, { '17聖水': () => { bg(walkTo(priest, 12.4, -1.5)); things.one(1); play('splash'); }, '17塵土': () => play('step'), '18素祭': () => priest.face('down'), '19起誓': () => play('chime'), '21發咒': () => play('low'), '22阿們': () => { priest.face('up'); play('breath'); } }, { last: 1.8 }); await dark();
}
// ═════════ 四　站在耶和華面前 ═════════
async function beforeTheLord() {
  const place = camp('dusk', { sanctuary: 12, mood: 'rest' }), block = altar(5.4, -3.4, { burning: 0.5 }), priest = cast('祭司', 8.6), scroll = new Actor('scroll:long', 13.4, -2.2, { sink: 0, scale: 0.6 }), light = heavenly(12, { rest: 0.4 }); await arrive(4, { x: 0, to: 6, text: '再走近一點', focus: 11, up: LIFT });
  await tell(23, 26, { '23寫': () => { bg(walkTo(priest, 12.2, -1.6)); sparkle(scroll); }, '23抹在': () => { play('splash'); bg(tween(2, t => scroll.u.uBirth.value = Math.max(0.001, 1 - t))); }, '25搖一搖': () => { bg(walkTo(priest, 8, -1.8)); play('breath'); }, '26燒在壇上': () => bg(block.burn(1)) });
  await tell(27, 31, { '27苦了': () => play('low'), '28清潔的': () => { play('rise'); turnSky('night', 5); bg(place.column.morph(1, 5)); sparkle({ x: 12, y: 3, z: -4 }, '#ffffff', 34); }, '28懷孕': () => play('harp'), '30祭司': () => priest.face('up') }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [outsideTheCamp, payItBack, bitterWater, beforeTheLord];
