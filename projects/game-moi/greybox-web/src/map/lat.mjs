// Thêm bản lật của mọi chunk động (map-gap-bon.md). Dữ liệu chỉ ghi bản gốc.
//   -L lật bắc nam. -D lật đông tây. -LD lật cả hai. -2, -3... là lượt dùng thêm theo MaxUsesPerLayout, để mỗi chunk trên map vẫn có mã riêng.
// Góc xoay của khối luôn giữ nguyên để dùng lại đúng sprite. -D là bản -L quay nửa vòng, -LD là bản gốc quay nửa vòng:
// khối chữ nhật quay nửa vòng thì trùng chính nó, nên mọi khe và khoảng né đúng như bản đã kiểm.
// Hazard nào lật bắc nam xong không còn bám vật cản thì ghi vị trí riêng ở trường Mirror (tọa độ trong chunk -L).
// Hàm thuần, chạy trước mọi bước khác. Gọi lại trên dữ liệu đã có bản lật thì trả nguyên.

const chunkCua = (id) => id.split(':')[0];

// Thêm một bản của mọi chunk trong ids. ten: đổi mã chunk. cong: đổi chữ hướng ở cuối mã cổng.
function them(data, ids, { ten, diem = (p) => p, huong = (g) => g, cong = {}, ghiChu, rieng = () => ({}) }) {
  const ma = (id) => id.replace(/^[^:]+/, ten);
  const maCong = (id) => ma(id).replace(/[NSEW]$/, (p) => cong[p] ?? p);
  const nhan = (bang, cua, doi) => bang && [...bang, ...bang.filter((r) => ids.has(cua(r))).map(doi)];
  return {
    ...data,
    ChunkDefinition: nhan(data.ChunkDefinition, (c) => c.ChunkDefinitionID, (c) => ({
      ...c,
      ChunkDefinitionID: ma(c.ChunkDefinitionID), MirrorOf: c.MirrorOf ?? c.ChunkDefinitionID,
      RecognitionMark: `${ghiChu} ${c.RecognitionMark}`,
      ConnectorIDs: c.ConnectorIDs.map(maCong), SpawnMarkerIDs: c.SpawnMarkerIDs.map(ma),
      Obstacles: c.Obstacles.map((o) => ({ ...o, Center: diem(o.Center) })),
    })),
    Connector: nhan(data.Connector, (c) => c.ChunkID, (c) => ({
      ...c, ConnectorID: maCong(c.ConnectorID), ChunkID: ma(c.ChunkID), Position: diem(c.Position), Facing: huong(c.Facing),
    })),
    SpawnMarker: nhan(data.SpawnMarker, (m) => m.ChunkID, (m) => ({
      ...m, SpawnMarkerID: ma(m.SpawnMarkerID), ChunkID: ma(m.ChunkID), LocalPosition: diem(m.LocalPosition), ...rieng(m),
    })),
    HazardPlacement: nhan(data.HazardPlacement, (p) => chunkCua(p.SpawnMarkerID), (p) => ({
      ...p, HazardPlacementID: ma(p.HazardPlacementID), SpawnMarkerID: ma(p.SpawnMarkerID), Start: diem(p.Start), End: diem(p.End), ...rieng(p),
    })),
    SightMark: nhan(data.SightMark, (s) => s.ChunkID, (s) => ({
      ...s, SightMarkID: ma(s.SightMarkID), ChunkID: ma(s.ChunkID), LocalPosition: diem(s.LocalPosition),
    })),
    OxygenCachePoint: nhan(data.OxygenCachePoint, (p) => p.ChunkID, (p) => ({
      ...p, OxygenCachePointID: ma(p.OxygenCachePointID), ChunkID: ma(p.ChunkID), LocalPosition: diem(p.LocalPosition),
    })),
  };
}

/** Trả dữ liệu có thêm bản lật. Không có GeneratorSettings.MirrorSuffix thì trả nguyên dữ liệu vào. */
export function themBanLat(data) {
  const { MirrorSuffix: bacNam, MirrorSuffixEastWest: dongTay } = data.GeneratorSettings ?? {};
  if (!bacNam || data.ChunkDefinition.some((c) => c.MirrorOf)) return data;
  const { ChunkWidth: rong, ChunkHeight: sau } = data.MapLayout.find((m) => m.GenerationMode === 'AnchoredProcedural');
  const so = (v) => +v.toFixed(6);
  const dong = (d) => new Set(d.ChunkDefinition.filter((c) => !c.IsAnchor && !c.ClusterID).map((c) => c.ChunkDefinitionID));

  let ra = them(data, dong(data), {
    ten: (id) => id + bacNam, diem: ([x, z]) => [x, so(sau - z)], huong: (g) => (360 - g) % 360, cong: { N: 'S', S: 'N' },
    ghiChu: 'Bản lật bắc nam.', rieng: (r) => r.Mirror,
  });
  if (dongTay) {
    ra = them(ra, dong(ra), {
      ten: (id) => (id.endsWith(bacNam) ? id.slice(0, -bacNam.length) + dongTay : id + bacNam + dongTay.replace(/^-/, '')),
      diem: ([x, z]) => [so(rong - x), so(sau - z)], huong: (g) => (g + 180) % 360, cong: { N: 'S', S: 'N', E: 'W', W: 'E' },
      ghiChu: 'Quay nửa vòng.',
    });
  }
  const luot = Math.max(...data.ChunkDefinition.map((c) => c.MaxUsesPerLayout ?? 1));
  const mot = dong(ra);
  for (let k = 2; k <= luot; k++) {
    const ids = new Set(ra.ChunkDefinition.filter((c) => mot.has(c.ChunkDefinitionID) && c.MaxUsesPerLayout >= k).map((c) => c.ChunkDefinitionID));
    ra = them(ra, ids, { ten: (id) => `${id}-${k}`, ghiChu: `Lượt dùng thứ ${k}.` });
  }
  return ra;
}
