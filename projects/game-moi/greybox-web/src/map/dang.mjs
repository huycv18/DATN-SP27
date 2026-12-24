// Dựng ctx.map của Vành đai ngoài có hình dáng (map.md 2.14, 3.11) từ db.MapShape (map-dang-a.json).
// Cùng dạng object với buildMap ở build.mjs, thêm: areas (khu theo vòng đỉnh), pockets, belly, labels, rim.vien.
import { createRng, hashSeed } from '../core/rng.mjs';
import { contactWith } from '../player/collision.mjs';
import { khungVien, khuTai, trongVien, ganVien } from './vien.mjs';
import { openBounds, rimData, rimFields } from './ria.mjs';

const solidOf = (o) => ({
  id: o.ObstacleID, x: o.Center[0], z: o.Center[1], h: o.Height, kind: o.Kind,
  ...(o.Shape === 'Circle' ? { shape: 'circle', r: o.Radius } : { shape: 'box', w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg }),
});
const boxOf = (id, a, h, kind) => ({
  id, shape: 'box', x: (a.Min[0] + a.Max[0]) / 2, z: (a.Min[1] + a.Max[1]) / 2, w: a.Max[0] - a.Min[0], d: a.Max[1] - a.Min[1], rotDeg: 0, h, kind,
});

// Số nhóm Driftlife mỗi khu của map cũ (trung bình 1000 seed, mo-ta-greybox-web.md 8.1).
// shortcut: rải thẳng vào chỗ trống theo số này, thay bằng marker của chunk khi map ghép theo seed.
const NHOM = { Near: 4, Mid: 8, Far: 27 };

function raiDriftlife(db, map, seed, phase) {
  const r = createRng(hashSeed(seed ?? 0, 'dang-a:driftlife'));
  const inPhase = (e) => !e.AllowedPhaseIDs?.length || e.AllowedPhaseIDs.includes(phase);
  const size = (id) => { const t = db.CreatureToken.find((k) => k.CreatureTokenID === id); return t.GroupMin + r.int(t.GroupMax - t.GroupMin + 1); };
  const out = [];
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
      if (ganVien(map.rim.vien, x, z).d < 4 || Math.hypot(x, z - 36) < 24) continue; // chừa mép và cửa khí
      if (map.solids.some((s) => contactWith(s, x, z, 2)) || map.holes.some((h) => trongVien(h, x, z))) continue;
      if (out.some((c) => Math.hypot(c.x - x, c.z - z) < 10)) continue;
      let roll = r() * total;
      put(x, z, species.find((e) => (roll -= e.Weight) < 0).ContentID);
      n++;
    }
  }
  return out;
}

export function buildShape(db, { id, seed = null, phase = 'Morning' }, { corridorWidth, cacheValue }) {
  const S = db.MapShape;
  const E = S.Example;
  const bounds = db.MapBounds;
  const grid = db.MapLayout.find((m) => m.MapLayoutID === db.FallbackLayout.MapLayoutID);
  const [W, D] = [grid.ChunkWidth, grid.ChunkHeight];
  const solids = [...S.Solids, ...E.Solids].map(solidOf);
  const topHeight = Math.max(...solids.map((s) => s.h));
  solids.push(boxOf('station-hull', bounds.StationHull, topHeight, 'Hull'), boxOf('shatterline', bounds.Shatterline, topHeight, 'Shatterline'));

  // Viền lấy bề rộng Corridor đang dùng.
  const vien = S.Outline.map(([x, z]) => [x === S.Corridor.Min[0] ? -corridorWidth : x, z]);
  const base = khungVien(vien);
  const rim = { ...rimFields({ ...rimData(db), base }), vien, mode: 'open' };
  // Biên cứng cũng phải chứa dải bay tự do phía đông, vì chỉ một đoạn phía đông có Rạn vụn.
  const eastLimit = Math.max(bounds.Shatterline.Max[0], base.maxX + rim.calm + rim.hardLimit);
  Object.assign(rim, { eastLimit, bounds: base });

  const map = {
    scene: 'wake', id, seed, topHeight, usedFallback: false,
    layoutVersion: db.LayoutVersion, layoutHash: db.LayoutHash,
    spawn: { x: bounds.PlayerStart[0], z: bounds.PlayerStart[1], facingDeg: bounds.PlayerFacingDeg },
    rim, bounds: openBounds(rim), solids, holes: S.Holes,
    corridor: {
      minX: -corridorWidth, maxX: S.Corridor.Max[0], minZ: S.Corridor.Min[1], maxZ: S.Corridor.Max[1],
      x: -corridorWidth / 2, z: (S.Corridor.Min[1] + S.Corridor.Max[1]) / 2, w: corridorWidth, d: S.Corridor.Max[1] - S.Corridor.Min[1],
    },
    zones: [], areas: Object.entries(S.DepthAreas).map(([k, rings]) => ({ id: k, rings })),
    labels: S.Areas.map((a) => ({ name: a.NameEn, note: a.Note, x: a.LabelPosition[0], z: a.LabelPosition[1] })),
    pockets: S.Pockets.map((p) => ({
      id: p.PocketID, name: p.NameEn, reward: p.Reward, open: true,
      mouths: p.Mouths.map((m) => ({ x: m.Center[0], z: m.Center[1], width: m.Width, dir: m.Direction })),
      rooms: p.Rooms.map((k) => ({ x: k.Center[0], z: k.Center[1] })),
    })),
    belly: { interior: S.Belly.Interior, hull: { x: S.Belly.Hull.Center[0], z: S.Belly.Hull.Center[1], w: S.Belly.Hull.Size[0], d: S.Belly.Hull.Size[1], rotDeg: S.Belly.Hull.RotationDeg, h: S.Belly.Hull.Height } },
    chunks: S.Grid.Cells.map((c) => {
      const [col, row] = c.GridPosition;
      const x = col * W;
      const z = S.Grid.OriginZ + row * D;
      const anchor = x === 0 && z === 24 ? 'AN-EMBER' : x === 80 && z === 48 ? 'AN-CINDER' : null;
      return { id: anchor ?? `O-${col}-${row}`, name: c.Kind, type: null, riskTag: null, col, row, depth: c.DepthTag, x, z, w: W, d: D, cx: x + W / 2, cz: z + D / 2 };
    }),
    markers: [], sights: [], doors: [], props: [],
    hazardSites: E.Hazards.map((h, i) => ({
      id: h.HazardPlacementID, profileId: h.HazardProfileID, markerId: h.HazardPlacementID, chunkId: null,
      startX: h.Start[0], startZ: h.Start[1], endX: h.End[0], endZ: h.End[1], phaseOffset: (i * 0.37) % 1, byMap: true,
    })),
    nodes: E.Nodes.map((n) => {
      const act = db.NodeInteraction.find((a) => a.ContentID === n.ContentID);
      if (!act) throw new Error(`greybox-map.json thiếu trường: NodeInteraction[${n.ContentID}]`);
      return { id: n.NodeID, markerId: n.NodeID, chunkId: null, x: n.Position[0], z: n.Position[1], contentId: n.ContentID, kind: act.Kind, holdSeconds: act.HoldSeconds, averageKg: act.AverageKg, done: false };
    }),
    beacons: E.Beacons.map((b) => ({ id: b.BeaconID, markerId: b.BeaconID, chunkId: null, x: b.Position[0], z: b.Position[1], known: false, active: true })),
    caches: E.Caches.map((c) => ({
      id: c.CacheID, chunkId: null, x: c.Position[0], z: c.Position[1],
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
  map.creatures = raiDriftlife(db, map, seed, phase);
  return map;
}
