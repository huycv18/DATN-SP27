// Cảng ở giờ giao thương: sàn, máy, quầy, ô cất, làm mát, chất thải, ba dock, tàu, người. Chỉ đọc ctx.trade (Dev 2).
// Chữ, thẻ và thanh bám theo vật: cang-hud.mjs. HUD ở mép màn: src/ui/man/cang.mjs.
// Hình khối và màu ở file này là PROPOSED, chỉ để nhìn ra việc nào ở đâu.
import { so, toWorld, parseKey } from '../trade/menu.mjs';
import { createCamera } from '../core/camera.mjs';
import { footprint } from './hinh.mjs';
import { path, screenPoly, prism, cylinder, ring } from './khoi.mjs';
import { shade, MAU } from './mau.mjs';
import { holdRing, AMBER, BAD } from './bat.mjs';
import { hinhMon, veChuCang } from './cang-hud.mjs';
import { anhVat } from '../ui/hinh-vat.mjs';
import { veNguoi, coModel, mauNguoi } from './nguoi.mjs';

const PORT_SIZE = 7.5; // cỡ khung cố định, không theo Camera.Size hay cỡ người chơi chỉnh: đủ ba tàu và thẻ đơn cạnh tàu
const FLOOR = '#2A3454';
const GRID = '#3A466B';
const SHIPS = { TA01: '#C8873C', TA02: '#7A8FC0' };
const OUT = [[0, 1], [1, 0], [0, -1]]; // hướng ra khỏi sàn của ba dock, theo u v
const FAR = 5; // tàu vào và ra đi quãng này

const box = (x, z, w, d, rotDeg = -45) => footprint({ shape: 'box', x, z, w, d, rotDeg }); // -45: cạnh w nằm ngang màn

// Chỗ của tàu trên u v: ngoài mép sàn, trượt vào ra theo đồng hồ cập bến và rời bến.
export function shipSpot(ctx, dockUv, i, ship) {
  let away = 0;
  if (ship.state === 'docking') away = ship.timer / so(ctx, 'Ship', 'DockingDuration');
  if (ship.state === 'undocking') away = 1 - ship.timer / so(ctx, 'Ship', 'UndockingDuration');
  const d = 1.6 + FAR * Math.max(0, Math.min(1, away));
  return [dockUv[0] + OUT[i][0] * d, dockUv[1] + OUT[i][1] * d];
}

const uvOf = (p) => [(p.x - p.z) * Math.SQRT1_2, (p.x + p.z) * Math.SQRT1_2];

// Chỗ của việc đang được nhắc, để khoanh vòng.
export function promptSpot(layout, prompt) {
  if (!prompt) return null;
  const { type, i } = prompt;
  if (type === 'take' || type === 'put') return layout.counter[i];
  if (type === 'stash') return layout.stash;
  if (type === 'dispose') return layout.waste;
  if (type === 'cool') return layout.cooling;
  return layout.docks[i] ?? null;
}

function floor(g, cam, half, lot) {
  const at = (u, v) => toWorld(u, v);
  const corners = [[-half.u, -half.v], [half.u, -half.v], [half.u, half.v], [-half.u, half.v]].map(([u, v]) => { const p = at(u, v); return [p.x, p.z]; });
  path(g, screenPoly(cam, corners, 0));
  g.fillStyle = FLOOR;
  g.fill();
  if (lot) { lot(cam, corners); path(g, screenPoly(cam, corners, 0)); }
  g.strokeStyle = GRID;
  g.lineWidth = 2;
  g.stroke();
  g.beginPath();
  const line = (a, b) => {
    const [p, q] = screenPoly(cam, [[a.x, a.z], [b.x, b.z]], 0);
    g.moveTo(p[0], p[1]);
    g.lineTo(q[0], q[1]);
  };
  for (let u = -Math.floor(half.u); u <= half.u; u += 2.5) line(at(u, -half.v), at(u, half.v));
  for (let v = -half.v; v <= half.v; v += 2.5) line(at(-half.u, v), at(half.u, v));
  g.stroke();
}

// Một món hàng: khối nhỏ cùng màu với hình món ở thẻ đơn, mẫu chết thì tối.
function goods(g, cam, p, key, lift) {
  const img = anhVat(parseKey(key).productId);
  if (img) {
    const q = cam.toScreen(p.x, p.z, lift + 0.2);
    const s = 0.75 * 108 * cam.scale();
    g.globalAlpha = parseKey(key).star === 0 ? 0.6 : 1;
    g.drawImage(img, q.x - s / 2, q.y - s / 2, s, s);
    g.globalAlpha = 1;
    return;
  }
  const color = hinhMon(key).mau;
  prism(g, cam, box(p.x, p.z, 0.4, 0.4), 0.3, parseKey(key).star === 0 ? shade(color, 0.45) : color, { y0: lift });
}

const wide = createCamera();
export const portCamera = (cam) => Object.assign(wide, { x: cam.x, z: cam.z, size: PORT_SIZE, yawDeg: cam.yawDeg, pitchDeg: cam.pitchDeg });

// lot(cam, poly): lát sàn bằng texture, không có thì sàn phẳng.
export function drawPort(g, baseCam, ctx, time, lot = null) {
  const t = ctx.trade;
  const { layout } = t;
  const cam = portCamera(baseCam);
  const P = cam.proj();
  floor(g, cam, layout.half, lot);

  // Ô đậu trên sàn trước mỗi tàu. Kẹt khóa neo thì gạch chéo đỏ.
  layout.docks.forEach((d, i) => {
    const stuck = t.docks[i].needsReset;
    ring(g, cam, d.x, d.z, 0.8, { stroke: stuck ? BAD : GRID, width: stuck ? 5 : 3 });
    if (!stuck) return;
    const a = cam.toScreen(d.x - 0.5, d.z - 0.5, 0);
    const b = cam.toScreen(d.x + 0.5, d.z + 0.5, 0);
    g.strokeStyle = BAD;
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  });

  const spot = promptSpot(layout, t.prompt);
  if (spot) ring(g, cam, spot.x, spot.z, 0.75 + 0.05 * Math.sin(time * 8), { stroke: AMBER, width: 4 });

  const items = [];
  const add = (p, draw) => items.push({ depth: P.depth(p.x, p.z), draw });

  const { fab, stash, cooling: cool, waste } = layout;
  add(fab, () => prism(g, cam, box(fab.x, fab.z, 1.2, 1.2), 1.2, t.overheated ? '#B0524A' : '#5C6B9A'));
  layout.counter.forEach((p, i) => add(p, () => {
    prism(g, cam, box(p.x, p.z, 0.8, 0.8), 0.5, '#4B5680');
    if (t.counter[i]) goods(g, cam, p, t.counter[i], 0.5);
  }));
  add(stash, () => prism(g, cam, box(stash.x, stash.z, 1, 0.8), 0.5, '#6B5A40'));
  add(cool, () => cylinder(g, cam, cool.x, cool.z, 0.45, 0.9, '#4FA8C8'));
  add(waste, () => {
    prism(g, cam, box(waste.x, waste.z, 0.9, 0.9), 0.3, '#5A5248');
    if (t.waste > 0) prism(g, cam, box(waste.x, waste.z, 0.7, 0.7), (0.7 * t.waste) / 100, '#9A8F4A', { y0: 0.3 });
  });

  t.docks.forEach((dock, i) => {
    if (!dock.ship) return;
    const p = toWorld(...shipSpot(ctx, uvOf(layout.docks[i]), i, dock.ship));
    const color = SHIPS[dock.ship.type] ?? SHIPS.TA02;
    const along = i === 1 ? 45 : -45; // thân tàu nằm song song mép sàn
    add(p, () => {
      prism(g, cam, box(p.x, p.z, 2.4, 1.2, along), 0.7, color);
      prism(g, cam, box(p.x, p.z, 0.9, 0.6, along), 0.4, shade(color, 1.25), { y0: 0.7 });
    });
  });

  const me = t.player;
  add(me, () => {
    const model = coModel(ctx);
    const truoc = (d) => ({ x: me.x + me.faceX * d, z: me.z + me.faceZ * d });
    // Có model thì ôm hàng trước ngực, quay lưng lại camera thì thân che hàng. Vẽ trụ thì hàng nằm trên đầu.
    const hang = () => { if (t.hand) goods(g, cam, model ? truoc(0.42) : me, t.hand, model ? 0.38 : 1.05); };
    const quayLung = model && P.depth(me.faceX, me.faceZ) > 0;
    // Quay lưng thì vạch hướng cũng nằm sau thân, không đè lên lưng.
    const vach = () => {
      const [a, b] = [truoc(model ? 0.4 : 0), truoc(0.8)].map((p) => cam.toScreen(p.x, p.z, model ? 0.05 : 1));
      g.strokeStyle = mauNguoi();
      g.lineWidth = 5;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    };
    if (quayLung) { vach(); hang(); }
    if (!veNguoi(ctx, g, cam, me, time, { bo: 'tram', dung: true, tay: t.hand ? 1 : 0 })) cylinder(g, cam, me.x, me.z, 0.4, 1, MAU.player);
    if (!quayLung) { vach(); hang(); }
  });

  items.sort((a, b) => b.depth - a.depth); // xa vẽ trước
  for (const item of items) item.draw();
  if (t.hold) {
    const s = cam.toScreen(me.x, me.z, 0.5);
    holdRing(g, s.x, s.y, 62 * cam.scale(), t.hold.progress);
  }
  // Thẻ và lời thoại bám chỗ tàu đậu, không trôi theo tàu lúc cập và rời.
  veChuCang(g, cam, ctx, layout.docks.map((d, i) => toWorld(...shipSpot(ctx, uvOf(d), i, { state: 'waiting' }))));
}
