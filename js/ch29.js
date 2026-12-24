// 民數記第二十九章：三幕。吹角的日子 → 守節七日 → 第八日
import { Actor, age, Beast, bg, carry, people, play, tally } from './kit.js';
import { faceEveryone, israelites, weep } from './troupe.js';
import { altar, arrive, camp, cast, cut, dark, deliver, heavenly, later, LIFT, sparkle, turnSky, vision } from './camp.js';
import { tell } from './tell.js';
import { atTheAltar } from './ch28.js';

const jumpAll = herd => herd.forEach((animal, index) => later(index * 0.08, () => animal.jump()));
// ═════════ 一　吹角的日子 ═════════
async function dayOfTrumpets() {
  camp('morning', { sanctuary: 11, mood: 'light' }); const horns = [6, 8.4, 13.6, 16].map((x, index) => { const priest = cast(index % 2 ? '以他瑪' : '祭司', x, { face: 'down', z: -1.6 }); carry('silvertrumpet', priest, 0.62, 1.02, { scale: 0.52, sink: 0 }); return priest; }), crowd = israelites(8, 4.6, { spacing: 1.6, z: 0.3, spread: 0.3 }); crowd.forEach(person => person.face('up')); await arrive(1, { x: -1, to: 3, text: '七月初一，走到會幕前', focus: 10.6, up: LIFT });
  await tell(1, 6, { '1吹角': () => { horns.forEach((priest, index) => later(index * 0.3, () => { priest.face('up'); sparkle(priest, '#ffffff', 20, 1.9); play(index % 2 ? 'flute' : 'rise'); })); }, '1聖會': () => play('harp'), '2公牛犢': () => vision([['beast:ox', -2.6, 0.9], ['beast:ram', 0, 1], ['beast:sheep', 2.4, 0.9]], 10.6).show(), '3素祭': () => play('chime'), '5贖罪': () => play('light'), '6馨香': () => play('breath') }, { hold: 0.35 }); await dark();
  camp('night', { sanctuary: 11, mood: 'grief' }); const people = israelites(9, 5.4, { spacing: 1.25, z: -0.6 }); people.forEach(person => person.face('bow')); const priest = cast('大祭司', 11, { z: -2.4, face: 'up' }); heavenly(11, { rest: 0.4 }); await cut({ x: 4, focus: 10.6, up: LIFT, turn: 'glum' }); await tell(7, 11, { '7初十日': () => bg(tally('七月', 1, 10, '日', 1.4)), '7刻苦己心': () => { age(); play('low'); people.slice(0, 4).forEach(person => weep(person)); }, '8公牛犢': () => play('chime'), '9素祭': () => play('chime'), '11贖罪祭': () => { priest.face('pray'); play('light'); }, '11奠祭': () => { people.forEach(person => person.face('pray')); play('harp'); } }, { hold: 0.35, last: 2 }); await dark();
}
// ═════════ 二　守節七日 ═════════ 住棚：一天比一天少一隻公牛
const BULLS = [13, 12, 11, 10, 9, 8, 7], DAY_SKY = ['morning', 'day', 'noon', 'dusk', 'morning', 'day', 'dusk'];
function festivalDay(day) { const place = camp(DAY_SKY[day - 1], { sanctuary: 21, mood: day % 2 ? 'rest' : 'light' }); [[1.4, 1], [17.6, 0.94]].forEach(([x, scale]) => new Actor('booth', x, -3, { scale })); const block = altar(9.4, -3.4, { burning: 0.5 }), herd = Array.from({ length: BULLS[day - 1] }, (_, index) => new Beast('ox', 4.4 + (index % 7) * 1.55, 0.7 - Math.floor(index / 7) * 1.05, { s: 0.62 })), family = people([['man', 1, -0.7, 'ochre'], ['girl', 2.4, -0.5, 'sun', 0.7], ['woman', 17.4, -0.8, 'teal']], { sp: 2 }); family.forEach(person => person.face('down')); return { place, block, herd, family }; }
async function sevenDaysOfFeast() {
  camp('morning', { sanctuary: 21, mood: 'light' }); const home = new Actor('booth', 10, -2.6, { scale: 1.2, birth: 0.001 }); home.mesh.visible = false; const family = people([['man', 7, -0.9, 'ochre'], ['woman', 13, -0.9, 'rose'], ['boy', 14.2, -0.6, 'sky', 0.68]], { sp: 2 }); family[0].face('side'); family[1].face('side', true); family[2].face('side', true); await arrive(2, { x: -1, to: 2.6, text: '七月十五日，走到搭棚的人家', focus: 8.6, up: [3, 2.6] });
  await deliver('bough', 4.4, 9.4, '抱起樹枝', '搭在棚頂上', { scale: 1.1, onPut: () => { home.mesh.visible = true; bg(home.birth(1.2)); play('creak'); sparkle(home, '#b8e08a', 30, 2); }, focus: 9.6 }); await tell(12, 12, { '12守節七日': () => { bg(tally('守節', 0, 7, '日', 2)); family.forEach(person => person.face('down')); play('harp'); } }, { last: 1.6 }); age(); await dark();
  for (let day = 1; day <= 7; day++) { const { block, herd } = festivalDay(day), first = day === 1 ? 13 : 14 + (day - 1) * 3, last = day === 1 ? 16 : first + 2; await cut({ x: 2.6, focus: 9.2, up: LIFT }); await tell(first, last, { [`${first}公牛`]: () => { bg(tally('公牛', day === 1 ? 0 : BULLS[day - 2], BULLS[day - 1], '隻', 0.9)); jumpAll(herd); play('step'); }, [`${first}沒有殘疾`]: () => bg(block.burn(1)), [`${first + 1}`]: () => play('chime'), [`${last}贖罪祭`]: () => play('light') }, { hold: 0.2, last: 0.8 }); age(); await dark(0.7); }
}
// ═════════ 三　第八日 ═════════
async function eighthDay() {
  const { block, priest, herd } = atTheAltar('dusk', ['ox', 'ram', 'sheep', 'sheep', 'sheep', 'sheep', 'sheep', 'sheep', 'sheep'], { mood: 'light' }), crowd = israelites(6, 14, { spacing: 1.05, z: -0.4 }); faceEveryone(crowd, 'side', true); await arrive(3, { x: -1, to: 2.4, text: '第八日，再走到壇前', focus: 9, up: LIFT }); await tell(35, 38, { '35第八日': () => { bg(tally('第', 7, 8, '日', 0.8)); play('chime'); }, '35嚴肅會': () => { crowd.forEach(person => person.face('pray')); play('harp'); }, '36公牛一隻': () => { age(); jumpAll(herd); bg(block.burn(1)); }, '36馨香': () => play('breath'), '37素祭': () => play('chime'), '38贖罪祭': () => priest.face('up') }, { hold: 0.35 });
  await tell(39, 40, { '39節期': () => { vision([['silvertrumpet', -2.6, 0.9], ['bread', 0, 1.3], ['sheaf', 2.4, 1.1]], 9).show(); play('chime'); }, '40摩西': () => { const moses = cast('摩西', 12.4, { flip: true, named: true }); moses.face('down'); crowd.forEach(person => person.face('side', true)); turnSky('night', 5); play('harp'); } }, { last: 2.8 }); await dark(1.8);
}
export const SCENES = [dayOfTrumpets, sevenDaysOfFeast, eighthDay];
