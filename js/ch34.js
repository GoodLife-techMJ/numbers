// 民數記第三十四章：三幕。南西北東 → 九個半支派 → 分地的人
import { age, bg, fade, play, tally } from './kit.js';
import { openMap } from './routemap.js';
import { arrive, banner, camp, cast, dark, heavenly, later, LIFT, P2, rig, sparkle, TRIBES, turnSky, VAST, vision } from './camp.js';
import { tell } from './tell.js';

// 邊界：照經文的次序畫（位置是大概的）
const SOUTH = [[35.5, 31.02], [35.1, 30.88], [34.9, 30.8], [34.42, 30.6], [34.25, 30.75], [33.85, 31.1]];
const WEST = [[33.85, 31.1], [34.22, 31.36], [34.5, 31.7], [34.72, 32.1], [34.9, 32.6], [35.06, 33], [35.2, 33.45]];
const NORTH = [[35.2, 33.45], [35.6, 33.6], [36, 33.55], [36.4, 33.4]];
const EAST = [[36.4, 33.4], [36.1, 33.2], [35.85, 32.95], [35.76, 32.7], [35.62, 32.5], [35.6, 32.1], [35.56, 31.8], [35.5, 31.02]];
// ═════════ 一　南西北東 ═════════
async function fourBorders() {
  camp('day', { sanctuary: 12, mood: 'light' }); const moses = cast('摩西', 8.6, { named: true }); heavenly(11); await arrive(1, { x: 0, to: 5, text: '走到摩西身邊', focus: 10.4, up: LIFT }); await tell(1, 2, { '1耶和華': () => moses.face('up'), '2四境': () => { vision([['scroll:long', 0, 0.9]], 10.4).show(); play('harp'); } }, { last: 1.4 }); await dark();
  const map = openMap([35.1, 31.05], { half: P2() ? 6.6 : 10 }), name = (text, spot, height) => map.name(text, spot, height), names = { zin: name('尋的曠野', [34.95, 30.72]), salt: name('鹽海', [35.5, 31.45]), kadesh: name('加低斯‧巴尼亞', [34.42, 30.6]), brook: name('埃及小河', [33.9, 31]), sea: name('大海', [34.3, 32.1], 1), hor: name('何珥山', [35.5, 33.55]), hamath: name('哈馬口', [36, 33.5]), enan: name('哈薩‧以難', [36.35, 33.35]), lake: name('基尼烈湖', [35.62, 32.8]), jordan: name('約旦河', [35.58, 32.2]) }; await fade(0, 1.2);
  await tell(3, 5, { '3南角': () => { map.line(SOUTH, 9, '#ff9c60'); names.zin.flash(); play('rise'); bg(map.look([34.9, 30.85], 3)); }, '3鹽海': () => names.salt.flash(3), '4亞克拉濱': () => play('chime'), '4加低斯': () => { names.kadesh.flash(3); bg(map.look([34.4, 30.8], 3)); }, '5埃及小河': () => { names.brook.flash(3); play('splash'); } }); await tell(6, 6, { '6大海': () => { map.line(WEST, 5, '#70c8ff'); names.sea.flash(3); bg(map.look([34.7, 32.1], 4)); play('bigsplash'); } }, { last: 2 });
  await tell(7, 9, { '7北界': () => { map.line(NORTH, 7, '#d0b0ff'); names.hor.flash(3); bg(map.look([35.7, 33.1], 3)); play('rise'); }, '8哈馬口': () => { names.hamath.flash(3); play('chime'); }, '9以難': () => { names.enan.flash(3); play('star'); } }); await tell(10, 12, { '10東界': () => { map.line(EAST, 11, '#a8f090'); play('rise'); bg(map.look([35.9, 32.9], 3)); }, '11基尼烈湖': () => { names.lake.flash(3); play('splash'); }, '12約旦河': () => { names.jordan.flash(3); bg(map.look([35.5, 32], 3)); }, '12鹽海': () => names.salt.flash(3), '12你們的地': () => { bg(map.look([35.2, 32], 3, 14)); play('harp'); play('light'); [[35.2, 31.78], [35.1, 31.53], [35.2, 32.2], [35.3, 32.7], [34.9, 32.1], [35.5, 33.1]].forEach((spot, index) => later(index * 0.25, () => map.mark(spot, '#ffe08a', 2))); } }, { last: 3.4 }); await dark();
}
// ═════════ 二　九個半支派 ═════════
async function nineAndAHalf() {
  camp('dusk', { sanctuary: 11, mood: 'land' }); const west = [1, 2, 3, 4, 5, 7, 8, 9, 10].map((tribe, index) => banner(tribe, 1.8 + index * 1.35, -3.3, 0.84)), half = banner(6, 14.2, -3.3, 0.84), east = [0, 11].map((tribe, index) => banner(tribe, 17 + index * 1.6, -3.3, 0.84)), moses = cast('摩西', 8.6, { face: 'down' }); await arrive(2, { x: 0, to: 4.6, text: '走到各支派的旗下', focus: 9.4, up: LIFT, shot: VAST });
  await tell(13, 15, { '13九個半': () => { west.forEach((pole, index) => later(index * 0.14, () => sparkle(pole, '#ffe2a0', 10, 3))); later(1.4, () => sparkle(half, '#ffe2a0', 10, 3)); bg(tally('支派', 0, 9, '個半', 1.6)); play('harp'); moses.named(); }, '14流便': () => { age(); bg(rig.target.pan(13.4, 1.8)); sparkle(east[0], '#ffd070', 16, 3); play('chime'); }, '14迦得': () => sparkle(east[1], '#ffd070', 16, 3), '14瑪拿西': () => sparkle(half, '#ffd070', 16, 3), '15日出': () => { turnSky('morning', 4); play('rise'); } }, { last: 2 }); await dark();
}
// ═════════ 三　分地的人 ═════════
const DIVIDERS = [[19, '迦勒', 2], [20, '示母利', 1], [21, '以利達', 7], [22, '布基', 8], [23, '漢聶', 6], [24, '基母利', 5], [25, '以利撒番', 4], [26, '帕鐵', 3], [27, '亞希忽', 9], [28, '比大黑', 10]];
async function menWhoDivide() {
  camp('morning', { sanctuary: 4, mood: 'light', w: 130 }); const priest = cast('以利亞撒', 3.4, { face: 'down', garb: 'ephod' }), joshua = cast('約書亞', 5.4, { face: 'down' }), men = DIVIDERS.map(([, name, tribe], index) => { const { kind, garb } = TRIBES[tribe], x = 9.4 + index * 2, person = cast(name, x, { garb: name === '迦勒' ? 'clay' : garb, face: 'down', z: -1.1 - (index % 2) * 0.5 }); if (name !== '迦勒') { person.kind = kind; person.look('down'); } person.pole = banner(tribe, x + 0.8, -2.8, 0.7); return person; }); heavenly(4, { rest: 0.35 }); await arrive(3, { x: -3, to: 0.4, text: '走到以利亞撒和約書亞身邊', focus: 5.4, up: LIFT });
  await tell(16, 18, { '17以利亞撒': () => { priest.named(3); sparkle(priest); }, '17約書亞': () => { joshua.named(3); sparkle(joshua, '#ffd070', 20); }, '18首領': () => play('chime') }); const cues = {}; DIVIDERS.forEach(([verse, name], index) => { cues[`${verse}${name}`] = () => { men[index].named(3); sparkle(men[index], '#ffe2a0', 14); sparkle(men[index].pole, '#ffe2a0', 10, 2.6); play('star'); bg(rig.target.pan(Math.min(24, 10 + index * 1.7), 1.4)); }; }); await tell(19, 28, cues, { hold: 0.4 }); await tell(29, 29, { '29分給': () => { bg(rig.target.pan(16, 3)); play('harp'); men.forEach(person => person.face('up')); } }, { last: 2.8 }); await dark(1.8);
}
export const SCENES = [fourBorders, nineAndAHalf, menWhoDivide];
