// Dựng ctx.map của Vành đai ngoài có hình dáng (map.md 2.14, 3.11) từ db.MapShape (map-dang-a.json).
// Cùng dạng object với buildMap ở build.mjs, thêm: areas (khu theo vòng đỉnh), pockets, belly, labels, rim.vien.
import { createRng, hashSeed } from '../core/rng.mjs';
import { tungPhan } from '../core/tung-phan.mjs';
import { contactWith } from '../player/collision.mjs';
import { khungVien, khuTai, trongVien, ganVien } from './vien.mjs';
import { ghepDang, nhomBen } from './ghep-dang.mjs';
import { openBounds, rimData, rimFields } from './ria.mjs';

// Nhóm vật của gd-world sang khóa hình trong anh/bang-anh.json.
const NHOM_HINH = { song_tau: 'keel', cum_moc: 'cluster', bo_dac: 'bank', bo_lon: 'bank', vien_mo: 'rim' };
const solidOf = (o) => ({
  id: o.ObstacleID, x: o.Center[0], z: o.Center[1], h: o.Height, kind: o.Kind, ...(NHOM_HINH[o.Group] && { group: NHOM_HINH[o.Group] }),
  ...(o.Shape === 'Circle' ? { shape: 'circle', r: o.Radius } : { shape: 'box', w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg }),
});
const boxOf = (id, a, h, kind) => ({
  id, shape: 'box', x: (a.Min[0] + a.Max[0]) / 2, z: (a.Min[1] + a.Max[1]) / 2, w: a.Max[0] - a.Min[0], d: a.Max[1] - a.Min[1], rotDeg: 0, h, kind,
});

// Số nhóm Driftlife mỗi khu của map cũ (trung bình 1000 seed, mo-ta-greybox-web.md 8.1).
// Chỉ map ví dụ dùng: nguồn không có Driftlife nên rải thẳng vào chỗ trống. Map ghép theo seed dùng marker của chunk.
const NHOM = { Near: 4, Mid: 8, Far: 27 };

function raiDriftlife(db, map, seed, phase) {
  const r = createRng(hashSeed(seed ?? 0, 'dang-a:driftlife'));
  const inPhase = (e) => !e.AllowedPhaseIDs?.length || e.AllowedPhaseIDs.includes(phase);
  const size = (id) => { const t = db.CreatureToken.find((k) => k.CreatureTokenID === id); return t.GroupMin + r.int(t.GroupMax - t.GroupMin + 1); };
  const { vien } = map.rim;
  const thoang = (x, z, r) => !map.solids.some((s) => contactWith(s, x, z, r)) && !map.holes.some((h) => trongVien(h, x, z));
  const le = db.SpawnRules[0].CreatureObstacleClearance;
  const rBen = seed === null ? r : createRng(hashSeed(0, 'dang-a:driftlife'));
  const out = nhomBen(db, rBen, map.spawn, ([x, z]) => trongVien(vien, x, z) && ganVien(vien, x, z).d > le && thoang(x, z, le), size)
    .map((c) => ({ ...c, markerId: c.id, chunkId: null }));
  const put = (x, z, contentId) => out.push({ id: `DL-${out.length + 1}`, markerId: `DL-${out.length + 1}`, chunkId: null, x, z, contentId, count: size(contentId) });
  // Hang Sáng: ổ Arc Eel cố định của ngách (map.md 3.11).
  const cave = map.pockets.find((p) => p.id === 'NG-8');
  if (cave) put(cave.rooms[0].x, cave.rooms[0].z, 'DL-G05');
  const { minX, maxX, minZ, maxZ } = khungVien(map.rim.vien);
  for (const [depth, want] of Object.entries(NHOM)) {
    const species = db.SpawnEntry.filter((e) => e.ContentType === 'CreatureDefinition' && e.Weight > 0 && e.DepthTags.includes(depth) && inPhase(e));
    const total = species.reduce((s, e) => s + e.Weight, 0);
    for (let n = 0, tries = 0; n < want && species.length && tries < 4000; tries++) {
      const x = r.range(minX, maxX);
      const z = r.range(minZ, maxZ);
      if (khuTai(map, x, z)?.id !== depth || !trongVien(map.rim.vien, x, z)) continue;
      if (ganVien(vien, x, z).d < 4 || Math.hypot(x - map.spawn.x, z - map.spawn.z) < map.banKinhCuaKhi) continue;
      if (!thoang(x, z, 2)) continue;
      if (out.some((c) => Math.hypot(c.x - x, c.z - z) < 10)) continue;
      let roll = r() * total;
      put(x, z, species.find((e) => (roll -= e.Weight) < 0).ContentID);
      n++;
    }
  }
  return out;
}

// Map ví dụ của gd-world, cũng là map dự phòng: mở cả mười ngách.
function viDu(S) {
  const E = S.Example;
  return {
    solids: E.Solids.map(solidOf), openPockets: new Set(S.Pockets.map((p) => p.PocketID)), sights: [], chunks: new Map(),
    nodes: E.Nodes.map((n) => ({ id: n.NodeID, x: n.Position[0], z: n.Position[1], contentId: n.ContentID })),
    hazards: E.Hazards.map((h) => ({ id: h.HazardPlacementID, profileId: h.HazardProfileID, start: h.Start, end: h.End })),
    beacons: E.Beacons.map((b) => ({ id: b.BeaconID, x: b.Position[0], z: b.Position[1] })),
    caches: E.Caches.map((c) => ({ id: c.CacheID, x: c.Position[0], z: c.Position[1] })),
  };
}

// Tên hiện trên map đọc từ map-dang-a-ten.json (db.MapNames). Chưa có thì dùng tên trong tài liệu.
function tenCua(db, ten) {
  const t = db.MapNames?.find((o) => o.ten === ten);
  return { name: t?.ten_en ?? ten, note: t?.mo_ta ?? '' };
}

// Vực Trống: trong inner u thì camera lùi hết extra, ra tới outer thì thôi. Số PROPOSED, để thử size 5 tới 7.
function wideOf(S) {
  const at = S.Areas.find((a) => a.Name === 'Vực Trống')?.LabelPosition;
  return at ? { x: at[0], z: at[1], inner: 40, outer: 75, extra: 2 } : null;
}

export const buildShape = (...so) => tungPhan(dungDan(...so)).het();

/** Như buildShape nhưng nghỉ giữa chừng, để dựng map chuyến kế lúc còn ở trạm. */
export function* dungDan(db, { id, seed = null, phase = 'Morning' }, { corridorWidth, cacheValue }) {
  const S = db.MapShape;
  const bounds = db.MapBounds;
  const grid = db.MapLayout.find((m) => m.MapLayoutID === db.FallbackLayout.MapLayoutID);
  const [W, D] = [grid.ChunkWidth, grid.ChunkHeight];
  const fixed = S.Solids.map(solidOf);
  const topHeight = Math.max(...fixed.map((s) => s.h));
  fixed.push(boxOf('station-hull', bounds.StationHull, topHeight, 'Hull'), boxOf('shatterline', bounds.Shatterline, topHeight, 'Shatterline'));

  // Viền lấy bề rộng Corridor đang dùng.
  const vien = S.Outline.map(([x, z]) => [x === S.Corridor.Min[0] ? -corridorWidth : x, z]);
  const base = khungVien(vien);
  const rim = { ...rimFields({ ...rimData(db), base }), vien, mode: 'open' };
  // Biên cứng cũng phải chứa dải bay tự do phía đông, vì chỉ một đoạn phía đông có Rạn vụn.
  const eastLimit = Math.max(bounds.Shatterline.Max[0], base.maxX + rim.calm + rim.hardLimit);
  Object.assign(rim, { eastLimit, bounds: base });

  const areas = Object.entries(S.DepthAreas).map(([k, rings]) => ({ id: k, rings }));
  const spawn = { x: bounds.PlayerStart[0], z: bounds.PlayerStart[1], facingDeg: bounds.PlayerFacingDeg };
  const seeded = seed !== null && (yield* ghepDang(db, fixed, { vien, holes: S.Holes, areas, spawn }, seed, phase));
  const plan = seeded || viDu(S); // ghép không nổi, hoặc không xin theo seed: map ví dụ
  const solids = [...fixed, ...plan.solids];
  const map = {
    scene: 'wake', id, seed, topHeight, usedFallback: seed !== null && !seeded, attempts: plan.attempts ?? 0,
    layoutVersion: db.LayoutVersion, layoutHash: db.LayoutHash,
    spawn, banKinhCuaKhi: db.SpawnRules[0].CreatureEmberRadius,
    rim, bounds: openBounds(rim), solids, holes: S.Holes,
    corridor: {
      minX: -corridorWidth, maxX: S.Corridor.Max[0], minZ: S.Corridor.Min[1], maxZ: S.Corridor.Max[1],
      x: -corridorWidth / 2, z: (S.Corridor.Min[1] + S.Corridor.Max[1]) / 2, w: corridorWidth, d: S.Corridor.Max[1] - S.Corridor.Min[1],
    },
    zones: [], areas,
    labels: S.Areas.map((a) => ({ ...tenCua(db, a.Name), x: a.LabelPosition[0], z: a.LabelPosition[1] })),
    pockets: S.Pockets.map((p) => ({
      id: p.PocketID, ...tenCua(db, p.Name), reward: p.Reward, open: plan.openPockets.has(p.PocketID),
      mouths: p.Mouths.map((m) => ({ x: m.Center[0], z: m.Center[1], width: m.Width, dir: m.Direction })),
      rooms: p.Rooms.map((k) => ({ x: k.Center[0], z: k.Center[1] })),
    })),
    // Hẻm, cụm mốc và The Keel: tới gần thì World Map ghi tên (MapPlace, map.md 2.12). path: một điểm hay một đoạn.
    places: (db.MapPlace ?? []).filter((p) => p.Path).map((p) => ({ id: p.MapPlaceID, kind: p.MapDisplayElementID, ...tenCua(db, p.Name), path: p.Path, r: p.DiscoveryRadius })),
    belly: { interior: S.Belly.Interior, hull: { x: S.Belly.Hull.Center[0], z: S.Belly.Hull.Center[1], w: S.Belly.Hull.Size[0], d: S.Belly.Hull.Size[1], rotDeg: S.Belly.Hull.RotationDeg, h: S.Belly.Hull.Height } },
    chunks: S.Grid.Cells.map((c) => {
      const [col, row] = c.GridPosition;
      const x = col * W;
      const z = S.Grid.OriginZ + row * D;
      const anchor = x === 0 && z === 24 ? 'AN-EMBER' : x === 80 && z === 48 ? 'AN-CINDER' : null;
      const def = plan.chunks.get(`${col},${row}`);
      return { id: anchor ?? `O-${col}-${row}`, name: def?.ChunkDefinitionID ?? c.Kind, type: def?.ChunkType ?? null, riskTag: def?.RiskTag ?? null, col, row, depth: c.DepthTag, x, z, w: W, d: D, cx: x + W / 2, cz: z + D / 2 };
    }),
    wide: wideOf(S), markers: [], sights: plan.sights, doors: [], props: [],
    hazardSites: plan.hazards.map((h, i) => ({
      id: h.id, profileId: h.profileId, markerId: h.markerId ?? h.id, chunkId: null,
      startX: h.start[0], startZ: h.start[1], endX: h.end[0], endZ: h.end[1], phaseOffset: (i * 0.37) % 1, byMap: true,
    })),
    nodes: plan.nodes.map((n) => {
      const act = db.NodeInteraction.find((a) => a.ContentID === n.contentId);
      if (!act) throw new Error(`greybox-map.json thiếu trường: NodeInteraction[${n.contentId}]`);
      return { id: n.id, markerId: n.id, chunkId: null, x: n.x, z: n.z, contentId: n.contentId, kind: act.Kind, holdSeconds: act.HoldSeconds, averageKg: act.AverageKg, done: false };
    }),
    beacons: plan.beacons.map((b) => ({ id: b.id, markerId: b.id, chunkId: null, x: b.x, z: b.z, known: false, active: true })),
    caches: plan.caches.map((c) => ({
      id: c.id, chunkId: null, x: c.x, z: c.z,
      restoreAmount: cacheValue(db.OxygenCache[0], 'RestoreAmount'), useDuration: cacheValue(db.OxygenCache[0], 'UseDuration'), used: false,
    })),
    landmarks: db.Landmark.filter((l) => l.LayoutID === grid.MapLayoutID).map((l) => ({
      id: l.LandmarkID, type: l.LandmarkType, x: l.Position[0], z: l.Position[1], discoveryRadius: l.DiscoveryRadius ?? null, permanent: l.IsPermanent,
    })),
    portals: [],
  };
  const enter = db.CinderEntrance?.[0];
  if (enter && db.CinderScene) {
    const { Min, Max } = enter.EnterTrigger;
    map.portals.push({ id: 'cinder-enter', to: 'cinder', minX: Min[0], maxX: Max[0], minZ: Min[1], maxZ: Max[1], holdSeconds: enter.EnterHoldSeconds });
  }
  map.creatures = seeded ? plan.creatures.map((c) => ({ ...c, markerId: c.id, chunkId: null })) : raiDriftlife(db, map, seed, phase);
  return map;
}
