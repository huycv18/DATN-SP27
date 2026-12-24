// Map và hazard của Dev 3, chạy trên greybox-map.json thật.
import { test, assert, gan, docJson, duLieu6x4, busGia, khoaNgauNhien } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import * as hazard from '../src/hazard/index.mjs';
import { loadMapData } from '../src/map/load.mjs';
import { createWorld } from '../src/core/index.mjs';

const DT = 0.02;
const data = duLieu6x4();

function world(extra = {}) {
  const ctx = { data, events: busGia(), player: null, trip: null, ...extra };
  map.init(ctx);
  hazard.init(ctx);
  return ctx;
}
const hits = (ctx) => ctx.events.log.filter((e) => e.ten === 'hazard:hit').map((e) => e.data);
const byId = (ctx, id) => ctx.hazards.find((h) => h.id === id);
const snapshot = (ctx) => ctx.hazards.map((h) => `${h.id}:${h.phase}:${h.x.toFixed(4)},${h.z.toFixed(4)}`).join(' ');
const run = (ctx, n) => { for (let i = 0; i < n; i++) hazard.step(ctx, DT); };

test('nạp: thiếu trường thì báo đúng tên, null thì lấy TempValues', () => {
  const db = loadMapData(data);
  assert.equal(db.ExtractionProfile[0].CorridorWidth, 6);
  const interval = data.TempValues.find((t) => t.Table === 'HazardProfile' && t.RowID === 'H01' && t.Field === 'HitInterval').Value;
  assert.equal(db.HazardProfile.find((p) => p.HazardProfileID === 'H01').HitInterval, interval);
  assert.equal(data.ExtractionProfile[0].CorridorWidth, null, 'không sửa dữ liệu gốc');
  const broken = (mutate, name) => {
    const copy = structuredClone(data);
    mutate(copy);
    assert.throws(() => loadMapData(copy), (e) => e.message.includes(name), name);
  };
  broken((d) => { delete d.MapBounds; }, 'gốc.MapBounds');
  broken((d) => { delete d.ChunkDefinition.find((c) => c.ChunkDefinitionID === 'G-M01').Obstacles; }, 'ChunkDefinition[G-M01].Obstacles');
  broken((d) => { delete d.HazardPlacement[0].PhaseOffset; }, 'HazardPlacement[G-M01:H01].PhaseOffset');
  broken((d) => { d.TempValues = d.TempValues.filter((t) => t.Field !== 'CorridorWidth'); }, 'ExtractionProfile[extract_c1].CorridorWidth');
  broken((d) => { delete d.ChunkDefinition[0].Obstacles[0].Center; }, '.Center');
});

test('map dự phòng thật: đủ lưới, đúng ô, đủ Beacon và Cache, năm cụm mốc', () => {
  const that = docJson('../ban-giao/greybox-web/greybox-map.json');
  const m = world({ data: that }).map;
  const { GridColumns: cot, GridRows: hang } = that.MapLayout.find((l) => l.GenerationMode === 'AnchoredProcedural');
  assert.equal(new Set(m.chunks.map((c) => `${c.col},${c.row}`)).size, cot * hang);
  for (const c of that.FallbackLayout.Cells) {
    const k = m.chunks.find((o) => o.id === c.ChunkID);
    assert.deepEqual([k.x, k.z], [c.GridPosition[0] * 40, c.GridPosition[1] * 24], c.ChunkID);
  }
  assert.equal(m.beacons.length, that.ExtractionProfile[0].BeaconCount);
  assert.equal(m.caches.length, that.SpawnRules[0].CacheCountPerTrip);
  for (const { ClusterID } of that.GeneratorSettings.Clusters) assert.ok(m.chunks.some((c) => c.id.startsWith(ClusterID)), ClusterID);
});

test('map 24 chunk: đúng ô và các bộ đếm', () => {
  const ctx = world();
  const m = ctx.map;
  const table = [
    ['G-M02', 'G-H02', 'G-X03', 'G-X02', 'G-M02-L', 'G-M01-L'],
    ['AN-EMBER', 'G-H01', 'G-O01', 'G-M01', 'G-X01-L', 'G-M04-L'],
    ['G-M03', 'G-X01', 'AN-CINDER', 'G-M04', 'G-O02', 'G-M05'],
    ['G-H02-L', 'G-X03-L', 'G-M03-L', 'G-T01', 'G-H03', 'G-T02-L'],
  ];
  assert.equal(m.chunks.length, 24);
  table.forEach((row, r) => row.forEach((id, c) => {
    const chunk = m.chunks.find((k) => k.col === c && k.row === r);
    assert.equal(chunk.id, id, `ô cột ${c} hàng ${r}`);
    assert.deepEqual([chunk.x, chunk.z, chunk.w, chunk.d], [c * 40, r * 24, 40, 24]);
    assert.equal(chunk.depth, ['Near', 'Near', 'Mid', 'Mid', 'Far', 'Far'][c]);
  }));
  assert.equal(m.nodes.length, 43);
  assert.equal(m.creatures.length, 15);
  assert.equal(m.caches.length, 2);
  assert.equal(m.beacons.length, 1);
  assert.equal(ctx.hazards.length, 11);
  assert.deepEqual([m.beacons[0].x, m.beacons[0].z], [209, 32]);
  assert.deepEqual(m.rim.bounds, { minX: -6, maxX: 240, minZ: 0, maxZ: 96 }); // biên cứng theo chế độ rìa: ria.test.mjs
  assert.deepEqual(m.spawn, { x: 0, z: 36, facingDeg: 0 });
  assert.equal(new Set(m.solids.map((s) => s.id)).size, m.solids.length, 'id vật rắn trùng');
  for (const s of m.solids) {
    const need = s.shape === 'circle' ? ['x', 'z', 'r', 'h'] : ['x', 'z', 'w', 'd', 'rotDeg', 'h'];
    for (const k of need) assert.ok(Number.isFinite(s[k]), `${s.id}.${k}`);
  }
  // Vỏ trạm và tường tây khớp MapBounds
  const hull = m.solids.find((s) => s.id === 'station-hull');
  assert.equal(hull.kind, 'Hull');
  assert.deepEqual([hull.x - hull.w / 2, hull.x + hull.w / 2, hull.z - hull.d / 2, hull.z + hull.d / 2], [-40, -6, 14, 47]);
  assert.equal(m.corridor.minX, data.MapBounds.RecoveryCorridor.Min[0]);
});

test('đổi tọa độ chunk ra map và cờ trạng thái', () => {
  const ctx = world();
  const marker = ctx.map.markers.find((k) => k.id === 'G-X01:R1');
  assert.deepEqual([marker.x, marker.z], [56, 66.5]);
  const node = ctx.map.nodes[0];
  ctx.events.emit('node:done', { nodeId: node.id });
  ctx.events.emit('beacon:found', { beaconId: ctx.map.beacons[0].id });
  assert.equal(ctx.map.nodes[0].done, true);
  assert.equal(ctx.map.beacons[0].known, true);
  ctx.events.emit('params:changed', { key: 'ExtractionProfile.CorridorWidth', from: 6, to: 6 });
  assert.equal(ctx.map.nodes[0].done, true, 'dựng lại hình học phải giữ cờ');
  ctx.events.emit('trip:reset', {});
  assert.equal(ctx.map.nodes[0].done, false);
  assert.equal(ctx.map.beacons[0].known, false);
});

// Đếm độ dài từng đoạn pha qua hơn 10 chu kỳ.
function segments(ctx, id, steps) {
  const out = [];
  let prev = byId(ctx, id).phase;
  let len = 1;
  for (let i = 0; i < steps; i++) {
    hazard.step(ctx, DT);
    const phase = byId(ctx, id).phase;
    if (phase === prev) len++;
    else { out.push([prev, len]); prev = phase; len = 1; }
  }
  return out;
}

test('H02 và H03: 10 chu kỳ khớp bảng mục 5', () => {
  const want = { H02: { period: 250, idle: 125, warning: 50, active: 75 }, H03: { period: 300, idle: 100, warning: 50, active: 150 } };
  const ctx0 = world();
  const timed = ctx0.hazards.filter((h) => h.type !== 'H01').map((h) => [h.id, h.type]);
  assert.equal(timed.length, 7);
  for (const [id, type] of timed) {
    const w = want[type];
    const seg = segments(world(), id, w.period * 11).slice(1); // bỏ đoạn đầu bị cắt vì PhaseOffset
    for (const phase of ['idle', 'warning', 'active']) {
      const lens = seg.filter((s) => s[0] === phase).map((s) => s[1]);
      assert.ok(lens.length >= 10, `${id} ${phase}: mới ${lens.length} đoạn`);
      assert.ok(lens.every((l) => l === w[phase]), `${id} ${phase}: ${lens} khác ${w[phase]}`);
    }
    for (let i = 0; i + 1 < seg.length; i++) {
      assert.equal(seg[i + 1][0], { idle: 'warning', warning: 'active', active: 'idle' }[seg[i][0]]);
    }
  }
});

test('H02: PhaseOffset làm hai cáp không phóng cùng lúc', () => {
  const ctx = world();
  for (let i = 0; i < 1500; i++) {
    hazard.step(ctx, DT);
    assert.ok(!(byId(ctx, 'G-H01:H02').phase === 'active' && byId(ctx, 'G-H01:H02-2').phase === 'active'), `bước ${i}`);
  }
});

test('H01: 2 u/s, hết đường thì hiện lại ở Start, 10 lượt', () => {
  const ctx = world();
  const h = () => byId(ctx, 'G-M01:H01');
  const length = Math.hypot(h().endX - h().startX, h().endZ - h().startZ);
  const period = Math.round(length / 2 / DT);
  assert.equal(length, 36);
  let prev = h().x;
  const wraps = [];
  for (let n = 1; n <= period * 10 + 5; n++) {
    hazard.step(ctx, DT);
    if (h().x < prev - 1) wraps.push(n);
    else gan(h().x - prev, 2 * DT, 1e-6, `bước ${n}`);
    prev = h().x;
    assert.equal(h().phase, 'active');
  }
  assert.deepEqual(wraps, Array.from({ length: 10 }, (_, i) => period * (i + 1)));
});

test('cùng số bước ra cùng pha, chạy lại và qua createWorld', async () => {
  await khoaNgauNhien(async () => {
    const a = world();
    const b = world();
    run(a, 500);
    run(b, 500);
    assert.equal(snapshot(a), snapshot(b));
    run(a, 500);
    run(b, 500);
    assert.equal(snapshot(a), snapshot(b));
    a.events.emit('trip:reset', {});
    run(a, 500);
    const c = world();
    run(c, 500);
    assert.equal(snapshot(a), snapshot(c), 'làm lại phải về pha đầu');
    const w = await createWorld(data, { seed: 9, modules: { map, hazard } });
    for (let i = 0; i < 500; i++) w.step({});
    assert.equal(snapshot(w.ctx), snapshot(c));
  });
});

test('ba chế độ hazard', () => {
  const ctx = world();
  const set = (to) => ctx.events.emit('params:changed', { key: 'debug.hazardMode', to });
  set('off');
  assert.equal(ctx.hazards.length, 0);
  set('all');
  const markers = new Set(ctx.map.hazardSites.map((s) => s.markerId));
  assert.equal(ctx.hazards.length, markers.size, 'mỗi marker một phương án');
  assert.ok(byId(ctx, 'G-M02:H01') && !byId(ctx, 'G-M02:H03'));
  for (const s of ctx.map.hazardSites.filter((x) => x.byMap)) assert.ok(byId(ctx, s.id), s.id);
  set('map');
  assert.equal(ctx.hazards.length, 11);
  // công tắc ghi thẳng ở ctx.debug.hazardMode ăn ở bước kế
  const debug = { hazardMode: 'off' };
  const other = world({ debug });
  assert.equal(other.hazards.length, 0);
  debug.hazardMode = 'map';
  run(other, 1);
  assert.equal(other.hazards.length, 11);
  debug.hazardMode = 'off';
  run(other, 1);
  assert.equal(other.hazards.length, 0);
});

// Đặt người vào một điểm rồi chạy, trả các lần trúng.
function stand(id, at, steps, extra = {}) {
  const ctx = world({ player: { x: 0, z: 36, radius: 0.4, invulnerable: false, ...extra } });
  Object.assign(ctx.player, at(byId(ctx, id)));
  run(ctx, steps);
  return { ctx, list: hits(ctx).filter((h) => h.id === id) };
}

test('H02 trúng tối đa một lần mỗi lần phóng, ngoài tia thì không', () => {
  const mid = (h) => ({ x: h.x, z: h.z });
  const { list } = stand('G-H01:H02', mid, 250 * 10);
  assert.equal(list.length, 10);
  assert.equal(new Set(list.map((h) => h.hitKey)).size, 10);
  assert.deepEqual([list[0].oxyLoss, list[0].stunTime, list[0].pushTime, list[0].pushX, list[0].pushZ], [12, 0.5, 0, 0, 0]);
  // cách tim tia 0,66 u là trượt, 0,64 u là trúng (nửa bề rộng 0,25 + bán kính 0,4)
  assert.equal(stand('G-H01:H02', (h) => ({ x: h.x + 0.66, z: h.z }), 500).list.length, 0);
  assert.ok(stand('G-H01:H02', (h) => ({ x: h.x + 0.64, z: h.z }), 500).list.length > 0);
  assert.equal(stand('G-H01:H02', mid, 500, { invulnerable: true }).list.length, 0);
});

test('H01 trúng, đẩy từ tâm ra, một lượt trôi qua chỉ trúng 1 lần, né được', () => {
  const ahead = (h) => ({ x: h.startX + 10, z: h.startZ });
  const { list } = stand('G-M01:H01', ahead, 900);
  assert.equal(list.length, 1);
  assert.deepEqual([list[0].oxyLoss, list[0].pushX, list[0].pushZ], [8, 4, 0]);
  // PushDuration 0 là một cú hất: cộng vận tốc đúng lúc trúng rồi giảm tốc như thường
  assert.equal(list[0].pushTime, data.HazardMotion.find((m) => m.HazardProfileID === 'H01').PushDuration);
  assert.equal(stand('G-M01:H01', (h) => ({ x: h.startX + 10, z: h.startZ + 1.45 }), 900).list.length, 0);
  // người bám theo tâm mảnh trôi: chỉ trúng lại sau đúng HitInterval
  const ctx = world({ player: { x: 0, z: 0, radius: 0.4, invulnerable: false } });
  const rock = byId(ctx, 'G-M01:H01');
  const interval = loadMapData(data).HazardProfile.find((p) => p.HazardProfileID === 'H01').HitInterval;
  const steps = [];
  let n = 0;
  ctx.events.on('hazard:hit', (hit) => { if (hit.id === rock.id) steps.push(n); });
  for (n = 1; n <= interval / DT * 2 + 1; n++) {
    Object.assign(ctx.player, { x: rock.x + 0.04, z: rock.z });
    run(ctx, 1);
  }
  assert.deepEqual(steps, [1, 1 + interval / DT, 1 + (interval / DT) * 2]);
});

test('H01 đẩy lệch bên theo vị trí người, trùng tâm thì theo hướng trôi', () => {
  for (const side of [1.2, -1.2]) {
    const ctx = world({ player: { x: 0, z: 36, radius: 0.4, invulnerable: false } });
    const h = byId(ctx, 'G-M01:H01');
    Object.assign(ctx.player, { x: h.startX + 10, z: h.startZ + side });
    const seen = [];
    ctx.events.on('hazard:hit', (hit) => seen.push({ hit, dx: ctx.player.x - byId(ctx, hit.id).x, dz: ctx.player.z - byId(ctx, hit.id).z }));
    run(ctx, 400);
    const { hit, dx, dz } = seen.find((s) => s.hit.id === 'G-M01:H01');
    gan(hit.pushX, (4 * dx) / Math.hypot(dx, dz), 1e-9, 'pushX');
    gan(hit.pushZ, (4 * dz) / Math.hypot(dx, dz), 1e-9, 'pushZ');
    assert.equal(Math.sign(hit.pushZ), Math.sign(side), 'đẩy ra phía người đứng');
    assert.equal(hit.pushMode, 'hit');
  }
  // người đứng đúng chỗ tâm mảnh trôi ở bước 1
  const { list } = stand('G-M01:H01', (h) => ({ x: h.startX + 0.04, z: h.startZ }), 1);
  assert.deepEqual([list[0].pushX, list[0].pushZ], [4, 0]);
});

test('ghép: người đứng yên cho H01 trôi qua, trúng đúng 1 lần, mất 8 Oxy, văng khoảng 0,7 u', async () => {
  const { loadModules } = await import('../src/core/index.mjs');
  const modules = await loadModules(['params', 'map', 'hazard', 'player']);
  const passBy = async (offset, mode) => {
    const w = await createWorld(data, { seed: 1, modules });
    const rock = () => byId(w.ctx, 'G-M01:H01'); // trip:reset dựng lại danh sách hazard
    const seen = [];
    w.ctx.events.on('hazard:hit', (hit) => { if (hit.id === 'G-M01:H01') seen.push(hit); });
    w.ctx.events.emit('trip:reset', {});
    w.ctx.debug.hazardMode = mode;
    w.step({});
    const site = w.ctx.map.hazardSites.find((h) => h.id === 'G-M01:H01'); // chế độ off không có rock()
    const at = { x: site.startX + 10, z: site.startZ + offset };
    w.ctx.events.emit('player:teleport', at);
    for (let i = 0; i < 350; i++) w.step({}); // 7 giây, mảnh trôi đã đi qua hẳn
    if (mode === 'map') assert.ok(rock().x > w.ctx.player.x + 2, `lệch ${offset}: mảnh trôi ở ${rock().x.toFixed(2)}, người ở ${w.ctx.player.x.toFixed(2)}`);
    return { seen, oxygen: w.ctx.player.oxygen, moved: Math.hypot(w.ctx.player.x - at.x, w.ctx.player.z - at.z) };
  };
  for (const offset of [0, 0.2, -0.2, 0.6, -0.6, 1.2, -1.2]) {
    const hit = await passBy(offset, 'map');
    const calm = await passBy(offset, 'off');
    assert.equal(hit.seen.length, 1, `lệch ${offset}: ${hit.seen.length} lần`);
    assert.equal(hit.seen[0].pushTime, 0);
    gan(calm.oxygen - hit.oxygen, 8, 1e-6, `lệch ${offset}: Oxy mất do đòn`);
    assert.ok(hit.moved > 0.55 && hit.moved < 0.8, `lệch ${offset}: văng ${hit.moved.toFixed(3)} u`);
  }
});

test('lấy Oxy từ Cache thì Cache thành used, dựng lại map vẫn giữ, chuyến mới thì xóa', () => {
  const values = {};
  const ctx = world({ params: values });
  const id = ctx.map.caches[0].id;
  ctx.events.emit('oxygen:restore', { amount: 40, source: 'beacon', id });
  assert.equal(ctx.map.caches[0].used, false);
  ctx.events.emit('oxygen:restore', { amount: 40, source: 'cache', id });
  assert.equal(ctx.map.caches[0].used, true);
  values['ExtractionProfile.CorridorWidth'] = 9;
  ctx.events.emit('params:changed', { key: 'ExtractionProfile.CorridorWidth' });
  assert.equal(ctx.map.caches[0].used, true);
  ctx.events.emit('trip:reset', {});
  assert.equal(ctx.map.caches[0].used, false);
});

test('bộ nạp bỏ qua bảng lạ', () => {
  const copy = structuredClone(data);
  copy.BangLa = [{ BangLaID: 'x', Value: null }];
  copy.BangLaKhac = { a: 1 };
  copy.TempValues.push({ Table: 'BangLa', RowID: '*', Field: 'Value', Value: 3 });
  assert.doesNotThrow(() => loadMapData(copy));
});

test('H03 đẩy theo luồng, không trừ Oxy, chỉ đếm lúc vào', () => {
  const { ctx, list } = stand('G-H02:H03', (h) => ({ x: h.x, z: h.z }), 300);
  assert.equal(list.length, 1, 'một lượt thổi, đứng yên trong luồng');
  assert.deepEqual([list[0].oxyLoss, list[0].pushMode, list[0].pushX, list[0].pushTime], [0, 'flow', 0, 0]);
  const h = byId(ctx, 'G-H02:H03');
  assert.equal(h.pushX, data.HazardMotion.find((m) => m.HazardProfileID === 'H03').PushSpeed);
  assert.equal(h.pushZ, 0);
});

test('số chỉnh khi đang chạy có tác dụng ngay ở bước kế', () => {
  const values = {};
  const ctx = world({ params: values });
  run(ctx, 1);
  values['HazardMotion.H03.PushSpeed'] = 9;
  values['HazardProfile.H02.OxyDamage'] = 20;
  run(ctx, 1);
  assert.equal(byId(ctx, 'G-H02:H03').pushX, 9);
  assert.equal(byId(ctx, 'G-H01:H02').oxyLoss, 20);
  assert.equal(byId(ctx, 'G-H01:H02').pushMode, 'hit');
});

// Ghép với module thật của Dev 2 và Dev 4.
test('ghép: cáp trừ Oxy người chơi, chỉnh số qua datSo ăn ngay, luồng đẩy', async () => {
  const { loadModules } = await import('../src/core/index.mjs');
  const { datSo } = await import('../src/params/index.mjs');
  const modules = await loadModules(['params', 'map', 'hazard', 'player']);
  assert.deepEqual(Object.keys(modules).sort(), ['hazard', 'map', 'params', 'player']);
  const w = await createWorld(data, { seed: 1, modules });
  const cable = byId(w.ctx, 'G-H01:H02');
  const oxygenLost = (steps) => {
    w.ctx.events.emit('trip:reset', {});
    w.step({});
    w.ctx.events.emit('player:teleport', { x: cable.x, z: cable.z });
    const before = w.ctx.player.oxygen;
    for (let i = 0; i < steps; i++) w.step({});
    return before - w.ctx.player.oxygen;
  };
  gan(oxygenLost(250), 5 + 12, 1e-6, 'một chu kỳ 5 giây, một lần phóng');
  assert.ok(datSo(w.ctx, 'HazardProfile.H02.OxyDamage', 20));
  gan(oxygenLost(250), 5 + 20, 1e-6, 'sau khi chỉnh sát thương');
  assert.ok(datSo(w.ctx, 'HazardMotion.H02.CyclePeriod', 10));
  gan(oxygenLost(500), 10 + 20, 1e-6, 'sau khi chỉnh chu kỳ');
  // luồng H03: đứng yên trong luồng thì bị đẩy theo +X, không mất thêm Oxy
  w.ctx.events.emit('trip:reset', {});
  w.step({});
  const vent = byId(w.ctx, 'G-H02:H03');
  w.ctx.events.emit('player:teleport', { x: vent.startX + 1, z: vent.z });
  const start = { x: w.ctx.player.x, o: w.ctx.player.oxygen };
  for (let i = 0; i < 300; i++) w.step({});
  assert.ok(w.ctx.player.x > start.x + 3, `bị đẩy ${w.ctx.player.x - start.x} u`);
  gan(start.o - w.ctx.player.oxygen, 6, 1e-6, 'chỉ hao nền');
  w.ctx.events.emit('params:changed', { key: 'debug.hazardMode', to: 'off' });
  assert.equal(w.ctx.hazards.length, 0);
});

test('chuyến đã xong thì không phát hazard:hit', () => {
  const ctx = world({ player: { x: 0, z: 0, radius: 0.4 }, trip: { state: 'extracted' } });
  const c = byId(ctx, 'G-H01:H02');
  Object.assign(ctx.player, { x: c.x, z: c.z });
  run(ctx, 500);
  assert.equal(hits(ctx).length, 0);
});

// Đường ngắn nhất cho người bán kính 0,4 u trên ctx.map, lưới 0,25 u, 16 hướng.
function distances(m, from) {
  const CELL = 0.25;
  const R = 0.4;
  const x0 = m.bounds.minX;
  const nx = Math.round((m.bounds.maxX - x0) / CELL);
  const nz = Math.round((m.bounds.maxZ - m.bounds.minZ) / CELL);
  const blocked = new Uint8Array(nx * nz);
  for (const s of m.solids) {
    const a = ((s.rotDeg ?? 0) * Math.PI) / 180;
    const reach = R + (s.shape === 'circle' ? s.r : Math.hypot(s.w, s.d) / 2);
    for (let j = Math.max(0, Math.floor((s.z - reach) / CELL)); j < Math.min(nz, Math.ceil((s.z + reach) / CELL)); j++) {
      for (let i = Math.max(0, Math.floor((s.x - reach - x0) / CELL)); i < Math.min(nx, Math.ceil((s.x + reach - x0) / CELL)); i++) {
        const dx = x0 + (i + 0.5) * CELL - s.x;
        const dz = (j + 0.5) * CELL - s.z;
        let d;
        if (s.shape === 'circle') d = Math.hypot(dx, dz) - s.r;
        else {
          const qx = Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) - s.w / 2;
          const qz = Math.abs(-dx * Math.sin(a) + dz * Math.cos(a)) - s.d / 2;
          d = Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0);
        }
        if (d < R) blocked[j * nx + i] = 1;
      }
    }
  }
  const moves = [];
  for (let a = -2; a <= 2; a++) {
    for (let b = -2; b <= 2; b++) {
      if ((a || b) && (Math.max(Math.abs(a), Math.abs(b)) < 2 || Math.abs(a) + Math.abs(b) === 3)) moves.push([a, b, Math.hypot(a, b) * CELL]);
    }
  }
  const at = (x, z) => Math.floor(z / CELL) * nx + Math.floor((x - x0) / CELL);
  const dist = new Float64Array(nx * nz).fill(Infinity);
  const buckets = [];
  const push = (k, d) => { dist[k] = d; (buckets[Math.floor(d / CELL)] ||= []).push(k); };
  push(at(...from), 0);
  for (let t = 0; t < buckets.length; t++) {
    for (let n = 0; buckets[t] && n < buckets[t].length; n++) {
      const k = buckets[t][n];
      if (Math.floor(dist[k] / CELL) < t) continue;
      const i = k % nx;
      const j = (k - i) / nx;
      for (const [a, b, w] of moves) {
        const u = i + a;
        const v = j + b;
        if (u < 0 || v < 0 || u >= nx || v >= nz) continue;
        const next = v * nx + u;
        if (!blocked[next] && dist[k] + w < dist[next] - 1e-6) push(next, dist[k] + w);
      }
    }
  }
  return (x, z) => dist[at(x, z)];
}

test('quãng ngắn nhất từ cửa khí lệch bảng mục 6.1 tối đa 5%', () => {
  const m = world().map;
  const to = distances(m, [0.1, 36.1]);
  const table = [['Cửa Cinder', 100, 52.9, 105], ['Beacon G-M04-L', 209, 32, 211], ['Beacon G-M05', 206.5, 57, 224], ['Cuối khu Gần', 80, 36, 80], ['Cuối khu Giữa', 160, 36, 161], ['Cuối khu Xa', 238, 36, 240]];
  for (const [name, x, z, want] of table) {
    const got = to(x, z);
    console.log(`      ${name}: ${got.toFixed(1)} u, bảng ${want} u, lệch ${(((got - want) / want) * 100).toFixed(1)}%`);
    gan(got, want, want * 0.05, name);
  }
});

test('mọi node, Driftlife, Cache, Beacon tới được', () => {
  const m = world().map;
  const to = distances(m, [0.1, 36.1]);
  for (const item of [...m.nodes, ...m.creatures, ...m.caches, ...m.beacons]) {
    assert.ok(Number.isFinite(to(item.x + 0.01, item.z + 0.01)), `không tới được ${item.id}`);
  }
});

// ---------- Station Cinder (mốc 2) ----------
const goTo = (ctx, to) => ctx.events.emit('scene:request', { to });
const active = (m) => m.beacons.filter((b) => b.active).map((b) => b.id);

test('cổng vào ra Cinder và đổi cảnh: phát scene:changed đúng chỗ, không phát map:loaded', () => {
  const ctx = world();
  const wake = ctx.map;
  assert.equal(wake.scene, 'wake');
  assert.deepEqual(wake.portals, [{ id: 'cinder-enter', to: 'cinder', minX: 98, maxX: 102, minZ: 54, maxZ: 56, holdSeconds: 1 }]);
  const seen = [];
  ctx.events.on('scene:changed', (e) => seen.push({ ...e, sceneNow: ctx.map.scene }));
  const loadedBefore = ctx.events.log.filter((e) => e.ten === 'map:loaded').length;
  ctx.events.emit('node:done', { nodeId: wake.nodes[0].id });
  goTo(ctx, 'cinder');
  goTo(ctx, 'cinder');
  goTo(ctx, 'khong-co');
  assert.deepEqual(seen, [{ from: 'wake', to: 'cinder', x: 1.5, z: 6, facingDeg: 0, sceneNow: 'cinder' }]);
  const inside = ctx.map;
  assert.equal(inside.corridor, null);
  assert.deepEqual(inside.zones.map((z) => z.id), ['C1', 'C2', 'C3', 'C5', 'C6', 'C7']);
  assert.deepEqual(inside.portals, [{ id: 'cinder-exit', to: 'wake', minX: -1, maxX: 0.6, minZ: 4, maxZ: 8, holdSeconds: 1 }]);
  assert.deepEqual(inside.doors.map((d) => [d.id, d.testKey, d.open]), [['D1', '1', false], ['D2', '2', false], ['D3', '3', false]]);
  assert.ok(inside.solids.every((s) => !s.id.endsWith(':D1')), 'cửa chỉ nằm ở doors[]');
  assert.equal(inside.solids.filter((s) => s.kind === 'CinderWall').length, data.CinderScene.Walls.length);
  assert.equal(inside.solids.filter((s) => s.kind === 'CinderProp').length, data.CinderScene.Props.filter((p) => p.Collides).length);
  assert.equal(inside.props.filter((p) => p.type === 'TowPod').length, 2);
  goTo(ctx, 'wake');
  assert.deepEqual(seen[1], { from: 'cinder', to: 'wake', x: 100, z: 52.9, facingDeg: 270, sceneNow: 'wake' });
  assert.equal(ctx.map, wake, 'giữ nguyên cảnh ngoài');
  assert.equal(ctx.map.nodes[0].done, true);
  assert.equal(ctx.events.log.filter((e) => e.ten === 'map:loaded').length, loadedBefore);
});

test('cửa mở bật Beacon, ra vào vẫn giữ, R đóng lại và về cảnh đầu', () => {
  const ctx = world();
  goTo(ctx, 'cinder');
  assert.deepEqual(active(ctx.map), ['B1']);
  ctx.events.emit('door:open', { id: 'D2' });
  assert.deepEqual(active(ctx.map), ['B1', 'B3']);
  ctx.events.emit('door:open', { id: 'D3' });
  ctx.events.emit('beacon:found', { beaconId: 'B2' });
  goTo(ctx, 'wake');
  assert.deepEqual(active(ctx.map), ctx.map.beacons.map((b) => b.id), 'map ngoài luôn bật');
  ctx.events.emit('door:open', { id: 'D1' });
  goTo(ctx, 'cinder');
  assert.deepEqual(ctx.map.doors.map((d) => d.open), [true, true, true]);
  assert.equal(ctx.map.beacons.find((b) => b.id === 'B2').known, true);
  ctx.events.emit('trip:reset', {});
  assert.equal(ctx.map.scene, 'wake');
  goTo(ctx, 'cinder');
  assert.deepEqual(ctx.map.doors.map((d) => d.open), [false, false, false]);
  assert.deepEqual(active(ctx.map), ['B1']);
  assert.equal(ctx.map.beacons.find((b) => b.id === 'B2').known, false);
});

test('map:request cinder: bắt đầu trong Cinder, R vẫn làm lại trong Cinder', () => {
  const ctx = world();
  ctx.events.emit('map:request', { layout: 'cinder' });
  assert.deepEqual([ctx.map.scene, ctx.map.id, ctx.map.seed], ['cinder', 'cinder', null]);
  assert.deepEqual(ctx.map.spawn, { x: 1.5, z: 6, facingDeg: 0 });
  goTo(ctx, 'wake');
  assert.equal(ctx.map.id, 'cinder', 'cả chuyến cùng một id');
  assert.equal(ctx.map.chunks.length, 24);
  ctx.events.emit('trip:reset', {});
  assert.equal(ctx.map.scene, 'cinder');
});

test('chưa mở cửa chỉ tới được C1, C2, C3, mỗi phím thêm một khu', () => {
  const ctx = world();
  goTo(ctx, 'cinder');
  const probes = data.CinderScene.Zones.map((z) => [z.ZoneID, z.Probe]);
  const reach = () => {
    const closed = ctx.map.doors.filter((d) => !d.open);
    const to = distances({ ...ctx.map, solids: [...ctx.map.solids, ...closed] }, [ctx.map.spawn.x, ctx.map.spawn.z]);
    return probes.filter(([, [x, z]]) => Number.isFinite(to(x, z))).map(([id]) => id);
  };
  assert.deepEqual(reach(), ['C1', 'C2', 'C3']);
  ctx.events.emit('door:open', { id: 'D1' });
  assert.deepEqual(reach(), ['C1', 'C2', 'C3', 'C5']);
  ctx.events.emit('door:open', { id: 'D2' });
  assert.deepEqual(reach(), ['C1', 'C2', 'C3', 'C5', 'C6']);
  ctx.events.emit('door:open', { id: 'D3' });
  assert.deepEqual(reach(), ['C1', 'C2', 'C3', 'C5', 'C6', 'C7']);
});

test('hazard đổi theo cảnh, số bước chạy tiếp', () => {
  const a = world();
  const b = world();
  goTo(b, 'cinder');
  run(a, 437);
  run(b, 437);
  goTo(a, 'cinder');
  assert.deepEqual(a.hazards.map((h) => h.id), ['CINDER:H01', 'CINDER:H01-2', 'CINDER:H02', 'CINDER:H02-2']);
  assert.equal(snapshot(a), snapshot(b), 'pha theo số bước của chuyến, không đếm lại từ đầu');
  a.debug = { hazardMode: 'all' };
  run(a, 1);
  assert.equal(a.hazards.length, 4);
  goTo(a, 'wake');
  assert.ok(a.hazards.every((h) => !h.id.startsWith('CINDER')));
});

test('C2: bay giữa hành lang (tâm z 3,5 đến 8,5) không trúng H01', () => {
  for (const z of [3.5, 6, 8.5]) {
    const ctx = world({ player: { x: 19, z, radius: 0.4, invulnerable: false } });
    goTo(ctx, 'cinder');
    run(ctx, 1500);
    assert.equal(hits(ctx).length, 0, `z = ${z}`);
  }
  const edge = world({ player: { x: 19, z: 3.2, radius: 0.4, invulnerable: false } });
  goTo(edge, 'cinder');
  run(edge, 1500);
  assert.ok(hits(edge).length > 0, 'z = 3,2 còn chạm mép mảnh trôi');
});

test('mốc nhìn: chỉ ở khu Gần và Giữa, không va chạm, theo đúng chỗ của bản lật', async () => {
  const { sightAt } = await import('../src/render/moc-nhin.mjs');
  const that = docJson('../ban-giao/greybox-web/greybox-map.json');
  const m = world({ data: that }).map;
  const oCua = new Map(m.chunks.map((c) => [c.id, c]));
  assert.ok(m.sights.length > 0);
  assert.deepEqual(new Set(m.sights.map((s) => s.kind)), new Set(['LitWreck', 'Silhouette']));
  for (const s of m.sights) {
    const c = oCua.get(s.id.split(':')[0]);
    assert.notEqual(c.depth, 'Far', s.id);
    assert.ok(s.x >= c.x && s.x <= c.x + c.w && s.z >= c.z && s.z <= c.z + c.d, s.id);
    assert.ok(![...m.solids, ...m.nodes, ...m.markers].some((v) => v.id === s.id), s.id);
    assert.deepEqual(sightAt({ ...s, kind: 'LitWreck' }, 0.85, s.x, s.z), [s.x, s.z]);
  }
});
