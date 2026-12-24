// 民數記第三十三章：四幕。從蘭塞起行 → 曠野的站口 → 到約旦河邊 → 住在其中
import { Actor, age, at3, bg, env, fade, G, people, play, ridge, S, setMood, splash, tally, title } from './kit.js';
import { faceEveryone, israelites, procession, weep } from './troupe.js';
import { openMap, travel } from './routemap.js';
import { arrive, camp, cast, cut, dark, heavenly, later, LIFT, SKY, sparkle, turnSky, vision, wilderness } from './camp.js';
import { tell } from './tell.js';

// 站口：[經文裡的名字, 經度, 緯度, 在第幾節]。很多地方今天已經不能確定，這裡只是大概
const FIRST = [['蘭塞', 31.85, 30.82, 5], ['疏割', 32.1, 30.55, 5], ['以倘', 32.3, 30.32, 6], ['密奪', 32.45, 30.02, 7], ['瑪拉', 32.98, 29.62, 8], ['以琳', 33.1, 29.32, 9], ['紅海邊', 33.2, 29.02, 10], ['汛的曠野', 33.45, 28.9, 11], ['脫加', 33.6, 28.8, 12], ['亞錄', 33.68, 28.72, 13], ['利非訂', 33.78, 28.68, 14], ['西奈的曠野', 33.97, 28.55, 15]];
const SECOND = [['西奈的曠野', 33.97, 28.55, 16], ['基博羅‧哈他瓦', 34.15, 28.75, 16], ['哈洗錄', 34.36, 28.92, 17], ['利提瑪', 34.36, 29.15, 18], ['臨門帕烈', 34.3, 29.36, 19], ['立拿', 34.22, 29.56, 20], ['勒撒', 34.1, 29.72, 21], ['基希拉他', 33.96, 29.88, 22], ['沙斐山', 33.86, 30.06, 23], ['哈拉大', 33.9, 30.26, 24], ['瑪吉希錄', 34.06, 30.38, 25], ['他哈', 34.24, 30.44, 26], ['他拉', 34.42, 30.38, 27], ['密加', 34.54, 30.24, 28], ['哈摩拿', 34.6, 30.08, 29], ['摩西錄', 34.66, 29.94, 30], ['比尼‧亞干', 34.72, 29.86, 31], ['曷‧哈及甲', 34.78, 29.78, 32], ['約巴他', 34.86, 29.72, 33], ['阿博拿', 34.92, 29.66, 34], ['以旬‧迦別', 34.98, 29.58, 35], ['加低斯', 34.5, 30.68, 36], ['何珥山', 35.05, 30.6, 37]];
const THIRD = [['何珥山', 35.05, 30.6, 41], ['撒摩拿', 35.28, 30.5, 41], ['普嫩', 35.46, 30.6, 42], ['阿伯', 35.6, 30.76, 43], ['以耶‧亞巴琳', 35.82, 30.95, 44], ['底本‧迦得', 35.8, 31.46, 45], ['亞門‧低比拉太音', 35.8, 31.6, 46], ['亞巴琳山', 35.74, 31.72, 47], ['摩押平原', 35.64, 31.86, 48]];
// 一站一站走過去：到了就點起一堆火，名字亮一下
function followStations(stations, options) {
  const map = openMap(stations[0].slice(1, 3), options), party = travel(map, stations.map(([, lon, lat]) => [lon, lat]), options), tags = stations.map(([name, lon, lat]) => map.name(name, [lon, lat], 1.3)); map.mark(stations[0].slice(1, 3), '#ffc060', 1.8);
  let queue = Promise.resolve(); const go = index => { queue = queue.then(() => party.to(index, 1.25)).then(() => { map.mark(stations[index].slice(1, 3), '#ffb050', 1.8); play('fire'); }).catch(() => {}); tags[index].flash(2.6); map.g.path(at3(...stations[index - 1].slice(1, 3)), at3(...stations[index].slice(1, 3)), '#ffd070', G.time, 1.2, { bend: 0, step: 0.3 }); };
  const cues = {}; stations.forEach(([name, , , verse], index) => { if (!index) return; const key = `${verse}安營`; cues[S.ch.verses[verse - 1].includes('安營') ? key : `${verse}`] = () => go(index); }); return { map, party, tags, cues, go };
}
// ═════════ 一　從蘭塞起行 ═════════
async function fromRameses() {
  camp('dusk', { sanctuary: 13, mood: 'rest' }); const moses = cast('摩西', 8.4, { face: 'down' }); new Actor('scroll:long', 10.6, -0.6, { scale: 0.62, sink: 0 }); await arrive(1, { x: 0, to: 4.6, text: '走到正在記載的摩西身邊', focus: 9.8, up: LIFT }); await tell(1, 2, { '1路程': () => { moses.named(); play('step'); }, '2記載': () => { sparkle({ x: 10.6, y: 1.4, z: -0.5 }, '#ffe2a0', 24); play('chime'); } }); await dark();
  wilderness('morning', { mood: 'sky', w: 130, n: 500, plants: [[-8, -5.4, 'palm'], [4, -5.6, 'palm'], [22, -5.4, 'palm'], [40, -5.6, 'palm']] }); [[-2, 1], [12, 0.8]].forEach(([x, scale]) => new Actor('pyramid', x, -26, { scale, shadow: false })); const march = procession(14, { animals: ['ox', 'sheep', 'donkey'], loads: [{ art: 'sack:1' }, null, { art: 'bundle' }] }), mourners = people([['egypt', 16, -3.2, 'linen'], ['egyptw', 17.2, -3.4, 'linen'], ['egypt', 18.6, -3.2, 'linen']], { sp: 1 }); mourners.forEach(person => person.face('glum')); await cut({ x: 4, focus: 9.4, up: LIFT, bounds: [-6, 60] }); await tell(3, 4, { '3正月十五日': () => play('chime'), '3昂然無懼': () => { play('rise'); play('step'); }, '4葬埋': () => { mourners.forEach(person => weep(person)); play('low'); }, '4敗壞': () => play('low') }, { last: 1.6 }); await dark();
  const { map, cues } = followStations(FIRST); await fade(0, 1.2); await tell(5, 15, { ...cues, '8經過海中': () => { play('bigsplash'); splash(...at3(32.55, 29.75), 40, 1.6); }, '9棕樹': () => { [[33.02, 29.26], [33.18, 29.3], [33.12, 29.22]].forEach(spot => map.put('tree:palm:1', spot, { scale: 0.26 })); play('harp'); }, '14沒有水喝': () => play('low') }, { hold: 0.7, last: 2.2 }); await dark();
}
// ═════════ 二　曠野的站口 ═════════
async function throughTheWilderness() {
  const { cues } = followStations(SECOND, { env: { top: '#7c7cb0', mid: '#e8c8a8', bot: '#fcd8a0' } }); await title(2); await tell(16, 37, { ...cues, '36加低斯': () => play('chime') }, { hold: 0.7, last: 2.4 }); await dark();
}
// ═════════ 三　到約旦河邊 ═════════
async function toTheJordan() {
  ridge({ ...SKY.dusk[0], stars: 0 }); setMood('grief'); const grave = new Actor('cairn', 14, -1.8, { scale: 1.2 }), mourners = [cast('摩西', 11, { face: 'glum' }), cast('以利亞撒', 16.4, { face: 'glum', garb: 'ephod' })]; await arrive(3, { x: 4, to: 8.4, text: '走上何珥山', focus: 13, up: LIFT, turn: 'glum' }); await tell(38, 40, { '38四十年': () => bg(tally('出埃及後', 0, 40, '年', 2)), '38死在': () => { sparkle(grave, '#fff0c0', 26, 1.2); play('harp'); }, '39一百二十三': () => bg(tally('亞倫', 83, 123, '歲', 2)), '40亞拉得王': () => { age(); mourners.forEach(person => person.face('side')); play('low'); } }, { last: 1.8 }); await dark();
  const { map, cues } = followStations(THIRD); await fade(0, 1.2); await tell(41, 49, { ...cues, '49約旦河': () => { bg(map.look([35.58, 31.85], 2)); play('splash'); map.name('約旦河', [35.55, 32.02], 1.2).flash(4); }, '49亞伯': () => { [[35.6, 31.82], [35.68, 31.84], [35.66, 31.92], [35.6, 31.9]].forEach((spot, index) => later(index * 0.3, () => { map.put('tent:' + (1 + index % 3), spot, { scale: 0.16 }); map.mark(spot, '#ffb050', 1.4); })); play('harp'); } }, { hold: 0.7, last: 2.8 }); await dark();
}
// ═════════ 四　住在其中 ═════════
async function dwellInIt() {
  const place = camp('morning', { sanctuary: 13, mood: 'light' }), moses = cast('摩西', 8.4), crowd = israelites(6, 2, { spacing: 1 }), urn = new Actor('lots', 11, -0.8, { scale: 1.1, sink: 0 }); faceEveryone(crowd, 'side'); heavenly(12, { rest: 0.5 }); await arrive(4, { x: -1, to: 4.6, text: '走到摩西身邊', focus: 9.6, up: LIFT }); const land = vision([['idol', -2.6, 1.2], ['house:2', 0, 0.42], ['wallvine:x', 2.6, 0.42]], 9.6);
  await tell(50, 56, { '51過約旦河': () => play('step'), '52石像': () => land.one(0), '52拆毀': () => { bg(land[0].fade(0.8)); play('crack'); play('thud'); }, '53住在其中': () => { land.one(1); land.one(2); play('harp'); }, '54拈鬮': () => { sparkle(urn, '#ffe2a0', 24, 1); play('clang'); }, '55荊棘': () => { play('low'); turnSky('grey', 3); }, '56照樣待你們': () => { play('low'); moses.face('up'); turnSky('dusk', 4); } }, { last: 2.6 }); await dark(1.8);
}
export const SCENES = [fromRameses, throughTheWilderness, toTheJordan, dwellInIt];
