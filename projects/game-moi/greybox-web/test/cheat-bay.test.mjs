// Bảng cheat (GD-159): công tắc lúc bay, tới ngay, gọi quái, Scrapmaw và cảng.
import { test, assert } from './khung.mjs';
import { DU_LIEU } from './du-lieu/kich-ban.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { CONG_TAC, cacThe, cheat, giuCongTac, noiMotPhat } from '../src/tools/cheat.mjs';
import { MAU } from '../src/tools/cheat-mau.mjs';

const moVan = async (mau) => {
  const { ctx, step } = await createWorld(DU_LIEU, { seed: 0 });
  const m = new Map();
  const luu = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
  m.set(game.KHOA_LUU, JSON.stringify(MAU[mau]));
  assert.equal(game.choiTiep(ctx, { kho: game.khoTrinhDuyet(luu) }).ok, true);
  const bat = {};
  noiMotPhat(ctx, () => bat);
  const chay = (n = 1, input = {}) => { for (let i = 0; i < n; i++) { step(input); giuCongTac(ctx, bat); } };
  const nut = (id) => cacThe(ctx, 0, bat).flatMap((t) => t.nut).find((x) => x.id === id);
  const bam = (id) => { const n = nut(id); assert.equal(n.lyDo, null, `${id}: ${n.lyDo}`); const r = cheat(ctx, luu, n.sua); assert.equal(r.ok, true, `${id}: ${r.lyDo}`); chay(); };
  return { ctx, bat, chay, nut, bam };
};
const diBay = (v) => { assert.equal(game.xuatPhat(v.ctx).ok, true); v.chay(2); assert.equal(v.ctx.trip.state, 'flying'); };

test('công tắc lúc bay có tác dụng và tắt đi thì số về như cũ', async () => {
  const v = await moVan('C1.5');
  diBay(v);
  const { ctx } = v;
  const goc = { ...ctx.params };
  for (const [k] of CONG_TAC) v.bam(`bat:${k}`);
  assert.equal(ctx.params['PlayerMovement.MaxMoveSpeed'], goc['PlayerMovement.MaxMoveSpeed'] * 2);
  v.chay(120);
  assert.equal(ctx.player.oxygen, ctx.player.oxygenMax);
  assert.equal(ctx.cargo.capKg, 9999);
  for (const [k] of CONG_TAC) v.bam(`bat:${k}`);
  for (const k of ['PlayerMovement.MaxMoveSpeed', 'PlayerMovement.Acceleration', 'NavigationProfile.RevealRadius', 'CargoStats.CapacityKg']) assert.equal(ctx.params[k], goc[k], k);
  assert.equal(ctx.cargo.capKg, goc['CargoStats.CapacityKg']);
});

test('không hết đạn: bắn bao nhiêu băng vẫn đầy', async () => {
  const v = await moVan('C1.5');
  v.bam('het');
  diBay(v);
  const ids = Object.keys(v.ctx.gear.ammo);
  assert.ok(ids.length, 'có súng tính đạn');
  const day = { ...v.ctx.gear.ammo };
  v.bam('bat:dan');
  for (const id of ids) v.ctx.gear.ammo[id] = 0;
  v.chay();
  assert.deepEqual(v.ctx.gear.ammo, day);
});

test('tới ngay, gọi một con, một phát là hạ', async () => {
  const v = await moVan('C1.5');
  diBay(v);
  const { ctx } = v;
  for (const id of ['toi:cinder', 'toi:ember', 'goi:DL-G01', 'goi:DL-G05']) v.bam(id);
  assert.ok(Math.hypot(ctx.player.x - ctx.map.spawn.x, ctx.player.z - ctx.map.spawn.z) < 9, 'gần cửa Ember');
  const con = ctx.creatures.find((c) => c.id.startsWith('goi-'));
  assert.ok(con && con.speciesId === 'DL-G01');
  v.bam('bat:motPhat');
  ctx.events.emit('creature:damage', { id: con.id, amount: 0.1, source: 'TOL-602' });
  assert.equal(ctx.creatures.some((c) => c.id === con.id), false);
});

test('Scrapmaw: tới phòng, sang giai đoạn lõi, hạ luôn, đánh lại', async () => {
  const v = await moVan('mua van'); // mốc này đứng ở giờ ngủ
  v.bam('ngay');
  diBay(v);
  const { ctx } = v;
  v.bam('bat:oxy');
  v.bam('toi:boss');
  v.chay(5);
  assert.equal(ctx.map.scene, 'cinder');
  assert.equal(ctx.boss.state, 'p1');
  v.bam('boss:loi');
  v.chay(600);
  assert.equal(ctx.boss.state, 'p2');
  v.bam('boss:ha');
  assert.equal(ctx.boss.state, 'dead');
  assert.ok(ctx.game.flags.bossDown);
  v.bam('boss:lai');
  v.chay(5);
  assert.equal(ctx.boss.state, 'p1');
  assert.equal(ctx.boss.anchors.filter((a) => !a.broken).length, ctx.boss.anchors.length);
});

test('cảng: mở phiên ngay, gọi tàu, cộng giờ', async () => {
  for (const mau of ['C1.7', 'C1.8']) {
    const v = await moVan(mau);
    v.bam('cang:mo');
    const { ctx } = v;
    assert.equal(ctx.game.where, 'port', mau);
    assert.equal(ctx.trade.state, 'open', mau);
    const { duration } = ctx.trade;
    v.bam('cang:gio');
    assert.equal(ctx.trade.duration, duration + 60);
    const n = ctx.trade.queue.length + ctx.trade.docks.filter((d) => d.ship).length;
    v.bam('cang:tau');
    assert.equal(ctx.trade.queue.length + ctx.trade.docks.filter((d) => d.ship).length, n + 1);
  }
});
