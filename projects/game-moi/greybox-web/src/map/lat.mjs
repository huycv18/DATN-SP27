// Thêm bản lật bắc nam của mọi chunk động (map-lon-gap-doi.md). Dữ liệu chỉ ghi bản gốc.
// Hàng nào lật xong bị vướng thì ghi vị trí riêng cho bản lật ở trường Mirror (tọa độ trong chunk đã lật).
// Hàm thuần, chạy trước mọi bước khác. Gọi lại trên dữ liệu đã có bản lật thì trả nguyên.

const NGUOC = { N: 'S', S: 'N' };

/** Trả dữ liệu có thêm bản lật. Không có GeneratorSettings.MirrorSuffix thì trả nguyên dữ liệu vào. */
export function themBanLat(data) {
  const duoi = data.GeneratorSettings?.MirrorSuffix;
  if (!duoi || data.ChunkDefinition.some((c) => c.MirrorOf)) return data;
  const sau = data.MapLayout.find((m) => m.GenerationMode === 'AnchoredProcedural').ChunkHeight;
  const goc = new Set(data.ChunkDefinition.filter((c) => !c.IsAnchor).map((c) => c.ChunkDefinitionID));
  const lat = ([x, z]) => [x, +(sau - z).toFixed(6)];
  const ten = (id) => id.replace(/^[^:]+/, (c) => c + duoi);
  const cong = (id) => ten(id).replace(/[NS]$/, (p) => NGUOC[p]);
  const chunkCua = (id) => id.split(':')[0];
  const them = (bang, chon, doi) => [...bang, ...bang.filter(chon).map(doi)];

  return {
    ...data,
    ChunkDefinition: them(data.ChunkDefinition, (c) => !c.IsAnchor, (c) => ({
      ...c,
      ChunkDefinitionID: ten(c.ChunkDefinitionID), MirrorOf: c.ChunkDefinitionID,
      ChunkName: `${c.ChunkName}, lật`, RecognitionMark: `Bản lật bắc nam. ${c.RecognitionMark}`,
      ConnectorIDs: c.ConnectorIDs.map(cong), SpawnMarkerIDs: c.SpawnMarkerIDs.map(ten),
      Obstacles: c.Obstacles.map((o) => ({ ...o, Center: lat(o.Center), ...o.Mirror })), // góc xoay giữ nguyên để dùng lại đúng sprite
    })),
    Connector: them(data.Connector, (c) => goc.has(c.ChunkID), (c) => ({
      ...c, ConnectorID: cong(c.ConnectorID), ChunkID: ten(c.ChunkID), Position: lat(c.Position), Facing: (360 - c.Facing) % 360,
    })),
    SpawnMarker: them(data.SpawnMarker, (m) => goc.has(m.ChunkID), (m) => ({
      ...m, SpawnMarkerID: ten(m.SpawnMarkerID), ChunkID: ten(m.ChunkID), LocalPosition: lat(m.LocalPosition),
    })),
    HazardPlacement: them(data.HazardPlacement, (p) => goc.has(chunkCua(p.SpawnMarkerID)), (p) => ({
      ...p, HazardPlacementID: ten(p.HazardPlacementID), SpawnMarkerID: ten(p.SpawnMarkerID), Start: lat(p.Start), End: lat(p.End), ...p.Mirror,
    })),
    OxygenCachePoint: data.OxygenCachePoint && them(data.OxygenCachePoint, (p) => goc.has(p.ChunkID), (p) => ({
      ...p, OxygenCachePointID: ten(p.OxygenCachePointID), ChunkID: ten(p.ChunkID), LocalPosition: lat(p.LocalPosition), ...p.Mirror,
    })),
  };
}
