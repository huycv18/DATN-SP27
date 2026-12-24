// Ghép map theo seed và rải nội dung. Hàm thuần: không đọc file, không đụng ctx, không dùng ctx.rng,
// để Unity ra cùng map với cùng seed. Bố cục theo mô tả mục 8, nội dung theo mục 8.1.
import { createRng } from '../core/rng.mjs'; // mulberry32 của mục 8
import { themBanLat } from './lat.mjs';

const SIDES = { E: [1, 0, 'W'], W: [-1, 0, 'E'], N: [0, 1, 'S'], S: [0, -1, 'N'] };
const FACING = { 180: 'W', 0: 'E', 90: 'N', 270: 'S' };

const anchoredLayout = (data) => data.MapLayout.find((m) => m.GenerationMode === 'AnchoredProcedural');

function openSides(data) {
  const open = new Map();
  for (const c of data.Connector) {
    if (!open.has(c.ChunkID)) open.set(c.ChunkID, new Set());
    open.get(c.ChunkID).add(FACING[c.Facing]);
  }
  return open;
}

// Bốc theo Weight: trừ dần theo thứ tự, phần tử đầu làm số âm là phần tử được chọn.
function weighted(r, list) {
  let t = r() * list.reduce((sum, e) => sum + e.Weight, 0);
  for (const e of list) {
    t -= e.Weight;
    if (t < 0) return e;
  }
  return list[list.length - 1];
}

const pick = (r, list) => list[Math.floor(r() * list.length)];

// Cả map về được Corridor, cột Tây mở hết và đủ số vòng khép kín (không tính Corridor).
function graphOk(cells, open, columns, rows, minLoops) {
  const at = (x, y) => cells.get(`${x},${y}`);
  const next = (key) => {
    const [x, y] = key.split(',').map(Number);
    const out = [];
    for (const [side, [dx, dy, back]] of Object.entries(SIDES)) {
      const other = at(x + dx, y + dy);
      if (other && open.get(cells.get(key)).has(side) && open.get(other).has(back)) out.push(`${x + dx},${y + dy}`);
    }
    return out;
  };
  const flood = (start, seen) => {
    const stack = [...start];
    for (const k of start) seen.add(k);
    while (stack.length) {
      for (const m of next(stack.pop())) if (!seen.has(m)) { seen.add(m); stack.push(m); }
    }
  };
  const west = Array.from({ length: rows }, (_, y) => `0,${y}`);
  if (!west.every((k) => open.get(cells.get(k))?.has('W'))) return false;
  const reached = new Set();
  flood(west, reached);
  if (reached.size !== columns * rows) return false;
  let edges = 0;
  for (const k of reached) edges += next(k).length;
  const seen = new Set();
  let parts = 0;
  for (const k of reached) if (!seen.has(k)) { parts++; flood([k], seen); }
  return edges / 2 - reached.size + parts >= minLoops;
}

/** Bố cục của một seed: { cells, attempts, beaconMarkerId }, hoặc null nếu quá số lần thử. */
export function ghepBoCuc(tho, seed) {
  const data = themBanLat(tho);
  const layout = anchoredLayout(data);
  const open = openSides(data);
  const risk = new Map(data.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c.RiskTag]));
  const goc = new Map(data.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c.MirrorOf ?? c.ChunkDefinitionID]));
  const pool = data.ChunkDefinition.filter((c) => !c.IsAnchor);
  const anchors = data.MapAnchorInstance.filter((a) => a.LayoutID === layout.MapLayoutID && a.ChunkID);
  const { CellOrder, ColumnDepthTags, BeaconDepthTags, RequireMatchingConnectors } = data.GeneratorSettings;

  for (let attempt = 0; attempt < layout.MaxGenerationAttempts; attempt++) {
    const r = createRng((seed + Math.imul(attempt, 0x9E3779B9)) >>> 0);
    const cells = new Map(anchors.map((a) => [a.GridPosition.join(','), a.ChunkID]));
    const used = new Set();
    let ok = true;
    for (const [x, y] of CellOrder) {
      const fit = pool.filter((c) => {
        const id = c.ChunkDefinitionID;
        const mine = open.get(id);
        if (used.has(id) || !c.DepthTags.includes(ColumnDepthTags[x])) return false;
        if (x === 0 && !mine.has('W')) return false;
        let linked = x === 0; // cột 0 coi như đã nối với Corridor
        for (const [side, [dx, dy, back]] of Object.entries(SIDES)) {
          const other = cells.get(`${x + dx},${y + dy}`);
          if (!other) continue;
          if (goc.get(other) === goc.get(id)) return false; // bản gốc và bản lật không đứng kề nhau
          const theirs = open.get(other).has(back);
          if (RequireMatchingConnectors && mine.has(side) !== theirs) return false;
          if (mine.has(side) && theirs) {
            if (c.RiskTag === 'High' && risk.get(other) === 'High') return false;
            linked = true;
          }
        }
        return linked;
      });
      if (!fit.length) { ok = false; break; }
      const id = weighted(r, fit).ChunkDefinitionID;
      cells.set(`${x},${y}`, id);
      used.add(id);
    }
    if (!ok || !graphOk(cells, open, layout.GridColumns, layout.GridRows, layout.MinimumAlternateRoutes)) continue;

    const column = new Map([...cells].map(([k, id]) => [id, Number(k.split(',')[0])]));
    const beacons = data.SpawnMarker.filter((m) => m.MarkerType === 'Beacon' && BeaconDepthTags.includes(ColumnDepthTags[column.get(m.ChunkID)]));
    if (!beacons.length) continue;
    return {
      cells: [...cells].map(([k, chunkId]) => {
        const [col, row] = k.split(',').map(Number);
        return { col, row, chunkId };
      }),
      attempts: attempt + 1,
      beaconMarkerId: pick(r, beacons).SpawnMarkerID,
    };
  }
  return null;
}

// Khoảng cách từ một điểm tới mép vùng gây hại hoặc đẩy. Mảnh trôi tính cả đường trôi.
export function zoneDistance(profile, start, end, point) {
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const length = Math.hypot(dx, dz);
  const px = point[0] - start[0];
  const pz = point[1] - start[1];
  const along = (px * dx + pz * dz) / length;
  if (profile.Shape === 'Circle') {
    const t = Math.max(0, Math.min(length, along));
    return Math.hypot(px - (dx / length) * t, pz - (dz / length) * t) - profile.Radius;
  }
  const qa = Math.abs(along - length / 2) - length / 2;
  const qb = Math.abs((pz * dx - px * dz) / length) - profile.Width / 2;
  return Math.hypot(Math.max(qa, 0), Math.max(qb, 0)) + Math.min(Math.max(qa, qb), 0);
}

/** Nội dung của một bố cục: { hazardIds, caches, samples }, cùng dạng FallbackLayout. */
export function raiNoiDung(tho, boCuc, seed, phase = 'Morning') {
  const data = themBanLat(tho);
  const rules = data.SpawnRules[0];
  const spawn = data.SpawnProfile.find((p) => p.SpawnProfileID === rules.SpawnRulesID) ?? data.SpawnProfile[0];
  const layout = anchoredLayout(data);
  const { CellOrder, ColumnDepthTags } = data.GeneratorSettings;
  const r = createRng((seed + rules.RngSalt) >>> 0);
  const density = (depth) => spawn[`DensityMultiplier${depth}`]; // chunk neo không nhân
  const stochastic = (x) => Math.floor(x) + (r() < x - Math.floor(x) ? 1 : 0);

  const defs = new Map(data.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c]));
  const cellAt = new Map(boCuc.cells.map((c) => [`${c.col},${c.row}`, c]));
  const cellOf = new Map(boCuc.cells.map((c) => [c.chunkId, c]));
  // Chunk động theo CellOrder. Thứ tự này là một phần của kết quả, Unity phải giữ đúng.
  const chunks = CellOrder.map(([x, y]) => cellAt.get(`${x},${y}`)).filter(Boolean).map((c) => ({
    id: c.chunkId, type: defs.get(c.chunkId).ChunkType, depth: ColumnDepthTags[c.col],
  }));
  const pos = (chunkId, local) => {
    const cell = cellOf.get(chunkId);
    return [cell.col * layout.ChunkWidth + local[0], cell.row * layout.ChunkHeight + local[1]];
  };
  // SpawnEntry của Driftlife theo pha trong ngày. Cột thiếu hoặc trống là mọi pha.
  const inPhase = (entry) => !entry.AllowedPhaseIDs?.length || entry.AllowedPhaseIDs.includes(phase);
  const markers = (chunkId, type) => data.SpawnMarker.filter((m) => m.ChunkID === chunkId && m.MarkerType === type);
  const hasTags = (marker, entry) => entry.RequiredHabitatTags.every((t) => marker.HabitatTags.includes(t));
  const groupSize = (contentId) => {
    const token = data.CreatureToken.find((t) => t.CreatureTokenID === contentId);
    return token.GroupMin + Math.floor(r() * (token.GroupMax - token.GroupMin + 1));
  };
  const samples = [];
  const sample = (marker, type, contentId, count) => samples.push({ SpawnMarkerID: marker.SpawnMarkerID, ContentType: type, ContentID: contentId, Count: count });

  // 1. Nội dung bắt buộc của chunk neo (Ember Mooring) theo MinCount.
  for (const scope of data.SpawnEntryScope) {
    if (!scope.ChunkID || !cellOf.has(scope.ChunkID)) continue;
    const entry = data.SpawnEntry.find((e) => e.SpawnEntryID === scope.SpawnEntryID);
    const creature = entry.ContentType === 'CreatureDefinition';
    if (creature && !inPhase(entry)) continue;
    const free = markers(scope.ChunkID, creature ? 'Creature' : 'Resource').filter((m) => hasTags(m, entry));
    for (const m of free.slice(0, entry.MinCount)) sample(m, entry.ContentType, entry.ContentID, creature ? groupSize(entry.ContentID) : 1);
  }

  // 2. Hazard. Bỏ trước mọi phương án quá gần Beacon.
  const beaconMarker = data.SpawnMarker.find((m) => m.SpawnMarkerID === boCuc.beaconMarkerId);
  const beacon = beaconMarker ? pos(beaconMarker.ChunkID, beaconMarker.LocalPosition) : null;
  const allowed = (chunkId, p) => !beacon || zoneDistance(
    data.HazardProfile.find((h) => h.HazardProfileID === p.HazardProfileID),
    pos(chunkId, p.Start), pos(chunkId, p.End), beacon,
  ) >= rules.HazardBeaconMinDistance;
  const eligible = [];
  for (const chunk of chunks) {
    const options = markers(chunk.id, 'Hazard')
      .map((m) => data.HazardPlacement.filter((p) => p.SpawnMarkerID === m.SpawnMarkerID && allowed(chunk.id, p)))
      .filter((list) => list.length);
    if (options.length) eligible.push({ ...chunk, options });
  }
  const want = Math.round(spawn.HazardChunkRatio * chunks.length);
  const chosen = eligible.filter((c) => c.type === rules.HazardFirstChunkType).slice(0, want);
  const rest = eligible.filter((c) => !chosen.includes(c));
  while (chosen.length < want && rest.length) chosen.push(...rest.splice(Math.floor(r() * rest.length), 1));
  const hazardIds = [];
  for (const chunk of chosen) for (const list of chunk.options) hazardIds.push(pick(r, list).HazardPlacementID);

  // 3. Oxygen Cache: mỗi khu trong CacheDepthTags một hộp.
  const cacheDef = data.OxygenCache.find((c) => c.SpawnProfileID === spawn.SpawnProfileID) ?? data.OxygenCache[0];
  const caches = rules.CacheDepthTags.map((tag) => {
    const { id } = pick(r, chunks.filter((c) => c.depth === tag));
    const point = data.OxygenCachePoint.find((p) => p.ChunkID === id);
    return { OxygenCacheID: cacheDef.OxygenCacheID, ChunkID: id, LocalPosition: [...point.LocalPosition] };
  });
  const cacheAt = caches.map((c) => pos(c.ChunkID, c.LocalPosition));

  // 4. Tài nguyên theo từng chunk.
  const loose = new Set(data.NodeInteraction.filter((n) => n.Kind === 'Loose').map((n) => n.ContentID)); // SLV-101
  const scope = (entry) => data.SpawnEntryScope.filter((s) => s.SpawnEntryID === entry.SpawnEntryID);
  const clear = (chunkId, list) => list.filter((m) => { // bỏ marker sát Oxygen Cache
    const p = pos(chunkId, m.LocalPosition);
    return cacheAt.every((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) >= rules.CacheResourceMinDistance);
  });
  for (const chunk of chunks) {
    const all = markers(chunk.id, 'Resource');
    const entries = data.SpawnEntry.filter((e) => e.ContentType === 'ResourceNode' && e.Weight > 0 && scope(e).some((s) => s.ChunkType === chunk.type));
    const count = stochastic(all.length * spawn.ResourceMarkerFillRatio * density(chunk.depth));
    const scrapCap = Math.max(1, Math.floor(all.length * spawn.ScrapMaxRatio));
    const free = clear(chunk.id, all);
    let first = null;
    let scrap = 0;
    for (let i = 0; i < count && free.length && entries.length; i++) {
      const near = first && i < spawn.MaxClusterSize
        ? free.filter((m) => Math.hypot(m.LocalPosition[0] - first[0], m.LocalPosition[1] - first[1]) <= spawn.ClusterRadius)
        : [];
      const marker = pick(r, near.length ? near : free);
      free.splice(free.indexOf(marker), 1);
      first ??= marker.LocalPosition;
      const list = scrap < scrapCap ? entries : entries.filter((e) => !loose.has(e.ContentID));
      if (!list.length) break;
      const entry = weighted(r, list);
      if (loose.has(entry.ContentID)) scrap++;
      sample(marker, 'ResourceNode', entry.ContentID, 1);
    }
  }

  // 5. Driftlife theo khu: bốc loài trước, rồi mới bốc marker hợp tag.
  for (const depth of ['Near', 'Mid', 'Far']) {
    const free = chunks.filter((c) => c.depth === depth).flatMap((c) => markers(c.id, 'Creature'));
    let species = data.SpawnEntry.filter((e) => e.ContentType === 'CreatureDefinition' && e.Weight > 0 && e.DepthTags.includes(depth) && inPhase(e));
    const count = stochastic(free.length * spawn.CreatureMarkerFillRatio * density(depth));
    for (let i = 0; i < count && species.length;) {
      const entry = weighted(r, species);
      const fit = free.filter((m) => hasTags(m, entry));
      if (!fit.length) { species = species.filter((e) => e !== entry); continue; }
      const marker = pick(r, fit);
      free.splice(free.indexOf(marker), 1);
      sample(marker, 'CreatureDefinition', entry.ContentID, groupSize(entry.ContentID));
      i++;
    }
  }

  // 6. Vật liệu bắt buộc: thiếu loại nào thì đổi node khác trong các khu đó, ở chunk ra được loại ấy. Không thêm node.
  const { DepthTags, MinCount } = rules.RequiredNodes;
  const typeOf = new Map(chunks.filter((c) => DepthTags.includes(c.depth)).map((c) => [c.id, c.type]));
  const chunkOf = new Map(data.SpawnMarker.map((m) => [m.SpawnMarkerID, m.ChunkID]));
  const nodes = samples.filter((s) => s.ContentType === 'ResourceNode' && typeOf.has(chunkOf.get(s.SpawnMarkerID)));
  const countOf = (id) => nodes.filter((s) => s.ContentID === id).length;
  const minOf = (id) => MinCount.find((m) => m.ContentID === id)?.Count ?? 0;
  for (const { ContentID: id, Count } of MinCount) {
    const types = data.SpawnEntry.filter((e) => e.ContentID === id && e.Weight > 0).flatMap((e) => scope(e).map((s) => s.ChunkType));
    while (countOf(id) < Count) {
      const spare = nodes.filter((s) => s.ContentID !== id && countOf(s.ContentID) > minOf(s.ContentID));
      const swap = spare.filter((s) => types.includes(typeOf.get(chunkOf.get(s.SpawnMarkerID))));
      if (!swap.length) { // hiếm: dời một node dư sang chunk cùng khu ra được loại này mà còn trống
        const used = new Set(nodes.map((s) => chunkOf.get(s.SpawnMarkerID)));
        const empty = [...typeOf].filter(([c, type]) => types.includes(type) && !used.has(c)).flatMap(([c]) => clear(c, markers(c, 'Resource')));
        if (!spare.length || !empty.length) break;
        swap.push(pick(r, spare));
        swap[0].SpawnMarkerID = pick(r, empty).SpawnMarkerID;
      }
      pick(r, swap).ContentID = id;
    }
  }

  return { hazardIds, caches, samples };
}
