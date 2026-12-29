// Nạp greybox-map.json từ object đã đọc sẵn. Không fetch, không đụng DOM.
// Trả bản sao, trường null được điền từ TempValues. Thiếu trường thì ném lỗi kèm đúng tên.
import { themBanLat } from './lat.mjs';

const TABLES = {
  MapLayout: ['MapLayoutID', ['MapLayoutID', 'GenerationMode', 'GridColumns', 'GridRows', 'ChunkWidth', 'ChunkHeight']],
  ChunkDefinition: ['ChunkDefinitionID', ['ChunkDefinitionID', 'ChunkType', 'RiskTag', 'Obstacles']],
  SpawnMarker: ['SpawnMarkerID', ['SpawnMarkerID', 'ChunkID', 'LocalPosition', 'MarkerType', 'HabitatTags']],
  HazardProfile: ['HazardProfileID', ['HazardProfileID', 'HazardType', 'Shape', 'TelegraphDuration', 'OxyDamage', 'Cooldown']],
  HazardMotion: ['HazardProfileID', ['HazardProfileID', 'MoveSpeed', 'PushSpeed', 'StunDuration', 'LoopMode']],
  HazardPlacement: ['HazardPlacementID', ['HazardPlacementID', 'SpawnMarkerID', 'HazardProfileID', 'Start', 'End', 'PhaseOffset']],
  Landmark: ['LandmarkID', ['LandmarkID', 'LayoutID', 'LandmarkType', 'Position']],
  OxygenCache: ['OxygenCacheID', ['OxygenCacheID', 'RestoreAmount', 'UseDuration']],
  ExtractionProfile: ['ExtractionProfileID', ['ExtractionProfileID', 'CorridorWidth']],
  NodeInteraction: ['ContentID', ['ContentID', 'Kind', 'HoldSeconds', 'AverageKg']],
  PlayerExtra: ['PlayerMovementID', ['BodyRadius']],
};

// Bảng của mốc 2 và 3. Có thì kiểm, thiếu cả bảng thì chỉ báo lỗi khi vào Cinder hoặc ghép theo seed.
const LATER = {
  Connector: ['ConnectorID', ['ChunkID', 'Facing']],
  MapAnchorInstance: ['MapAnchorInstanceID', ['LayoutID', 'GridPosition', 'ChunkID']],
  CinderEntrance: ['CinderEntranceID', ['EnterTrigger', 'EnterHoldSeconds', 'ExitHoldSeconds', 'ReturnPosition', 'ReturnFacingDeg']],
  SpawnProfile: ['SpawnProfileID', ['ResourceMarkerFillRatio', 'CreatureMarkerFillRatio', 'DensityMultiplierNear', 'DensityMultiplierMid', 'DensityMultiplierFar', 'HazardChunkRatioNear', 'HazardChunkRatioMid', 'HazardChunkRatioFar', 'ScrapMaxRatio', 'MaxClusterSize', 'ClusterRadius']],
  SpawnEntry: ['SpawnEntryID', ['ContentType', 'ContentID', 'Weight', 'MinCount', 'RequiredHabitatTags', 'DepthTags']],
  SpawnEntryScope: ['SpawnEntryScopeID', ['SpawnEntryID']],
  SpawnRules: ['SpawnRulesID', ['RngSalt', 'HazardFirstChunkType', 'HazardBeaconMinDistance', 'CacheDepthTags', 'CacheResourceMinDistance', 'RequiredNodes', 'CreatureEmberRadius', 'CreatureEmberGroupMax', 'CreatureEmberGroupSize', 'CreatureFullDistance']],
  OxygenCachePoint: ['OxygenCachePointID', ['ChunkID', 'LocalPosition']],
  SightMark: ['SightMarkID', ['ChunkID', 'LocalPosition', 'Kind', 'Size', 'RotationDeg', 'Height']],
  CreatureToken: ['CreatureTokenID', ['GroupMin', 'GroupMax']],
};
const CINDER_KEYS = ['CinderScene', 'CinderEntrance'];
const SEED_KEYS = ['GeneratorSettings', 'Connector', 'MapAnchorInstance', 'SpawnProfile', 'SpawnEntry', 'SpawnEntryScope', 'SpawnRules', 'OxygenCachePoint', 'CreatureToken'];

export const hasCinder = (db) => CINDER_KEYS.every((k) => db[k]);
export const requireCinder = (db) => need(db, CINDER_KEYS, 'gốc');
export const requireSeed = (db) => need(db, SEED_KEYS, 'gốc');

const missing = (where) => { throw new Error(`greybox-map.json thiếu trường: ${where}`); };

function need(row, fields, label) {
  for (const f of fields) if (row?.[f] === undefined || row[f] === null) missing(`${label}.${f}`);
}

export function loadMapData(data) {
  if (!data || typeof data !== 'object') throw new Error('Chưa có dữ liệu greybox-map.json (ctx.data)');
  need(data, ['LayoutVersion', 'LayoutHash', 'TempValues', 'MapBounds', 'FallbackLayout', ...Object.keys(TABLES)], 'gốc');
  if (data.CinderScene) need(data.CinderScene, ['MapLayoutID', 'Size', 'WallHeight', 'Walls', 'Doors', 'Zones', 'Beacons', 'Props', 'HazardPlacement', 'PlayerStart', 'ExitTrigger'], 'CinderScene');
  if (data.GeneratorSettings) need(data.GeneratorSettings, ['CellOrder', 'ColumnDepthTags', 'BeaconColumns', 'BeaconMinColumnGap', 'RequireMatchingConnectors', 'MaxBacktracks', 'ZoneTypeWeights', 'Clusters'], 'GeneratorSettings');
  const db = structuredClone(data);

  const tables = { ...TABLES, ...Object.fromEntries(Object.entries(LATER).filter(([table]) => db[table] !== undefined)) };
  for (const [table, [idField, fields]] of Object.entries(tables)) {
    if (!Array.isArray(db[table])) missing(`${table} (phải là mảng)`);
    db[table].forEach((row, i) => {
      const id = row[idField] ?? `#${i}`;
      for (const key of Object.keys(row)) {
        if (row[key] !== null) continue;
        const temp = db.TempValues.find((t) => t.Table === table && t.Field === key && t.RowID === id)
          ?? db.TempValues.find((t) => t.Table === table && t.Field === key && t.RowID === '*');
        if (temp) row[key] = temp.Value;
      }
      need(row, fields, `${table}[${id}]`);
    });
  }

  for (const chunk of db.ChunkDefinition) {
    chunk.Obstacles.forEach((o, i) => {
      const label = `ChunkDefinition[${chunk.ChunkDefinitionID}].Obstacles[${o.ObstacleID ?? i}]`;
      need(o, ['ObstacleID', 'Shape', 'Center', 'Height', 'Kind'], label);
      need(o, o.Shape === 'Circle' ? ['Radius'] : ['Size', 'RotationDeg'], label);
    });
  }
  for (const p of db.HazardProfile) {
    const label = `HazardProfile[${p.HazardProfileID}]`;
    need(p, p.Shape === 'Circle' ? ['Radius'] : ['Width'], label);
    const motion = db.HazardMotion.find((m) => m.HazardProfileID === p.HazardProfileID)
      ?? missing(`HazardMotion[${p.HazardProfileID}]`);
    if (motion.LoopMode === 'Timed') need(p, ['ActiveDuration'], label);
    else need(motion, ['MoveSpeed'], `HazardMotion[${p.HazardProfileID}]`);
  }
  for (const key of ['PlayArea', 'RecoveryCorridor', 'StationHull', 'Shatterline']) {
    need(db.MapBounds[key], ['Min', 'Max'], `MapBounds.${key}`);
  }
  need(db.MapBounds, ['PlayerStart', 'PlayerFacingDeg', 'DepthColumns'], 'MapBounds');
  const rim = db.MapBounds.OpenRim; // có thì kiểm, không có thì map dùng rìa cũ
  if (rim) {
    need(rim, ['Enabled', 'BaseArea', 'CalmWidth', 'PushSpeed', 'RampTime', 'TargetDepth', 'ReleaseDepth', 'ReleaseDeceleration', 'SideRatio', 'SideDeadZone', 'InputFactor', 'HardLimitDistance', 'Shatterline'], 'MapBounds.OpenRim');
    for (const key of ['BaseArea', 'Shatterline']) need(rim[key], ['Min', 'Max'], `MapBounds.OpenRim.${key}`);
  }
  need(db.FallbackLayout, ['MapLayoutID', 'Cells', 'BeaconMarkerIDs', 'ActiveHazardPlacementIDs', 'CachePlacements', 'SpawnSample'], 'FallbackLayout');
  return themBanLat(db);
}
