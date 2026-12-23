// Va chạm tròn với tròn và tròn với hộp xoay. rotDeg dương là quay từ +X sang +Z.
const EPS = 1e-4;
const MAX_ITER = 8;
const MAX_LEFT = 1e-3; // còn lún quá mức này thì bỏ bước con

// Cửa đóng là vật rắn như mọi vật khác, cửa mở thì bỏ qua.
const solidLists = (map) => [map.solids || [], (map.doors || []).filter((d) => !d.open)];

export function contactWith(s, x, z, r) {
  const dx = x - s.x;
  const dz = z - s.z;
  if (s.shape === 'circle') {
    const reach = r + s.r;
    if (dx * dx + dz * dz >= reach * reach) return null;
    const dist = Math.hypot(dx, dz);
    const nx = dist > 1e-9 ? dx / dist : 1;
    const nz = dist > 1e-9 ? dz / dist : 0;
    return { id: s.id, pen: reach - dist, nx, nz, vertex: null };
  }
  const rad = ((s.rotDeg || 0) * Math.PI) / 180;
  const c = Math.cos(rad);
  const sn = Math.sin(rad);
  const lx = dx * c + dz * sn;
  const lz = -dx * sn + dz * c;
  const hw = s.w / 2;
  const hd = s.d / 2;
  const qx = Math.max(-hw, Math.min(hw, lx));
  const qz = Math.max(-hd, Math.min(hd, lz));
  let nlx;
  let nlz;
  let pen;
  let vertex = null;
  if (lx !== qx || lz !== qz) {
    const ex = lx - qx;
    const ez = lz - qz;
    const dist = Math.hypot(ex, ez);
    if (dist >= r) return null;
    pen = r - dist;
    nlx = ex / dist;
    nlz = ez / dist;
    if (lx !== qx && lz !== qz) vertex = { x: s.x + qx * c - qz * sn, z: s.z + qx * sn + qz * c };
  } else {
    // Tâm nằm trong hộp (dịch chuyển, cửa đóng lại): ra theo cạnh gần nhất.
    const ox = hw - Math.abs(lx);
    const oz = hd - Math.abs(lz);
    if (ox < oz) { nlx = lx < 0 ? -1 : 1; nlz = 0; pen = ox + r; }
    else { nlx = 0; nlz = lz < 0 ? -1 : 1; pen = oz + r; }
  }
  return { id: s.id, pen, nx: nlx * c - nlz * sn, nz: nlx * sn + nlz * c, vertex };
}

function deepestContact(map, x, z, r) {
  let best = null;
  const b = map.bounds;
  if (b) {
    const walls = [
      ['bounds:W', b.minX + r - x, 1, 0],
      ['bounds:E', x + r - b.maxX, -1, 0],
      ['bounds:S', b.minZ + r - z, 0, 1],
      ['bounds:N', z + r - b.maxZ, 0, -1],
    ];
    for (const [id, pen, nx, nz] of walls) {
      if (pen > 0 && (!best || pen > best.pen)) best = { id, pen, nx, nz, vertex: null };
    }
  }
  for (const list of solidLists(map)) {
    for (const s of list) {
      const reach = r + (s.shape === 'circle' ? s.r : (s.w + s.d) / 2);
      if (Math.abs(x - s.x) > reach || Math.abs(z - s.z) > reach) continue;
      const c = contactWith(s, x, z, r);
      if (c && (!best || c.pen > best.pen)) best = c;
    }
  }
  return best;
}

// Bỏ phần vận tốc đâm vào vách. Hai vách ép thành nêm thì dừng hẳn.
function removeInto(v, normals, slide) {
  for (const n of normals) {
    const k = v.x * n.nx + v.z * n.nz;
    if (k >= 0) continue;
    if (!slide) { v.x = 0; v.z = 0; return; }
    v.x -= n.nx * k;
    v.z -= n.nz * k;
  }
  for (const n of normals) {
    if (v.x * n.nx + v.z * n.nz < -1e-7) { v.x = 0; v.z = 0; return; }
  }
}

// Di chuyển pos một đoạn disp, chia bước con không quá nửa bán kính nên không xuyên.
// vels là các vectơ vận tốc bị cắt phần đâm vào vách. Trả về tập id đã chạm.
export function sweep(map, pos, disp, r, { cornerCorrection, wallSlide }, vels) {
  const touched = new Set();
  const n = Math.max(1, Math.ceil(Math.hypot(disp.x, disp.z) / (r * 0.5)));
  const d = { x: disp.x / n, z: disp.z / n };
  for (let i = 0; i < n; i++) {
    const fromX = pos.x;
    const fromZ = pos.z;
    pos.x += d.x;
    pos.z += d.z;
    const normals = [];
    for (let it = 0; it < MAX_ITER; it++) {
      const c = deepestContact(map, pos.x, pos.z, r);
      if (!c) break;
      const len = Math.hypot(d.x, d.z);
      if (c.vertex && cornerCorrection > 0 && len > 1e-9) {
        // Nới góc: chỉ lấn ngang ít hơn ngưỡng thì lách qua, giữ nguyên tốc độ.
        const ux = d.x / len;
        const uz = d.z / len;
        const ahead = (c.vertex.x - fromX) * ux + (c.vertex.z - fromZ) * uz;
        const side = (pos.x - c.vertex.x) * -uz + (pos.z - c.vertex.z) * ux;
        const overlap = r - Math.abs(side);
        if (ahead > 0 && overlap > 0 && overlap <= cornerCorrection) {
          const sign = side < 0 ? -1 : 1;
          pos.x += -uz * sign * (overlap + EPS);
          pos.z += ux * sign * (overlap + EPS);
          continue;
        }
      }
      pos.x += c.nx * (c.pen + EPS);
      pos.z += c.nz * (c.pen + EPS);
      normals.push(c);
      touched.add(c.id);
      removeInto(d, normals, wallSlide);
      for (const v of vels) removeInto(v, normals, wallSlide);
    }
    // Góc lõm hẹp: đẩy qua lại chưa hết lún thì lùi về điểm trống xa nhất trên đoạn từ chỗ cũ.
    if (normals.length && penetration(map, pos.x, pos.z, r) > MAX_LEFT && penetration(map, fromX, fromZ, r) <= MAX_LEFT) {
      let lo = 0;
      let hi = 1;
      for (let k = 0; k < 10; k++) {
        const t = (lo + hi) / 2;
        if (penetration(map, fromX + (pos.x - fromX) * t, fromZ + (pos.z - fromZ) * t, r) <= MAX_LEFT) lo = t;
        else hi = t;
      }
      pos.x = fromX + (pos.x - fromX) * lo;
      pos.z = fromZ + (pos.z - fromZ) * lo;
    }
  }
  return touched;
}

export function isNear(map, id, x, z, r) {
  if (id.startsWith('bounds:')) {
    const b = map.bounds;
    const gap = { W: x - b.minX, E: b.maxX - x, S: z - b.minZ, N: b.maxZ - z }[id.slice(7)];
    return gap <= r;
  }
  const s = solidLists(map).flat().find((o) => o.id === id);
  return !!s && !!contactWith(s, x, z, r);
}

export function penetration(map, x, z, r) {
  return deepestContact(map, x, z, r)?.pen ?? 0;
}

export function nearestFree(map, x, z, r) {
  for (let ring = 1; ring <= 60; ring++) {
    const d = ring * 0.2;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const px = x + Math.cos(a) * d;
      const pz = z + Math.sin(a) * d;
      if (penetration(map, px, pz, r) <= 0) return { x: px, z: pz };
    }
  }
  return null;
}
