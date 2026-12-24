// 民數記第二十四章：三幕。何等華美 → 拍起手來 → 雅各的星
import { age, bg, G, Glows, onUpdate, petals, play, R, rain, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { arrive, cast, dark, heavenly, later, overlook, P2, sparkle, turnSky, VAST, vision } from './camp.js';
import { tell } from './tell.js';

const signs = (list, centre) => vision(list, centre, { height: P2() ? 13 : 11 });
const HIGH = { shot: VAST, up: [2.6, 2.2] };
// ═════════ 一　何等華美 ═════════
async function howBeautifulYourTents() {
  const place = overlook('morning', { x: 9.6, altars: 7 }), balak = cast('巴勒', 6.4, { z: -1.4 }), balaam = cast('巴蘭', 8.8, { z: -1.8 }); await arrive(1, { x: 0, to: 4, text: '走到巴蘭身邊', focus: 9.4, turn: 'up', ...HIGH }); const light = heavenly(9.4, { rest: 0.3 });
  await tell(1, 4, { '1不像前兩次': () => { play('breath'); balaam.named(); }, '1面向曠野': () => balaam.face('up'), '2支派': () => { sparkle({ x: 9.6, y: 3, z: -8 }, '#fff0b8', 40); play('chime'); }, '2神的靈': () => { bg(light.to(1.5, 1.4)); play('light'); play('rise'); sparkle(balaam, '#fff0b8', 40, 1.8); }, '3詩歌': () => play('flute'), '4異象': () => { balaam.face('bow'); play('harp'); } }); balaam.face('up'); const garden = signs([['tree:palm:1', -3.4, 0.42], ['veg:oak:1', -0.9, 0.36], ['cypress:1', 1.4, 0.44], ['spring:wet', 3.4, 0.62]], 9.4);
  await tell(5, 6, { '5華美': () => { play('harp'); petals(40, 9.4, 18, ['#ffe9b0', '#ffd0c0', '#fff6dc']); }, '5華麗': () => play('light'), '6山谷': () => garden.one(3), '6園子': () => garden.one(0), '6沉香樹': () => garden.one(1), '6香柏木': () => garden.one(2) }, { last: 1.8 }); garden.hide(); const beasts = signs([['beast:ox', -3, 1], ['arrow', -0.8, 1.3], ['beast:lion', 1.2, 1.1], ['beast:lioness', 3.6, 1.1]], 9.4);
  await tell(7, 9, { '7水要': () => { play('splash'); vision([['jar', 0, 1.2]], 9.4, { height: P2() ? 15.4 : 13 }).show(); }, '7王': () => play('rise'), '8野牛': () => beasts.one(0), '8用箭': () => { beasts.one(1); play('clang'); }, '9公獅': () => { beasts.one(2); play('rumble'); }, '9母獅': () => beasts.one(3), '9願他蒙福': () => { play('harp'); sparkle({ x: 9.6, y: 3, z: -8 }, '#fff0b8', 60); }, '9受咒詛': () => play('low') }, { last: 2.4 }); await dark();
}
// ═════════ 二　拍起手來 ═════════
async function balakStruckHisHands() {
  overlook('dusk', { x: 13, altars: 7, burning: 0.5 }); const balak = cast('巴勒', 7.6, { z: -1.2 }), balaam = cast('巴蘭', 10, { z: -1.2, flip: true }); await arrive(2, { x: -1, to: 3.6, text: '走近他們兩個人', focus: 9, up: [2.6, 2.2] }); const clap = () => { play('crack'); balak.p.x += 0.12; later(0.15, () => balak.p.x -= 0.12); };
  await tell(10, 14, { '10生氣': () => { balak.named(); play('low'); turnSky('wrath', 3); }, '10拍起手': () => { clap(); later(0.5, clap); later(1, clap); }, '10三次': () => bg(tally('祝福', 0, 3, '次', 1)), '11快回本地': () => { age(); play('thud'); }, '11不得尊榮': () => play('low'), '12巴蘭': () => { balaam.named(); play('chime'); }, '13金銀': () => { signs([['silvercup', -1, 1.5], ['ornament:chain', 1.2, 1.5]], 9).show(); play('clang'); }, '13耶和華說甚麼': () => { balaam.face('up'); play('light'); turnSky('dusk', 3); }, '14日後': () => { bg(walkTo(balaam, 11, -1.8)); play('step'); } }, { last: 1.8 }); await dark();
}
// ═════════ 三　雅各的星 ═════════
async function starOfJacob() {
  const place = overlook('night', { x: 9.6, heat: 1, mood: 'night' }), balaam = cast('巴蘭', 9, { z: -1.8, face: 'up' }), balak = cast('巴勒', 6.4, { z: -1.2 }); await arrive(3, { x: 0, to: 4.4, text: '夜裡，再走到巴蘭身邊', focus: 9.4, turn: 'up', ...HIGH }); const star = new Glows(8), height = P2() ? 19 : 13.8; let shine = 0; onUpdate(() => { star.u.k.value = shine * (0.9 + 0.1 * Math.sin(G.time * 2.4)); }); star.add(9.4, height, -9, '#fff4c8', G.time, 7); star.add(9.4, height, -8.9, '#ffffff', G.time, 2.6);
  await tell(15, 16, { '15詩歌': () => play('flute'), '16異象': () => { balaam.face('bow'); play('breath'); } }); balaam.face('up'); const rod = signs([['scepter', 0, 1.1]], 9.4);
  await tell(17, 19, { '17不在現時': () => play('low'), '17不在近日': () => play('breath'), '17有星': () => { bg(tween(3, t => shine = t)); play('light'); play('rise'); rain(12, () => ({ x: 9.4 + (R() - 0.5) * 3, y: height - R() * 2, z: -8.6, vy: -0.6, life: 3, size: 0.06, color: '#fff4c8', bright: 1.5 })); }, '17有杖': () => { rod.one(0); play('harp'); }, '17毀壞': () => play('low'), '18以東': () => play('chime'), '18勇敢': () => play('rise'), '19大權': () => { sparkle({ x: 9.4, y: height - 1, z: -8 }, '#fff4c8', 40); play('light'); } }, { last: 1.8 }); rod.hide(); const nations = signs([['spear', -3.2, 1.2], ['cave', -0.6, 0.3], ['boat:sail', 2.8, 0.6]], 9.4);
  await tell(20, 24, { '20亞瑪力，': () => { nations.one(0); play('low'); }, '21基尼人': () => nations.one(1), '21巖穴': () => play('chime'), '22衰微': () => play('low'), '23哀哉': () => { play('low'); play('breath'); }, '24乘船': () => { nations.one(2); play('splash'); }, '24沉淪': () => { nations.hide(1.8); play('low'); } }); await tell(25, 25, { '25巴蘭起來': () => { bg(walkTo(balaam, 26, -1.2)); play('step'); }, '25巴勒也': () => { bg(walkTo(balak, -8, -1.2, true)); play('harp'); } }, { last: 4 }); await dark(2);
}
export const SCENES = [howBeautifulYourTents, balakStruckHisHands, starOfJacob];
