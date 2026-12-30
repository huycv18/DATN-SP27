// Cảng ở giờ giao thương: sàn, máy, quầy, ô cất, làm mát, chất thải, ba dock, tàu, người. Chỉ đọc ctx.trade (Dev 2).
// Chữ, thẻ và thanh bám theo vật: cang-hud.mjs. HUD ở mép màn: src/ui/man/cang.mjs.
// Hình khối và màu ở file này là PROPOSED, chỉ để nhìn ra việc nào ở đâu.
import { so, toWorld, toScreen, parseKey } from '../trade/menu.mjs';
import { HUONG_DOCK as OUT, SO_TAM } from '../trade/so-tam.mjs';
import { viTriDiem } from '../trade/dich-vu.mjs';
import { createCamera, SCREEN_W } from '../core/camera.mjs';
import { footprint } from './hinh.mjs';
import { path, screenPoly, prism, cylinder, ring } from './khoi.mjs';
import { shade, MAU } from './mau.mjs';
import { holdRing, AMBER, BAD } from './bat.mjs';
import { hinhMon, veChuCang, coOMon } from './cang-hud.mjs';
import { tauVip } from './canh-vip.mjs';
import { anhVat, anhMan } from '../ui/hinh-vat.mjs';
import { veNguoi, giuNguoi, coModel, mauNguoi } from './nguoi.mjs';
import { khungHinh } from './canh.mjs';
import { dan } from './ghep-hinh.mjs';
import { vatCua, vatTron } from './anh-sang.mjs';
import { dangTau } from './tau-hang.mjs';
import { makeLayout } from '../trade/index.mjs';
import { giamChuyenDong, mucDen, mayManCham } from '../data/cai-dat.mjs';

export const CANH_CANG = 'KH07-giao-thuong'; // cảnh của Art (GD-123)

const PORT_SIZE = 6.5; // cỡ khung cố định, không theo Camera.Size hay cỡ người chơi chỉnh: đủ ba tàu và thẻ đơn cạnh tàu
const FLOOR = '#2A3454';
const GRID = '#3A466B';
const SHIPS = { TA01: '#C8873C', TA02: '#7A8FC0' };
const FAR = 5; // tàu vào và ra đi quãng này

// GD-210: bốn góc ngàm vẽ sẵn, đặt nằm trên sàn: 216 px của hình bằng 1 u, trục ngang hình theo x, trục dọc theo z.
const nhip = (time) => (giamChuyenDong() ? 1 : 1.02 + 0.02 * Math.sin(time * 8));
function ngam(g, cam, khoa, x, z, co) {
  const img = anhMan(khoa);
  if (!img) return false;
  const o = cam.toScreen(x, z), a = cam.toScreen(x + 1, z), b = cam.toScreen(x, z + 1);
  const k = co / 216;
  g.save();
  g.transform((a.x - o.x) * k, (a.y - o.y) * k, (b.x - o.x) * k, (b.y - o.y) * k, o.x, o.y);
  g.drawImage(img, -184, -184, 368, 368);
  g.restore();
  return true;
}

const box = (x, z, w, d, rotDeg = 0) => footprint({ shape: 'box', x, z, w, d, rotDeg }); // cạnh w song song trục X

// Chỗ của tàu trên u v: ngoài mép sàn, trượt vào ra theo đồng hồ cập bến và rời bến.
export function shipSpot(ctx, dockUv, i, ship) {
  let away = 0;
  if (ship.state === 'docking') away = ship.timer / so(ctx, 'Ship', 'DockingDuration');
  if (ship.state === 'undocking') away = 1 - ship.timer / so(ctx, 'Ship', 'UndockingDuration');
  if (ship.state === 'undocking' && !ship.daGiao) away *= away; // chưa được giao thì lết đi, chỉ đổi hình chứ không đổi giờ
  const d = 2.1 + FAR * Math.max(0, Math.min(1, away));
  return [dockUv[0] + OUT[i][0] * d, dockUv[1] + OUT[i][1] * d];
}

const uvOf = (p) => { const { u, v } = toScreen(p.x, p.z); return [u, v]; };

// Chỗ của việc đang được nhắc, để khoanh vòng.
export function promptSpot(layout, prompt) {
  if (!prompt || prompt.diem !== undefined) return null; // điểm hở có dấu riêng trên thân tàu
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
// Hàng đang cầm. Trả chỗ trên màn để cang-hud đặt sao dưới hình. Hàng ở quầy do cang-hud vẽ.
function goods(g, cam, p, key, lift) {
  const img = anhVat(parseKey(key).productId);
  const q = cam.toScreen(p.x, p.z, lift + 0.2);
  if (img) {
    const s = coOMon(); // GD-180
    g.globalAlpha = parseKey(key).star === 0 ? 0.6 : 1;
    g.drawImage(img, q.x - s / 2, q.y - s / 2, s, s);
    g.globalAlpha = 1;
    return q;
  }
  const color = hinhMon(key).mau;
  prism(g, cam, box(p.x, p.z, 0.4, 0.4), 0.3, parseKey(key).star === 0 ? shade(color, 0.45) : color, { y0: lift });
  return q;
}

// Máy quá nhiệt trong cảnh của Art: quầng cam ở thân máy, vì chưa có hình riêng.
function nong(g, cam, p, dam) {
  const [q, r] = [cam.toScreen(p.x, p.z, 0.7), 1.1 * 108 * cam.scale()];
  const nen = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
  nen.addColorStop(0, `rgba(255,138,60,${dam.toFixed(2)})`); // vật cảnh
  nen.addColorStop(1, 'rgba(255,138,60,0)'); // vật cảnh
  g.fillStyle = nen;
  g.fillRect(q.x - r, q.y - r, r * 2, r * 2);
}

// Vũng tối đè lên chỗ chưa sửa của cảng hỏng.
function toiDen(g, cam, p, r) {
  const [q, R] = [cam.toScreen(p.x, p.z, 0.5), r * 108 * cam.scale()];
  const nen = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, R);
  nen.addColorStop(0, 'rgba(6,8,18,0.82)'); // vật cảnh
  nen.addColorStop(0.65, 'rgba(6,8,18,0.6)'); // vật cảnh
  nen.addColorStop(1, 'rgba(6,8,18,0)'); // vật cảnh
  g.fillStyle = nen;
  g.fillRect(q.x - R, q.y - R, R * 2, R * 2);
}

const wide = createCamera();
// truyen: cảnh khách VIP, khung đứng giữa cảng, cùng một cỡ trên mọi máy.
export const portCamera = (cam, truyen = null) => Object.assign(wide, truyen ? { x: truyen.rung, z: 0, size: PORT_SIZE, yawDeg: 45, pitchDeg: 45 }
  : { x: cam.x, z: cam.z, size: mayManCham() ? cam.size : PORT_SIZE, yawDeg: cam.yawDeg, pitchDeg: cam.pitchDeg });

// Cảnh khách VIP vẽ cảng trống: mở lại game rồi đi ngủ thì chưa có phiên nào, có phiên thì cũng không để sót hàng.
const cangTrong = () => ({ layout: makeLayout(), docks: [0, 1, 2].map((index) => ({ index, ship: null, closed: false })), counter: [null, null, null], player: { x: 0, z: 0 }, hand: null, hold: null, prompt: null, waste: 0, time: 0 });

// hinh: { lot(cam, poly) lát sàn, vach(cam, hộp) vẽ vách, dat(cam, khóa, chỗ, trạng thái) đặt hình }. Thiếu cái nào thì vẽ khối cái đó.
// canh: các tấm của cảnh CANH_CANG. Có thì thay sàn, vách, máy, quầy, kệ, khay và khung dock. Hàng, tàu, người giữ nguyên.
export function drawPort(g, baseCam, ctx, time, { lot = null, vach = null, dat = () => false, sauCanh = null, canh = [], anhSang = null, truyen = null } = {}) {
  const t = truyen ? cangTrong() : ctx.trade;
  const { layout } = t;
  const cam = portCamera(baseCam, truyen);
  const P = cam.proj();
  const tam = canh.map((entry) => ({ entry, box: khungHinh(entry, P), ten: entry.name.split('|').pop() }));
  const lop = (l) => tam.filter((d) => d.entry.room.lop === l);
  const co = tam.length > 0;
  const veLen = (v, { entry, box: b }) => {
    const k = cam.scale();
    dan(v, entry.img, (b.x0 - P.X(cam.x, cam.z)) * k + SCREEN_W / 2, (b.y0 - P.Y(cam.x, cam.z)) * k + 540, (b.x1 - b.x0) * k, (b.y1 - b.y0) * k);
  };
  const veTam = (d) => veLen(g, d);
  // Đèn cửa neo chỉ sáng khi dock đó có tàu.
  const coTau = (ten) => { const m = /neo[- ](\d)$/.exec(ten); return !m || !!t.docks[m[1] - 1].ship; };
  const noiSang = co ? anhSang?.chon(CANH_CANG, 'port', time, { cam }) : null;
  if (noiSang) noiSang.den = noiSang.den.filter((d) => coTau(d.id));
  const giuSang = (draw, nguoi = null) => { if (noiSang) anhSang.chep(cam, noiSang, draw, nguoi); else draw(); }; // người, tàu, hàng không bị tối theo phòng
  if (co) [...lop('ngoai'), ...lop('san')].forEach(veTam);
  else floor(g, cam, layout.half, lot);
  // Hai vách xa (+X, +Z) cao 1,4 u, hai vách gần 0,4 u cho dễ nhìn, chừa cửa ở ba dock. Vách gần vẽ sau cùng.
  const { u: U, v: V } = layout.half;
  const DAY = 0.3;
  const CUA = 1.75; // nửa bề rộng cửa dock
  const tuong = (u0, v0, u1, v1, h) => { if (co) return; const p = toWorld((u0 + u1) / 2, (v0 + v1) / 2); vach?.(cam, { id: `cang:${u0}:${v0}`, x: p.x, z: p.z, w: u1 - u0, d: v1 - v0, rotDeg: 0, h }); };
  const [[d1], [, d2], [d3]] = layout.docks.map(uvOf);
  for (const [a, b] of [[-U - DAY, d1 - CUA], [d1 + CUA, U + DAY]]) tuong(a, V, b, V + DAY, 1.4);
  for (const [a, b] of [[d2 + CUA, V], [-V, d2 - CUA]]) tuong(U, a, U + DAY, b, 1.4);
  const vachGan = () => { tuong(-U - DAY, -V, -U, V, 0.4); for (const [a, b] of [[-U - DAY, d3 - CUA], [d3 + CUA, U + DAY]]) tuong(a, -V - DAY, b, -V, 0.4); };

  // Ô đậu trên sàn trước mỗi tàu. Kẹt khóa neo thì gạch chéo đỏ.
  layout.docks.forEach((d, i) => {
    const stuck = t.docks[i].needsReset;
    if (stuck && ngam(g, cam, 'ngam-ket', d.x, d.z, nhip(time))) return;
    if (!co || stuck) ring(g, cam, d.x, d.z, 0.8, { stroke: stuck ? BAD : GRID, width: stuck ? 5 : 3 });
    if (!stuck) return;
    const a = cam.toScreen(d.x - 0.5, d.z - 0.5, 0);
    const b = cam.toScreen(d.x + 0.5, d.z + 0.5, 0);
    g.strokeStyle = BAD;
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  });

  if (noiSang) {
    const tau = layout.docks.flatMap((d, i) => { if (!t.docks[i].ship) return []; const p = toWorld(...shipSpot(ctx, uvOf(d), i, t.docks[i].ship)); return [vatTron(p.x, p.z, 0.8, 0.8)]; });
    anhSang.bong(cam, noiSang, [...lop('L1').filter((d) => !/^(Vách|Trụ)/.test(d.ten)).map((d) => vatCua(d.entry.room.foot, d.entry.room.h)), ...tau, ...(truyen ? [] : [{ ...vatTron(t.player.x, t.player.z, 0.2, 1), nguoi: true }])], time);
  }

  const spot = promptSpot(layout, t.prompt);
  const ket = t.prompt?.kind === 'dock' && t.docks[t.prompt.i].needsReset; // dock kẹt đã có dấu riêng
  if (spot && !ket && !ngam(g, cam, 'ngam-cam', spot.x, spot.z, nhip(time))) ring(g, cam, spot.x, spot.z, 0.75 + 0.05 * Math.sin(time * 8), { stroke: AMBER, width: 4 });

  const items = [];
  const add = (p, draw) => items.push({ depth: P.depth(p.x, p.z), draw });

  const { fab, stash, cooling: cool, waste } = layout;
  // Vách thấp và trụ góc phía gần camera vẽ sau cùng, như vachGan.
  const gan = (d) => /^(Vách gần|Trụ góc)/.test(d.ten);
  for (const d of lop('L1').filter((v) => !gan(v))) {
    const v = vatCua(d.entry.room.foot);
    add(v, () => {
      veTam(d);
      if (d.ten.startsWith('Khay') && t.waste > 0) prism(g, cam, box(waste.x, waste.z, 0.62, 0.62), (0.7 * t.waste) / 100, '#9A8F4A', { y0: 0.12 });
      if (d.ten.startsWith('Máy chế') && t.overheated) giuSang(() => nong(g, cam, v, giamChuyenDong() || !mucDen() ? 0.5 : 0.45 + 0.2 * Math.sin(time * 5)));
    });
  }
  if (!co) add(fab, () => dat(cam, 'PORT-FAB', fab, t.overheated ? 'hot' : null) || prism(g, cam, box(fab.x, fab.z, 1.2, 1.2), 1.2, t.overheated ? '#B0524A' : '#5C6B9A'));
  layout.counter.forEach((p, i) => add(p, () => {
    if (!co && !dat(cam, 'PORT-COUNTER', p)) prism(g, cam, box(p.x, p.z, 0.8, 0.8), 0.5, '#4B5680');
    if (t.counter[i] && !mayManCham()) giuSang(() => goods(g, cam, p, t.counter[i], 0.5));
  }));
  if (!co) add(stash, () => dat(cam, 'PORT-STASH', stash) || prism(g, cam, box(stash.x, stash.z, 1, 0.8), 0.5, '#6B5A40'));
  if (!co) add(cool, () => dat(cam, 'PORT-COOL', cool) || cylinder(g, cam, cool.x, cool.z, 0.45, 0.9, '#4FA8C8'));
  if (!co) add(waste, () => {
    if (dat(cam, 'PORT-WASTE', waste, t.waste >= 60 ? 'full' : null)) return;
    prism(g, cam, box(waste.x, waste.z, 0.9, 0.9), 0.3, '#5A5248');
    if (t.waste > 0) prism(g, cam, box(waste.x, waste.z, 0.7, 0.7), (0.7 * t.waste) / 100, '#9A8F4A', { y0: 0.3 });
  });

  // Khung dock ôm chỗ tàu đậu, tách phần trước để tàu nằm lọt giữa.
  if (!co) layout.docks.forEach((d, i) => {
    const cho = toWorld(...shipSpot(ctx, uvOf(d), i, { state: 'waiting' }));
    const ten = ['len', 'phai', 'xuong'][i];
    items.push({ depth: P.depth(cho.x, cho.z) + 1.3, draw: () => dat(cam, 'PORT-DOCK', cho, ten) });
    items.push({ depth: P.depth(cho.x, cho.z) - 1.3, draw: () => dat(cam, 'PORT-DOCK', cho, `${ten}_truoc`) });
  });
  t.docks.forEach((dock, i) => {
    if (!dock.ship || truyen) return;
    const p = toWorld(...shipSpot(ctx, uvOf(layout.docks[i]), i, dock.ship));
    const color = SHIPS[dock.ship.type] ?? SHIPS.TA02;
    const along = i === 1 ? 90 : 0; // thân tàu nằm song song mép sàn
    add(p, () => {
      let xong = false;
      const mon = dock.ship.key && parseKey(dock.ship.key).productId;
      // Hình dọc là hình thường lật ngang, nên lớp chỗ hỏng lật theo.
      const dang = (goc) => ({ ...dangTau(goc, dock.ship, mon, time, giamChuyenDong(), t.time - (dock.ship.giaoLuc ?? t.time)), lat: i === 1 });
      giuSang(() => { xong = dat(cam, `PORT-${dock.ship.type}`, p, null, 'ship', dang); });
      if (xong) return;
      prism(g, cam, box(p.x, p.z, 2.4, 1.2, along), 0.7, color);
      prism(g, cam, box(p.x, p.z, 0.9, 0.6, along), 0.4, shade(color, 1.25), { y0: 0.7 });
    });
  });

  const me = t.player;
  let tayO = null;
  if (!truyen) add(me, () => {
    const model = coModel(ctx);
    const truoc = (d) => ({ x: me.x + me.faceX * d, z: me.z + me.faceZ * d });
    // Có model thì ôm hàng trước ngực, quay lưng lại camera thì thân che hàng. Vẽ trụ thì hàng nằm trên đầu.
    const cho = ctx.render?.nhanVat?.hang ?? { truoc: 0.27, cao: 0.36 }; // người có xương thì thùng nằm đúng giữa hai bàn tay
    const hang = () => { if (t.hand) tayO = goods(g, cam, model ? truoc(cho.truoc) : me, t.hand, model ? cho.cao : 1.05); };
    const quayLung = model && P.depth(me.faceX, me.faceZ) > 0;
    // Quay lưng thì vạch hướng cũng nằm sau thân, không đè lên lưng.
    const vach = () => {
      const [a, b] = [truoc(model ? 0.4 : 0), truoc(0.8)].map((p) => cam.toScreen(p.x, p.z, model ? 0.05 : 1));
      g.strokeStyle = mauNguoi();
      g.lineWidth = 5;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    };
    giuSang(() => {
      if (quayLung) { vach(); hang(); }
      if (!veNguoi(ctx, g, cam, me, time, { bo: 'tram', dung: true, tay: t.hand ? 1 : 0 })) cylinder(g, cam, me.x, me.z, 0.4, 1, MAU.player);
      if (!quayLung) { vach(); hang(); }
    }, me);
  });

  items.sort((a, b) => b.depth - a.depth); // xa vẽ trước
  for (const item of items) item.draw();
  vachGan();
  lop('L1').filter(gan).forEach(veTam);
  const den = lop('sang').filter((d) => coTau(d.ten));
  g.save();
  // Quầy hay vách đứng trước người thì đèn của nó vẫn sáng đủ, không in hình người đang khuất.
  const [sauNguoi, sauVat] = [P.depth(me.x, me.z), (d) => { const v = vatCua(d.entry.room.foot); return P.depth(v.x, v.z); }];
  const khuat = (c) => { for (const d of lop('L1')) if (gan(d) || sauVat(d) < sauNguoi) veLen(c, d); };
  giuNguoi(ctx, g, () => { g.globalCompositeOperation = 'lighter'; den.forEach(veTam); g.globalCompositeOperation = 'source-over'; }, false, [], khuat);
  g.restore();
  // Vẽ trước phu() như tàu khách thường, vẽ sau thì không ăn đèn bến nên xỉn hơn.
  const vip = truyen || (t.gheVip && tauVip(ctx, t.gheVip, 0, true));
  if (vip) giuSang(() => dat(cam, vip.key, toWorld(vip.u, vip.v), vip.state, 'ship'));
  if (noiSang) anhSang.phu(cam, noiSang, { phong: () => [[-U, -V], [U, -V], [U, V], [-U, V]], phat: den }, time);
  sauCanh?.();
  if (truyen) return; // tàu khách VIP lơ lửng trên mọi thứ, không cập, không chiếm dock. Không HUD, không người, không thẻ
  // G80: dock chưa sửa, van làm mát và máy nén tối đèn.
  if (t.docks.some((d) => d.closed)) for (const [p, r] of [...t.docks.filter((d) => d.closed).map((d) => [layout.docks[d.index], 2.4]), [layout.cooling, 1.4], [layout.waste, 1.4]]) toiDen(g, cam, p, r);
  if (t.hold && t.prompt?.kind !== 'recharge') { // nạp năng lượng có thanh riêng trên đầu người, kèm vùng sáng
    const { i, diem } = t.hold;
    const va = t.hold.type === 'service' && viTriDiem(i, t.docks[i].ship.service.diem[diem].lech, SO_TAM.dichVu.dauNgoaiMep); // vá vỏ: vòng ôm dấu điểm hở, không che người
    const s = va ? cam.toScreen(va.x, va.z, 0.35) : cam.toScreen(me.x, me.z, 0.5);
    holdRing(g, s.x, s.y, va ? 34 : 62 * cam.scale(), t.hold.progress);
  }
  // Thẻ và lời thoại bám chỗ tàu đậu, không trôi theo tàu lúc cập và rời. Tạm dừng thì ẩn cùng HUD.
  if (!ctx.debug?.paused) veChuCang(g, cam, ctx, layout.docks.map((d, i) => toWorld(...shipSpot(ctx, uvOf(d), i, { state: 'waiting' }))), tayO, (ve) => giuNguoi(ctx, g, ve, false, [], null, true));
}
