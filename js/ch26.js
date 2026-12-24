// 民數記第二十六章：六幕。瘟疫之後 → 一族一族 → 約瑟和便雅憫 → 數到最後 → 拈鬮分地 → 沒有留下一個
import { above, Actor, age, bg, lampV, people, play, talk, tally, tween } from './kit.js';
import { faceEveryone, israelites, showName } from './troupe.js';
import { arrive, banner, camp, cast, chieftain, cut, dark, goTo, heavenly, later, LIFT, rig, sparkle, tentRows, TRIBES, turnSky, VAST, vision, wilderness } from './camp.js';
import { tell } from './tell.js';

// 各支派的宗族：[第幾節, 族名…]；最後是總數在第幾節
const CLANS = {
  流便: [0, [[5, '哈諾', '法路'], [6, '希斯倫', '迦米']], 7], 西緬: [1, [[12, '尼母利', '雅憫', '雅斤'], [13, '謝拉', '掃羅']], 14], 迦得: [11, [[15, '洗分', '哈基', '書尼'], [16, '阿斯尼', '以利'], [17, '亞律', '亞列利']], 18], 猶大: [2, [[20, '示拉', '法勒斯', '謝拉'], [21, '希斯倫', '哈母勒']], 22],
  以薩迦: [3, [[23, '陀拉', '普瓦'], [24, '雅述', '伸崙']], 25], 西布倫: [4, [[26, '西烈', '以倫', '雅利']], 27], 瑪拿西: [6, [[29, '瑪吉', '基列'], [30, '伊以謝', '希勒'], [31, '亞斯烈', '示劍'], [32, '示米大', '希弗']], 34], 以法蓮: [5, [[35, '書提拉', '比結', '他罕'], [36, '以蘭']], 37],
  便雅憫: [7, [[38, '比拉', '亞實別', '亞希蘭'], [39, '書反', '戶反'], [40, '亞勒', '乃幔']], 41], 但: [8, [[42, '書含']], 43], 亞設: [9, [[44, '音拿', '亦施韋', '比利亞'], [45, '希別', '瑪結']], 47], 拿弗他利: [10, [[48, '雅薛', '沽尼'], [49, '耶色', '示冷']], 50],
};
const KINDS = ['youth', 'man', 'elder', 'man', 'youth', 'man', 'elder', 'youth'];
// 一個支派站成一排：念到哪一族，哪一族的人就亮起來
function tribeInLine(name, x) {
  const [index, groups, totalVerse] = CLANS[name], tribe = TRIBES[index], names = groups.flatMap(([verse, ...clans]) => clans.map(clan => [verse, clan])), gap = Math.min(1.35, 7.4 / names.length), pole = banner(index, x - 4.6, -2.6), folk = people(names.map((_, order) => [KINDS[order % 8], x - 3.4 + order * gap, -1.1 - (order % 2) * 0.6, order % 3 === 1 ? 'wool' : tribe.garb]), { sp: 2 }); folk.forEach(person => { person.face('down'); person.a.mat.color.set('#5c5c6c'); });
  const cues = {}; names.forEach(([verse, clan], order) => { const person = folk[order], tag = talk(clan + '族', above(person.p, 2.4 + (order % 2) * 0.62)); cues[`${verse}屬${clan}的`] = () => { showName(tag, 2.4); sparkle(person, '#ffe2a0', 8); play('star'); person.a.mat.color.set('#ffffff'); }; });
  cues[`${totalVerse}共有`] = () => { bg(tally(name, 0, tribe.second, '名', 2.2)); sparkle(pole, '#ffe2a0', 16, 3); play('chime'); folk.forEach(person => person.face('side')); }; return { x, name, cues, first: groups[0][0], last: totalVerse, folk, pole };
}
const plainOfMoab = (sky, options = {}) => { wilderness(sky, { mood: 'land', w: 150, n: 500, ...options }); tentRows({ to: 100, night: sky === 'dusk' }); };
async function walkThrough(lines, more = {}) { for (let index = 0; index < lines.length; index++) { const line = lines[index]; if (index) { age(); await goTo(line.x - 5.6, `走到${line.name}支派`, { focus: line.x - 0.6, up: [3, 2.6] }); } const from = index ? lines[index - 1].last + 1 : line.start ?? line.first, extra = Object.fromEntries(Object.entries(more).filter(([key]) => parseInt(key, 10) >= from && parseInt(key, 10) <= line.last)); await tell(from, line.last, { ...line.cues, ...extra }, { hold: 0.3, last: 1 }); } age(); }

// ═════════ 一　瘟疫之後 ═════════
async function afterThePlague() {
  camp('morning', { sanctuary: 11, mood: 'rest' }); const moses = cast('摩西', 8.6), eleazar = cast('以利亞撒', 12.8, { flip: true, garb: 'ephod' }); heavenly(11); await arrive(1, { x: 0, to: 5, text: '走到摩西和以利亞撒身邊', focus: 10.6, up: LIFT }); await tell(1, 4, { '1耶和華': () => { moses.face('up'); eleazar.face('up'); }, '1以利亞撒': () => eleazar.named(3), '2二十歲': () => play('chime'), '3摩押平原': () => { moses.named(); moses.face('side'); play('step'); }, '4出埃及': () => play('low') }); await dark();
  plainOfMoab('day'); const line = tribeInLine('流便', 8.4); await cut({ x: 2.6, focus: 7.8, bounds: [-6, 100], up: [3, 2.6] }); await walkThrough([line]); const children = people([['boy', 6, -0.2, 'teal', 0.7], ['youth', 7.4, -0.2, 'teal', 0.86], ['boy', 8.8, -0.2, 'sky', 0.72]], { sp: 1.6, birth: 0.001 });
  await tell(8, 11, { '9大坍': () => { play('low'); turnSky('wrath', 2.4); }, '10開口': () => { play('rumble'); bg(tween(2, t => rig.shake = 0.3 * (1 - t))); }, '10火燒': () => play('fire'), '10警戒': () => play('low'), '11可拉的眾子': () => { turnSky('morning', 3); children.forEach((person, index) => later(index * 0.3, () => { bg(person.a.birth(1)); sparkle(person, '#ffd070', 18); })); play('harp'); } }, { last: 2.6 }); await dark();
}
// ═════════ 二　一族一族 ═════════
async function clanByClan() { plainOfMoab('noon'); const lines = ['西緬', '迦得', '猶大', '以薩迦', '西布倫'].map((name, index) => tribeInLine(name, 8 + index * 11)); await arrive(2, { x: -1, to: 2.4, text: '繼續往前數', focus: 7.4, bounds: [-6, 100], up: [3, 2.6] }); await walkThrough(lines, { '19俄南死': () => play('low') }); await dark(); }
// ═════════ 三　約瑟和便雅憫 ═════════
async function josephAndBenjamin() {
  plainOfMoab('dusk'); const manasseh = { ...tribeInLine('瑪拿西', 8), start: 28 }, others = [tribeInLine('以法蓮', 26), tribeInLine('便雅憫', 37)]; const sisters = ['瑪拉', '挪阿', '曷拉', '密迦', '得撒'].map((name, index) => cast(name, 13.6 + index * 1.15, { face: 'down', z: -0.7 })); await arrive(3, { x: -1, to: 2.4, text: '走到約瑟的子孫那裡', focus: 7.4, bounds: [-6, 100], up: [3, 2.6] });
  const call = (name, index) => [`33${name}`, () => { sisters[index].named(3); sparkle(sisters[index]); play('star'); }]; await walkThrough([manasseh, ...others], { '28約瑟': () => play('chime'), '33只有女兒': () => { bg(rig.target.pan(14.6, 1.8)); play('harp'); }, ...Object.fromEntries([call('瑪拉', 0), call('挪阿', 1), call('曷拉', 2), call('密迦', 3), call('得撒', 4)]), '40比拉的眾子': () => play('chime') }); await dark();
}
// ═════════ 四　數到最後 ═════════
async function theWholeNumber() {
  plainOfMoab('morning'); const lines = ['但', '亞設', '拿弗他利'].map((name, index) => tribeInLine(name, 8 + index * 11)), serah = cast('西拉', 23.2, { garb: 'sun', face: 'down', z: -0.6 }); serah.kind = 'girl'; serah.look('down'); await arrive(4, { x: -1, to: 2.4, text: '數到最後三個支派', focus: 7.4, bounds: [-6, 100], up: [3, 2.6] }); await walkThrough(lines, { '46西拉': () => { serah.named(3); sparkle(serah); play('harp'); } }); await dark();
  camp('dusk', { sanctuary: 11, mood: 'light' }); [2, 3, 4, 0, 1, 11, 5, 6, 7, 8, 9, 10].forEach((tribe, index) => banner(tribe, 1.2 + index * 1.78, -3.5, 0.84)); await cut({ x: 5, focus: 11, shot: VAST, up: LIFT, turn: 'up' }); await tell(51, 51, { '51共有': () => { bg(tally('以色列人', 0, 601730, '名', 4)); play('rise'); play('harp'); } }, { last: 3 }); age(); await dark();
}
// ═════════ 五　拈鬮分地 ═════════
async function byLot() {
  camp('day', { sanctuary: 15, mood: 'light' }); const moses = cast('摩西', 6), heads = [2, 5, 6, 8].map((tribe, index) => chieftain(tribe, 11.6 + index * 1.5, { face: 'side', flip: true })), urn = new Actor('lots', 9.2, -0.9, { scale: 1.1, sink: 0 }); heavenly(12, { rest: 0.4 }); await arrive(5, { x: -1, to: 3, text: '走到摩西身邊', focus: 9.8, up: LIFT }); const land = vision([['citywall:gate', -2.4, 0.3], ['wheat:2', 0, 1], ['wallvine:x', 2.6, 0.4]], 9.8);
  await tell(52, 56, { '53人名': () => play('chime'), '53分給': () => { land.show(); play('harp'); }, '54人多': () => { heads.forEach(head => sparkle(head)); play('step'); }, '55拈鬮': () => { sparkle(urn, '#ffe2a0', 24, 1); play('clang'); }, '55祖宗': () => heads.forEach(head => head.named(3)), '56人數多': () => { play('chime'); heads.forEach(head => head.face('up')); } }, { last: 2 }); await dark();
}
// ═════════ 六　沒有留下一個 ═════════
async function notOneLeft() {
  camp('dusk', { sanctuary: 15, mood: 'rest', w: 130 }); const levites = israelites(6, 6, { spacing: 1.05, adultsOnly: true, offset: 5 }), clans = ['革順', '哥轄', '米拉利'].map((name, index) => cast(name, 7 + index * 2.2, { garb: ['wool', 'sky', 'teal'][index], z: -0.4, face: 'down' })); faceEveryone(levites, 'down'); await arrive(6, { x: -1, to: 3, text: '走到利未人那裡', focus: 9.4, bounds: [-6, 50], up: LIFT }); const family = vision([['human:amram:down:wool', -3.6], ['human:jochebed:down:sky', -2.2], ['human:aaron:down:ephod', 0.2], ['human:moses:down:dim', 1.6], ['human:miriam:down:rose', 3]], 9.4);
  await tell(57, 62, { '57革順': () => clans[0].named(), '57哥轄': () => clans[1].named(), '57米拉利': () => clans[2].named(), '58可拉族': () => play('chime'), '59暗蘭的妻': () => { family.one(0); family.one(1); }, '59亞倫': () => family.one(2), '59摩西': () => family.one(3), '59米利暗': () => { family.one(4); play('harp'); }, '61死了': () => { family.hide(); play('low'); }, '62共有': () => bg(tally('利未人', 0, 23000, '名', 2.4)), '62產業': () => { age(); play('low'); } }, { last: 1.6 }); await dark();
  // 從前數過的人，一盞一盞熄了；只剩兩盞
  wilderness('night', { mood: 'grief' }); const lamps = Array.from({ length: 13 }, (_, index) => lampV(2.4 + index * 1.4, -1.6 - (index % 3) * 1.1)), caleb = cast('迦勒', 9.2, { z: -0.7, face: 'down' }), joshua = cast('約書亞', 12, { z: -0.7, face: 'down' }), moses = cast('摩西', 5.6); await cut({ x: 4, focus: 10.4, up: LIFT }); await tell(63, 65, { '63摩西': () => { moses.named(); play('chime'); }, '64沒有一個': () => { lamps.forEach((lamp, index) => { if (index !== 5 && index !== 7) later(index * 0.28, () => bg(lamp.to(0, 1))); }); play('breath'); play('low'); }, '65曠野': () => play('low'), '65迦勒': () => { caleb.named(4); sparkle(caleb, '#ffd070', 30); play('chime'); }, '65約書亞': () => { joshua.named(4); sparkle(joshua, '#ffd070', 30); play('harp'); }, '65也沒有存留': () => { turnSky('morning', 5); play('rise'); } }, { last: 3.4 }); await dark(1.8);
}
export const SCENES = [afterThePlague, clanByClan, josephAndBenjamin, theWholeNumber, byLot, notOneLeft];
