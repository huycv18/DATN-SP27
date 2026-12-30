// Giờ giao thương (Dev 2). Số đọc từ config/chuong-1 qua napC1, người chơi giả chỉ bấm phím như thật.
import { readFileSync } from 'node:fs';
import { test, assert, gan, busGia } from './khung.mjs';
import * as trade from '../src/trade/index.mjs';
import { huongCang } from './bot.mjs';
import { products, planMenu, price, stageOf, phePhai, toWorld, toScreen } from '../src/trade/menu.mjs';
import { LOAI, taoViec, viTriDiem, vungSang } from '../src/trade/dich-vu.mjs';
import { createRng } from '../src/core/rng.mjs';
import { SO_TAM } from '../src/trade/so-tam.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';

const DT = 1 / 50;
const C1 = await napC1();
const mau = (speciesId, live, star, uid) => ({ uid, speciesId, live, star, kg: 1 });
const KHO = () => ({
  items: { 'RES-101': 100, 'RES-102': 100, 'RES-103': 100, 'RES-105': 100 },
  specimens: [mau('DL-G01', true, 2, 'a'), mau('DL-G01', true, 2, 'b'), mau('DL-G01', false, 0, 'c')],
});

function tao({ milestones = { 'C1.8': 3 }, flags = {}, storage = KHO(), day = 4 } = {}) {
  const rooms = { KH04: true, KH05: true, KH06: true, KH07: true };
  const ctx = { c1: C1, events: busGia(), input: {}, game: { saveSeed: 7, day, milestones, flags, storage, rooms, equipment: {} } };
  trade.init(ctx);
  return ctx;
}
function mo(ctx, menu) {
  const p = planMenu(ctx, menu);
  assert.equal(p.ok, true, p.lyDo);
  ctx.game.storage = p.storage;
  ctx.events.emit('trade:start', { menu, stage: stageOf(ctx), fromStock: p.fromStock });
  return ctx.trade;
}
const chay = (ctx, n = 1, input = {}) => {
  for (let i = 0; i < n; i++) {
    ctx.input = { moveX: 0, moveZ: 0, ...input, ...(i ? { interact: false } : {}) };
    trade.step(ctx, DT);
  }
};
const toi = (ctx, cho) => { Object.assign(ctx.trade.player, { x: cho.x, z: cho.z }); };
const bam = (ctx) => { chay(ctx, 1, {}); chay(ctx, 1, { interact: true, interactHeld: true }); chay(ctx, 1, {}); };
const cho = (ctx, dk, gioiHan = 20000) => { let i = 0; while (!dk() && i++ < gioiHan) chay(ctx); assert.ok(dk(), 'chờ quá lâu'); };
const ketThuc = (ctx) => ctx.events.log.find((e) => e.ten === 'trade:end')?.data;
const MENU = [{ key: 'CGO-101', qty: 10 }, { key: 'CGO-115', qty: 8 }, { key: 'CGO-116', qty: 6 }, { key: 'CGO-161:2', qty: 2 }];

test('menu: dùng hàng tồn trước, trừ nguyên liệu phần thiếu, mẫu đúng phẩm cấp', () => {
  const ctx = tao({ storage: { items: { 'RES-101': 30, 'RES-103': 2, 'CGO-101': 3 }, specimens: KHO().specimens } });
  const p = planMenu(ctx, [{ key: 'CGO-101', qty: 10 }, { key: 'CGO-161:2', qty: 2 }]);
  assert.equal(p.ok, true);
  assert.deepEqual(p.fromStock, { 'CGO-101': 3 });
  assert.equal(p.storage.items['RES-101'], 2);
  assert.deepEqual(p.storage.specimens.map((s) => s.uid), ['c']);
  assert.equal(ctx.game.storage.items['RES-101'], 30, 'planMenu không sửa kho');
  const thieu = planMenu(ctx, [{ key: 'CGO-101', qty: 20 }]);
  assert.equal(thieu.ok, false);
  assert.deepEqual(thieu.missing, [{ itemId: 'RES-101', qty: 38 }]);
  assert.equal(planMenu(ctx, []).ok, false);
  assert.equal(products(ctx).find((x) => x.key === 'CGO-161:2').max, 2);
  gan(price(ctx, 'CGO-161:2'), 50);
});

test('bố cục: trục máy sang dock chạy theo +X, phòng thẳng trục map (GDM xoay cảng 2026-12-24)', () => {
  const a = toWorld(-5, 0);
  const b = toWorld(6, 0);
  assert.ok(b.x > a.x && b.z === a.z);
  gan(toScreen(b.x, b.z).u, 6);
});

test('hướng dẫn: Tikko đặt một phế liệu, hết kiên nhẫn thì đặt lại, giao xong phiên đóng', () => {
  const ctx = tao({ milestones: {}, storage: { items: {}, specimens: [] } });
  assert.equal(stageOf(ctx), 'tutorial');
  const t = mo(ctx, [{ key: 'CGO-101', qty: 1 }]);
  cho(ctx, () => t.orders.length === 1);
  const ship = t.docks.find((d) => d.ship).ship;
  assert.equal(ship.type, 'TA01');
  chay(ctx, 60 / DT);
  assert.equal(t.orders.length, 1, 'không phạt, đơn còn đó');
  const o = t.counter.indexOf('CGO-101');
  assert.ok(o >= 0);
  toi(ctx, t.layout.counter[o]);
  bam(ctx);
  assert.equal(t.hand, 'CGO-101');
  toi(ctx, t.layout.docks[ship.dock]);
  bam(ctx);
  assert.equal(ship.state, 'done');
  const gio = t.time;
  chay(ctx, 4.9 / DT);
  assert.equal(ship.state, 'done', 'đứng đủ hai ô bong bóng: 2 giây trả Tally, 3 giây đưa hình');
  assert.equal(t.time, gio, 'đồng hồ phiên dừng trong lúc đó');
  chay(ctx, 0.2 / DT);
  assert.equal(ship.state, 'undocking');
  assert.ok(t.time > gio);
  cho(ctx, () => t.state === 'report');
  const kq = ketThuc(ctx);
  assert.equal(kq.tally, 35);
  assert.equal(kq.report.delivered, true);
  assert.equal(kq.report.done, 1);
});

test('GD-166: đã có Linh thì đơn hướng dẫn giữ nhịp cũ, đậu 1 giây và đồng hồ vẫn chạy', () => {
  const ctx = tao({ milestones: { 'C1.6': 1 }, storage: { items: {}, specimens: [] } });
  const t = mo(ctx, [{ key: 'CGO-101', qty: 1 }]);
  cho(ctx, () => t.orders.length === 1);
  const ship = t.docks.find((d) => d.ship).ship;
  t.hand = 'CGO-101';
  toi(ctx, t.layout.docks[ship.dock]);
  bam(ctx);
  const gio = t.time;
  chay(ctx, 1.1 / DT);
  assert.equal(ship.state, 'undocking');
  assert.ok(t.time > gio + 1);
});

test('giao sai thì tàu không nhận, hàng còn trên tay, cất được vào ô cất', () => {
  const ctx = tao();
  const t = mo(ctx, [{ key: 'CGO-101', qty: 1 }]);
  cho(ctx, () => t.orders.length === 1);
  t.hand = 'CGO-115';
  toi(ctx, t.layout.docks[t.orders[0].dock]);
  bam(ctx);
  assert.equal(t.hand, 'CGO-115');
  toi(ctx, t.layout.stash);
  bam(ctx);
  assert.equal(t.hand, null);
  assert.equal(t.stash['CGO-115'], 1);
});

test('máy nóng lên, đầy khay thì đứng; làm mát và nén thì chạy lại', () => {
  const ctx = tao();
  const t = mo(ctx, [{ key: 'CGO-101', qty: 20 }]);
  cho(ctx, () => !!t.fab.job);
  chay(ctx, 5 / DT);
  gan(t.heat, 15, 1);
  t.waste = 100;
  t.heat = 100;
  t.overheated = true;
  const tienDo = t.fab.job?.progress ?? 0;
  chay(ctx, 1);
  gan(t.fab.job.progress, tienDo, 1e-6);
  toi(ctx, t.layout.cooling);
  chay(ctx, 2.5 / DT, { interactHeld: true });
  assert.ok(t.heat < 70);
  assert.equal(t.stats.cooled, true);
  toi(ctx, t.layout.waste);
  chay(ctx, 1, {});
  chay(ctx, 2.6 / DT, { interactHeld: true });
  assert.ok(t.waste < 100);
  assert.equal(t.stats.disposed, true);
});

// Phiên giai đoạn 2, tàu đầu tiên đang chờ hàng và mời một dịch vụ loại kind.
function coDichVu(kind, { when = 'pre', them = {} } = {}) {
  const ctx = tao({ flags: { disposed: true, cooled: true } });
  assert.equal(stageOf(ctx), 2);
  const t = mo(ctx, [{ key: 'CGO-101', qty: 10 }]);
  cho(ctx, () => t.orders.length === 1);
  const dock = t.orders[0].dock;
  const { ship } = t.docks[dock];
  const rieng = { recharge: { muc: 0, tam: 0.75 }, hull: { diem: [-1.5, 0.5, 1.5].map((lech) => ({ lech, xong: false })) }, diag: { loi: 4, sai: 0 } }[kind];
  ship.service = { kind, when, state: 'offered', wait: 0, patience: 25, ...rieng, ...them };
  t.orders[0].patience = t.orders[0].patienceMax = 999; // đủ giờ để thử thao tác
  if (when === 'post') { t.reserved = {}; t.orders.length = 0; Object.assign(ship, { state: 'done', orderId: null }); }
  toi(ctx, t.layout.docks[dock]);
  return { ctx, t, ship, dock, xa: () => { toi(ctx, t.layout.fab); chay(ctx); }, gan: () => { toi(ctx, t.layout.docks[dock]); chay(ctx); } };
}
const nhanDv = (d) => { bam(d.ctx); assert.equal(d.ship.service.state, 'accepted'); };
const giuE = (ctx, giay) => chay(ctx, Math.round(giay / DT), { interactHeld: true });

test('Nạp năng lượng: thả trong vùng sáng được 20 Tally, thả sai chờ 0,5 giây và đổi vùng, bước ra thì về 0', () => {
  const d = coDichVu('recharge');
  const { ctx, t } = d;
  nhanDv(d);
  giuE(ctx, 1);
  gan(t.docks[d.dock].ship.service.muc, 0.4, 1e-6);
  gan(t.hold.progress, 0.4, 1e-6);
  chay(ctx);
  let dv = d.ship.service;
  assert.deepEqual([dv.state, dv.muc, dv.wait > 0], ['accepted', 0, true], 'thả non là trượt');
  assert.notEqual(dv.tam, 0.75);
  assert.ok(dv.tam >= 0.6 && dv.tam <= 0.85);
  giuE(ctx, 0.4);
  assert.equal(dv.muc, 0, 'đang nghỉ thì thanh chưa dâng');
  giuE(ctx, 5);
  assert.equal(dv.muc, 1, 'giữ quá thì đầy thanh, chờ thả');
  chay(ctx);
  assert.equal(dv.muc, 0, 'đầy thanh cũng là trượt');
  chay(ctx, 30);
  giuE(ctx, 1);
  d.xa();
  assert.deepEqual([dv.muc, dv.wait <= 0, dv.state], [0, true, 'accepted'], 'bước ra giữa chừng không tính là thả sai');
  d.gan();
  dv.tam = 0.75;
  giuE(ctx, 0.75 / 0.4);
  const rp = t.stats.rp;
  chay(ctx);
  assert.deepEqual([t.stats.services, t.stats.rp, d.ship.service.state, d.ship.state], [20, rp + 1, 'done', 'waiting']);
  assert.equal(ctx.game.flags.dichVu.recharge, 'xong');
});

test('Vá vỏ: vá thứ tự tùy ý, đứng giữa dock không vá được, điểm đã vá giữ nguyên khi rời ra', () => {
  const d = coDichVu('hull');
  const { ctx, t, ship, dock } = d;
  nhanDv(d);
  const dv = ship.service;
  assert.equal(t.prompt, null, 'đứng ở giữa dock thì phải bước tới điểm hở');
  const va = (k, giay) => { toi(ctx, viTriDiem(dock, dv.diem[k].lech)); chay(ctx); giuE(ctx, giay); chay(ctx); };
  va(2, 1.22);
  assert.deepEqual(dv.diem.map((x) => x.xong), [false, false, true]);
  va(0, 0.8);
  assert.equal(dv.diem[0].xong, false, 'thả sớm thì điểm đó làm lại');
  d.xa();
  chay(ctx, 50);
  assert.deepEqual(dv.diem.map((x) => x.xong), [false, false, true]);
  va(0, 1.22);
  assert.equal(t.stats.services, 0);
  va(1, 1.22);
  assert.deepEqual([t.stats.services, ship.service.state], [20, 'done']);
});

test('Chẩn đoán: nhận là mở bảng, chọn sai chờ 0,5 giây, đóng hay bước ra thì bấm E mở lại, chuột và phím như nhau', () => {
  const d = coDichVu('diag');
  const { ctx, t, ship, dock } = d;
  nhanDv(d);
  assert.equal(t.board, dock);
  chay(ctx, 1, { slot: 2 });
  assert.deepEqual([ship.service.sai, ship.service.wait > 0, ship.service.state], [2, true, 'accepted']);
  chay(ctx, 1, { slot: 4 });
  assert.equal(ship.service.state, 'accepted', 'đang nghỉ thì chưa nhận lựa chọn');
  chay(ctx, 30);
  ctx.events.emit('trade:board', { dong: true });
  assert.equal(t.board, null);
  chay(ctx, 1, { slot: 4 });
  assert.equal(ship.service.state, 'accepted', 'bảng đóng thì phím số không làm gì');
  bam(ctx);
  assert.equal(t.board, dock);
  d.xa();
  assert.equal(t.board, null, 'bước ra là đóng bảng');
  d.gan();
  bam(ctx);
  ctx.events.emit('trade:board', { pick: 5 });
  assert.equal(ship.service.sai, 5);
  chay(ctx, 30);
  ctx.events.emit('trade:board', { pick: 4 });
  assert.deepEqual([t.stats.services, ship.service.state, t.board], [20, 'done', null]);
  const phim = coDichVu('diag');
  nhanDv(phim);
  chay(phim.ctx, 1, { slot: 4, interact: true, interactHeld: true });
  assert.deepEqual([phim.t.stats.services, phim.ship.service.state], [20, 'done']);
});

test('bảng B10, cả ba loại: từ chối và hết giờ, trước giao và sau giao', () => {
  for (const kind of LOAI) {
    let d = coDichVu(kind);
    let rp = d.t.stats.rp;
    chay(d.ctx, 5, { recallHeld: true });
    assert.equal(d.ship.service.state, 'offered', 'F là về trạm, không từ chối');
    chay(d.ctx, 1, { decline: true });
    assert.deepEqual([d.ship.service.state, d.ship.state, d.t.stats.rp, d.t.stats.services], ['declined', 'waiting', rp, 0], `${kind}: từ chối trước giao`);

    d = coDichVu(kind);
    nhanDv(d);
    rp = d.t.stats.rp;
    d.t.orders[0].patience = 0.1;
    chay(d.ctx, 10);
    assert.deepEqual([d.ship.state, d.t.stats.rp], ['undocking', rp - 4], `${kind}: hết kiên nhẫn trước giao chỉ trừ phần đơn`);
    assert.equal(d.t.board, null);

    d = coDichVu(kind, { when: 'post' });
    rp = d.t.stats.rp;
    chay(d.ctx, 1, { decline: true });
    assert.deepEqual([d.ship.state, d.t.stats.rp], ['undocking', rp], `${kind}: từ chối sau giao`);

    d = coDichVu(kind, { when: 'post', them: { patience: 1 } });
    chay(d.ctx, 60);
    assert.deepEqual([d.ship.state, d.t.stats.rp], ['undocking', rp], `${kind}: không bấm gì như từ chối`);

    d = coDichVu(kind, { when: 'post', them: { patience: 1 } });
    nhanDv(d);
    chay(d.ctx, 60);
    assert.deepEqual([d.ship.state, d.t.stats.rp, d.t.stats.services, d.t.board], ['undocking', rp - 2, 0, null], `${kind}: đã nhận mà hết giờ`);
  }
});

test('ra dịch vụ: ba loại đầu mỗi loại một lần, sau đó đều nhau, điểm hở cách ít nhất 1 u và tới được, luồng số của tàu và đơn không đổi', () => {
  const dem = { recharge: 0, hull: 0, diag: 0 };
  const rng = createRng(5);
  for (let k = 0; k < 3000; k++) dem[rng.pick(LOAI)]++;
  for (const k of LOAI) assert.ok(Math.abs(dem[k] / 3000 - 1 / 3) < 0.04, `${k} ${dem[k]}`);
  const soDiem = new Set();
  for (let k = 0; k < 300; k++) {
    const { diem } = taoViec(rng, 'hull');
    soDiem.add(diem.length);
    diem.slice(1).forEach((x, i) => assert.ok(x.lech - diem[i].lech >= 1));
    const nap = taoViec(rng, 'recharge');
    assert.ok(nap.tam >= 0.6 && nap.tam <= 0.85);
    const { loi } = taoViec(rng, 'diag');
    assert.ok(loi >= 1 && loi <= 6);
  }
  assert.deepEqual([...soDiem].sort(), [2, 3, 4]);

  // Chạy nhiều phiên trên cùng một bản lưu, ghi loại theo thứ tự ra.
  const flags = { disposed: true, cooled: true };
  const loai = [];
  const tau = [];
  for (let day = 4; day < 14; day++) {
    const ctx = tao({ flags, day });
    const t = mo(ctx, MENU);
    const da = new Set();
    let n = 0;
    while (t.state === 'open' && n++ < 20000) {
      chay(ctx);
      for (const { ship } of t.docks) if (ship?.service && !da.has(ship.id)) { da.add(ship.id); loai.push(ship.service.kind); }
      if (n === 2000) tau.push(t.orders.map((o) => [o.key, o.patienceMax]));
    }
  }
  assert.deepEqual(loai.slice(0, 3), LOAI);
  // Không có dịch vụ thì đơn vẫn y hệt: việc của dịch vụ lấy số từ luồng riêng.
  const ctx = tao({ flags: { disposed: true, cooled: true, dichVu: { recharge: 'xong', hull: 'xong', diag: 'xong' } }, day: 4 });
  const t = mo(ctx, MENU);
  chay(ctx, 2000);
  assert.deepEqual(t.orders.map((o) => [o.key, o.patienceMax]), tau[0]);

  const di = tao();
  mo(di, MENU);
  for (const i of [0, 1, 2]) for (const lech of [-1.5, -0.5, 0.5, 1.5]) {
    const p = viTriDiem(i, lech);
    Object.assign(di.trade.player, toWorld(-1.6, 0));
    const tam = Math.hypot(p.x - di.trade.layout.docks[i].x, p.z - di.trade.layout.docks[i].z);
    for (let k = 0; k < 400; k++) { const me = di.trade.player; const x = p.x - me.x; const z = p.z - me.z; const xa = Math.hypot(x, z); if (xa < 0.7) break; chay(di, 1, { moveX: x / xa, moveZ: z / xa }); }
    assert.ok(Math.hypot(p.x - di.trade.player.x, p.z - di.trade.player.z) <= 1.1, `dock ${i + 1} điểm ${lech}, cách tâm ${tam.toFixed(1)}`);
  }
});

// Làm dịch vụ bằng đúng phím của người chơi.
function lamDichVu(ctx, dock, dv) {
  const t = ctx.trade;
  const nhip = ctx.tick % 6 === 0;
  const diem = dv.state === 'accepted' && dv.kind === 'hull' ? dv.diem.find((d) => !d.xong) : null;
  const dich = diem ? viTriDiem(dock.index, diem.lech) : t.layout.docks[dock.index];
  const d = Math.hypot(dich.x - t.player.x, dich.z - t.player.z);
  if (diem ? d > 0.6 : huongCang(t.player, dich)) return diem && Math.hypot(t.player.x - t.layout.docks[dock.index].x, t.player.z - t.layout.docks[dock.index].z) < 2.2 ? { moveX: (dich.x - t.player.x) / d, moveZ: (dich.z - t.player.z) / d } : huongCang(t.player, t.layout.docks[dock.index]) ?? {};
  if (dv.state === 'offered' || (dv.kind === 'diag' && t.board === null)) return { interact: nhip, interactHeld: nhip };
  if (dv.kind === 'diag') return { slot: nhip ? 1 + ((ctx.tick / 6) % 6) : 0 };
  if (!t.hold && nhip) return {}; // nhả E sau khi nhận hay sau mỗi điểm
  return dv.kind === 'recharge' && dv.muc >= vungSang(dv)[0] + 0.05 ? {} : { interactHeld: true };
}

// Máy chơi: đi bằng phím, dọn khi cần, giao đơn gấp nhất.
function mayChoi(ctx) {
  const t = ctx.trade;
  const L = t.layout;
  let dich = null;
  let giu = false;
  const don = [...t.orders].sort((a, b) => a.patience - b.patience);
  if (t.hand) {
    const o = don.find((x) => x.key === t.hand);
    dich = o ? L.docks[o.dock] : L.stash;
  } else if (t.waste >= 70) { dich = L.waste; giu = true; } else if (t.heat >= 75 || (giu && t.heat > 20)) { dich = L.cooling; giu = true; } else {
    const o = don.find((x) => t.counter.includes(x.key));
    const ket = t.docks.find((d) => d.needsReset);
    const dv = t.docks.find((d) => d.ship?.service && ['offered', 'accepted'].includes(d.ship.service.state));
    if (o) dich = L.counter[t.counter.indexOf(o.key)];
    else if (ket) { dich = L.docks[ket.index]; giu = true; } else if (dv) return lamDichVu(ctx, dv, dv.ship.service);
  }
  if (!dich) return {};
  const h = huongCang(t.player, dich);
  if (h) return h;
  if (giu) return { interactHeld: true };
  const bamLai = ctx.tick % 6 === 0;
  return { interact: bamLai, interactHeld: bamLai };
}
function choiHet(ctx) {
  ctx.tick = 0;
  while (ctx.trade.state === 'open' && ctx.tick < 20000) { ctx.tick++; chay(ctx, 1, mayChoi(ctx)); }
  return ketThuc(ctx);
}

test('phiên thường chạy đủ, nguyên liệu và Tally trước sau khớp', () => {
  for (const [flags, day] of [[{}, 4], [{ disposed: true, cooled: true }, 5]]) {
    const ctx = tao({ flags, day });
    mo(ctx, MENU);
    const kq = choiHet(ctx);
    const t = ctx.trade;
    console.log(`    stage ${stageOf(ctx)}: giao ${kq.report.done}/${kq.report.taken}, ${kq.tally} Tally (hàng ${kq.report.goods}, tip ${kq.report.tips}, dịch vụ ${kq.report.services}), RP ${kq.rp}, bỏ hàng chờ ${kq.report.queueLeft}, đóng lúc ${t.time.toFixed(0)} giây`);
    assert.equal(t.state, 'report');
    assert.ok(t.time <= 300 + DT);
    assert.ok(kq.report.done >= 8, `giao được ${kq.report.done}`);
    for (const { key, qty } of MENU) {
      const con = (kq.sold[key] ?? 0) + (kq.leftover[key] ?? 0) + (kq.report.lost[key] ?? 0);
      assert.equal(con, qty, `${key}: bán ${kq.sold[key] ?? 0}, về kho ${kq.leftover[key] ?? 0}, mất ${kq.report.lost[key] ?? 0}`);
    }
    gan(kq.report.goods, Object.entries(kq.sold).reduce((s, [k, n]) => s + price(ctx, k) * n, 0));
    assert.equal(kq.tally, kq.report.goods + kq.report.tips + kq.report.services);
  }
});

test('bỏ mặc cả phiên: hết giờ hoặc hết tàu thì đóng, hàng vẫn khớp, không trừ Tally', () => {
  const ctx = tao();
  mo(ctx, MENU);
  let n = 0;
  while (ctx.trade.state === 'open' && n++ < 20000) chay(ctx);
  const kq = ketThuc(ctx);
  assert.equal(kq.tally, 0);
  assert.ok(kq.rp < 0);
  for (const { key, qty } of MENU) assert.equal((kq.leftover[key] ?? 0) + (kq.report.lost[key] ?? 0), qty, key);
});

test('cùng seed và cùng phím ra cùng kết quả', () => {
  const chayMot = () => { const ctx = tao({ flags: { disposed: true, cooled: true } }); mo(ctx, MENU); return JSON.stringify(choiHet(ctx)); };
  assert.equal(chayMot(), chayMot());
});

test('ghép thật qua createWorld: where là port thì chỉ cảng chạy', async () => {
  const { createWorld } = await import('../src/core/world.mjs');
  const { docJson } = await import('./khung.mjs');
  const game = await import('../src/game/index.mjs');
  const { ctx, step } = await createWorld(docJson('../ban-giao/greybox-web/greybox-map.json'), { seed: 1 });
  assert.equal(game.choiMoi(ctx, { seed: 1 }).ok, true);
  const p = planMenu(ctx, [{ key: 'CGO-101', qty: 1 }]);
  assert.equal(p.ok, true, p.lyDo);
  ctx.game.storage = p.storage;
  ctx.game.where = 'port';
  ctx.events.emit('trade:start', { menu: [{ key: 'CGO-101', qty: 1 }], stage: stageOf(ctx), fromStock: p.fromStock });
  const x = ctx.player.x;
  for (let i = 0; i < 500; i++) step({ moveX: 1 });
  assert.equal(ctx.trade.state, 'open');
  assert.equal(ctx.trade.orders.length, 1);
  assert.equal(ctx.player.x, x, 'người ngoài không gian đứng yên');
});

test('bốn luật dịch vụ của GDM: trước giao đồng hồ đơn vẫn chạy, sau giao đồng hồ riêng, hỏng không lấy lại tiền hàng', () => {
  const ctx = tao({ flags: { disposed: true, cooled: true } });
  const t = mo(ctx, [{ key: 'CGO-101', qty: 10 }]);
  cho(ctx, () => t.orders.length === 1);
  const order = t.orders[0];
  const ship = t.docks[order.dock].ship;
  ship.service = { kind: 'recharge', when: 'pre', state: 'accepted', wait: 0, muc: 0, tam: 0.75, patience: 25 };
  const truoc = order.patience;
  chay(ctx, 2 / DT);
  gan(truoc - order.patience, 2, 1e-6);
  t.hand = 'CGO-101';
  toi(ctx, t.layout.docks[ship.dock]);
  bam(ctx);
  assert.equal(ship.service.when, 'post', 'dịch vụ đã nhận chuyển sang đồng hồ sau giao');
  const hang = t.stats.goods;
  const rp = t.stats.rp;
  assert.equal(hang, 35);
  Object.assign(t.player, t.layout.fab);
  chay(ctx, 25 / DT + 5);
  assert.equal(t.stats.goods, hang);
  assert.equal(t.stats.rp, rp - 2);
});

// Phím thật gửi interact ở bước đầu rồi interactHeld các bước sau, chay() với cả hai cờ làm đúng như vậy.
test('bấm E rồi giữ: nén, làm mát, làm dịch vụ chạy được. Nhận dịch vụ thì phải nhả E rồi mới làm', () => {
  const bamGiu = (ctx, giay) => { chay(ctx, 1, {}); chay(ctx, Math.round(giay / DT), { interact: true, interactHeld: true }); };
  const ctx = tao({ flags: { disposed: true, cooled: true } });
  const t = mo(ctx, [{ key: 'CGO-101', qty: 10 }]);
  cho(ctx, () => t.orders.length === 1);

  t.waste = 50;
  toi(ctx, t.layout.waste);
  bamGiu(ctx, 10);
  assert.ok(t.waste < 50, `chất thải ${t.waste}`);

  t.heat = 80;
  toi(ctx, t.layout.cooling);
  bamGiu(ctx, 1);
  assert.ok(t.heat < 80, `nhiệt ${t.heat.toFixed(1)}`);

  const ship = t.docks[t.orders[0].dock].ship;
  ship.service = { kind: 'recharge', when: 'pre', state: 'offered', wait: 0, muc: 0, tam: 0.75, patience: 25 };
  toi(ctx, t.layout.docks[ship.dock]);
  bamGiu(ctx, 2);
  assert.equal(ship.service.state, 'accepted');
  assert.equal(ship.service.muc, 0, 'còn giữ từ lúc nhận thì chưa làm');
  bamGiu(ctx, 0.75 / 0.4);
  chay(ctx, 1);
  assert.equal(ship.service.state, 'done');
});

test('đồ ở cảng chặn người: trượt dọc cạnh, không lọt vào khối, chỗ nào cũng tới được', () => {
  const ctx = tao();
  mo(ctx, MENU);
  const me = ctx.trade.player;
  const uv = () => toScreen(me.x, me.z);
  const di = (u, v, mu, mv, n) => {
    Object.assign(me, toWorld(u, v));
    const h = toWorld(mu, mv);
    for (let i = 0; i < n; i++) chay(ctx, 1, { moveX: h.x, moveZ: h.z });
    return uv();
  };
  const thang = di(-1.5, 0.5, -1, 0, 60);
  gan(thang.u, -3.1 + 0.3 + 0.4, 1e-6, 'đi thẳng vào quầy thì đứng ở mặt quầy');
  const cheo = di(-1.5, 1, -0.7, -0.7, 25);
  gan(cheo.u, thang.u, 0.02, 'đi chéo thì vẫn sát mặt quầy');
  assert.ok(cheo.v < 0, `trượt dọc quầy: ${cheo.v}`);
  for (const p of [...ctx.trade.layout.counter, ctx.trade.layout.stash, ctx.trade.layout.cooling, ctx.trade.layout.waste, ...ctx.trade.layout.docks]) {
    Object.assign(me, toWorld(-1.6, 0));
    let h;
    for (let i = 0; i < 600 && (h = huongCang(me, p)); i++) chay(ctx, 1, h);
    assert.equal(h, null, `không tới được ${JSON.stringify(p)}`);
  }
});

// ---- GD-166: Cảng chạy tạm (tram-va-cang.md B12b) ----

const TAM = (them = {}) => {
  const ctx = tao({ storage: { items: { 'RES-101': 60, 'RES-105': 40 }, specimens: [] }, ...them });
  Object.assign(ctx.game.rooms, { KH05: false, KH06: false, KH07: false });
  return ctx;
};

test('G79, G81: cảng tạm khi chưa đủ KH06 và KH07, chỉ CGO-101 và tối đa TempPort.MaxOrders suất', () => {
  const ctx = TAM();
  assert.equal(stageOf(ctx), 'tam');
  ctx.game.rooms.KH06 = true;
  assert.equal(stageOf(ctx), 'tam', 'mới xong một khoang thì vẫn tạm');
  ctx.game.rooms.KH07 = true;
  assert.equal(stageOf(ctx), 1);
  ctx.game.rooms.KH07 = false;
  assert.equal(planMenu(ctx, [{ key: 'CGO-101', qty: 3 }]).ok, true);
  assert.equal(planMenu(ctx, [{ key: 'CGO-101', qty: 4 }]).ok, false);
  assert.equal(planMenu(ctx, [{ key: 'CGO-116', qty: 1 }]).lyDo, 'Sửa xong cảng mới bán được');
});

test('G80, G82, G83, G84: chỉ dock 3, tàu nối nhau, bán hết thì đóng, không RP', () => {
  const ctx = TAM();
  const t = mo(ctx, [{ key: 'CGO-101', qty: 3 }]);
  assert.equal(t.duration, 180);
  assert.deepEqual(t.docks.map((d) => d.closed), [true, true, false]);
  const neo = JSON.parse(readFileSync(new URL('../anh/ui/tranh/neo-canh.json', import.meta.url), 'utf8'));
  assert.equal(neo.lop.find((l) => l.ten === 'denBao').bat.indexOf(1), SO_TAM.tempDock, 'đèn báo sáng ở cảnh trời tối là đèn của dock nhận tàu');
  const tau = [];
  for (let i = 0; i < 3; i++) {
    cho(ctx, () => t.orders.length === 1);
    assert.equal(t.docks[0].ship, null);
    assert.equal(t.docks[1].ship, null);
    tau.push(t.docks[2].ship.type);
    cho(ctx, () => t.counter.includes('CGO-101'));
    toi(ctx, t.layout.counter[t.counter.indexOf('CGO-101')]);
    bam(ctx);
    toi(ctx, t.layout.docks[2]);
    bam(ctx);
    assert.equal(t.stats.done, i + 1);
  }
  cho(ctx, () => t.state === 'report');
  assert.deepEqual(tau, ['TA01', 'TA02', 'TA02']);
  assert.equal(t.report.tam, true);
  assert.ok(t.report.tips > 0, 'tip theo luật thường');
  assert.equal(ketThuc(ctx).rp, 0);
  assert.equal(t.heat, 0);
  assert.equal(t.waste, 0);
});

test('G82, G84: lỡ đơn thì tàu sau gọi lại suất đó, tới 180 giây thì đóng và không trừ RP', () => {
  const ctx = TAM();
  const t = mo(ctx, [{ key: 'CGO-101', qty: 1 }]);
  chay(ctx, 179 / DT);
  assert.equal(t.state, 'open');
  assert.ok(t.stats.taken >= 2, 'tàu sau gọi lại được suất');
  chay(ctx, 2 / DT);
  assert.equal(t.state, 'report');
  assert.equal(ketThuc(ctx).rp, 0);
});

test('G85: điền sẵn là phế liệu dư sau việc bắt buộc kế tiếp', () => {
  const suat = (phe, rooms = {}, game = {}) => {
    const ctx = TAM({ storage: { items: { 'RES-101': phe }, specimens: [] } });
    Object.assign(ctx.game.rooms, rooms);
    Object.assign(ctx.game, game);
    return phePhai(ctx);
  };
  const xuong = suat(0).can;
  assert.ok(xuong > 0);
  assert.equal(suat(xuong + 7).suat, 1);
  assert.equal(suat(xuong + 400).suat, 3, 'trần TempPort.MaxOrders');
  assert.equal(suat(xuong - 1).suat, 0);
  assert.equal(suat(100, { KH05: true }).can, 8, 'Bộ kích nguồn');
  assert.equal(suat(100, { KH05: true }, { equipment: { 'TOL-401': 1 } }).ten, 'sửa Khoang liên lạc và Shop');
});

test('G11: Lõi lọc khí cần cả mẫu và quặng, Cáp kéo tàu tranh quặng', () => {
  const storage = KHO();
  storage.items['RES-103'] = 2;
  const ctx = tao({ storage });
  const loi = { key: 'CGO-161:2', qty: 2 };
  const cap = { key: 'CGO-115', qty: 1 };
  const du = planMenu(ctx, [loi]);
  assert.equal(du.ok, true);
  assert.equal(du.storage.items['RES-103'], undefined);
  assert.deepEqual(du.storage.specimens.map((s) => s.uid), ['c']);
  const thieu = planMenu(ctx, [loi, cap]);
  assert.equal(thieu.ok, false);
  assert.deepEqual(thieu.missing, [{ itemId: 'RES-103', qty: 1 }]);
  assert.deepEqual(storage.specimens, KHO().specimens);
  assert.equal(storage.items['RES-103'], 2);
  assert.equal(products(ctx, [cap]).find((p) => p.key === loi.key).max, 1);
  assert.equal(products(ctx, [loi, cap]).find((p) => p.key === loi.key).max, 1);
  assert.deepEqual(planMenu(ctx, [{ ...loi, qty: 3 }]).missing, [{ itemId: 'DL-G01:2', qty: 1 }, { itemId: 'RES-103', qty: 1 }]);
});

test('G8, G19, G61, G62: giữ hai suất cho ba dock, cập qua mốc, trả suất đang vào lúc hết giờ', () => {
  const ctx = tao();
  const t = mo(ctx, [{ key: 'CGO-101', qty: 2 }]);
  const moc = C1.so.TradeSession.c1.LateOrderAcceptanceCutoff;
  t.time = moc - 2 * DT;
  t.queue = [1, 2, 3].map((id) => ({ id, type: 'TA02', wait: 0 }));
  chay(ctx);
  assert.deepEqual(t.reserved, { 'CGO-101': 2 });
  assert.equal(t.orders.length, 0);
  assert.deepEqual(t.docks.map((d) => d.ship?.key), ['CGO-101', 'CGO-101', undefined]);
  t.docks[1].ship.timer = t.duration;
  cho(ctx, () => t.orders.length === 1);
  assert.ok(t.time > moc);
  assert.equal(t.orders[0].patience, t.orders[0].patienceMax);
  assert.equal(t.stats.taken, 1);
  t.time = t.duration - DT;
  chay(ctx);
  assert.deepEqual(t.reserved, {});
  assert.equal(t.stats.rp, C1.so.Reputation.c1.OrderFailureRP);
  const sau = tao();
  const muon = mo(sau, [{ key: 'CGO-101', qty: 1 }]);
  muon.time = moc;
  chay(sau);
  assert.equal(muon.state, 'report');
  assert.equal(muon.stats.taken, 0);
});

test('G44b: sau ba lần giới thiệu, dịch vụ theo món và Thuốc tê không mời', () => {
  const giao = (key, dichVu, day) => {
    const ctx = tao({ day, flags: { disposed: true, cooled: true, dichVu } });
    ctx.game.storage.items[key] = 1;
    const t = mo(ctx, [{ key, qty: 1 }]);
    cho(ctx, () => t.orders.length === 1);
    const ship = t.docks[t.orders[0].dock].ship;
    ship.service = null;
    t.hand = key;
    toi(ctx, t.layout.docks[ship.dock]);
    bam(ctx);
    assert.equal(t.stats.done, 1);
    return ship.service?.kind;
  };
  const gap = {};
  let day = 1;
  while (day < 100 && !giao('CGO-101', {}, day)) day++;
  for (const kind of LOAI) assert.equal(giao('CGO-163:1', gap, day), kind);
  for (const [key, kind] of Object.entries({
    'CGO-101': 'hull', 'CGO-115': 'hull', 'CGO-116': 'recharge', 'CGO-161:0': 'diag',
    'CGO-162:2': 'hull', 'CGO-163:3': undefined, 'CGO-164:1': 'recharge',
  })) assert.equal(giao(key, gap, day), kind, key);
});
