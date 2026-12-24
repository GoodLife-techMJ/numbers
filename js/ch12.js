// 民數記第十二章：三幕。毀謗 → 面對面說話 → 等她七天
import { Actor, age, bg, lampV, play, tally, tween } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { arrive, bow, camp, cast, cut, dark, goTo, heavenly, later, LIFT, rig, sparkle, turnSky, vision, wait } from './camp.js';
import { tell } from './tell.js';

// ═════════ 一　毀謗 ═════════
async function slander() {
  camp('day', { sanctuary: 24, mood: 'land' }); const miriam = cast('米利暗', 8.4), aaron = cast('亞倫', 9.9, { flip: true }), moses = cast('摩西', 15), wife = cast('古實女子', 16.6, { garb: 'sun', flip: true }); wife.kind = 'zipporah'; wife.look('side', true); await arrive(1, { x: 0, to: 5, text: '走近說話的那兩個人', focus: 10.6, up: [3, 2.6] });
  await tell(1, 2, { '1古實女子': () => { wife.named(); moses.named(); bg(rig.target.pan(12.4, 1.6)); }, '1米利暗': () => { miriam.named(); aaron.named(); bg(rig.target.pan(10, 1.6)); }, '1毀謗': () => { play('low'); play('say2'); miriam.face('side', false); aaron.face('side', true); }, '2難道': () => play('say2'), '2耶和華聽見': () => { play('light'); turnSky('grey', 3); miriam.face('up'); aaron.face('up'); } }); await tell(3, 3, { '3謙和': () => { bg(rig.target.pan(13.6, 2)); moses.face('down'); sparkle(moses, '#fff0b8', 16, 1.7); play('harp'); } }, { last: 2.2 }); await dark();
}
// ═════════ 二　面對面說話 ═════════
async function faceToFace() {
  const place = camp('dusk', { sanctuary: 12, cloud: 0, mood: 'light' }), [aaron, miriam, moses] = [cast('亞倫', 7, { z: -0.7 }), cast('米利暗', 8.4, { z: -1.2 }), cast('摩西', 5.4)]; await arrive(2, { x: -2, to: 2.4, text: '跟他們三個人到會幕', focus: 10, up: LIFT });
  await tell(4, 5, { '4出來': () => play('light'), '4三個人就': () => { play('step'); bg(walkTo(aaron, 9)); bg(walkTo(miriam, 10.6)); bg(walkTo(moses, 7)); }, '5雲柱': () => { bg(place.column.to(1, 2)); play('breath'); play('rise'); }, '5會幕門口': () => place.door('open'), '5召亞倫': () => { bg(walkTo(aaron, 10.4, -2.2)); bg(walkTo(miriam, 12.4, -2.2)); } }); const light = heavenly(12, { rest: 0.9 }), dream = vision([['moon', -2, 0.9], ['human:elder:lie', 1.4, 1]], 10, { colour: '#c8d8ff' });
  await tell(6, 9, { '6異象': () => { dream.one(0); aaron.face('up'); miriam.face('up'); }, '6夢中': () => dream.one(1), '7摩西': () => { dream.hide(); moses.named(); sparkle(moses, '#fff0b8', 20, 1.7); play('chime'); }, '7盡忠': () => play('harp'), '8面對面': () => { bg(light.to(1.7, 1.4)); moses.face('up'); play('rise'); }, '8為何不懼怕': () => { bow([aaron, miriam]); play('low'); }, '9發怒': () => { play('thunder'); turnSky('wrath', 2); bg(light.to(0, 1.6)); } }, { last: 2 }); await dark();
}
// ═════════ 三　等她七天 ═════════
async function sevenDays() {
  const place = camp('dusk', { sanctuary: 13, mood: 'grief' }), aaron = cast('亞倫', 9.6), miriam = cast('米利暗', 11.2, { face: 'down' }), moses = cast('摩西', 7.4); await arrive(3, { x: 0.6, to: 4.4, text: '走到他們身邊', focus: 10, up: LIFT });
  await tell(10, 13, { '10挪開': () => { play('breath'); const start = place.column.p.y; bg(tween(3, t => place.column.p.y = start + t * 7)); bg(place.column.to(0, 3)); }, '10米利暗': () => { bg(miriam.wear('linen', '#f4f8ff')); miriam.face('glum'); play('low'); }, '10有雪': () => sparkle(miriam, '#ffffff', 24, 1.2), '10亞倫一看': () => aaron.face('side'), '11對摩西': () => { aaron.face('side', true); play('low'); }, '11求你': () => aaron.face('bow'), '13哀求': () => { moses.named(); moses.face('pray'); play('light'); }, '13醫治': () => { play('harp'); sparkle(moses, '#fff0b8', 16, 1.7); } }); heavenly(12, { rest: 0.4 });
  await tell(14, 14, { '14七天': () => { bg(tally('營外', 0, 7, '天', 2)); play('chime'); }, '14關鎖': () => { bg(walkTo(miriam, 26)); play('step'); }, '14領她進來': () => play('harp') }, { last: 1.4 }); age(); await dark();
  // 營外：一天一天過去，全營在等她
  camp('night', { sanctuary: 4, mood: 'rest', w: 120, heat: 0 }); const tent = new Actor('tent:2', 24.4, -2.8, { scale: 0.7 }), lamp = lampV(22.4, -1.6), waiting = cast('米利暗', 23, { face: 'sit', garb: 'linen' }), crowd = israelites(8, 5, { spacing: 1.1 }); faceEveryone(crowd, 'side'); await cut({ x: 5, focus: 10, up: LIFT, bounds: [-6, 40] });
  await tell(15, 15, { '15營外七天': () => { (async () => { for (let day = 1; day <= 7; day++) { bg(tally('第', day, day, '天', 0.1)); turnSky(day % 2 ? 'morning' : 'dusk', 0.7); await wait(0.8); } turnSky('morning', 1); })().catch(() => {}); }, '15沒有行路': () => { crowd.forEach(person => person.face('down')); play('low'); } }, { last: 3 }); age();
  await goTo(21, '到營外去接她', { focus: 22.4, up: [3, 2.6] }); waiting.face('up'); bg(waiting.wear('rose')); waiting.named(); play('harp'); sparkle(waiting, '#ffe2a0', 30, 1.4); await wait(1.4); waiting.follow(1.4); await goTo(13.4, '把她領進來', { focus: 11, up: LIFT, flip: true }); waiting.stay(); crowd.forEach(person => { person.face('side'); sparkle(person, '#ffe2a0', 4); }); play('rise');
  await tell(16, 16, { '16起行': () => { crowd.forEach((person, index) => later(index * 0.1, () => bg(walkTo(person, person.p.x + 9)))); play('step'); }, '16巴蘭': () => { turnSky('dusk', 3); play('chime'); } }, { last: 2.4 }); await dark(1.8);
}
export const SCENES = [slander, faceToFace, sevenDays];
