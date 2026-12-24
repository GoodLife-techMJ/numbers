// 曠野的營：天色、帳棚、會幕、雲柱、支派的旗，還有這一卷書的人物。每一章都從這裡拿
import { Actor, Beast, DAY, DUSK2, G, Glows, MORN, NIGHT2, P, P2, R, above, bg, carry, enter, fade, field, figure, fire, glint, glow, goal, groundAt, lampA, later, look, me, onUpdate, people, plant, play, presence, release, rig, setMood, talk, title, toMarker, tween, tweenEnv, wait } from './kit.js';
import { begin, brink, makeTerrain, sunOn, DARK } from './kit.js';
import { portraitScale, showName, skyHeight } from './troupe.js';
import { giveStaff, pillar } from './signs.js';
import { listenTo } from './tell.js';

// ── 鏡頭的寬度：[直式, 橫式, 至少要看到多高] ──
export const CLOSE = [4.9, 8, 6.8], WIDE = [6, 9.8, 8.2], VAST = [7.2, 12, 10];
export const LIFT = [3.6, 3.1]; // 天上有東西的時候，鏡頭往上抬
const GOLDEN = '#ffe2a0';

// ── 天色 ──
export const SKY = {
  day: [{ ...DAY, top: '#5c98d0', mid: '#e4d0a4', bot: '#fce4b4', fog: '#e4cc9c' }, [-0.2, 0.28]],
  morning: [{ ...MORN }, [0.24, 0.08]],
  noon: [{ ...DAY, top: '#4c90d4', mid: '#ecd8a8', bot: '#fff0c4', fog: '#ecd8ac', keyI: 2.7 }, [0.05, 0.42]],
  dusk: [{ ...DUSK2, hemiI: 1.34, keyI: 1.45, ground: '#6c5450' }, null],
  night: [{ ...NIGHT2, stars: 1.4, hemiI: 0.98, keyI: 0.9 }, null],
  grey: [{ ...DAY, top: '#6c7484', mid: '#a8a098', bot: '#d0c0a4', fog: '#b0a694', key: '#e0dccc', hemiI: 1.05, keyI: 1.3, sat: 0.82, rays: 0 }, null],
  wrath: [{ ...DUSK2, top: '#2c1c34', mid: '#7c3c3c', bot: '#d87848', fog: '#744044', hemi: '#d8a090', key: '#ff9060', hemiI: 0.95, keyI: 1.2, stars: 0 }, null],
  green: [{ ...DAY, top: '#4c98dc', mid: '#c8e0d4', bot: '#fcf0c0', fog: '#dce4c0' }, [-0.2, 0.28]],
};
export const turnSky = (name, seconds = 3) => bg(tweenEnv({ ...SKY[name][0], stars: SKY[name][0].stars ?? 0 }, seconds));

// 空曠的地：plants 是 [x, z, 種類, 大小]
export function wilderness(sky = 'day', { mood = null, plants = [[-10, -5.4, 'olive'], [31, -5.6, 'olive'], [-15, 5.8, 'rock:1', 0.6], [36, 5.8, 'rock:1', 0.5]], hill = 0.9, n = 110, w = 110, env = {}, ...options } = {}) {
  const [environment, sun] = SKY[sky]; const terrain = field({ ...environment, ...env }, { x0: -34, w, hill, n, fl: 0, cr: 0, sun, ...options }); if (mood) setMood(mood); plant(plants); return terrain;
}

// 一排一排的帳棚。clear 是要讓出來的地方 [中心, 半寬]；夜裡帳棚前有火光
export function tentRows({ from = -20, to = 46, rows = [-9.4, -13, -17.4, -22.6], clear = null, night = false, scale = 0.6 } = {}) {
  const glows = night ? new Glows(160) : null; const tents = [];
  rows.forEach((z, row) => { for (let x = from + (row % 2) * 2.1, index = 0; x < to; x += 4.3, index++) { if (clear && Math.abs(x - clear[0]) < clear[1] - row * 0.7) continue; const spot = x + Math.sin(index * 2.7 + row) * 0.6, tent = new Actor('tent:' + (1 + (index * 2 + row) % 3), spot, z + Math.sin(index * 1.9) * 0.5, { scale: scale * (1 - row * 0.05), shadow: row < 2 }); tents.push(tent); glows?.add(spot + 1.3, groundAt(spot, z) + 0.5, z + 1, '#ff9c48', G.time + R(), 1.5); } });
  tents.glows = glows; return tents;
}

// 整個營：會幕在 sanctuary 的位置，前面有帷子，上面是雲柱（heat 1 就是火柱）
export function camp(sky = 'day', { sanctuary = 11, door = 'shut', cloud = 1, heat = SKY[sky] === SKY.night ? 1 : 0, tents = true, courts = true, mood = null, plants, ...options } = {}) {
  const night = sky === 'night' || sky === 'dusk'; wilderness(sky, { mood, plants: plants ?? [[-15, 5.8, 'rock:1', 0.6], [36, 5.8, 'rock:1', 0.5]], ...options });
  if (tents) tentRows({ night, clear: [sanctuary, 6.4], to: -34 + (options.w ?? 110) - 16 });
  const tabernacle = new Actor('tabernacle:' + door, sanctuary, -6.2, { sink: 0 });
  if (courts) for (const side of [-1, 1]) for (let i = 0; i < 3; i++) new Actor('court:x', sanctuary + side * (6.7 + i * 4.9), -4.7, { sink: 0 });
  const column = pillar(sanctuary, -8.4, { width: 5.2, height: 15, heat, y: 3.4 }); if (cloud) bg(column.to(cloud, 0.1));
  if (night) glow(sanctuary, 5, -3.6, () => column.k * column.heat, { k: 46, dist: 26, c: '#ffa850', l: lampA });
  return { x: sanctuary, tabernacle, column, door(state) { tabernacle.setArt('tabernacle:' + state); play('breath'); } };
}

// ── 會幕裡面 ── x 是幔子的位置：燈臺在左、桌子在右、金壇在幔子前；behind 是拉開幔子，看得見約櫃
export function holyPlace({ x = 11, lamps = true, behind = false, env = {} } = {}) {
  begin({ ...DARK, top: '#0c0810', mid: '#181018', bot: '#241814', fog: '#241810', hemi: '#ffe0b0', ground: '#5c3c1c', key: '#ffdc9c', hemiI: 0.95, keyI: 0.8, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.62, dof: 0.2, ...env }, { pitch: 9, up: 2.3, half: 5.2 }, true); setMood('light');
  makeTerrain({ x0: -14, w: 52, z0: -8, d: 36, h: () => 0.75, green: 0, sandTo: 2 }); for (let i = -4; i <= 4; i++) { if (i) new Actor('goldwall', x + i * 5.98 - Math.sign(i) * 0.24, -4.2, { y: 0.7, sink: 0, shadow: false }); for (let level = 1; level < 4; level++) new Actor('roofcloth:' + level, x + i * 5.98, -4.24, { y: 0.7 + level * 6, sink: 0, shadow: false }); }
  const veil = new Actor('veil:' + (behind ? 'open' : 'shut'), x, -4.1, { y: 0.7, sink: 0, shadow: false }), ark = behind ? new Actor('covenant:x', x, -4, { sink: 0, scale: 0.92 }) : null, menorah = new Actor('menorah:' + (lamps ? 'lit' : 'x'), x - 4, -3, { sink: 0 }), table = new Actor('showbread:x', x + 4, -3, { sink: 0 }), incense = new Actor('goldaltar:x', x, -2.4, { sink: 0, scale: 0.8 }), lit = { k: lamps ? 1 : 0.35 };
  glow(x - 2.4, 5.4, 1.6, () => lit.k, { c: '#ffc878', dist: 30, k: 30 }); return { x, veil, ark, menorah, table, incense, lit, light(seconds = 1.6) { menorah.setArt('menorah:lit'); play('fire'); return tween(seconds, t => lit.k = Math.max(lit.k, t)); } };
}

// ── 耶和華說話的光：念到「耶和華曉諭」就亮一下 ──
export function heavenly(x, { z = -3, width = 0.44, lamp = 7, rest = 0.7 } = {}) {
  const light = presence(x, z, width, lamp); let ready = false; bg(light.to(rest, 1.4).then(() => ready = true));
  light.pulse = () => { play('light'); if (ready) bg(light.to(1.5, 0.9).then(() => light.to(rest + 0.25, 1.6))); }; listenTo(light); return light;
}
export const quietHeaven = () => listenTo(null);

// ── 人物 ──
const ROLES = {
  摩西: ['moses', 'dim'], 亞倫: ['aaron', 'ephod'], 以利亞撒: ['eleazar', 'priest'], 以他瑪: ['ithamar', 'priest'], 非尼哈: ['phinehas', 'priest'], 大祭司: ['eleazar', 'ephod'], 米利暗: ['miriam', 'rose'], 約書亞: ['joshua', 'sky'], 迦勒: ['caleb', 'clay'], 何巴: ['hobab', 'plum'], 伊利達: ['eldad', 'moss'], 米達: ['medad', 'plum'],
  可拉: ['korah', 'teal'], 大坍: ['dathan', 'clay'], 亞比蘭: ['abiram', 'ochre'], 巴蘭: ['balaam', 'plum'], 巴勒: ['balak', 'royal'], 西宏: ['sihon', 'clay'], 噩: ['og', 'ash'], 亞拉得王: ['arad', 'sky'], 以東王: ['edkingb', 'clay'], 祭司: ['ithamar', 'priest'],
  瑪拉: ['mahlah', 'rose'], 挪阿: ['noah5', 'teal'], 曷拉: ['hoglah', 'sun'], 密迦: ['milkah', 'lilac'], 得撒: ['tirzah', 'moss'],
};
export function cast(name, x, { z = -1.1, face = 'side', flip = false, garb, named = false, speed = 2.2, scale = 1, height = 2.35 } = {}) {
  const [kind, cloth] = ROLES[name] || ['man', 'ochre'], person = people([[kind, x, z, garb || cloth, scale]], { sp: speed })[0]; if (name === '摩西') giveStaff(person);
  person.face(face, flip); person.tag = talk(name, above(person.p, height * scale)); person.named = (seconds = 2.2) => { showName(person.tag, seconds); return person; }; if (named) later(0.4, () => person.named()); return person;
}
// 十二支派：名字、首領、第一次和第二次數點的人數。順序和旗子的圖一樣
export const TRIBES = [
  ['流便', '以利蓿', 'reubenm', 'clay', 46500, 43730], ['西緬', '示路蔑', 'simeon', 'moss', 59300, 22200], ['猶大', '拿順', 'judah', 'sky', 74600, 76500], ['以薩迦', '拿坦業', 'issa', 'lilac', 54400, 64300], ['西布倫', '以利押', 'zebu', 'wool', 57400, 60500], ['以法蓮', '以利沙瑪', 'ephraim', 'ash', 40500, 32500],
  ['瑪拿西', '迦瑪列', 'manasseh', 'ochre', 32200, 52700], ['便雅憫', '亞比但', 'benjamin', 'rose', 35400, 45600], ['但', '亞希以謝', 'dan', 'teal', 62700, 64400], ['亞設', '帕結', 'asher', 'sun', 41500, 53400], ['拿弗他利', '亞希拉', 'naph', 'plum', 53400, 45400], ['迦得', '以利雅薩', 'gad', 'wool', 45650, 40500],
].map(([name, chief, kind, garb, first, second], index) => ({ index, name, chief, kind, garb, first, second }));
export const CAMP_ORDER = [2, 3, 4, 0, 1, 11, 5, 6, 7, 8, 9, 10]; // 東、南、西、北四營
export function chieftain(index, x, { z = -1.2, face = 'down', flip = false, flag = true, speed = 2.2 } = {}) {
  const tribe = TRIBES[index], person = people([[tribe.kind, x, z, tribe.garb]], { sp: speed })[0]; person.face(face, flip); person.tribe = tribe; person.tag = talk(tribe.chief, above(person.p, 2.35)); person.named = (seconds = 2.2) => showName(person.tag, seconds);
  if (flag) person.flag = carry('standard:' + index, person, 0.5, 0, { scale: 0.78, sink: 0, sway: 0.03, }); return person;
}
export const banner = (index, x, z = -4, scale = 1) => new Actor('standard:' + index, x, z, { sink: 0, scale, sway: 0.05 });
export const everyone = (...groups) => groups.flat();
export const bow = group => group.forEach(person => person.face('bow'));

// ── 天上的圖：說到什麼就浮出什麼 ──（list 裡是 [圖名, 離中心多遠, 大小, 左右反過來]）
export function vision(list, centre, { height = skyHeight(7.3, 6.5), colour = GOLDEN, z = -3.1 } = {}) {
  const scale = portraitScale(), shapes = list.map(([art, offset, size = 1, flip = false]) => figure(art, centre + offset * scale, height, z, { k: size * (scale + 0.12), color: colour, flip }));
  shapes.show = (gap = 0.14) => shapes.forEach((shape, index) => later(index * gap, () => bg(shape.form(0.8)))); shapes.one = index => bg(shapes[index].form(0.8)); shapes.hide = (seconds = 1) => shapes.forEach(shape => bg(shape.fade(seconds))); return shapes;
}
export const sparkle = (target, colour = GOLDEN, count = 14, up = 1.4) => { const p = target.p || target; glint(p.x, p.y + up, p.z + 0.3, colour, count); };

// ── 幕的開頭和換景 ──
// 走進場景：旅人從 x 出發，走到 to 的光裡，鏡頭轉到 focus
export async function arrive(part, { x = 1, bounds = [-6, 30], to, text, focus, shot = WIDE, turn = 'side', flip = false, up, speed = 3.5 }) {
  const from = to < x ? x : Math.max(x, to - 6.4); // 光不要太遠
  enter(from, 1.9, ...bounds, speed); await title(part); if (text) await toMarker(to, 1.9, text, { color: GOLDEN }); look(focus, shot, { turn, flip, ...(up ? { up } : {}) });
}
// 同一幕裡換到下一個景：先畫好場景，再呼叫這個
export async function cut({ x = 3, focus, shot = WIDE, turn = 'side', flip = false, up, bounds = [-8, 34] }) { enter(x, 1.9, ...bounds, 3.4); look(focus, shot, { d: 0.1, turn, flip, ...(up ? { up } : {}) }); await fade(0, 1.2); }
export const dark = (seconds = 1.2) => fade(1, seconds);

// ── 玩家可以動手的事 ──
// 把控制權還給玩家，走到 x，再把鏡頭帶回來
export async function goTo(x, text, { focus = null, shot = WIDE, turn = 'side', flip = false, up, colour = GOLDEN } = {}) { release(); await toMarker(x, 1.9, text, { color: colour }); if (focus !== null) look(focus, shot, { turn, flip, ...(up ? { up } : {}) }); }
// 拿起一樣東西，送到另一個地方
export async function deliver(art, from, to, pickText, putText, { scale = 0.8, lift = 2, z = 0.7, onPut = null, focus = null, shot = WIDE, turn = 'side', flip = false } = {}) {
  const item = new Actor(art, from, z, { scale, sink: 0 }); release(); await toMarker(from, 1.9, pickText, { color: GOLDEN }); item.remove(); const load = carry(art, me, 0, lift, { scale: scale * 0.92, sink: 0 }); play('pop');
  await toMarker(to, 1.9, putText, { color: GOLDEN }); load.drop(); play('thud'); onPut?.(); if (focus !== null) look(focus, shot, { turn, flip });
}
// 撿起一地的東西：positions 是 [x, z]
export async function pickUp(art, positions, label, { scale = 0.7, onGet = null, focus = null, shot = WIDE, turn = 'side' } = {}) {
  const { gather } = await import('./kit.js'); const items = positions.map(([x, z]) => new Actor(art, x, z, { scale, sink: 0 })); release(); await gather(items, label, (item, index) => { sparkle(item, GOLDEN, 10, 0.4); item.remove(); onGet?.(index); }); if (focus !== null) look(focus, shot, { turn });
}
// 幾個人一起抬一樣東西：go(x) 一起走
export function carryTogether(art, x, { count = 4, z = -1.1, scale = 1, height = 0.95, spread = 1.7, garbs = ['sky', 'wool', 'teal', 'sky'], speed = 1.5, faceLeft = false } = {}) {
  const crew = people(Array.from({ length: count }, (_, index) => [['levi', 'man', 'youth', 'elder'][index % 4], x + (index < count / 2 ? -1 : 1) * spread * (count > 2 ? 0.62 + (index % 2) * 0.5 : 1), z + (index % 2 ? -0.5 : 0.35), garbs[index % garbs.length]]), { sp: speed }); crew.forEach(person => person.face('side', faceLeft));
  const item = new Actor(art, x, z, { scale, sink: 0 }), offsets = crew.map(person => person.p.x - x); onUpdate(() => { item.p.x = crew.reduce((sum, person, index) => sum + person.p.x - offsets[index], 0) / crew.length; item.p.y = groundAt(item.p.x, z) + height + (crew[0].to ? Math.abs(Math.sin(G.time * 5)) * 0.04 : 0); });
  return { crew, item, p: item.p, go: target => Promise.all(crew.map((person, index) => { person.rest = ['side', target < item.p.x]; return person.go(target + offsets[index], person.p.z); })) };
}
export const lambs = (count, x, { kind = 'sheep', z = -0.8, gap = 1.3, flip = false, s = 0.82 } = {}) => Array.from({ length: count }, (_, index) => { const animal = new Beast(kind, x + index * gap, z - (index % 2) * 0.6, { s, flip }); return animal; });
export const smoke = (x, y, z, rate = 10, colour = '#d8ccb8') => { const plume = { k: 1 }; onUpdate(dt => { if (R() < dt * rate * plume.k) P().emit({ x: x + (R() - 0.5) * 0.6, y, z, vx: 0.12, vy: 1.2 + R() * 0.6, life: 4.6, size: 0.08 + R() * 0.06, color: colour, bright: 0.8, solid: 0.6, sw: 0.6 }); }); return plume; };
// 銅壇和壇上的火
export function altar(x, z = -3.4, { state = 'x', burning = 1 } = {}) { const block = new Actor('bronzealtar:' + state, x, z, { sink: 0 }), flames = [-0.9, 0, 0.9].map(dx => fire(x + dx, z + 0.12, block.p.y + 2.5, 0.7, burning)), haze = smoke(x, block.p.y + 3.2, z, 9); haze.k = burning; return { block, flames, p: block.p, burn(value, seconds = 1.2) { const from = flames[0].k; play('fire'); return tween(seconds, t => { flames.forEach(flame => flame.k = from + (value - from) * t); haze.k = flames[0].k; }); } }; }
export { P2, wait, later, goal, rig };
// 一座城：城牆、城門、樓和房子。返回的 parts 可以一起暗掉
export function cityAt(x, { z = -5.4, wings = 1, houses = 5, scale = 0.92, seed = 3 } = {}) {
  const parts = [new Actor('citywall:gate', x, z, { scale, sink: 0 })]; for (let i = 1; i <= wings; i++) for (const side of [-1, 1]) parts.push(new Actor('citywall:x', x + side * i * 8.1 * scale, z, { scale, sink: 0 }));
  for (const side of [-1, 1]) parts.push(new Actor('tower:' + (side < 0 ? 1 : 2), x + side * (wings + 0.5) * 8.1 * scale, z + 0.1, { scale: scale * 0.9, sink: 0 }));
  for (let i = 0; i < houses; i++) parts.push(new Actor('house:' + (1 + (i * seed) % 8), x + (i - (houses - 1) / 2) * 3.5 * scale, z - 2 - (i % 2) * 1.6, { scale: scale * 0.86, y: 0.7 + (i % 2) * 1.1, shadow: false })); return parts;
}
// 一群人從兩邊聚過來 / 散開
export const gatherRound = (group, x, { spacing = 0.95 } = {}) => group.forEach((person, index) => { const side = index % 2 ? 1 : -1, target = x + side * (1.9 + Math.floor(index / 2) * spacing); person.rest = ['side', side > 0]; bg(person.go(target, person.p.z)); });
export const runAway = (group, fromX, distance = 14, speed = 4.4) => group.forEach(person => { const side = person.p.x < fromX ? -1 : 1; person.sp = speed; person.rest = ['side', side < 0]; bg(person.go(person.p.x + side * distance, person.p.z)); });
export const dimOut = (group, seconds = 1.2) => group.forEach(person => bg(tween(seconds, t => (person.a || person).u.uBirth.value = Math.max(0.001, 1 - t)).then(() => { (person.a || person).mesh.visible = false; })));
// 站在高處往下看整個營：懸崖邊，遠遠的谷裡是一片帳棚，會幕和雲柱在中間
export function overlook(sky = 'day', { x = 9, cloud = 1, heat = 0, mood = 'sky', altars = 0, burning = 1, density = 1, tabernacle = true } = {}) {
  const [environment, sun] = SKY[sky]; brink({ ...environment }, { wild: 1.2, gr: 0.3 }); if (sun) sunOn(...sun.slice(0, 2)); setMood(mood); const glows = new Glows(260);
  for (let z = -15, row = 0; z > -46; z -= 3.6, row++) for (let tx = -30 + (row % 2) * 1.8; tx < 50; tx += 3.6 / density) { if (Math.abs(tx - x) < 4.4 && z < -25 && z > -35) continue; new Actor('tent:' + (1 + Math.abs(Math.round(tx * 2 + row)) % 3), tx + Math.sin(tx * 7 + row) * 0.6, z + Math.sin(tx * 3) * 0.6, { scale: 0.42, shadow: false }); if (heat) glows.add(tx + 0.8, groundAt(tx, z) + 0.4, z + 0.6, '#ff9c48', G.time + R() * 2, 1.4); }
  const column = pillar(x, -33, { width: 4.4, height: 13, heat, y: 3 }); if (tabernacle) { new Actor('tabernacle:shut', x, -30, { sink: 0, scale: 0.8, shadow: false }); bg(column.to(cloud, 0.2)); }
  const stones = Array.from({ length: altars }, (_, index) => { const block = new Actor('altar:1', x - 6 + index * 2.05, -3.2 - (index % 2) * 0.4, { scale: 0.62, sink: 0 }), flame = fire(block.p.x, block.p.z + 0.1, block.p.y + 0.98, 0.6, burning); flame.smoke = burning > 0; return { block, flame, p: block.p }; });
  return { column, altars: stones, x, burn() { stones.forEach((stone, index) => later(index * 0.16, () => { stone.flame.smoke = true; bg(tween(0.8, t => stone.flame.k = t)); play('fire'); })); } };
}
