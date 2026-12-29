// Thêm Quặng ở khu Gần và Giữa (map.md 3.6, GD-183): bật hay tắt OreBonus thì mọi thứ khác giống hệt.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { loadMapData } from '../src/map/load.mjs';
import { buildShape } from '../src/map/dang.mjs';
import { khuTai } from '../src/map/vien.mjs';
import { cachVat } from '../src/metrics/duong.mjs';

const DATA = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') };
const TAT = structuredClone(DATA);
delete TAT.SpawnProfile[0].OreBonusNear; // thiếu trường thì coi là 0
delete TAT.SpawnProfile[0].OreBonusMid;
const nap = (d) => Object.assign(loadMapData(d), { MapShape: d.MapShape });
const dung = (db, seed) => buildShape(db, { id: 'seed', seed, phase: 'Morning' }, { corridorWidth: 6, cacheValue: (c, f) => c[f] });

test('300 seed: node cũ, đàn, hòm, Cache, Beacon giữ nguyên, chỉ thêm Quặng ở Gần và Giữa', () => {
  const [bat, tat] = [nap(DATA), nap(TAT)];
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

test('chuyến đầu giữ nguyên đồ cố định, bản lưu 148 mở được', async () => {
  const chuyen = async (data) => {
    const { ctx, step } = await createWorld(data, { seed: 1 });
    game.choiMoi(ctx, { seed: 5, kho: game.khoBoNho() });
    assert.ok(game.xuatPhat(ctx).ok);
    step({});
    const { chuyenDau, nodes } = ctx.map;
    return { g: ctx.game, ds: chuyenDau.map((id) => { const n = nodes.find((v) => v.id === id); return [n.id, n.x, n.z, n.contentId, n.loot]; }) };
  };
  const [moi, cu] = [await chuyen(DATA), await chuyen(TAT)];
  assert.ok(moi.ds.length);
  assert.deepEqual(moi.ds, cu.ds);
  const luu = structuredClone(moi.g);
  luu.mapNgay = { day: luu.day, seed: 1, ban: 1, wake: { lay: ['x'] } };
  assert.deepEqual(game.docBanLuu(JSON.stringify(luu)).mapNgay, {});
});
