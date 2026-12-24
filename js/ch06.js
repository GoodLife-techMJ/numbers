// 民數記第六章：四幕。離俗歸耶和華 → 重新開始 → 滿了日子 → 祝福
import { Actor, age, bg, fly, onUpdate, petals, play, sunTo, tally, word } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { altar, arrive, bow, camp, cast, dark, deliver, heavenly, lambs, later, LIFT, P2, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　離俗歸耶和華 ═════════
async function setApart() {
  camp('morning', { sanctuary: 20, mood: 'light' }); const moses = cast('摩西', 6.2), man = cast('拿細耳人', 10.4, { garb: 'wool', face: 'down' }), woman = cast('拿細耳人', 12, { garb: 'linen', face: 'down' }); woman.a.setArt('human:woman:down:linen'); woman.kind = 'woman'; heavenly(10); await arrive(1, { x: 0, to: 3.6, text: '走到摩西身邊', focus: 9.8, up: LIFT }); const vine = vision([['cluster', -1.8, 0.9], ['pot', 1.8, 0.9]], 9.8);
  await tell(1, 4, { '1耶和華': () => moses.face('up'), '2男女': () => { man.named(3); sparkle(man); sparkle(woman); play('chime'); }, '3清酒': () => vine.one(1), '3葡萄': () => vine.one(0), '4都不可吃': () => { vine.hide(1.6); play('low'); } });
  await tell(5, 8, { '5剃頭刀': () => play('clang'), '5長長了': () => { bg(tally('離俗的日子', 1, 100, '日', 3.4)); turnSky('dusk', 1.6); later(1.8, () => turnSky('morning', 1.6)); play('harp'); }, '5聖潔': () => { age(); sparkle(man, '#fff6d0', 24, 1.6); }, '6死屍': () => play('low'), '7憑據': () => { sparkle(man, '#ffe2a0', 20, 1.9); sparkle(woman, '#ffe2a0', 20, 1.9); play('light'); }, '8為聖': () => { man.face('pray'); woman.face('pray'); play('rise'); } }, { last: 2 }); await dark();
}
// ═════════ 二　重新開始 ═════════
async function startAgain() {
  camp('grey', { sanctuary: 13, mood: 'grief' }); const man = cast('拿細耳人', 8, { garb: 'wool', face: 'glum' }), priest = cast('祭司', 12.6, { flip: true }), block = altar(17, -3.4, { burning: 0.6 }); heavenly(13, { rest: 0.4 }); await arrive(2, { x: 0, to: 4.6, text: '走到那人身邊', focus: 10.6, up: LIFT });
  await tell(9, 9, { '9死了': () => { play('low'); turnSky('dusk', 3); }, '9第七日': () => bg(tally('第', 1, 7, '日', 2.4)), '9剃頭': () => { age(); play('clang'); } }); const doves = [0, 1].map(index => { const dove = new Actor('sky:dove', 7 + index * 1.2, 0.4, { y: 1.8, anim: true, fps: 8, scale: 0.8, shadow: false }); onUpdate(dt => dove.frame(dt)); return dove; });
  await tell(10, 11, { '10斑鳩': () => { doves.forEach((dove, index) => bg(fly(dove, () => [12 + index * 1.4, 2.6, -0.6], 2.6, 1.4))); play('bird'); bg(walkTo(man, 10.6)); }, '10祭司': () => priest.named(), '11贖罪': () => { man.face('bow'); play('chime'); } }); await tell(12, 12, { '12另選': () => { turnSky('morning', 4); man.face('up'); play('rise'); }, '12公羊羔': () => lambs(1, 9.2, { kind: 'sheep' }), '12徒然': () => play('low') }, { last: 1.8 }); await dark();
}
// ═════════ 三　滿了日子 ═════════
async function daysFulfilled() {
  camp('day', { sanctuary: 12, mood: 'land' }); const man = cast('拿細耳人', 7.6, { garb: 'wool' }), priest = cast('祭司', 11, { flip: true, named: true }), block = altar(16.4, -3.2, { burning: 0.3 }), flock = lambs(3, 12.6, { z: -0.4, gap: 1.2 }); heavenly(12, { rest: 0.4 }); await arrive(3, { x: 0, to: 4.6, text: '陪他走到會幕門口', focus: 11, up: LIFT });
  await tell(13, 14, { '13會幕門口': () => { bg(walkTo(man, 9.4)); play('step'); }, '14公羊羔': () => { flock[0].jump(); play('sheep'); }, '14公綿羊': () => flock[2].jump() }); await deliver('basket', 8.6, 13.4, '提起一筐無酵餅', '交給祭司', { scale: 1, onPut: () => sparkle(priest), focus: 12 });
  await tell(15, 18, { '16獻那人': () => bg(block.burn(1)), '17平安祭': () => play('chime'), '18剃離俗的頭': () => { play('clang'); man.wear('linen'); }, '18火上': () => { bg(block.burn(1.15)); play('fire'); sparkle({ x: 16.4, y: 2, z: -3 }, '#ffc060', 30); } });
  await tell(19, 21, { '19薄餅': () => { vision([['bread', -0.9, 1.2], ['bread', 0.9, 1.2]], 11).show(); play('pop'); }, '20搖一搖': () => { priest.face('up'); play('breath'); }, '20喝酒': () => { man.face('side'); play('harp'); }, '21許願': () => play('chime') }, { last: 1.8 }); await dark();
}
// ═════════ 四　祝福 ═════════
async function theBlessing() {
  const place = camp('dusk', { sanctuary: 11, mood: 'light' }), aaron = cast('亞倫', 11, { z: -2.2, face: 'down' }), sons = [cast('以利亞撒', 9.4, { z: -2.4, face: 'down' }), cast('以他瑪', 12.6, { z: -2.4, face: 'down' })], people = [israelites(5, 4.4, { spacing: 1, z: -0.4 }), israelites(5, 13.8, { spacing: 1, z: -0.4, offset: 5 })].flat(), light = heavenly(11, { rest: 0.4 }); faceEveryone(people, 'up');
  await arrive(4, { x: 1, to: 6.4, text: '站到百姓中間', focus: 11, up: LIFT, turn: 'up' }); await tell(22, 23, { '22耶和華': () => aaron.face('up'), '23亞倫': () => { aaron.named(); aaron.face('down'); }, '23祝福': () => { bow(people); play('chime'); } });
  const words = word('平安', 11, P2() ? 9.4 : 7.8, -3.4, { size: P2() ? 0.2 : 0.17, color: '#ffe2a0' }), shine = () => { sparkle({ x: 11, y: 2.4, z: -1.8 }, '#fff0b8', 40); people.forEach((person, index) => later(index * 0.09, () => sparkle(person, '#ffe2a0', 5))); };
  await tell(24, 24, { '24賜福': () => { play('light'); shine(); }, '24保護': () => play('harp') }, { last: 2 }); await tell(25, 25, { '25臉光照': () => { turnSky('morning', 3.4); bg(sunTo(0.1, 0.12, 4, 1)); bg(light.to(1.9, 2)); play('rise'); }, '25賜恩': () => { people.forEach(person => person.face('up')); play('chime'); } }, { last: 2 }); await tell(26, 26, { '26仰臉': () => { play('light'); shine(); turnSky('night', 2.6); bg(sunTo(0.1, -0.1, 2, 0)); bg(place.column.to(0.12, 2)); }, '26平安': () => { words.form(1.6); play('harp'); petals(30, 11, 14, ['#ffe9b0', '#fff6dc']); } }, { last: 3 });
  await tell(27, 27, { '27奉我的名': () => play('chime'), '27賜福給他們': () => { play('rise'); shine(); turnSky('dusk', 4); bg(place.column.to(1, 4)); } }, { last: 3 }); await dark(2);
}
export const SCENES = [setApart, startAgain, daysFulfilled, theBlessing];
