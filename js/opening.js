// 開場畫面：曠野的夜。遠處是會幕和火柱，書名是天上的星；點一下，全營的火從會幕往外一圈一圈亮起來
import { T, G, rig, camera, view, tween, wait, bg, onUpdate, clamp, lerp, flash, lampA, lampB, abortAll, NOISE } from './engine.js';
import { Actor, stage, shared, GLYPH, makeTerrain, groundAt } from './world.js';
import { Glows } from './atlas.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, VOID, begin } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { pillar } from './signs.js';

const TITLE = BOOK.name, { uTime } = shared, BOUNDS = [-9, 9, -3, 4];
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: 0, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); }
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TITLE].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  const count = gs.length, span = (size) => size * count + gap * (count - 1); out.w = vertical ? W : span(W); out.h = vertical ? span(H) : H; return out;
}
// ═════════ 曠野的夜：書名亮在天上，火柱在遠遠的會幕上面 ═════════
const TEXEL = 7; // 書名每一格畫成幾個像素
function titleTexture() { // 每一格是一塊發亮的方磚；紅 = 有磚，綠 = 磚的明暗，藍 = 從左到右亮起來的次序
  const grid = cells({ gap: 1.6 }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d');
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), order = Math.round((cell.x + grid.w / 2) / grid.w * 200 + 20);
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const edge = j === 0 || i === 0 ? 255 : j === TEXEL - 1 || i === TEXEL - 1 ? 96 : 176; pen.fillStyle = `rgb(255,${edge},${order})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
let titleArt;
export function openingScene() {
  start(); const tall = view.portrait; titleArt ||= titleTexture();
  begin({ ...VOID, chaos: 0, top: '#050a20', mid: '#141f4c', bot: '#5c4a78', fog: '#2c2c58', hemi: '#8ea2e6', ground: '#2c2430', key: '#a8bcff', hemiI: 0.8, keyI: 0.7, bloom: 0.62, vig: 0.55, dof: 0.1, refl: 0, spark: 0.4, rays: 0, stars: 1.5, fogN: 24, fogF: 96, glow: '#ffd9a0', keyX: -6, keyY: 9, keyZ: 5 }, { pitch: 7 }); setMood('night');
  makeTerrain({ x0: -40, w: 80, z0: -52, d: 84, h: (x, z) => 0.25 + (z < -34 ? Math.max(0, Math.sin(x * 0.21) + Math.sin(x * 0.083 + 2)) * Math.min(1, (-34 - z) / 10) * 2.4 : 0), green: 0, sandTo: 3 });
  // 會幕在中間，帳棚圍在四面；每個帳棚前面有一堆火，等著被點亮
  const home = -25, tabernacle = new Actor('tabernacle:shut', 0, home, { sink: 0, shadow: false, scale: 0.8 }), column = pillar(0, home - 2, { width: 3.2, height: 6, y: 2.4 }), glows = new Glows(260), hearths = []; bg(column.to(0.95, 3));
  for (let z = -2.6, row = 0; z > -33; z -= 3.3, row++) for (let x = -34 + (row % 2) * 2; x < 36; x += 4.1) { const clear = z < -16 ? 5.4 : 1.7 + row * 0.16; if (Math.abs(x) < clear) continue; new Actor('tent:' + (1 + Math.abs(Math.round(x * 3 + row)) % 3), x + Math.sin(x * 9) * 0.5, z, { scale: 0.5, shadow: false }); hearths.push([x + 1.5, z + 0.9, Math.hypot(x, z - home)]); }
  hearths.sort((a, b) => a[2] - b[2]);
  spawn(0, 0.8, { bounds: BOUNDS }); face('up'); input.lock = true; cam({ half: tall ? 5.4 : 10, dist: 9, pitch: 10, up: tall ? 4.2 : 2.4 });
  // 書名：天上的星，大小跟著畫面算
  const width = 13, height = width * titleArt.h / titleArt.w, depth = -15, y0 = tall ? 9 : 6.8, uniforms = { map: { value: titleArt.texture }, uTime, lit: { value: 0 }, texels: { value: new T.Vector2(titleArt.w, titleArt.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,lit;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 brick=texture2D(map,cell);if(brick.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*3.2/texels).a);}if(rim<.5||lit<.95)discard;gl_FragColor=vec4(.03,.04,.12,.8);return;}
    vec2 block=floor(cell*texels/${TEXEL}.);float seed=fract(sin(dot(block,vec2(12.9898,78.233)))*43758.5453);float turn=clamp((lit*1.6-seed)*2.4,0.,1.);if(turn<=0.)discard;
    float twinkle=.86+.14*sin(uTime*(1.2+seed*2.4)+seed*40.);vec3 star=mix(vec3(.62,.76,1.),vec3(1.,.9,.62),smoothstep(.25,.75,cell.y+(seed-.5)*.5));vec3 c=star*(.66+brick.g*.56)*twinkle;c+=vec3(1.)*(1.-turn)*1.2;gl_FragColor=vec4(c,turn);}` }));
  title.position.set(0, y0, depth); title.renderOrder = 6; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, verseTop = $('coverline').getBoundingClientRect().top || view.h; let want = view.w * (tall ? 0.86 : 0.5);
  // 書名放在上面，旅人的腳要在封面經文的上面；放不下就把整個畫面推遠
  const fit = () => { for (let i = 0; i < 9; i++) rig.half *= spot(y0, depth).u * width / want; lens.y = (top + (tall ? view.h * 0.16 : height * want / width / 2 + 6) - spot(y0, depth).py) / view.h; return spot(0, 0.8).py + lens.y * view.h; };
  while (fit() > verseTop - 10 && want > 120) want *= 0.94;
  let campfires = 0; onUpdate(dt => { lampA.position.set(0, 5, home + 5); lampA.color.set('#ffb060'); lampA.distance = 34; lampA.intensity = 70 * uniforms.lit.value; lampB.position.set(0, 3, -5); lampB.color.set('#ff9a48'); lampB.distance = 24; lampB.intensity = 26 * campfires; if (R() < dt * 5) P().emit({ x: (R() - 0.5) * 12, y: 0.4, z: -3 - R() * 8, vy: 0.5, life: 4, size: 0.045, color: '#ffc070', bright: 1.3, sw: 0.3 }); });
  dawn(1.4); bg((async () => { await wait(0.8); play('light'); await tween(2.4, t => uniforms.lit.value = t, t => t); })());
  let opened = false;
  const lightTheCamp = () => { if (opened) return; opened = true; play('fire'); play('rise'); hearths.forEach(([x, z, distance]) => glows.add(x, groundAt(x, z) + 0.42, z, '#ff9c44', G.time + distance * 0.085, 1.9)); bg(tween(3, t => campfires = t)); };
  return { lightTheCamp, enter: () => {
    if (uniforms.lit.value < 1) bg(tween(0.6, t => uniforms.lit.value = Math.max(uniforms.lit.value, t)));
    lightTheCamp();
    return dock({ y: y0, z: depth, w: width, h: tall ? height * 1.5 : height * 2.6 }, 1.8);
  } };
}
