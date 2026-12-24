// 走在地圖上：一小隊人、雲柱和一路留下來的光。經文裡很多地名今天已經不能確定，位置是大概的
import { Actor, DAY, G, P2, at3, bg, clamp, eyeAt, groundAt, input, lerp, me, onUpdate, play, rig, sinaiMap, snapCamera, spawn, talk, tween } from './kit.js';
import { showName } from './troupe.js';
import { pillar } from './signs.js';

const MAP_DAY = { ...DAY, top: '#5c94c8', mid: '#c8d8d0', bot: '#f4e4bc', fog: '#d8d4bc' };
export function openMap(centre, { env = {}, half = null, dist = 21, pitch = 44 } = {}) {
  const map = sinaiMap({ ...MAP_DAY, ...env }), [x, z] = at3(...centre), eye = eyeAt(x, 0.6, z); spawn(x, z + 0.6, { bounds: [-23, 19, -25, 23] }); me.a.mesh.visible = false; input.lock = true; rig.target = eye;
  Object.assign(rig, { half: half || (P2() ? 5.2 : 8), dist, pitch, up: P2() ? -0.8 : 0.4, shiftX: 0 }); snapCamera();
  map.eye = eye; map.look = (spot, seconds = 2, width = null) => { const [tx, tz] = at3(...spot), fx = eye.x, fz = eye.z, from = rig.half; map.follow = false; return tween(seconds, t => { eye.x = lerp(fx, tx, t); eye.z = lerp(fz, tz, t); if (width) rig.half = lerp(from, P2() ? width * 0.7 : width, t); }); };
  map.name = (text, spot, height = 1.5) => { const [tx, tz] = at3(...spot), tag = talk(text, v => v.set(tx, Math.max(0, groundAt(tx, tz)) + height, tz)); tag.flash = (seconds = 2.4) => showName(tag, seconds); return tag; };
  map.mark = (spot, colour = '#ffc060', size = 2.2) => { const [tx, tz] = at3(...spot); map.g.light(tx, tz, colour, G.time, size); play('star'); };
  map.line = (points, seconds = 3, colour = '#ffd070') => { const track = points.map(q => at3(...q)); let delay = 0; const total = track.slice(1).reduce((sum, q, i) => sum + Math.hypot(q[0] - track[i][0], q[1] - track[i][1]), 0); for (let i = 1; i < track.length; i++) { const part = Math.hypot(track[i][0] - track[i - 1][0], track[i][1] - track[i - 1][1]) / total * seconds; map.g.path(track[i - 1], track[i], colour, G.time + delay, part, { bend: 0, step: 0.32 }); delay += part; } return total; };
  map.put = (art, spot, options = {}) => { const [tx, tz] = at3(...spot); return new Actor(art, tx, tz, { scale: 0.3, shadow: false, ...options }); };
  return map;
}
// 隊伍沿著 stops 走；party.to(第幾站, 秒)
export function travel(map, stops, { crowd = ['human:man:side:ochre', 'beast:camel', 'human:woman:side:rose', 'beast:ox'], scale = 0.36, cloud = true, heat = 0, gap = 0.55 } = {}) {
  const points = stops.map(q => at3(...q)), actors = crowd.map(art => new Actor(art, ...points[0], { scale, anim: true, fps: 8 })); map.follow = true;
  const lengths = points.slice(1).map((q, i) => Math.hypot(q[0] - points[i][0], q[1] - points[i][1])), along = distance => { let rest = distance; for (let i = 0; i < lengths.length; i++) { if (rest <= lengths[i] || i === lengths.length - 1) { const t = clamp(rest / (lengths[i] || 1), 0, 1); return [lerp(points[i][0], points[i + 1][0], t), lerp(points[i][1], points[i + 1][1], t)]; } rest -= lengths[i]; } return points[0]; };
  const column = cloud ? pillar(points[0][0], points[0][1], { width: 0.9, height: 2.4, heat }) : null; if (column) bg(column.to(0.95, 0.6)); const party = { distance: 0, actors, column, moving: false };
  onUpdate(dt => { actors.forEach((actor, index) => { const spot = along(Math.max(0, party.distance - index * gap)), ahead = along(Math.max(0, party.distance - index * gap) + 0.1); actor.anim = party.moving; actor.frame(dt); if (Math.abs(ahead[0] - spot[0]) > 0.004) actor.flip = ahead[0] < spot[0]; actor.p.set(spot[0] - (party.distance < index * gap ? index * 0.36 : 0), Math.max(0.4, groundAt(...spot)), spot[1] + (index % 2) * 0.16); }); const head = along(party.distance + 0.5); if (column) { column.p.x = head[0]; column.p.z = head[1] - 0.3; column.p.y = Math.max(0.4, groundAt(...head)) + 1.2; } if (map.follow) { const here = along(party.distance), k = 1 - Math.exp(-2.4 * dt); map.eye.x = lerp(map.eye.x, here[0], k); map.eye.z = lerp(map.eye.z, here[1], k); } });
  party.to = async (stop, seconds = 1.6) => { const from = party.distance, target = lengths.slice(0, stop).reduce((a, b) => a + b, 0); party.moving = true; play('step'); await tween(seconds, t => party.distance = lerp(from, target, t)); party.moving = false; }; return party;
}
