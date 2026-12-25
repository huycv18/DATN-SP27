// Dựng ctx.map từ dữ liệu đã nạp và một bố cục. Mọi tọa độ trả ra là tọa độ map [x, z].
import { openBounds, rimData, rimFields } from './ria.mjs';

// Bề dày khối chặn ở rìa. Chỉ là hình học để không lọt, không phải số cân bằng.
const RIM = 4;
const RIM_IDS = new Set(['station-hull', 'shatterline', 'rim-south', 'rim-north', 'rim-west']);

// Bố cục dự phòng ở dạng chung, để mốc 3 đưa bố cục ghép theo seed vào cùng một hàm dựng.
export function fallbackLayout(db) {
  const f = db.FallbackLayout;
  return {
    id: 'fallback',
    seed: null,
    mapLayoutId: f.MapLayoutID,
    cells: f.Cells.map((c) => ({ col: c.GridPosition[0], row: c.GridPosition[1], chunkId: c.ChunkID })),
    beaconMarkerIds: f.BeaconMarkerIDs,
    hazardIds: f.ActiveHazardPlacementIDs,
    caches: f.CachePlacements,
    samples: f.SpawnSample,
  };
}

const rect = (id, x0, z0, x1, z1, h, kind) => ({
  id, shape: 'box', x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, rotDeg: 0, h, kind,
});

const portal = (id, to, area, holdSeconds) => ({
  id, to, minX: area.Min[0], maxX: area.Max[0], minZ: area.Min[1], maxZ: area.Max[1], holdSeconds,
});

// Đổi rìa của một map đã dựng: thay biên cứng và vật rắn ở rìa, giữ mọi thứ khác.
// Trả object mới để phần vẽ biết mà dựng lại. mode 'open' cần dữ liệu OpenRim, không có thì là 'wall'.
export function withRim(db, map, mode) {
  const rim = rimData(db);
  const open = mode === 'open' && !!rim;
  const frame = map.rim.bounds;
  const hull = db.MapBounds.StationHull;
  const east = open ? db.MapBounds.OpenRim.Shatterline : db.MapBounds.Shatterline;
  const { minX, maxX, minZ, maxZ } = frame;
  const outerX = east.Max[0] + RIM;
  const top = map.topHeight;
  const solids = map.solids.filter((s) => !RIM_IDS.has(s.id));
  solids.push(
    rect('station-hull', hull.Min[0], hull.Min[1], minX, hull.Max[1], top, 'Hull'),
    rect('shatterline', east.Min[0], east.Min[1], east.Max[0], east.Max[1], top, 'Shatterline'),
  );
  if (!open) {
    solids.push(
      rect('rim-south', minX - RIM, minZ - RIM, outerX, minZ, 0, 'Invisible'),
      rect('rim-north', minX - RIM, maxZ, outerX, maxZ + RIM, 0, 'Invisible'),
      rect('rim-west', minX - RIM, minZ - RIM, minX, maxZ + RIM, 0, 'Invisible'),
    );
  }
  return {
    ...map,
    solids,
    bounds: open ? openBounds(rimFields(rim)) : { ...frame },
    rim: { ...map.rim, mode: open ? 'open' : 'wall', ...rimFields(rim) },
  };
}

export function buildMap(db, layout, { corridorWidth, rimMode = 'wall', cacheValue = (cache, field) => cache[field] }) {
  const grid = db.MapLayout.find((m) => m.MapLayoutID === layout.mapLayoutId);
  if (!grid) throw new Error(`Không có MapLayout ${layout.mapLayoutId}`);
  const W = grid.ChunkWidth;
  const D = grid.ChunkHeight;
  const chunkDefs = new Map(db.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c]));
  const markerDefs = new Map(db.SpawnMarker.map((m) => [m.SpawnMarkerID, m]));
  const bounds = db.MapBounds;
  const minX = -corridorWidth;
  const maxX = bounds.PlayArea.Max[0];
  const minZ = bounds.PlayArea.Min[1];
  const maxZ = bounds.PlayArea.Max[1];
  const zones = bounds.DepthColumns.map((c) => ({
    id: c.DepthTag, minX: c.MinX, maxX: c.MaxX, minZ, maxZ,
    x: (c.MinX + c.MaxX) / 2, z: (minZ + maxZ) / 2, w: c.MaxX - c.MinX, d: maxZ - minZ,
  }));

  const chunks = [];
  const solids = [];
  const origins = new Map();
  let topHeight = 0;
  const addSolid = (owner, ox, oz, o) => {
    const base = { id: `${owner}:${o.ObstacleID}`, x: ox + o.Center[0], z: oz + o.Center[1], h: o.Height, kind: o.Kind };
    topHeight = Math.max(topHeight, o.Height);
    solids.push(o.Shape === 'Circle'
      ? { ...base, shape: 'circle', r: o.Radius }
      : { ...base, shape: 'box', w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg });
  };
  for (const cell of layout.cells) {
    const def = chunkDefs.get(cell.chunkId);
    if (!def) throw new Error(`Bố cục trỏ tới chunk không có: ${cell.chunkId}`);
    if (origins.has(cell.chunkId)) throw new Error(`Chunk dùng hai lần trong một map: ${cell.chunkId}`);
    const ox = cell.col * W;
    const oz = cell.row * D;
    origins.set(cell.chunkId, [ox, oz]);
    const zone = zones.find((z) => ox + W / 2 >= z.minX && ox + W / 2 < z.maxX);
    chunks.push({
      id: def.ChunkDefinitionID, name: def.ChunkName, type: def.ChunkType, riskTag: def.RiskTag,
      col: cell.col, row: cell.row, depth: zone?.id ?? null,
      x: ox, z: oz, w: W, d: D, cx: ox + W / 2, cz: oz + D / 2,
    });
    for (const o of def.Obstacles) addSolid(def.ChunkDefinitionID, ox, oz, o);
  }
  const marks = db.Landmark.filter((l) => l.LayoutID === layout.mapLayoutId);
  for (const l of marks) for (const o of l.Obstacles ?? []) addSolid(l.LandmarkID, ...l.Position, o); // hai trụ cửa khí

  const toMap = (chunkId, local) => {
    const origin = origins.get(chunkId);
    return { x: origin[0] + local[0], z: origin[1] + local[1] };
  };
  const markerAt = (markerId, what) => {
    const m = markerDefs.get(markerId);
    if (!m || !origins.has(m.ChunkID)) throw new Error(`${what} trỏ marker không có trên map: ${markerId}`);
    return { markerId, chunkId: m.ChunkID, ...toMap(m.ChunkID, m.LocalPosition) };
  };

  const markers = db.SpawnMarker.filter((m) => origins.has(m.ChunkID)).map((m) => ({
    id: m.SpawnMarkerID, chunkId: m.ChunkID, type: m.MarkerType, tags: [...m.HabitatTags], ...toMap(m.ChunkID, m.LocalPosition),
  }));

  // Mốc nhìn: chỉ để ngắm, chỉ có ở khu Gần và Giữa.
  const farChunks = new Set(chunks.filter((c) => c.depth === 'Far').map((c) => c.id));
  const sights = (db.SightMark ?? []).filter((s) => origins.has(s.ChunkID) && !farChunks.has(s.ChunkID)).map((s) => ({
    id: s.SightMarkID, kind: s.Kind, contentId: s.ContentID ?? null, w: s.Size[0], d: s.Size[1], rotDeg: s.RotationDeg, h: s.Height,
    ...toMap(s.ChunkID, s.LocalPosition),
  }));

  // Mọi phương án hazard của các chunk đã đặt. byMap: bố cục này bật sẵn.
  const byMap = new Set(layout.hazardIds);
  const hazardSites = [];
  for (const p of db.HazardPlacement) {
    const marker = markerDefs.get(p.SpawnMarkerID);
    if (!marker || !origins.has(marker.ChunkID)) continue;
    const start = toMap(marker.ChunkID, p.Start);
    const end = toMap(marker.ChunkID, p.End);
    hazardSites.push({
      id: p.HazardPlacementID, profileId: p.HazardProfileID, markerId: p.SpawnMarkerID, chunkId: marker.ChunkID,
      startX: start.x, startZ: start.z, endX: end.x, endZ: end.z, phaseOffset: p.PhaseOffset, byMap: byMap.has(p.HazardPlacementID),
    });
  }
  for (const id of byMap) {
    if (!hazardSites.some((s) => s.id === id)) throw new Error(`Hazard bật không có trên map: ${id}`);
  }

  const nodes = [];
  const creatures = [];
  for (const s of layout.samples) {
    const at = markerAt(s.SpawnMarkerID, 'SpawnSample');
    if (s.ContentType === 'CreatureDefinition') {
      creatures.push({ id: at.markerId, ...at, contentId: s.ContentID, count: s.Count });
      continue;
    }
    const act = db.NodeInteraction.find((n) => n.ContentID === s.ContentID);
    if (!act) throw new Error(`greybox-map.json thiếu trường: NodeInteraction[${s.ContentID}]`);
    nodes.push({ id: at.markerId, ...at, contentId: s.ContentID, kind: act.Kind, holdSeconds: act.HoldSeconds, averageKg: act.AverageKg, done: false });
  }

  const beacons = layout.beaconMarkerIds
    ? layout.beaconMarkerIds.map((id) => ({ id, ...markerAt(id, 'Beacon'), known: false, active: true }))
    : [];

  const caches = layout.caches.map((c) => {
    const def = db.OxygenCache.find((o) => o.OxygenCacheID === c.OxygenCacheID);
    if (!def) throw new Error(`greybox-map.json thiếu trường: OxygenCache[${c.OxygenCacheID}]`);
    return {
      id: `${def.OxygenCacheID}:${c.ChunkID}`, chunkId: c.ChunkID, ...toMap(c.ChunkID, c.LocalPosition),
      restoreAmount: cacheValue(def, 'RestoreAmount'), useDuration: cacheValue(def, 'UseDuration'), used: false,
    };
  });

  const landmarks = marks.map((l) => ({
    id: l.LandmarkID, type: l.LandmarkType, x: l.Position[0], z: l.Position[1],
    discoveryRadius: l.DiscoveryRadius ?? null, permanent: l.IsPermanent,
  }));

  const enter = db.CinderEntrance?.[0];
  const portals = enter && db.CinderScene ? [portal('cinder-enter', 'cinder', enter.EnterTrigger, enter.EnterHoldSeconds)] : [];

  return withRim(db, {
    scene: 'wake',
    topHeight,
    rim: { mode: 'wall', bounds: { minX, maxX, minZ, maxZ } },
    usedFallback: layout.usedFallback ?? false,
    portals,
    props: [],
    id: layout.id,
    layoutVersion: db.LayoutVersion,
    layoutHash: db.LayoutHash,
    seed: layout.seed,
    spawn: { x: bounds.PlayerStart[0], z: bounds.PlayerStart[1], facingDeg: bounds.PlayerFacingDeg },
    bounds: { minX, maxX, minZ, maxZ },
    corridor: {
      x: minX / 2, z: (minZ + maxZ) / 2, w: corridorWidth, d: maxZ - minZ,
      minX, maxX: bounds.RecoveryCorridor.Max[0], minZ, maxZ,
    },
    zones, chunks, solids, markers, nodes, creatures, beacons, caches, landmarks, sights, doors: [], hazardSites,
  }, rimMode);
}

// Station Cinder: cảnh riêng, gốc ở góc tây nam. outer là map ngoài của cùng chuyến.
export function buildCinder(db, outer) {
  const c = db.CinderScene;
  const enter = db.CinderEntrance[0];
  const [width, depth] = c.Size;
  const h = c.WallHeight;
  // Cửa ra để hở ở x = 0. Chặn phía ngoài vùng ra để người không bay khỏi cảnh.
  const minX = c.ExitTrigger.Min[0];
  const shape = (id, o, height, kind) => (o.Shape === 'Circle'
    ? { id, shape: 'circle', x: o.Center[0], z: o.Center[1], r: o.Radius, h: height, kind }
    : { id, shape: 'box', x: o.Center[0], z: o.Center[1], w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg, h: height, kind });

  const solids = c.Walls.map((w) => shape(`CINDER:${w.ObstacleID}`, w, h, 'CinderWall'));
  for (const p of c.Props) if (p.Collides) solids.push(shape(`CINDER:${p.PropID}`, p.Collider, h, 'CinderProp'));
  solids.push(rect('cinder-rim-west', minX - RIM, -RIM, minX, depth + RIM, 0, 'Invisible'));

  // socket: trụ cắm nguồn cạnh cửa, vật cản mang mã SOCKET-<cửa>.
  const doors = c.Doors.map((d) => {
    const tru = c.Walls.find((w) => w.ObstacleID === `SOCKET-${d.DoorID}`)?.Center;
    return { ...shape(d.DoorID, d.Collider, h, 'CinderDoor'), open: false, testKey: d.TestKey, ...(tru && { socket: { x: tru[0], z: tru[1] } }) };
  });
  const beacons = c.Beacons.map((b) => {
    // ActiveWhen: "Luôn bật" hoặc "<cửa> đã mở"
    const need = /^(\S+) đã mở$/.exec(b.ActiveWhen)?.[1] ?? null;
    if (!need && b.ActiveWhen !== 'Luôn bật') throw new Error(`Không hiểu ActiveWhen của Beacon ${b.BeaconID}: ${b.ActiveWhen}`);
    if (need && !doors.some((d) => d.id === need)) throw new Error(`Beacon ${b.BeaconID} trỏ cửa không có: ${need}`);
    return { id: b.BeaconID, x: b.Position[0], z: b.Position[1], known: false, requiresDoor: need, active: !need };
  });
  const zones = c.Zones.map((z) => ({
    id: z.ZoneID, name: z.ZoneName, minX: z.Min[0], maxX: z.Max[0], minZ: z.Min[1], maxZ: z.Max[1],
    x: (z.Min[0] + z.Max[0]) / 2, z: (z.Min[1] + z.Max[1]) / 2, w: z.Max[0] - z.Min[0], d: z.Max[1] - z.Min[1],
  }));
  const hazardSites = c.HazardPlacement.map((p) => ({
    // Cinder không có marker: mỗi đường là một chỗ riêng, để chế độ 'all' không gộp làm một
    id: p.HazardPlacementID, profileId: p.HazardProfileID, markerId: p.SpawnMarkerID ?? p.HazardPlacementID, chunkId: null,
    startX: p.Start[0], startZ: p.Start[1], endX: p.End[0], endZ: p.End[1], phaseOffset: p.PhaseOffset, byMap: true,
  }));

  return {
    scene: 'cinder',
    id: outer.id,
    layoutVersion: outer.layoutVersion,
    layoutHash: outer.layoutHash,
    seed: outer.seed,
    usedFallback: outer.usedFallback,
    spawn: { x: c.PlayerStart[0], z: c.PlayerStart[1], facingDeg: 0 },
    bounds: { minX, maxX: width, minZ: 0, maxZ: depth },
    rim: { mode: 'wall', bounds: { minX, maxX: width, minZ: 0, maxZ: depth } }, // Cinder luôn giữ tường
    corridor: null,
    portals: [portal('cinder-exit', 'wake', c.ExitTrigger, enter.ExitHoldSeconds)],
    props: c.Props.map((p) => ({ id: p.PropID, type: p.PropType, zoneId: p.ZoneID, x: p.Position[0], z: p.Position[1], collides: p.Collides })),
    zones, chunks: [], solids, markers: [], nodes: [], creatures: [], beacons, caches: [], landmarks: [], doors, hazardSites,
  };
}
