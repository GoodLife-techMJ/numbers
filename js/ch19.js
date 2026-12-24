// 民數記第十九章：三幕。純紅的母牛 → 七天 → 活水
import { Actor, age, bg, carry, fade, fire, G, groundAt, lampV, onUpdate, people, play, splash, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { arrive, camp, cast, dark, deliver, goTo, heavenly, later, LIFT, rig, sparkle, turnSky, vision, wilderness } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　純紅的母牛 ═════════
async function redHeifer() {
  camp('day', { sanctuary: 6, mood: 'rest', w: 130 }); const moses = cast('摩西', 5), aaron = cast('亞倫', 7), heifer = new Actor('heifer', 13, -0.8), eleazar = cast('以利亞撒', 11); heavenly(6); let leading = false; onUpdate(() => { if (leading) { heifer.p.x = eleazar.p.x - 1.9; heifer.p.y = groundAt(heifer.p.x, -0.8) + Math.abs(Math.sin(G.time * 6)) * 0.03; } }); await arrive(1, { x: -2, to: 2.2, text: '走到會幕前面', focus: 8.6, bounds: [-6, 60], up: LIFT });
  await tell(1, 2, { '1摩西': () => { moses.face('up'); aaron.face('up'); }, '2純紅': () => { bg(rig.target.pan(11, 1.6)); sparkle(heifer, '#ffb090', 24, 1.4); play('chime'); }, '2沒有殘疾': () => play('light') }); eleazar.p.x = 15; leading = true; eleazar.sp = 2; bg(walkTo(eleazar, 29)); await goTo(24, '跟著以利亞撒走到營外', { focus: 28, up: [3, 2.6] });
  leading = false; const pyre = fire(31.6, -1.6, groundAt(31.6, -1.6), 1.9, 0); await tell(3, 5, { '3以利亞撒': () => { eleazar.named(); play('step'); }, '3營外': () => { bg(fade(0.86, 1.2)); play('low'); later(1.8, () => { heifer.remove(); pyre.k = 1; pyre.smoke = true; play('fire'); bg(fade(0, 1.6)); }); }, '4七次': () => { eleazar.face('side', true); bg(tally('彈血', 0, 7, '次', 2)); }, '5焚燒': () => { age(); play('fire'); } });
  const throwIn = vision([['bough', -2, 0.9], ['hyssop', 0, 1], ['cloth:scarlet', 2, 1]], 28); await tell(6, 6, { '6香柏木': () => throwIn.one(0), '6牛膝草': () => throwIn.one(1), '6朱紅色線': () => { throwIn.one(2); later(1, () => { throwIn.hide(); play('fire'); sparkle(pyre.a, '#ffc060', 40, 2); }); } }, { last: 1.6 });
  bg(tween(3, t => pyre.k = 1 - t * 0.9)); turnSky('dusk', 5); await tell(7, 8, { '7洗衣服': () => play('splash'), '7進營': () => bg(walkTo(eleazar, 20, -1.1, true)), '8用水洗身': () => play('splash') }); const clean = cast('潔淨的人', 25, { garb: 'linen' }); await deliver('ash', 30.4, 34, '收起母牛的灰', '存在營外潔淨的地方', { scale: 1.1, lift: 1.8, onPut: () => { const jar = new Actor('jar', 34, 0.6, { scale: 0.9 }); sparkle(jar, '#d8d8e8', 24, 0.8); }, focus: 31 });
  await tell(9, 10, { '9潔淨的人': () => { clean.named(); bg(walkTo(clean, 32)); }, '9除污穢的水': () => play('chime'), '9除罪': () => play('light'), '10外人': () => play('chime'), '10永遠的定例': () => play('harp') }, { last: 2 }); await dark();
}
// ═════════ 二　七天 ═════════
async function sevenDaysUnclean() {
  camp('night', { sanctuary: 25, mood: 'grief' }); const home = new Actor('tent:1', 10, -3, { scale: 1.1 }), lamp = lampV(7.4, -1.6), family = people([['woman', 6.6, -0.8, 'dim'], ['man', 12.6, -0.8, 'ash'], ['boy', 13.8, -0.5, 'dim', 0.68]], { sp: 1.6 }); family.forEach(person => person.face('glum')); await arrive(2, { x: -1, to: 3.4, text: '走到一個帳棚前', focus: 9.4, up: [3, 2.6] });
  await tell(11, 13, { '11死屍': () => { play('low'); bg(lamp.to(0, 1.6)); }, '11七天': () => bg(tally('不潔淨', 0, 7, '天', 1.6)), '12第三天': () => bg(tally('第', 1, 3, '天', 0.8)), '12第七天就潔淨': () => { bg(tally('第', 3, 7, '天', 1)); play('chime'); }, '13玷污': () => { age(); play('low'); }, '13剪除': () => play('low') });
  const things = vision([['jar', -2.6, 1], ['pot', -0.8, 1], ['spear', 1, 1], ['headstone', 2.8, 1]], 9.4, { colour: '#c8d0e8' }); await tell(14, 16, { '14帳棚裡': () => play('low'), '15器皿': () => { things.one(0); things.one(1); }, '16被刀殺': () => things.one(2), '16墳墓': () => { things.one(3); play('low'); } }, { last: 2 }); await dark();
}
// ═════════ 三　活水 ═════════
async function livingWater() {
  wilderness('morning', { mood: 'light', water: true, n: 300, h: (x, z) => { const bank = z + 4.6 + Math.sin(x * 0.3) * 0.5; return bank < 0 && bank > -4 ? -1.2 : 0.75; }, plants: [[-9, -9.4, 'olive'], [3, -9.6, 'bush:2'], [25, -9.4, 'olive']] }); new Actor('tent:2', 16.4, -2.4, { scale: 0.9 }); const clean = cast('潔淨的人', 7, { garb: 'linen' }), sick = people([['woman', 13, -0.6, 'dim'], ['man', 14.4, -0.4, 'ash'], ['boy', 18.6, -0.5, 'dim', 0.68]], { sp: 1.8 }); sick.forEach(person => person.face('glum')); await arrive(3, { x: -1, to: 2.4, text: '走到溪水邊', focus: 8.6, up: [3, 2.6] });
  await tell(17, 17, { '17除罪灰': () => { vision([['ash', -1.2, 1.4], ['jar', 1.2, 1.1]], 8.6).show(); play('chime'); } }); await deliver('jar', 5, 11.4, '打一罐活水', '送到帳棚那裡', { scale: 0.9, onPut: () => { play('splash'); splash(11.4, 0.7, 18, 1); }, focus: 13 }); bg(walkTo(clean, 11.6)); clean.sprig = carry('hyssop', clean, 0.44, 0.7, { scale: 0.72, sink: 0 }); const sprinkle = target => { splash(target.p.x, target.p.z + 0.2, 12, 0.7); sparkle(target, '#bfe8ff', 18, 1.4); play('splash'); };
  await tell(18, 19, { '18牛膝草': () => { clean.named(); play('chime'); }, '18灑在帳棚': () => sprinkle({ p: { x: 16.4, y: 1.6, z: -2 } }), '18眾人身上': () => sick.forEach((person, index) => later(index * 0.3, () => sprinkle(person))), '19第三天': () => bg(tally('第', 0, 3, '天', 0.8)), '19第七天，': () => bg(tally('第', 3, 7, '天', 0.8)), '19洗衣服': () => { age(); sick.forEach((person, index) => later(index * 0.2, () => bg(person.wear('linen', '#d8f0ff')))); }, '19晚上就潔淨': () => { turnSky('dusk', 4); sick.forEach(person => person.face('up')); play('harp'); } });
  await tell(20, 22, { '20剪除': () => play('low'), '21永遠': () => play('chime'), '21洗衣服': () => play('splash'), '22晚上': () => { turnSky('night', 4); play('breath'); } }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [redHeifer, sevenDaysUnclean, livingWater];
