// Thêm Quặng ở khu Gần và Giữa (map.md 3.6, GD-183). Config đang để 0 (GDM 2026-12-30), mã vẫn kiểm với 0,25.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { loadMapData } from '../src/map/load.mjs';
import { buildShape } from '../src/map/dang.mjs';
import { khuTai } from '../src/map/vien.mjs';
import { cachVat } from '../src/metrics/duong.mjs';
import { hashSeed } from '../src/core/rng.mjs';

const DATA = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') };
const voi = (so) => { const d = structuredClone(DATA); Object.assign(d.SpawnProfile[0], { OreBonusNear: so, OreBonusMid: so }); return d; };
const BAT = voi(0.25);
const TAT = structuredClone(DATA);
delete TAT.SpawnProfile[0].OreBonusNear; // thiếu trường thì coi là 0
delete TAT.SpawnProfile[0].OreBonusMid;
const nap = (d) => Object.assign(loadMapData(d), { MapShape: d.MapShape });
const dung = (db, seed, phase = 'Morning') => buildShape(db, { id: 'seed', seed, phase }, { corridorWidth: 6, cacheValue: (c, f) => c[f] });

test('sáng, chiều và đêm không có nhóm trong vòng cửa khí, ban ngày luôn có nhóm bến ở 44 tới 48 u', () => {
  const db = nap(DATA);
  const { CreatureEmberRadius: banKinh } = db.SpawnRules[0];
  for (const phase of ['Morning', 'Afternoon', 'NightExpedition']) {
    for (const seed of [null, ...Array.from({ length: 30 }, (_, i) => i + 1)]) {
      const { creatures, spawn, banKinhCuaKhi } = dung(db, seed, phase);
      const xa = (c) => Math.hypot(c.x - spawn.x, c.z - spawn.z);
      const nhan = `${phase}, seed ${seed}`;
      assert.ok(creatures.every((c) => xa(c) >= banKinh), nhan);
      if (phase !== 'NightExpedition') assert.ok(creatures.some((c) => c.id.startsWith('EMBER:') && c.contentId === 'DL-G01' && xa(c) >= 44 && xa(c) <= 48), nhan);
      assert.equal(banKinhCuaKhi, banKinh, nhan);
    }
  }
});

test('300 seed: node cũ, đàn, hòm, Cache, Beacon giữ nguyên, chỉ thêm Quặng ở Gần và Giữa', () => {
  const [bat, tat] = [nap(BAT), nap(TAT)];
  const rules = bat.SpawnRules[0];
  const dem = { Near: [0, 0], Mid: [0, 0] };
  for (let seed = 1; seed <= 300; seed++) {
    const { nodes, ...khac } = dung(bat, seed);
    const { nodes: cu, ...khacCu } = dung(tat, seed);
    assert.deepEqual(khac, khacCu, `seed ${seed}`);
    assert.deepEqual(nodes.slice(0, cu.length), cu, `seed ${seed}`);
    for (const n of nodes.slice(cu.length)) {
      const o = `seed ${seed} ${n.id}`;
      assert.equal(n.contentId, 'SLV-102', o);
      assert.ok(['Near', 'Mid'].includes(khuTai(khac, n.x, n.z)?.id), o);
      assert.ok(nodes.every((k) => k === n || Math.hypot(k.x - n.x, k.z - n.z) >= 4), `${o}: sát node khác`);
      assert.ok(Math.hypot(n.x, n.z - 36) >= 8, `${o}: sát cửa khí`);
      assert.ok([...khac.caches, ...khac.beacons].every((k) => Math.hypot(k.x - n.x, k.z - n.z) >= rules.CacheResourceMinDistance), `${o}: sát Cache hay Beacon`);
      assert.ok(khac.solids.every((s) => cachVat(s, n.x, n.z) >= 0.8), `${o}: đè vật chắn`);
    }
    for (const [khu, so] of Object.entries(dem)) [nodes, cu].forEach((ds, i) => { so[i] += ds.filter((n) => n.contentId === 'SLV-102' && khuTai(khac, n.x, n.z)?.id === khu).length; });
  }
  for (const [khu, [moi, truoc]] of Object.entries(dem)) {
    console.log(`SLV-102 ${khu}: ${(truoc / 300).toFixed(1)} -> ${(moi / 300).toFixed(1)}`);
    assert.ok(moi / truoc > 1.22 && moi / truoc < 1.28, `${khu}: ${moi / truoc}`);
  }
});

test('hệ số 0 ra đúng map của 148', () => {
  const db = nap(voi(0));
  const ds = Array.from({ length: 20 }, (_, i) => dung(db, i + 1).nodes.map((n) => [n.id, n.contentId, Math.round(n.x * 100), Math.round(n.z * 100)]));
  // Dấu tính bằng mã ở 98ed511e^ (bản 148), chỉ trên node vì bản lưu bám vào node. Cố ý đổi cách rải thì tăng BAN_GAME rồi ghi lại dấu này.
  assert.equal(hashSeed(0, JSON.stringify(ds)), 1881752795);
});

test('chuyến đầu giữ đồ cố định, bản lưu cũ mở được và bỏ dấu map của bản cũ', async () => {
  const chuyen = async (data) => {
    const { ctx, step } = await createWorld(data, { seed: 1 });
    game.choiMoi(ctx, { seed: 5, kho: game.khoBoNho() });
    assert.ok(game.xuatPhat(ctx).ok);
    step({});
    const { chuyenDau, nodes } = ctx.map;
    return { g: ctx.game, ds: chuyenDau.map((id) => { const n = nodes.find((v) => v.id === id); return [n.id, n.x, n.z, n.contentId, n.loot]; }) };
  };
  const [moi, cu] = [await chuyen(BAT), await chuyen(TAT)];
  assert.ok(moi.ds.length);
  assert.deepEqual(moi.ds, cu.ds);
  const luu = structuredClone(moi.g);
  luu.mapNgay = { day: luu.day, seed: game.seedChuyen(luu.saveSeed, luu.day, luu.rooms.KH04), ban: 1, wake: { lay: ['x'] } };
  assert.deepEqual(game.docBanLuu(JSON.stringify(luu)), { ...luu, mapNgay: {} });
  luu.mapNgay.ban = game.BAN_GAME;
  assert.deepEqual(game.docBanLuu(JSON.stringify(luu)).mapNgay, luu.mapNgay);
});
