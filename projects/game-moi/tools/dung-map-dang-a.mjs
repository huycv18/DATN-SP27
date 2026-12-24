// Dựng ban-giao/greybox-web/map-dang-a.json cho bản web và Unity từ hình của gd-world, rồi đo.
//   cd projects/game-moi && node tools/dung-map-dang-a.mjs [--kiem]     --kiem: không ghi, báo lỗi nếu file đang có không khớp nguồn
// Nguồn: ban-giao/art/map-dang-a.json (viền, vật, map ví dụ) và sim/dang-a.json (lưới ô). Luật: map.md 2.14, 3.11.
// Thêm ở đây: khoét Bụng Tàu, khối chèn cho bờ đặc kín, đá chắn giữa hai nhánh gần nhau.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { trongVien, ganVien, khungVien, luoiCachVien } from '../greybox-web/src/map/vien.mjs';
import { contactWith } from '../greybox-web/src/player/collision.mjs';

const RA = 'ban-giao/greybox-web/map-dang-a.json';
const doc = (p) => JSON.parse(readFileSync(p, 'utf8'));
const KHU = { Gan: 'Near', Giua: 'Mid', Xa: 'Far' };
const BAY_LO = 8 + 3.3; // dải bay tự do cộng quãng bay lố, map.md 2.14 ý 8
const HANH_LANG = 6;
const tron = (v) => Math.round(v * 1000) / 1000;

// Thân tàu bị khoét một lòng: xẻ thành lát ngang thân dày 2 u, mỗi lát còn các khúc đặc hai bên lòng.
function khoetThan(than, long) {
  const LAT = 2; const BUOC = 0.25;
  const goc = (than.rotDeg * Math.PI) / 180;
  const [c, s] = [Math.cos(goc), Math.sin(goc)];
  const n = Math.round(than.d / BUOC);
  const ra = [];
  for (let i = 0; i < Math.round(than.w / LAT); i++) {
    const u = -than.w / 2 + (i + 0.5) * LAT;
    const rong = (v) => [-0.45, 0, 0.45].some((k) => { const a = u + k * LAT; return trongVien(long, than.x + a * c - v * s, than.z + a * s + v * c); });
    let dau = null;
    for (let k = 0; k <= n; k++) {
      const v = -than.d / 2 + k * BUOC;
      const dac = k < n && !rong(v + BUOC / 2);
      if (dac && dau === null) dau = v;
      if (dac || dau === null) continue;
      const truoc = ra.findLast((o) => o.lat === i - 1 && o.dau === dau && o.cuoi === v);
      if (truoc) Object.assign(truoc, { lat: i, den: u + LAT / 2 }); else ra.push({ lat: i, tu: u - LAT / 2, den: u + LAT / 2, dau, cuoi: v });
      dau = null;
    }
  }
  return ra.map((o, k) => {
    const [u, v] = [(o.tu + o.den) / 2, (o.dau + o.cuoi) / 2];
    return { ...than, id: `${than.id}-${k + 1}`, x: than.x + u * c - v * s, z: than.z + u * s + v * c, w: o.den - o.tu, d: o.cuoi - o.dau };
  });
}

// Khối chèn vào chỗ hở dọc viền một khoảng đặc, nằm về phía trong khoảng đặc.
function chenBo(lo, dac, ma) {
  const DAY = 1.4;
  const chieu = Math.sign(lo.reduce((t, p, i) => { const q = lo[(i + 1) % lo.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0));
  const ra = [];
  lo.forEach(([ax, az], i) => {
    const [bx, bz] = lo[(i + 1) % lo.length];
    const len = Math.hypot(bx - ax, bz - az);
    const [ux, uz] = [(bx - ax) / len, (bz - az) / len];
    const [nx, nz] = [-uz * chieu, ux * chieu];
    const n = Math.max(1, Math.ceil(len));
    let dau = null;
    for (let k = 0; k <= n; k++) {
      const t = ((k + 0.5) * len) / n;
      const ho = k < n && !dac(ax + ux * t + nx * 0.4, az + uz * t + nz * 0.4);
      const tai = (k * len) / n;
      if (ho && dau === null) dau = tai;
      if (ho || dau === null) continue;
      const m = (dau + tai) / 2;
      ra.push({ id: `${ma}-${ra.length + 1}`, nhom: 'bo_dac', kind: 'Wreck', shape: 'box', x: ax + ux * m + (nx * DAY) / 2, z: az + uz * m + (nz * DAY) / 2, w: tai - dau + 0.8, d: DAY, rotDeg: (Math.atan2(uz, ux) * 180) / Math.PI, h: 1.6 });
      dau = null;
    }
  });
  return ra;
}

// Khoảng đặc nằm sát viền mà còn hở dưới 5 u thì nối kín. Khe kiểu này là cửa sau ngoài ý muốn, ví dụ sau lưng Khoang Kẹt.
function noiVien(vien, lo, ma) {
  let best = { d: 5 };
  for (const [x, z] of lo) { const q = ganVien(vien, x, z); if (q.d < best.d) best = { d: q.d, x, z, qx: q.x, qz: q.z }; }
  for (const [x, z] of vien) { const q = ganVien(lo, x, z); if (q.d < best.d) best = { d: q.d, x: q.x, z: q.z, qx: x, qz: z }; }
  if (best.x === undefined) return [];
  const { d, x, z, qx, qz } = best;
  if (d < 0.5) return [];
  return [{ id: ma, nhom: 'bo_dac', kind: 'Wreck', shape: 'box', x: (x + qx) / 2, z: (z + qz) / 2, w: d + 2, d: 2.4, rotDeg: (Math.atan2(qz - z, qx - x) * 180) / Math.PI, h: 1.6 }];
}

// Đá chắn giữa hai nhánh gần nhau: nằm trên đường cách đều, nơi dải bay tự do của nhánh này chạm dải của nhánh kia.
function daChan(vien, dac, noi) {
  // Đi dọc viền từ DOC u trở lên mới coi là hai nhánh. Sát chỗ vừa nối kín thì hai bên đã tách hẳn nhau nên chắn từ gốc.
  const R = 1.5; const DOC = 30;
  const dai = [0];
  vien.forEach((p, i) => { const q = vien[(i + 1) % vien.length]; dai.push(dai[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); });
  const k = khungVien(vien);
  const o = new Map();
  for (let x = Math.floor(k.minX - 14); x <= k.maxX + 14; x++) {
    for (let z = Math.floor(k.minZ - 14); z <= k.maxZ + 14; z++) {
      if (trongVien(vien, x, z)) continue;
      const g = ganVien(vien, x, z);
      if (g.d <= BAY_LO + 1.5) o.set(`${x},${z}`, dai[g.canh] + (dai[g.canh + 1] - dai[g.canh]) * g.t);
    }
  }
  const ra = [];
  for (const [ma, s] of o) {
    const [x, z] = ma.split(',').map(Number);
    if (![[1, 0], [0, 1], [1, 1], [1, -1]].some(([a, b]) => { const q = o.get(`${x + a},${z + b}`); if (q === undefined) return false; const xa = Math.abs(q - s); return Math.min(xa, dai.at(-1) - xa) > (noi.some((v) => Math.hypot(v.x - x, v.z - z) < 20) ? 3 : DOC); })) continue;
    if (dac(x, z) || ra.some((v) => Math.hypot(v.x - x, v.z - z) < R)) continue;
    ra.push({ id: `DA-CHAN-${ra.length + 1}`, nhom: 'bo_dac', kind: 'Asteroid', shape: 'circle', x, z, r: R, h: 1.6 });
  }
  return ra;
}

// Cổ ngách: chỗ hẹp nhất quanh miệng, và dãy vật bịt khi ngách đóng. Dãy này kéo ra hết dải bay tự do hai bên cổ,
// không thì người chơi vòng ra ngoài viền rồi luồn vào sau lưng chỗ bịt.
function coNgach(vien, lo, m, sau) {
  const trongMap = (x, z) => trongVien(vien, x, z) && !lo.some((l) => trongVien(l, x, z));
  const BUOC = 0.25;
  let best = null;
  const goc = Math.atan2(m.Direction[1], m.Direction[0]);
  for (let k = 0; k <= sau; k++) for (let lech = -50; lech <= 50; lech += 10) {
    const a = goc + (lech * Math.PI) / 180;
    const [x, z, nx, nz] = [m.Center[0] + m.Direction[0] * k, m.Center[1] + m.Direction[1] * k, -Math.sin(a), Math.cos(a)];
    if (!trongMap(x, z)) continue;
    const toi = (dau) => { let v = 0; while (v < (best?.rong ?? 18) && trongMap(x + nx * dau * v, z + nz * dau * v)) v += BUOC; return v; };
    const [p, q] = [toi(1), toi(-1)];
    if (p + q < (best?.rong ?? 18)) best = { rong: p + q, x: x + (nx * (p - q)) / 2, z: z + (nz * (p - q)) / 2, nx, nz };
  }
  if (!best) throw new Error(`Không tìm được cổ ngách ở ${m.Center}`);
  const { rong, x, z, nx, nz } = best;
  const bit = [];
  const dat = (v) => bit.push([tron(x + nx * v), tron(z + nz * v)]);
  dat(0);
  for (const dau of [1, -1]) {
    for (let v = 2; v <= rong / 2 + BAY_LO + 2; v += 2) {
      const [px, pz] = [x + nx * dau * v, z + nz * dau * v];
      if (v > rong / 2 + 1 && (trongMap(px, pz) || lo.some((l) => trongVien(l, px, pz)))) break; // chạm nhánh khác hay khoảng đặc
      dat(dau * v);
    }
  }
  return { Center: [tron(x), tron(z)], Width: tron(rong), Plugs: bit };
}

export function dung(D = doc('ban-giao/art/map-dang-a.json'), L = doc('sim/dang-a.json'), T = doc('ban-giao/art/map-dang-a-ten.json')) {
  const ten = (v) => { const t = T.find((o) => o.ten === v); if (!t) throw new Error(`map-dang-a-ten.json thiếu tên ${v}`); return { NameEn: t.ten_en, Note: t.mo_ta }; };
  const vien = D.vien.ngoai.map((p) => [...p]);
  const tay = vien.findIndex((p) => p[0] === 0 && p[1] === D.moc.recovery_corridor.y[1] - 2);
  if (tay < 0) throw new Error('Viền không có đỉnh (0, 70) ở mép Recovery Corridor');
  vien.splice(tay, 1, [-HANH_LANG, D.moc.recovery_corridor.y[1]], [-HANH_LANG, D.moc.recovery_corridor.y[0]]);

  const DA = /^da$/;
  let vat = D.vat.map((v) => ({
    id: v.ma, nhom: v.nhom, coDinh: v.co_dinh, kind: DA.test(v.loai) ? 'Asteroid' : 'Wreck', x: v.x, z: v.y, h: v.cao,
    ...(v.hinh === 'tron' ? { shape: 'circle', r: v.ban_kinh } : { shape: 'box', w: v.dai, d: v.rong, rotDeg: v.goc }),
  }));
  const bung = D.ngach.find((n) => n.long).long[0];
  const than = vat.find((v) => v.id === 'SONG-TAU-001');
  vat = vat.filter((v) => v !== than).concat(khoetThan(than, bung));
  const dac = (x, z) => vat.some((s) => contactWith(s, x, z, 0.05));
  const noi = D.vien.lo.flatMap((lo, i) => noiVien(vien, lo, `NOI-${i + 1}`));
  const them = [...D.vien.lo.flatMap((lo, i) => chenBo(lo, dac, `CHEN-${i + 1}`)), ...noi, ...daChan(vien, dac, noi)].map((v) => ({ ...v, coDinh: true }));
  vat = vat.concat(them);

  // Đá đổi mỗi chuyến nằm trong phòng ngách mà chừa khe dưới 3 u với vật khác thì bỏ, để ngách không bị bịt.
  const phong = D.ngach.flatMap((n) => n.phong ?? []);
  const trongPhong = (v) => phong.some((p) => Math.hypot(v.x - p.x, v.z - p.y) < Math.max(p.ban_kinh_dai, p.ban_kinh_ngan) + 2);
  for (const v of vat.filter((o) => o.nhom === 'cum_da' && trongPhong(o))) {
    if (vat.some((o) => o !== v && contactWith(o, v.x, v.z, v.r + 3))) vat = vat.filter((o) => o !== v);
  }

  // Thuộc cụm mốc, ngách hay Ember Mooring thì đứng yên ở mọi chuyến. null: phần của map ví dụ, đổi mỗi chuyến.
  const phamVi = (v) => { const n = v.ngach ?? /^ngach-(\d+)$/.exec(v.cum ?? '')?.[1]; return n ? `NG-${n}` : v.cum ?? null; };
  const solid = (v) => ({
    ObstacleID: v.id, Group: v.nhom, Kind: v.kind, Shape: v.shape === 'circle' ? 'Circle' : 'Box', Center: [tron(v.x), tron(v.z)],
    ...(v.shape === 'circle' ? { Radius: v.r } : { Size: [tron(v.w), tron(v.d)], RotationDeg: tron(v.rotDeg) }), Height: v.h,
  });
  const M = {
    Note: 'Sinh bằng tools/dung-map-dang-a.mjs, đừng sửa tay. Hình dáng LOCKED (Lead 2026-12-24), mọi số PROPOSED. Trục như greybox-map.json: [x, z].',
    Outline: vien, Holes: D.vien.lo,
    DepthAreas: Object.fromEntries(Object.entries(D.ranh_khu.vien_khu).map(([k, v]) => [KHU[k], v])),
    Areas: D.vung.map((v) => ({ Name: v.ten, ...ten(v.ten), DepthTag: KHU[v.khu], LabelPosition: v.nhan })),
    Corridor: { Min: [-HANH_LANG, D.moc.recovery_corridor.y[0]], Max: [0, D.moc.recovery_corridor.y[1]] },
    Grid: { Columns: L.cot, Rows: L.hang, OriginZ: L.y0, Cells: L.o.map((o) => ({ GridPosition: o.o, DepthTag: o.khu, Kind: o.loai, Pocket: o.ngach ?? null, ...(o.loai === 'tay' && { Points: o.mau }) })) },
    // Chỗ luôn để trống: hai đường bay chính và bốn hẻm.
    MainRoutes: [...D.duong_bay.map((b) => b.diem), ...D.hem.map((h) => h.duong)],
    ClearZones: [{ Min: [D.moc.loi_vao_cinder.long_thoang.x[0], D.moc.loi_vao_cinder.long_thoang.y[0]], Max: [D.moc.loi_vao_cinder.long_thoang.x[1], D.moc.loi_vao_cinder.long_thoang.y[1]] }],
    Clusters: D.cum_moc.map((c) => ({ ClusterID: c.ma, Origin: c.o_luoi.slice(0, 2) })),
    Pockets: D.ngach.map((n) => ({
      PocketID: `NG-${n.so}`, Name: n.ten, ...ten(n.ten), DepthTag: KHU[n.khu], Reward: n.thuong,
      // Direction: hướng bay vào. Ngách thường có một miệng, Bụng Tàu có hai.
      Mouths: (n.phong ? n.mieng.slice(0, 1) : n.mieng).map((m, i) => {
        const den = n.phong ? n.mieng[1] ?? n.phong[0] : n.mieng[1 - i];
        const xa = Math.hypot(den.x - m.x, den.y - m.y);
        return { Center: [m.x, m.y], Width: m.rong, Direction: [tron((den.x - m.x) / xa), tron((den.y - m.y) / xa)] };
      }),
      Rooms: (n.phong ?? []).map((p) => ({ Center: [p.x, p.y], Radii: [p.ban_kinh_dai, p.ban_kinh_ngan], RotationDeg: p.goc })),
    })),
    Belly: { Interior: bung, Hull: { Center: [than.x, than.z], Size: [than.w, than.d], RotationDeg: than.rotDeg, Height: than.h } },
    Solids: vat.filter((v) => v.coDinh).map(solid),
    Example: {
      Solids: vat.filter((v) => !v.coDinh).map(solid),
      Hazards: D.hazard.map((h) => ({ HazardPlacementID: h.ma, HazardProfileID: h.loai, Start: h.tu, End: h.toi, Scope: phamVi(h) })),
      Nodes: D.tai_nguyen.map((t) => ({ NodeID: t.ma, ContentID: t.loai, Position: [t.x, t.y], Scope: phamVi(t) })),
      Beacons: D.beacon.map((b) => ({ BeaconID: b.ma, Position: [b.x, b.y] })),
      Caches: D.oxygen_cache.map((c) => ({ CacheID: c.ma, Position: [c.x, c.y], Scope: phamVi(c) })),
    },
  };
  for (const p of M.Pockets) if (p.Rooms.length) {
    const n = D.ngach.find((o) => `NG-${o.so}` === p.PocketID);
    const [m1, m2] = [n.mieng[0], n.mieng[1] ?? n.phong[0]];
    p.Neck = coNgach(vien, D.vien.lo, p.Mouths[0], Math.hypot(m2.x - m1.x, m2.y - m1.y));
  }
  // Lối tới từng ngách, phòng xa và vùng: đường ngắn nhất trên map chỉ có vật cố định. Bộ ghép giữ trống các lối này.
  const B = doc('ban-giao/greybox-web/greybox-map.json').MapBounds;
  const duong = doDuong(M, M.Solids.map(vaCham), B, { banKinh: 2, xaNgoai: 0.01 });
  M.SideRoutes = [...M.Pockets.map((p) => p.Rooms[0]?.Center ?? M.Belly.Hull.Center), ...M.Areas.map((a) => a.LabelPosition)].map((dich) => duong.ve(...dich));
  return M;
}

// ---------- đo ----------
const vaCham = (o) => (o.Shape === 'Circle' ? { id: o.ObstacleID, shape: 'circle', x: o.Center[0], z: o.Center[1], r: o.Radius }
  : { id: o.ObstacleID, shape: 'box', x: o.Center[0], z: o.Center[1], w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg });

/** Quãng bay từ cửa khí trên lưới 0,5 u: chỉ trong viền, và khi được dùng cả dải ngoài viền. */
export function doDuong(M, vat, B, { banKinh = 0.4, xaNgoai = BAY_LO } = {}) {
  const G = 0.5;
  const k = khungVien(M.Outline);
  const [x0, z0] = [Math.floor(k.minX) - 16, Math.floor(k.minZ) - 16];
  const nx = Math.ceil((k.maxX + 12 - x0) / G);
  const nz = Math.ceil((k.maxZ + 16 - z0) / G);
  const xaVien = luoiCachVien(M.Outline, { minX: x0 - G / 2, minZ: z0 - G / 2, nx, nz, o: G });
  const trong = new Uint8Array(nx * nz).fill(1);
  const hull = { shape: 'box', x: (B.StationHull.Min[0] + B.StationHull.Max[0]) / 2, z: (B.StationHull.Min[1] + B.StationHull.Max[1]) / 2, w: B.StationHull.Max[0] - B.StationHull.Min[0], d: B.StationHull.Max[1] - B.StationHull.Min[1], rotDeg: 0 };
  const ran = { shape: 'box', x: (B.Shatterline.Min[0] + B.Shatterline.Max[0]) / 2, z: (B.Shatterline.Min[1] + B.Shatterline.Max[1]) / 2, w: B.Shatterline.Max[0] - B.Shatterline.Min[0], d: B.Shatterline.Max[1] - B.Shatterline.Min[1], rotDeg: 0 };
  for (const s of [...vat, hull, ran]) {
    const e = (s.shape === 'circle' ? s.r : Math.hypot(s.w, s.d) / 2) + banKinh + G;
    for (let i = Math.max(0, Math.floor((s.x - e - x0) / G)); i <= Math.min(nx - 1, (s.x + e - x0) / G); i++) {
      for (let j = Math.max(0, Math.floor((s.z - e - z0) / G)); j <= Math.min(nz - 1, (s.z + e - z0) / G); j++) if (contactWith(s, x0 + i * G, z0 + j * G, banKinh)) trong[j * nx + i] = 0;
    }
  }
  const lan = (max) => {
    const d = new Float32Array(nx * nz).fill(Infinity);
    const s = Math.round((36 - z0) / G) * nx + Math.round((1 - x0) / G);
    const xo = [[s]];
    d[s] = 0;
    for (let b = 0; b < xo.length; b++) {
      for (const q of xo[b] ?? []) {
        if (Math.floor(d[q] * 2) !== b) continue;
        const i = q % nx; const j = (q - i) / nx;
        for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) {
          const u = i + a; const v = j + c;
          if ((!a && !c) || u < 0 || v < 0 || u >= nx || v >= nz) continue;
          const p = v * nx + u;
          if (!trong[p] || xaVien[p] > max) continue;
          const n = d[q] + G * Math.hypot(a, c);
          if (n < d[p] - 1e-5) { d[p] = n; (xo[Math.floor(n * 2)] ??= []).push(p); }
        }
      }
    }
    return d;
  };
  const tai = (d, x, z, r = 2) => {
    let m = Infinity;
    const [i, j] = [Math.round((x - x0) / G), Math.round((z - z0) / G)]; const n = Math.ceil(r / G);
    for (let a = -n; a <= n; a++) for (let c = -n; c <= n; c++) m = Math.min(m, d[(j + c) * nx + i + a] ?? Infinity);
    return m;
  };
  const trongMap = lan(0.01);
  // Đi ngược về cửa khí, lấy một điểm mỗi 4 u.
  const ve = (x, z) => {
    let q = null;
    const [ci, cj] = [Math.round((x - x0) / G), Math.round((z - z0) / G)];
    for (let r = 0; r <= 12 && q === null; r++) for (let a = -r; a <= r; a++) for (let c = -r; c <= r; c++) { const p = (cj + c) * nx + ci + a; if (trongMap[p] < (q === null ? Infinity : trongMap[q])) q = p; }
    if (q === null) throw new Error(`Không có lối rộng ${banKinh * 2} u tới ${x}, ${z}`);
    const ra = [];
    for (let k = 0; trongMap[q] > 1; k++) {
      if (k % 8 === 0) ra.push([x0 + (q % nx) * G, z0 + Math.floor(q / nx) * G]);
      let b = q;
      for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) if (trongMap[q + c * nx + a] < trongMap[b]) b = q + c * nx + a;
      q = b;
    }
    return ra;
  };
  return { x0, z0, nx, nz, G, xaVien, trong, trongVien: trongMap, caNgoai: lan(xaNgoai), tai, ve };
}

export function kiemHinh(M, lo, B) {
  const vat = [...M.Solids, ...M.Example.Solids].map(vaCham);
  const loi = [];
  const m = doDuong(M, vat, B);
  let lachMax = 0; let lachO = null; let xaNhat = 0; let mac = 0;
  for (let q = 0; q < m.trongVien.length; q++) {
    const x = m.x0 + (q % m.nx) * m.G; const z = m.z0 + Math.floor(q / m.nx) * m.G;
    const a = m.trongVien[q];
    if (a < Infinity) { xaNhat = Math.max(xaNhat, a); if (a - m.caNgoai[q] > lachMax) { lachMax = a - m.caNgoai[q]; lachO = [x, z]; } }
    if (m.caNgoai[q] < Infinity && m.xaVien[q] === 0 && lo.some((l) => trongVien(l, x, z) && ganVien(l, x, z).d > 1.5)) mac++;
  }
  if (mac) loi.push(`lọt vào khoảng đặc ở ${mac} ô`);
  if (lachMax > 25) loi.push(`bay ra ngoài viền lách tắt được ${lachMax.toFixed(0)} u ở ${lachO}`);
  const hep = doDuong(M, vat, B, { banKinh: 1.49, xaNgoai: 0.01 }); // khe 3 u
  const ngach = {};
  for (const p of M.Pockets) {
    const [x, z] = p.Rooms[0]?.Center ?? M.Belly.Hull.Center;
    ngach[p.PocketID] = Math.round(m.tai(m.trongVien, x, z, 4));
    if (!(hep.tai(hep.trongVien, x, z, 4) < Infinity)) loi.push(`${p.PocketID}: không có lối rộng 3 u`);
  }
  for (const [ten, ds] of [['Node', M.Example.Nodes], ['Beacon', M.Example.Beacons], ['Cache', M.Example.Caches]]) {
    for (const v of ds) if (!(m.tai(m.trongVien, ...v.Position, 1) < Infinity)) loi.push(`${ten} ${Object.values(v)[0]}: không tới được`);
  }
  return { loi, xaNhat, lachMax, lachO, ngach, vat: vat.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href || process.argv.some((a) => a.endsWith('dung-map-dang-a.mjs'))) {
  const M = dung();
  // Mỗi vật một dòng, để so được bằng git diff mà file không phình.
  const mang = (v) => (Array.isArray(v) && typeof v[0] === 'object' && !Array.isArray(v[0]) ? `[\n${v.map((o) => JSON.stringify(o)).join(',\n')}\n]` : JSON.stringify(v));
  const nhom = (o) => `{\n${Object.entries(o).map(([k, v]) => `"${k}": ${k === 'Example' || k === 'Grid' ? nhom(v) : mang(v)}`).join(',\n')}\n}`;
  const chu = `${nhom(M)}\n`;
  if (process.argv.includes('--kiem')) {
    if (readFileSync(RA, 'utf8').replace(/\r/g, '') !== chu) { console.log(`${RA} không khớp nguồn, chạy lại tools/dung-map-dang-a.mjs`); process.exit(1); }
  } else writeFileSync(RA, chu);
  const k = kiemHinh(M, doc('ban-giao/art/map-dang-a.json').vien.lo, doc('ban-giao/greybox-web/greybox-map.json').MapBounds);
  console.log(`${k.vat} vật (${M.Solids.length} cố định), chèn ${M.Solids.filter((s) => s.ObstacleID.startsWith('CHEN')).length}, đá chắn ${M.Solids.filter((s) => s.ObstacleID.startsWith('DA-CHAN')).length}, ${Math.round(chu.length / 1024)} KB`);
  console.log(`Xa nhất ${k.xaNhat.toFixed(0)} u. Lách tắt nhiều nhất ${k.lachMax.toFixed(1)} u ở ${k.lachO}. Quãng tới ngách ${JSON.stringify(k.ngach)}`);
  for (const l of k.loi) console.log(`LỖI ${l}`);
  console.log(k.loi.length ? 'HỎNG' : 'ĐẠT');
  process.exit(k.loi.length ? 1 : 0);
}
