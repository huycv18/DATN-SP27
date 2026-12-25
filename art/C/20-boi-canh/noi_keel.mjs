// ART-78: bản nối thử cảnh KEEL (sàn và ánh sáng lòng The Keel) vào render/render.mjs, chỉ dùng lúc chụp (quet_map.mjs với va=noi_keel.mjs). Tech Lead lấy làm mẫu.
export const VA = { '/greybox-web/src/render/render.mjs': [
  // Sàn: cảnh KEEL đã vẽ ở nhóm Sàn và đã cắt đúng vùng lòng tàu, nên thôi lát ô vân keel:floor đè lên. Nóc keel:roof giữ nguyên.
  ["      ngach.san(cam, c.map, painter, findImage(['keel:floor']", "      if (!canhNay?.nen.some((m) => m.entry.room.id === 'KEEL')) ngach.san(cam, c.map, painter, findImage(['keel:floor']"],
  // Ánh sáng: vào trong lòng tàu thì nhường dần cho dòng KEEL. Tính theo khoảng cách ngang tới trục tàu, nên ở miệng lạch đổi từ từ trong khoảng 10 u.
  ["    return { 'BEN-EMBER': gan ? ben : 1, ...(gan && { [gan[0]]: 1 - ben }) };", `    const b = map.belly;
    const a = b && (b.hull.rotDeg * Math.PI) / 180;
    const ngang = b && Math.abs((cam.z - b.hull.z) * Math.cos(a) - (cam.x - b.hull.x) * Math.sin(a));
    const q = b && vaoTrong(b.interior, cam.x, cam.z) > -1 ? Math.max(0, Math.min(1, (24 - ngang) / 10)) : 0;
    const trong = q * q * (3 - 2 * q);
    return { 'BEN-EMBER': gan ? ben : 1, ...(gan && { [gan[0]]: (1 - ben) * (1 - trong) }), KEEL: trong };`],
] };
