// Bảng cheat (GD-159): công tắc lúc bay, tới ngay, gọi quái, Scrapmaw và cảng.
import { test, assert } from './khung.mjs';
import { DU_LIEU } from './du-lieu/kich-ban.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { CONG_TAC, cacThe, cheat, giuCongTac, noiMotPhat, dichToi, traVanThat } from '../src/tools/cheat.mjs';
import { penetration } from '../src/player/collision.mjs';
import { trongVien } from '../src/map/vien.mjs';
import { diemTuBanDo, khungBanDo, tamWorldMap, xoayBanDo } from '../src/tools/logic.mjs';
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
  return { ctx, bat, chay, nut, bam, luu };
};
const diBay = (v) => { assert.equal(game.xuatPhat(v.ctx).ok, true); v.chay(2); assert.equal(v.ctx.trip.state, 'flying'); };

test('GD-179: ba mức hao Oxy cuối map đổi được trong ván cheat, bỏ công tắc thì về mức thường', async () => {
  const v = await moVan('C1.5');
  diBay(v);
  for (const [so, k] of [['1,5', 2], ['2', 4], ['1,25', 1]]) {
    v.bam(`hao:${so}`);
    v.chay();
    assert.equal(v.ctx.params['OxygenDistance.CheatHaoXa'], k);
    assert.match(v.nut(`hao:${so}`).chu, /đang dùng/);
  }
  v.bam('hao:2');
  giuCongTac(v.ctx, {});
  assert.equal(v.ctx.params['OxygenDistance.CheatHaoXa'], 1);
});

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

test('dịch 500 điểm ngẫu nhiên trên hai cảnh: không kẹt trong vật cản, không ra ngoài rìa, ván thật không đổi (GD-171)', async () => {
  const v = await moVan('C1.5');
  const that = v.luu.getItem(game.KHOA_LUU);
  v.bam('bat:dich'); // cheat đầu tiên giữ lại ván thật
  diBay(v);
  const { ctx } = v;
  let ngau = 12345;
  const so = () => (ngau = (ngau * 1103515245 + 12345) % 2147483648) / 2147483648;
  const dem = { wake: 0, cinder: 0 };
  for (const canh of ['wake', 'cinder']) {
    ctx.events.emit('scene:request', { to: canh });
    assert.equal(ctx.map.scene, canh);
    const b = ctx.map.bounds;
    while (dem[canh] < 250) {
      const oxy = ctx.player.oxygen;
      const r = dichToi(ctx, { x: b.minX + so() * (b.maxX - b.minX), z: b.minZ + so() * (b.maxZ - b.minZ) });
      if (!r.ok) continue; // điểm ngoài rìa quá 6 u: đứng yên
      dem[canh] += 1;
      const p = ctx.player;
      assert.ok(penetration(ctx.map, p.x, p.z, p.radius) <= 0, `${canh} kẹt ở ${p.x}, ${p.z}`);
      const b2 = ctx.map.bounds;
      assert.ok(p.x >= b2.minX && p.x <= b2.maxX && p.z >= b2.minZ && p.z <= b2.maxZ, `${canh} ngoài map ở ${p.x}, ${p.z}`);
      if (ctx.map.rim?.vien && p.x > 0) assert.ok(trongVien(ctx.map.rim.vien, p.x, p.z), `${canh} ngoài rìa ở ${p.x}, ${p.z}`);
      assert.deepEqual([p.vx, p.vz, p.oxygen], [0, 0, oxy]);
    }
  }
  const cu = { x: ctx.player.x, z: ctx.player.z };
  assert.equal(dichToi(ctx, { x: 9999, z: 9999 }).ok, false);
  assert.deepEqual({ x: ctx.player.x, z: ctx.player.z }, cu, 'không có chỗ thì đứng yên');
  assert.equal(traVanThat(ctx, v.luu).ok, true);
  assert.equal(v.luu.getItem(game.KHOA_LUU), that);
});

test('buồng đang kéo đi cùng, hai buồng và hành lang tới được (GD-171)', async () => {
  const v = await moVan('C1.5');
  diBay(v);
  const { ctx } = v;
  v.bam('toi:POD-LINH');
  assert.equal(ctx.map.scene, 'cinder');
  const pod = ctx.tow.pods.find((o) => o.id === 'POD-LINH');
  assert.ok(Math.hypot(ctx.player.x - pod.x, ctx.player.z - pod.z) < 6.5);
  ctx.tow.attachedId = pod.id;
  v.bam('toi:boss');
  assert.equal(ctx.tow.attachedId, 'POD-LINH');
  assert.ok(Math.hypot(ctx.player.x - pod.x, ctx.player.z - pod.z) < 3, 'buồng theo kịp');
  v.bam('toi:ember');
  assert.equal(ctx.map.scene, 'wake');
  const c = ctx.map.corridor;
  assert.ok(Math.abs(ctx.player.x - c.x) <= c.w / 2 && Math.abs(ctx.player.z - c.z) <= c.d / 2, 'đứng trong hành lang');
  v.bam('toi:POD-INGRID');
  assert.equal(ctx.map.scene, 'cinder');
});

test('điểm bấm trên World Map đổi đúng về tọa độ map (GD-171)', async () => {
  const v = await moVan('C1.5');
  diBay(v);
  const { ctx } = v;
  const su = { minX: 0, minZ: -48, rongU: 480, sauU: 192 };
  const p = { ti: 2.5, x: -300, y: -120 };
  const k = khungBanDo(ctx, 'world_map');
  const tam = tamWorldMap(ctx, su);
  const d = xoayBanDo(123 - tam.x, 45 - tam.z, k.tiLe, ctx.camera?.yawDeg ?? 45);
  const ra = diemTuBanDo(ctx, su, p, k.x + p.x + (k.w / 2 + d.x) * p.ti, k.y + p.y + (k.h / 2 + d.y) * p.ti);
  assert.ok(Math.hypot(ra.x - 123, ra.z - 45) < 1e-6, JSON.stringify(ra));
});

test('Scrapmaw: hình 3D bật tắt ngay lúc đang bay, bản không có phần 3D thì nút khóa', async () => {
  const v = await moVan('C1.5');
  diBay(v);
  assert.ok(v.nut('boss:3d').lyDo);
  v.ctx.render = { muonTrum3D: true, datTrum3D: (bat = true) => { v.ctx.render.muonTrum3D = bat; } };
  assert.match(v.nut('boss:3d').chu, /Bật$/);
  v.bam('boss:3d');
  assert.match(v.nut('boss:3d').chu, /Tắt$/);
  v.bam('boss:3d');
  assert.match(v.nut('boss:3d').chu, /Bật$/);
  v.bam('boss:3d');
  assert.equal(traVanThat(v.ctx, v.luu).ok, true);
  assert.match(v.nut('boss:3d').chu, /Bật$/, 'về ván thật mà hình 3D chưa về mặc định');
});
