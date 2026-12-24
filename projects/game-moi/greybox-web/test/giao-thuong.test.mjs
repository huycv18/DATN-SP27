// Giờ giao thương (Dev 2). Số đọc từ config/chuong-1 qua napC1, người chơi giả chỉ bấm phím như thật.
import { test, assert, gan, busGia } from './khung.mjs';
import * as trade from '../src/trade/index.mjs';
import { huongCang } from './bot.mjs';
import { products, planMenu, price, stageOf, toWorld, toScreen } from '../src/trade/menu.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';

const DT = 1 / 50;
const C1 = await napC1();
const mau = (speciesId, live, star, uid) => ({ uid, speciesId, live, star, kg: 1 });
const KHO = () => ({
  items: { 'RES-101': 100, 'RES-102': 100, 'RES-103': 100, 'RES-105': 100 },
  specimens: [mau('DL-G01', true, 2, 'a'), mau('DL-G01', true, 2, 'b'), mau('DL-G01', false, 0, 'c')],
});

function tao({ milestones = { 'C1.8': 3 }, flags = {}, storage = KHO(), day = 4 } = {}) {
  const ctx = { c1: C1, events: busGia(), input: {}, game: { saveSeed: 7, day, milestones, flags, storage } };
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
const MENU = [{ key: 'CGO-101', qty: 10 }, { key: 'CGO-103', qty: 8 }, { key: 'CGO-104', qty: 6 }, { key: 'CGO-151:2', qty: 2 }];

test('menu: dùng hàng tồn trước, trừ nguyên liệu phần thiếu, mẫu đúng phẩm cấp', () => {
  const ctx = tao({ storage: { items: { 'RES-101': 30, 'CGO-101': 3 }, specimens: KHO().specimens } });
  const p = planMenu(ctx, [{ key: 'CGO-101', qty: 10 }, { key: 'CGO-151:2', qty: 2 }]);
  assert.equal(p.ok, true);
  assert.deepEqual(p.fromStock, { 'CGO-101': 3 });
  assert.equal(p.storage.items['RES-101'], 2);
  assert.deepEqual(p.storage.specimens.map((s) => s.uid), ['c']);
  assert.equal(ctx.game.storage.items['RES-101'], 30, 'planMenu không sửa kho');
  const thieu = planMenu(ctx, [{ key: 'CGO-101', qty: 20 }]);
  assert.equal(thieu.ok, false);
  assert.deepEqual(thieu.missing, [{ itemId: 'RES-101', qty: 38 }]);
  assert.equal(planMenu(ctx, []).ok, false);
  assert.equal(products(ctx).find((x) => x.key === 'CGO-151:2').max, 2);
  gan(price(ctx, 'CGO-151:2'), 40);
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
  chay(ctx, 0.9 / DT);
  assert.equal(ship.state, 'done', 'đậu thêm 1 giây cho kịp đọc lời Tikko');
  chay(ctx, 0.2 / DT);
  assert.equal(ship.state, 'undocking');
  cho(ctx, () => t.state === 'report');
  const kq = ketThuc(ctx);
  assert.equal(kq.tally, 35);
  assert.equal(kq.report.delivered, true);
  assert.equal(kq.report.done, 1);
});

test('giao sai thì tàu không nhận, hàng còn trên tay, cất được vào ô cất', () => {
  const ctx = tao();
  const t = mo(ctx, [{ key: 'CGO-101', qty: 1 }]);
  cho(ctx, () => t.orders.length === 1);
  t.hand = 'CGO-103';
  toi(ctx, t.layout.docks[t.orders[0].dock]);
  bam(ctx);
  assert.equal(t.hand, 'CGO-103');
  toi(ctx, t.layout.stash);
  bam(ctx);
  assert.equal(t.hand, null);
  assert.equal(t.stash['CGO-103'], 1);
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

test('dịch vụ: nhận rồi giữ 6 giây được 20 Tally, từ chối thì không phạt', () => {
  const ctx = tao({ flags: { disposed: true, cooled: true } });
  assert.equal(stageOf(ctx), 2);
  const t = mo(ctx, [{ key: 'CGO-101', qty: 10 }]);
  cho(ctx, () => t.orders.length === 1);
  const ship = t.docks[t.orders[0].dock].ship;
  ship.service = { when: 'pre', state: 'offered', progress: 0, duration: 6, patience: 25 };
  toi(ctx, t.layout.docks[ship.dock]);
  bam(ctx);
  assert.equal(ship.service.state, 'accepted');
  chay(ctx, 6 / DT, { interactHeld: true });
  assert.equal(t.stats.services, 20);
  assert.equal(ship.service.state, 'done');
  ship.service = { when: 'pre', state: 'offered', progress: 0, duration: 6, patience: 25 };
  const rp = t.stats.rp;
  chay(ctx, 5, { recallHeld: true });
  assert.equal(ship.service.state, 'offered', 'F là về trạm, không từ chối');
  chay(ctx, 1, { decline: true });
  assert.equal(ship.service.state, 'declined');
  assert.equal(t.stats.rp, rp);
});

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
    else if (ket) { dich = L.docks[ket.index]; giu = true; } else if (dv) { dich = L.docks[dv.index]; giu = dv.ship.service.state === 'accepted'; }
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
  ship.service = { when: 'pre', state: 'accepted', progress: 0, duration: 6, patience: 25 };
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
  ship.service = { when: 'pre', state: 'offered', progress: 0, duration: 6, patience: 25 };
  toi(ctx, t.layout.docks[ship.dock]);
  bamGiu(ctx, 2);
  assert.equal(ship.service.state, 'accepted');
  assert.equal(ship.service.progress, 0, 'còn giữ từ lúc nhận thì chưa làm');
  bamGiu(ctx, 6.1);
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
