// Tia từ người theo hướng ngắm: tới tròn và hộp xoay. Trả quãng tới điểm chạm, không chạm thì null.
export function rayCircle(x, z, ux, uz, cx, cz, r) {
  const dx = cx - x;
  const dz = cz - z;
  const along = dx * ux + dz * uz;
  const side = Math.abs(dx * uz - dz * ux);
  if (side > r) return null;
  const half = Math.sqrt(r * r - side * side);
  if (along + half < 0) return null;
  return Math.max(0, along - half);
}

export function raySolid(s, x, z, ux, uz) {
  if (s.shape === 'circle') return rayCircle(x, z, ux, uz, s.x, s.z, s.r);
  const rad = ((s.rotDeg || 0) * Math.PI) / 180;
  const c = Math.cos(rad);
  const sn = Math.sin(rad);
  const o = [(x - s.x) * c + (z - s.z) * sn, -(x - s.x) * sn + (z - s.z) * c];
  const d = [ux * c + uz * sn, -ux * sn + uz * c];
  const half = [s.w / 2, s.d / 2];
  let near = 0;
  let far = Infinity;
  for (let i = 0; i < 2; i++) {
    if (Math.abs(d[i]) < 1e-12) {
      if (Math.abs(o[i]) > half[i]) return null;
      continue;
    }
    const a = (-half[i] - o[i]) / d[i];
    const b = (half[i] - o[i]) / d[i];
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
  }
  return near <= far ? near : null;
}

// Vật cản L1 (và cửa đóng) chắn giữa người và điểm cách max theo hướng (ux, uz).
export function blocked(map, x, z, ux, uz, max) {
  for (const list of [map.solids || [], (map.doors || []).filter((d) => !d.open)]) {
    for (const s of list) {
      const t = raySolid(s, x, z, ux, uz);
      if (t !== null && t < max - 1e-6) return true;
    }
  }
  return false;
}
