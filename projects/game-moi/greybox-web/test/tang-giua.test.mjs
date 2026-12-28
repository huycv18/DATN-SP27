// GD-133: mảnh trôi tầng giữa và bóng nhân vật. Chỉ là hình, mô phỏng không đổi.
import { test, assert, docJson, duLieu6x4 } from './khung.mjs';
import { loadModules, createWorld } from '../src/core/index.mjs';
import { manhQuanh, profilesOf } from '../src/render/lop.mjs';
import { matNhan, shadowParams, lookDistance, BONG_TAU } from '../src/render/hinh.mjs';
import { shadowProfile } from '../src/render/bang.mjs';
import { khuTai } from '../src/map/vien.mjs';

const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const L2 = profilesOf(data).L2;

// Số mảnh có tâm nằm trong màn 1920x1080 khi camera ở (x, z).
const trongMan = (ds, x, z) => ds.filter((m) => {
  const [dx, dz] = [m.x - x, m.z - z];
  return Math.abs(108 * (dx - dz) * Math.SQRT1_2) < 960 && Math.abs(108 * Math.SQRT1_2 * ((dx + dz) * Math.SQRT1_2 + m.h)) < 540;
}).length;

test('khu nào cũng ra mảnh trôi: Gần thưa hơn Xa, cỡ 1 tới 3 u, sâu trong dải L2', async () => {
  const { ctx } = await createWorld(data, { seed: 1, modules: await loadModules(['map']) });
  const tong = {};
  const b = ctx.map.bounds;
  for (let x = b.minX; x < b.maxX; x += 7) {
    for (let z = b.minZ; z < b.maxZ; z += 7) {
      const khu = khuTai(ctx.map, x, z)?.id;
      if (!khu) continue;
      const ds = manhQuanh(L2, ctx.map, x, z, 0);
      for (const m of ds) assert.ok(m.h >= -2.5 && m.h <= -1.5);
      (tong[khu] ??= []).push(trongMan(ds, x, z));
    }
  }
  const tb = Object.fromEntries(Object.entries(tong).map(([k, v]) => [k, v.reduce((a, c) => a + c, 0) / v.length]));
  for (const [khu, n] of Object.entries(tb)) assert.ok(n >= 3 && n <= 6, `${khu} trung bình ${n.toFixed(1)} mảnh mỗi màn`);
  assert.ok(tb.Near < tb.Far, JSON.stringify(tb));
});

test('mảnh trôi không quá 0,3 u mỗi giây, Giảm chuyển động đứng yên, Nhẹ máy còn chừng một nửa', () => {
  const map = { seed: 5 };
  const o = { still: false };
  const luc = (t, them) => manhQuanh(L2, map, 10, 10, t, them);
  for (let t = 0; t < 60; t += 1) {
    const [a, b] = [luc(t, o), luc(t + 0.1, o)];
    for (const [i, m] of a.entries()) assert.ok(Math.hypot(b[i].x - m.x, b[i].z - m.z) <= 0.031, `trôi ${Math.hypot(b[i].x - m.x, b[i].z - m.z) * 10} u/s`);
  }
  assert.deepEqual(luc(3, { still: true }), luc(40, { still: true }));
  let [du, nua] = [0, 0];
  for (let x = 0; x < 600; x += 30) { du += manhQuanh(L2, map, x, 0, 0).length; nua += manhQuanh(L2, map, x, 0, 0, { nua: true }).length; }
  assert.ok(nua > du * 0.35 && nua < du * 0.65, `${nua}/${du}`);
  const xa = { seed: 5, areas: [{ id: 'Far', rings: [[[-1e4, -1e4], [1e4, -1e4], [1e4, 1e4], [-1e4, 1e4]]] }] };
  let [giu, it] = [0, 0];
  for (let x = 0; x < 600; x += 30) { giu += manhQuanh(L2, xa, x, 0, 0, { nua: true }).length; it += manhQuanh(L2, xa, x, 0, 0, { nua: true, itXa: true }).length; }
  assert.ok(it > giu * 0.3 && it < giu * 0.7, `${it}/${giu}`);
});

test('bóng: sàn tranh, rồi mảnh trôi, rồi tàu lớn, khoảng không thì không có bóng', async () => {
  const { ctx } = await createWorld(data, { seed: 1, modules: await loadModules(['params', 'map']) });
  const prof = shadowProfile(ctx);
  const [co, khong] = [() => true, () => false];
  const manh = [{ x: 0.3, z: -0.3, piece: { id: 'M:0', h: -2, variant: { poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]] } } }];
  assert.equal(matNhan(0, 0, prof, manh, co, co).layer, 'SAN');
  assert.deepEqual(matNhan(0, 0, prof, manh, khong, co), { d: 2, layer: 'L2', key: 'M:0' });
  assert.deepEqual(matNhan(20, 0, prof, manh, khong, co), { d: BONG_TAU, layer: 'TAU', key: 'tau' });
  assert.equal(matNhan(20, 0, prof, manh, khong, khong), null);
  const [tren, tau] = [{ layer: 'L2', d: 2 }, { layer: 'TAU', d: BONG_TAU }].map((h) => shadowParams(lookDistance(h, 0, prof), prof));
  assert.ok(tren.alpha > tau.alpha && tren.size > tau.size, 'trên mảnh trôi bóng phải rõ hơn trên tàu lớn');
  assert.equal(prof.ReceiverTransition, 0.25);
});

test('20 seed: mô phỏng y hệt khi bật và tắt mảnh trôi với bóng', async () => {
  const map = duLieu6x4();
  const chay = async (seed, bat) => {
    const world = await createWorld(structuredClone(map), { seed, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
    for (let i = 0; i < 240; i++) {
      world.step({ moveX: 0.707, moveZ: -0.707, dash: i === 40 });
      if (!bat) continue;
      const p = world.ctx.player;
      const manh = manhQuanh(L2, world.ctx.map, p.x, p.z, i / 50).map((m) => ({ ...m, piece: { id: m.id, h: m.h, variant: { poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]] } } }));
      matNhan(p.x, p.z, shadowProfile(world.ctx), manh, () => false, () => true);
    }
    const p = world.ctx.player;
    return JSON.stringify([p.x, p.z, p.vx, p.vz, p.oxygen, world.ctx.tick, world.ctx.rng.next(), world.ctx.creatures]);
  };
  for (let seed = 1; seed <= 20; seed++) assert.equal(await chay(seed, true), await chay(seed, false), `seed ${seed}`);
});
