// GD-183 bản 149: tàu chọn theo món (G20b) và lớp chỗ hỏng. Phiên chạy thật, không bấm phím: đơn hết hạn thì tàu khác tới.
import { readFileSync } from 'node:fs';
import { test, assert, busGia } from './khung.mjs';
import * as trade from '../src/trade/index.mjs';
import { planMenu, stageOf, parseKey } from '../src/trade/menu.mjs';
import { lopTau, CHO_HONG } from '../src/render/tau-hang.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';

const C1 = await napC1();
const MENU = ['CGO-101', 'CGO-115', 'CGO-116', 'CGO-161:2'].map((key) => ({ key, qty: 6 }));

function phien(seed, moiBuoc) {
  const mau = (uid) => ({ uid, speciesId: 'DL-G01', live: true, star: 2, kg: 1 });
  const storage = { items: { 'RES-101': 100, 'RES-102': 100, 'RES-103': 100, 'RES-105': 100 }, specimens: ['a', 'b', 'c', 'd', 'e', 'f'].map(mau) };
  const rooms = { KH04: true, KH05: true, KH06: true, KH07: true };
  const ctx = { c1: C1, events: busGia(), input: {}, game: { saveSeed: seed, day: 4, milestones: { 'C1.8': 3 }, flags: {}, storage, rooms, equipment: {} } };
  trade.init(ctx);
  const p = planMenu(ctx, MENU);
  assert.equal(p.ok, true, p.lyDo);
  ctx.game.storage = p.storage;
  ctx.events.emit('trade:start', { menu: MENU, stage: stageOf(ctx), fromStock: p.fromStock });
  const don = [];
  const tau = [];
  const thay = new Set();
  for (let i = 0; i < 20000 && ctx.trade.state === 'open'; i++) {
    ctx.input = { moveX: 0, moveZ: 0 };
    trade.step(ctx, 1 / 50);
    moiBuoc?.(ctx);
    for (const o of ctx.trade.orders) if (!thay.has(`o${o.id}`)) { thay.add(`o${o.id}`); don.push([o.key, o.patienceMax, ctx.trade.time]); }
    const o = ctx.trade.docks.flatMap((d) => (d.ship ? [d.ship] : []));
    assert.ok(o.filter((s) => s.type === 'TA01').length <= 1, 'hai Tikko cùng ở cảng');
    for (const s of o) if (!thay.has(`s${s.id}`)) { thay.add(`s${s.id}`); tau.push(s); }
  }
  return { don, tau };
}

test('G20b: hình tàu hợp món, và chọn nghề không đổi món, giờ tàu hay kiên nhẫn của cùng seed', () => {
  const nghe = new Set();
  for (const seed of [1, 7, 42]) {
    const a = phien(seed);
    assert.ok(a.tau.length >= 4);
    for (const s of a.tau) {
      assert.ok(trade.HAY_THIEU[s.nghe ?? s.type].includes(parseKey(s.key).productId), `${s.nghe ?? s.type} gọi ${s.key}`);
      nghe.add(s.nghe ?? s.type);
    }
    const goc = { ...trade.HAY_THIEU };
    for (const k of Object.keys(goc)) trade.HAY_THIEU[k] = []; // không còn bước chọn nghề
    try { assert.deepEqual(phien(seed).don, a.don); } finally { Object.assign(trade.HAY_THIEU, goc); }
  }
  assert.ok(nghe.size >= 4, [...nghe].join());
});

test('lớp tàu hỏng: mọi món và mọi nghề đều có hình, cáp vẽ sau tàu, tia lửa chớp', () => {
  const b = JSON.parse(readFileSync(new URL('../anh/ui/tau-hong.json', import.meta.url), 'utf8'));
  for (const [nghe, mon] of Object.entries(trade.HAY_THIEU)) {
    const ship = nghe === 'TA01' ? { type: 'TA01' } : { type: 'TA02', nghe };
    if (ship.nghe) assert.ok(b.o[ship.nghe], nghe);
    for (const m of mon) { const l = lopTau(b, ship, m); assert.equal(l.sau.length + l.truoc.length, 1, `${nghe} ${CHO_HONG[m]}`); }
  }
  assert.deepEqual(lopTau(b, { type: 'TA02', nghe: 'keo-xac' }, 'CGO-115'), { sau: ['TA02-cap-hong'], than: 'keo-xac', truoc: [] });
  assert.deepEqual(lopTau(b, { type: 'TA01' }, 'CGO-116', true), { sau: [], than: null, truoc: [] });
});

test('G34b: giao đúng món thì tàu ở lại một giây cho thấy đã lành, rồi mới rời', () => {
  let giao = null;
  let roi = null;
  phien(7, (ctx) => {
    const t = ctx.trade;
    const o = t.orders[0];
    if (!giao && o) { // đặt hàng vào tay, đứng ngay dock rồi bấm E
      t.hand = o.key;
      Object.assign(t.player, { x: t.layout.docks[o.dock].x, z: t.layout.docks[o.dock].z });
      ctx.input = { moveX: 0, moveZ: 0 };
      trade.step(ctx, 1 / 50);
      ctx.input = { moveX: 0, moveZ: 0, interact: true, interactHeld: true };
      trade.step(ctx, 1 / 50);
      const ship = t.docks[o.dock].ship;
      assert.ok(ship.daGiao, 'chưa giao được');
      ship.service = null;
      if (ship.state === 'undocking') assert.fail('rời ngay, không kịp thấy lành');
      giao = { ship, luc: t.time };
    } else if (giao && !roi && giao.ship.state === 'undocking') roi = t.time;
  });
  assert.ok(Math.abs(roi - giao.luc - 1) < 0.05, `ở lại ${roi - giao.luc}`);
});

test('tàu vừa chữa: lớp lành thay lớp hỏng, vệt sáng tắt sau nửa giây', () => {
  const b = JSON.parse(readFileSync(new URL('../anh/ui/tau-hong.json', import.meta.url), 'utf8'));
  const tau = { type: 'TA01', daGiao: true };
  assert.deepEqual(lopTau(b, tau, 'CGO-101', false, 2).truoc, ['TA01-va-lanh']);
  assert.deepEqual(lopTau(b, tau, 'CGO-161', false, 0.2).truoc, ['TA01-loc-lanh']);
  assert.deepEqual(lopTau(b, tau, 'CGO-161', false, 0.6).truoc, []);
  assert.deepEqual(lopTau(b, tau, 'CGO-163'), { sau: [], than: null, truoc: [] });
});
