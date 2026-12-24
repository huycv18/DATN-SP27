// Ghép map theo seed và rải nội dung (mô tả mục 8, 8.1) của Dev 3, trên greybox-map.json thật.
import { test, assert, gan, docJson, busGia, khoaNgauNhien } from './khung.mjs';
import { ghepBoCuc, raiNoiDung, zoneDistance } from '../src/map/ghep.mjs';
import { loadMapData } from '../src/map/load.mjs';
import { themBanLat } from '../src/map/lat.mjs';
import * as map from '../src/map/index.mjs';

const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const db = loadMapData(data);
const SO_SEED = 1000;

const cellsOf = (list) => list.map((c) => `${c.col},${c.row}:${c.chunkId}`).sort();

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

test('bản lật bắc nam và đông tây: đổi cổng và tọa độ, gọi lại không thêm nữa, không đứng kề bản gốc', () => {
  const hai = themBanLat(data);
  const kho = data.ChunkDefinition.filter((c) => !c.IsAnchor && !c.ClusterID).length;
  assert.equal(hai.ChunkDefinition.length, data.ChunkDefinition.length + kho * 7, 'bốn bản, mỗi bản hai lần');
  assert.equal(themBanLat(hai), hai);
  const cua = (id) => hai.Connector.filter((c) => c.ChunkID === id).map((c) => `${c.ConnectorID.split(':')[1]} ${c.Position} ${c.Facing}`).sort();
  assert.deepEqual(cua('G-M03'), ['E 40,12 0', 'S 20,0 270', 'W 0,12 180']);
  assert.deepEqual(cua('G-M03-L'), ['E 40,12 0', 'N 20,24 90', 'W 0,12 180']);
  assert.deepEqual(cua('G-M03-D'), ['E 40,12 0', 'S 20,0 270', 'W 0,12 180']);
  assert.deepEqual(cua('G-M03-LD'), ['E 40,12 0', 'N 20,24 90', 'W 0,12 180']);
  const khoi = (id) => hai.ChunkDefinition.find((c) => c.ChunkDefinitionID === id).Obstacles;
  for (const duoi of ['-L', '-D', '-LD', '-2']) assert.deepEqual(khoi(`G-O01${duoi}`).map((o) => o.RotationDeg), khoi('G-O01').map((o) => o.RotationDeg), `khối xoay giữ nguyên góc ${duoi}`);
  khoi('G-O01-D').forEach((o, i) => { const g = khoi('G-O01')[i].Center; gan(o.Center[0], 40 - g[0], 1e-9); gan(o.Center[1], g[1], 1e-9); });
  for (let seed = 1; seed <= 200; seed++) {
    const o = new Map(ghepBoCuc(data, seed)?.cells.map((c) => [`${c.col},${c.row}`, hai.ChunkDefinition.find((d) => d.ChunkDefinitionID === c.chunkId).MirrorOf ?? c.chunkId]));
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
const cum = (id) => db.ChunkDefinition.find((c) => c.ChunkDefinitionID === id)?.ClusterID; // chunk của cụm mốc: nội dung và hazard cố định
const rieng = (id) => id.startsWith('AN-') || cum(id);
const activeSites = (m) => m.hazardSites.filter((s) => s.byMap);

test('1000 seed: đủ chunk bật hazard mỗi khu, cụm mốc luôn bật, chunk Thưởng được chọn trước, không hazard nào dưới 8 u tới Beacon', () => {
  const rules = db.SpawnRules[0];
  for (const m of everyMap()) {
    const active = activeSites(m);
    const chunks = new Set(active.map((s) => s.chunkId));
    for (const khu of ['Near', 'Mid', 'Far']) {
      const o = m.chunks.filter((c) => c.depth === khu && !rieng(c.id));
      const co = o.filter((c) => chunks.has(c.id));
      const can = Math.round(o.length * db.SpawnProfile[0][`HazardChunkRatio${khu}`]);
      assert.equal(co.length, can, `seed ${m.seed} khu ${khu}: ${co.length} chunk có hazard, cần ${can}`);
      const thuong = o.filter((c) => c.type === 'RewardArea');
      assert.ok(co.filter((c) => c.type === 'RewardArea').length >= Math.min(can, thuong.length), `seed ${m.seed} khu ${khu}: bỏ sót chunk Thưởng`);
    }
    for (const c of m.chunks.filter((x) => cum(x.id))) if (m.markers.some((k) => k.chunkId === c.id && k.type === 'Hazard')) assert.ok(chunks.has(c.id), `seed ${m.seed}: ${c.id} không có hazard`);
    const xaBeacon = (s) => Math.min(...m.beacons.map((b) => zoneDistance(profileOf(s.profileId), [s.startX, s.startZ], [s.endX, s.endZ], [b.x, b.z])));
    for (const s of active) {
      const d = xaBeacon(s);
      assert.ok(d >= rules.HazardBeaconMinDistance, `seed ${m.seed}: ${s.id} cách Beacon ${d.toFixed(2)} u`);
    }
    // mỗi marker nhiều nhất một phương án, và chunk đã bật thì marker nào còn phương án cũng bật
    assert.equal(new Set(active.map((s) => s.markerId)).size, active.length, `seed ${m.seed}: hai phương án một marker`);
    for (const s of m.hazardSites.filter((x) => chunks.has(x.chunkId) && !x.byMap)) {
      const open = xaBeacon(s) >= rules.HazardBeaconMinDistance;
      if (open) assert.ok(active.some((a) => a.markerId === s.markerId), `seed ${m.seed}: marker ${s.markerId} bị bỏ trống`);
    }
  }
});

test('1000 seed: số node, kg, nhóm Driftlife theo tỷ lệ và hệ số khu trong dữ liệu', () => {
  const nodes = [];
  const kg = [];
  const groups = [];
  const near = { all: 0, eel: 0 };
  const khu = { Near: [0, 0, 0, 0], Mid: [0, 0, 0, 0], Far: [0, 0, 0, 0] }; // node, marker node, nhóm, marker Driftlife
  for (const m of everyMap()) {
    const outside = (list) => list.filter((x) => !rieng(x.chunkId));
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
  for (const m of everyMap()) {
    const gan = new Set(m.chunks.filter((c) => c.id !== 'AN-EMBER' && c.depth !== 'Far').map((c) => c.id));
    for (const id of ['SLV-102', 'SLV-104']) assert.ok(m.nodes.filter((n) => n.contentId === id && gan.has(n.chunkId)).length >= 2, `seed ${m.seed}: thiếu ${id} ở khu Gần và Giữa`);
  }
  const P = db.SpawnProfile[0];
  for (const k of ['Near', 'Mid', 'Far']) {
    const he = P[`DensityMultiplier${k}`];
    const [n, mn, g, mg] = khu[k];
    console.log(`            khu ${k}: ${(n / SO_SEED).toFixed(1)} node, ${(g / SO_SEED).toFixed(1)} nhóm mỗi map, dùng ${(n / mn * 100).toFixed(1)}% và ${(g / mg * 100).toFixed(1)}% marker`);
    assert.ok(Math.abs(n / mn - P.ResourceMarkerFillRatio * he) < 0.01 && Math.abs(g / mg - P.CreatureMarkerFillRatio * he) < 0.02, `khu ${k} lệch hệ số ${he}`);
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
    assert.deepEqual(m.caches.map(depthOf), db.SpawnRules[0].CacheDepthTags, `seed ${m.seed} Cache`);
    assert.equal(new Set(m.caches.map((k) => k.chunkId)).size, m.caches.length, `seed ${m.seed}: hai Cache một chunk`);
    m.beacons.forEach((b, i) => {
      const { col } = m.chunks.find((c) => c.id === b.chunkId);
      const [tu, den] = data.GeneratorSettings.BeaconColumns[i];
      assert.ok(col >= tu && col <= den, `seed ${m.seed}: ${b.id} ở cột ${col}`);
      for (const k of m.beacons.slice(0, i)) assert.ok(col - m.chunks.find((c) => c.id === k.chunkId).col >= 2, `seed ${m.seed}: ${k.id} và ${b.id} cách dưới 2 cột`);
    });
    for (const c of data.GeneratorSettings.Clusters) {
      const o = c.Cells.map(({ ChunkID }) => m.chunks.find((k) => k.id === ChunkID));
      assert.ok(o.every((k, i) => k && k.depth === c.DepthTag && k.col - o[0].col === c.Cells[i].Offset[0] && k.row - o[0].row === c.Cells[i].Offset[1]), `seed ${m.seed}: ${c.ClusterID} sai chỗ`);
      const co = [...m.nodes, ...m.creatures].filter((n) => cum(n.chunkId) === c.ClusterID).map((n) => n.contentId).sort();
      const can = data.SpawnEntryScope.filter((s) => s.ClusterID === c.ClusterID).flatMap((s) => { const e = data.SpawnEntry.find((x) => x.SpawnEntryID === s.SpawnEntryID); return Array(e.MinCount).fill(e.ContentID); }).sort();
      assert.deepEqual(co, can, `seed ${m.seed}: nội dung ${c.ClusterID}`);
    }
    for (const chunk of m.chunks.filter((c) => !rieng(c.id))) {
      const here = m.nodes.filter((n) => n.chunkId === chunk.id);
      const total = m.markers.filter((k) => k.chunkId === chunk.id && k.type === 'Resource').length;
      assert.ok(here.length <= Math.ceil(total * db.SpawnProfile[0].ResourceMarkerFillRatio * db.SpawnProfile[0][`DensityMultiplier${chunk.depth}`]), `seed ${m.seed} ${chunk.id}: ${here.length}/${total} node`);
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
