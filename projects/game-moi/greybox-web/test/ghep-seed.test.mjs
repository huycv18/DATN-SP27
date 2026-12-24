// Ghép map theo seed và rải nội dung (mô tả mục 8, 8.1) của Dev 3, trên greybox-map.json thật.
import { test, assert, docJson, busGia, khoaNgauNhien } from './khung.mjs';
import { ghep } from '../../tools/kiem-greybox.mjs';
import { ghepBoCuc, raiNoiDung, zoneDistance } from '../src/map/ghep.mjs';
import { loadMapData } from '../src/map/load.mjs';
import { themBanLat } from '../src/map/lat.mjs';
import * as map from '../src/map/index.mjs';

const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const db = loadMapData(data);
const SO_SEED = 1000;

const cellsOf = (list) => list.map((c) => `${c.col},${c.row}:${c.chunkId}`).sort();
const refCells = (o) => Object.entries(o).map(([k, id]) => `${k}:${id}`).sort();

function world() {
  const ctx = { data, events: busGia(), player: null, trip: null };
  map.init(ctx);
  return ctx;
}
const ask = (ctx, seed) => { ctx.events.emit('map:request', { layout: 'seed', seed }); return ctx.map; };

let cached = null;
function everyMap() {
  if (cached) return cached;
  const ctx = world();
  cached = Array.from({ length: SO_SEED }, (_, i) => ask(ctx, i + 1));
  return cached;
}

const percentile = (list, p) => [...list].sort((a, b) => a - b)[Math.round(p * (list.length - 1))];

test('5 seed mẫu khớp từng ô, đúng số lần thử, đúng Beacon', () => {
  for (const ref of data.GeneratorSettings.ReferenceSeeds) {
    const got = ghepBoCuc(data, ref.Seed);
    assert.deepEqual(cellsOf(got.cells), ref.Cells.map((c) => `${c.GridPosition.join(',')}:${c.ChunkID}`).sort(), `seed ${ref.Seed}`);
    assert.equal(got.attempts, ref.Attempts, `seed ${ref.Seed} số lần thử`);
    assert.equal(got.beaconMarkerId, ref.BeaconMarkerID, `seed ${ref.Seed} Beacon`);
  }
});

test('1000 seed khớp ghep() tham chiếu, dưới 1% dùng map dự phòng', () => {
  let fallback = 0;
  let firstTry = 0;
  let attempts = 0;
  const distinct = new Set();
  for (let seed = 1; seed <= SO_SEED; seed++) {
    const want = ghep(data, seed);
    const got = ghepBoCuc(data, seed);
    if (!want) { assert.equal(got, null, `seed ${seed}`); fallback++; continue; }
    assert.deepEqual(cellsOf(got.cells), refCells(want.o), `seed ${seed}`);
    assert.deepEqual([got.attempts, got.beaconMarkerId], [want.lan, want.beacon], `seed ${seed}`);
    attempts += got.attempts;
    if (got.attempts === 1) firstTry++;
    distinct.add(cellsOf(got.cells).join());
  }
  assert.ok(fallback < SO_SEED * 0.01, `${fallback} seed dùng map dự phòng`);
  console.log(`            đạt ngay ${(firstTry / SO_SEED * 100).toFixed(0)}%, trung bình ${(attempts / (SO_SEED - fallback)).toFixed(2)} lần, dự phòng ${fallback}, ${distinct.size} bố cục khác nhau`);
});

test('bản lật bắc nam: đổi cổng và tọa độ, gọi lại không thêm nữa, không đứng kề bản gốc', () => {
  const hai = themBanLat(data);
  assert.equal(hai.ChunkDefinition.length, 34);
  assert.equal(themBanLat(hai), hai);
  const cua = (id) => hai.Connector.filter((c) => c.ChunkID === id).map((c) => `${c.ConnectorID.split(':')[1]} ${c.Position} ${c.Facing}`).sort();
  assert.deepEqual(cua('G-M03'), ['E 40,12 0', 'S 20,0 270', 'W 0,12 180']);
  assert.deepEqual(cua('G-M03-L'), ['E 40,12 0', 'N 20,24 90', 'W 0,12 180']);
  const khoi = (id) => hai.ChunkDefinition.find((c) => c.ChunkDefinitionID === id).Obstacles;
  assert.deepEqual(khoi('G-O01-L').map((o) => o.RotationDeg), khoi('G-O01').map((o) => o.RotationDeg), 'khối xoay giữ nguyên góc');
  for (let seed = 1; seed <= 200; seed++) {
    const o = new Map(ghepBoCuc(data, seed)?.cells.map((c) => [`${c.col},${c.row}`, c.chunkId.replace(/-L$/, '')]));
    for (const [k, id] of o) {
      const [x, y] = k.split(',').map(Number);
      assert.ok(o.get(`${x + 1},${y}`) !== id && o.get(`${x},${y + 1}`) !== id, `seed ${seed}: ${id} đứng kề bản lật`);
    }
  }
});

test('cùng seed hai lần ra cùng kết quả, không dùng Math.random', async () => {
  await khoaNgauNhien(async () => {
    for (const seed of [1, 7, 4294967295]) {
      const a = ask(world(), seed);
      const b = ask(world(), seed);
      assert.deepEqual(a, b);
      assert.equal(a.seed, seed);
      assert.equal(a.id, 'seed');
      assert.equal(a.usedFallback, false);
    }
    assert.notDeepEqual(ask(world(), 1).nodes, ask(world(), 2).nodes);
  });
});

test('quá số lần thử thì dùng map dự phòng và ghi usedFallback', () => {
  const copy = structuredClone(data);
  copy.MapLayout.find((m) => m.GenerationMode === 'AnchoredProcedural').MaxGenerationAttempts = 0;
  const ctx = { data: copy, events: busGia() };
  map.init(ctx);
  const got = ask(ctx, 9);
  assert.equal(got.usedFallback, true);
  assert.equal(got.seed, 9);
  assert.deepEqual(cellsOf(got.chunks.map((c) => ({ col: c.col, row: c.row, chunkId: c.id }))), cellsOf(data.FallbackLayout.Cells.map((c) => ({ col: c.GridPosition[0], row: c.GridPosition[1], chunkId: c.ChunkID }))));
});

const profileOf = (id) => db.HazardProfile.find((p) => p.HazardProfileID === id);
const activeSites = (m) => m.hazardSites.filter((s) => s.byMap);

test('1000 seed: 7 chunk bật hazard, chunk Thưởng luôn có, không hazard nào dưới 8 u tới Beacon', () => {
  const rules = db.SpawnRules[0];
  for (const m of everyMap()) {
    const active = activeSites(m);
    const chunks = new Set(active.map((s) => s.chunkId));
    assert.equal(chunks.size, 7, `seed ${m.seed}: ${chunks.size} chunk có hazard`);
    for (const c of m.chunks.filter((x) => x.type === 'RewardArea')) assert.ok(chunks.has(c.id), `seed ${m.seed}: ${c.id} không có hazard`);
    const beacon = m.beacons[0];
    for (const s of active) {
      const d = zoneDistance(profileOf(s.profileId), [s.startX, s.startZ], [s.endX, s.endZ], [beacon.x, beacon.z]);
      assert.ok(d >= rules.HazardBeaconMinDistance, `seed ${m.seed}: ${s.id} cách Beacon ${d.toFixed(2)} u`);
    }
    // mỗi marker nhiều nhất một phương án, và chunk đã bật thì marker nào còn phương án cũng bật
    assert.equal(new Set(active.map((s) => s.markerId)).size, active.length, `seed ${m.seed}: hai phương án một marker`);
    for (const s of m.hazardSites.filter((x) => chunks.has(x.chunkId) && !x.byMap)) {
      const open = zoneDistance(profileOf(s.profileId), [s.startX, s.startZ], [s.endX, s.endZ], [beacon.x, beacon.z]) >= rules.HazardBeaconMinDistance;
      if (open) assert.ok(active.some((a) => a.markerId === s.markerId), `seed ${m.seed}: marker ${s.markerId} bị bỏ trống`);
    }
  }
});

test('1000 seed: số node, kg, nhóm Driftlife khớp bảng 8.1', () => {
  const nodes = [];
  const kg = [];
  const groups = [];
  const near = { all: 0, eel: 0 };
  const khu = { Near: [0, 0, 0, 0], Mid: [0, 0, 0, 0], Far: [0, 0, 0, 0] }; // node, marker node, nhóm, marker Driftlife
  for (const m of everyMap()) {
    const outside = (list) => list.filter((x) => x.chunkId !== 'AN-EMBER');
    nodes.push(outside(m.nodes).length);
    kg.push(outside(m.nodes).reduce((s, n) => s + n.averageKg, 0));
    groups.push(outside(m.creatures).length);
    const depth = new Map(m.chunks.map((c) => [c.id, c.depth]));
    for (const n of outside(m.nodes)) khu[depth.get(n.chunkId)][0]++;
    for (const c of outside(m.creatures)) khu[depth.get(c.chunkId)][2]++;
    for (const k of outside(m.markers)) if (k.type === 'Resource' || k.type === 'Creature') khu[depth.get(k.chunkId)][k.type === 'Resource' ? 1 : 3]++;
    for (const c of outside(m.creatures)) {
      if (depth.get(c.chunkId) !== 'Near') continue;
      near.all++;
      if (c.contentId === 'DL-G05') near.eel++;
    }
  }
  const row = (list, digits = 0) => [0.1, 0.5, 0.9].map((p) => percentile(list, p).toFixed(digits)).join(' / ');
  console.log(`            p10 / p50 / p90: node ${row(nodes)}, kg ${row(kg, 1)}, nhóm ${row(groups)}, Arc Eel khu Gần ${(near.eel / near.all * 100).toFixed(1)}%`);
  assert.ok(Math.abs(percentile(nodes, 0.5) - 35) <= 1, `p50 node ${percentile(nodes, 0.5)}`);
  assert.ok(Math.abs(percentile(groups, 0.5) - 15) <= 1, `p50 nhóm ${percentile(groups, 0.5)}`);
  for (const m of everyMap()) {
    const gan = new Set(m.chunks.filter((c) => c.id !== 'AN-EMBER' && c.depth !== 'Far').map((c) => c.id));
    for (const id of ['SLV-102', 'SLV-104']) assert.ok(m.nodes.filter((n) => n.contentId === id && gan.has(n.chunkId)).length >= 2, `seed ${m.seed}: thiếu ${id} ở khu Gần và Giữa`);
  }
  for (const [k, he] of [['Near', 0.6], ['Mid', 0.8], ['Far', 1.4]]) {
    const [n, mn, g, mg] = khu[k];
    console.log(`            khu ${k}: ${(n / SO_SEED).toFixed(1)} node, ${(g / SO_SEED).toFixed(1)} nhóm mỗi map, dùng ${(n / mn * 100).toFixed(1)}% và ${(g / mg * 100).toFixed(1)}% marker`);
    assert.ok(Math.abs(n / mn - 0.25 * he) < 0.01 && Math.abs(g / mg - 0.35 * he) < 0.02, `khu ${k} lệch hệ số ${he}`);
  }
});

test('1000 seed: luật từng chunk, Cache, Ember và chỗ đứng của marker', () => {
  const inside = (s, x, z) => {
    if (s.shape === 'circle') return Math.hypot(x - s.x, z - s.z) < s.r;
    const a = (s.rotDeg * Math.PI) / 180;
    const dx = x - s.x;
    const dz = z - s.z;
    return Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) < s.w / 2 && Math.abs(-dx * Math.sin(a) + dz * Math.cos(a)) < s.d / 2;
  };
  const token = new Map(db.CreatureToken.map((t) => [t.CreatureTokenID, t]));
  for (const m of everyMap()) {
    const ember = (list) => list.filter((x) => x.chunkId === 'AN-EMBER');
    assert.deepEqual(ember(m.nodes).map((n) => n.contentId), Array(6).fill('SLV-101'), `seed ${m.seed} node Ember`);
    assert.deepEqual(ember(m.creatures).map((c) => c.contentId), ['DL-G01'], `seed ${m.seed} Driftlife Ember`);
    const depthOf = (t) => m.chunks.find((c) => c.id === t.chunkId).depth;
    assert.deepEqual(m.caches.map(depthOf), ['Mid', 'Far'], `seed ${m.seed} Cache`);
    assert.deepEqual(m.beacons.map(depthOf), ['Far'], `seed ${m.seed} Beacon`);
    for (const chunk of m.chunks.filter((c) => c.id !== 'AN-EMBER')) {
      const here = m.nodes.filter((n) => n.chunkId === chunk.id);
      const total = m.markers.filter((k) => k.chunkId === chunk.id && k.type === 'Resource').length;
      assert.ok(here.length <= Math.ceil(total * 0.25 * { Near: 0.6, Mid: 0.8, Far: 1.4 }[chunk.depth]), `seed ${m.seed} ${chunk.id}: ${here.length}/${total} node`);
      const scrap = here.filter((n) => n.contentId === 'SLV-101').length;
      assert.ok(scrap <= Math.max(1, Math.floor(total * 0.25)), `seed ${m.seed} ${chunk.id}: ${scrap} SLV-101`);
    }
    for (const n of m.nodes) assert.ok(n.chunkId === 'AN-EMBER' || m.caches.every((k) => Math.hypot(n.x - k.x, n.z - k.z) >= 2.5), `seed ${m.seed}: ${n.id} sát Cache`);
    for (const c of m.creatures) {
      const t = token.get(c.contentId);
      assert.ok(c.count >= t.GroupMin && c.count <= t.GroupMax, `seed ${m.seed}: ${c.id} có ${c.count} con`);
    }
    const things = [...m.nodes, ...m.creatures, ...m.caches, ...m.beacons];
    assert.equal(new Set(things.map((t) => t.id)).size, things.length, `seed ${m.seed}: trùng id`);
    for (const t of things) {
      const hit = m.solids.find((s) => inside(s, t.x, t.z));
      assert.ok(!hit, `seed ${m.seed}: ${t.id} nằm trong ${hit?.id}`);
    }
  }
});

test('raiNoiDung không sửa dữ liệu vào và chạy được trên dữ liệu thô', () => {
  const before = JSON.stringify(data);
  const plan = ghepBoCuc(data, 3);
  const content = raiNoiDung(data, plan, 3);
  content.caches[0].LocalPosition[0] += 1;
  assert.equal(JSON.stringify(data), before);
  assert.deepEqual(Object.keys(content), ['hazardIds', 'caches', 'samples']);
});

// Loang 4 hướng trên lưới 0,25 u cho người bán kính 0,4 u.
function flood(m, from) {
  const CELL = 0.25;
  const x0 = m.bounds.minX;
  const nx = Math.round((m.bounds.maxX - x0) / CELL);
  const nz = Math.round((m.bounds.maxZ - m.bounds.minZ) / CELL);
  const blocked = new Uint8Array(nx * nz);
  for (const s of m.solids) {
    const a = ((s.rotDeg ?? 0) * Math.PI) / 180;
    const reach = 0.4 + (s.shape === 'circle' ? s.r : Math.hypot(s.w, s.d) / 2);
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
        if (d < 0.4) blocked[j * nx + i] = 1;
      }
    }
  }
  const at = (x, z) => Math.floor(z / CELL) * nx + Math.floor((x - x0) / CELL);
  const seen = new Uint8Array(nx * nz);
  const stack = [at(...from)];
  seen[stack[0]] = 1;
  while (stack.length) {
    const k = stack.pop();
    const i = k % nx;
    for (const n of [i > 0 ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, k - nx, k + nx]) {
      if (n >= 0 && n < nx * nz && !seen[n] && !blocked[n]) { seen[n] = 1; stack.push(n); }
    }
  }
  return (x, z) => seen[at(x, z)] === 1;
}

test('100 seed đầu: node, Driftlife, Cache, Beacon và cửa Cinder đều tới được từ cửa khí', () => {
  for (const m of everyMap().slice(0, 100)) {
    const reach = flood(m, [0.1, 36.1]);
    for (const t of [...m.nodes, ...m.creatures, ...m.caches, ...m.beacons]) assert.ok(reach(t.x + 0.01, t.z + 0.01), `seed ${m.seed}: không tới được ${t.id}`);
    assert.ok(reach(100.1, 54.9), `seed ${m.seed}: không tới được cửa Cinder`);
  }
});

test('lọc Driftlife theo pha: ban ngày y như cũ, dòng đêm chỉ vào chuyến đêm', () => {
  const night = structuredClone(data);
  const base = night.SpawnEntry.filter((e) => e.ContentType === 'CreatureDefinition' && e.Weight > 0);
  night.SpawnEntry.push(...base.map((e) => ({ ...e, SpawnEntryID: `${e.SpawnEntryID}-N`, ContentID: 'DL-G05', RequiredHabitatTags: [], AllowedPhaseIDs: ['NightExpedition'] })));
  for (const seed of [3, 11, 42]) {
    const plan = ghepBoCuc(data, seed);
    const day = raiNoiDung(data, plan, seed);
    assert.deepEqual(raiNoiDung(night, plan, seed), day, 'mặc định Morning');
    assert.deepEqual(raiNoiDung(night, plan, seed, 'Afternoon'), day);
    const dark = raiNoiDung(night, plan, seed, 'NightExpedition');
    const species = (c) => c.samples.filter((s) => s.ContentType === 'CreatureDefinition').map((s) => s.ContentID);
    assert.ok(species(dark).filter((id) => id === 'DL-G05').length > species(day).filter((id) => id === 'DL-G05').length, `seed ${seed}`);
  }
});
