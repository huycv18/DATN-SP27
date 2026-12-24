// Dựng ban-giao/greybox-web/map-dang-a.json cho bản web và Unity từ hình của gd-world, rồi đo.
//   cd projects/game-moi && node tools/dung-map-dang-a.mjs [--kiem]     --kiem: không ghi, báo lỗi nếu file đang có không khớp nguồn
// Nguồn: ban-giao/art/map-dang-a.json (viền, vật, map ví dụ) và sim/dang-a.json (lưới ô). Luật: map.md 2.14, 3.11.
// Thêm ở đây: khoét Bụng Tàu, khối chèn cho bờ đặc kín, đá chắn giữa hai nhánh gần nhau.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { trongVien, ganVien, khungVien } from '../greybox-web/src/map/vien.mjs';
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

// Đá chắn giữa hai nhánh gần nhau: nằm trên đường cách đều, nơi dải bay tự do của nhánh này chạm dải của nhánh kia.
function daChan(vien, dac) {
  const R = 1.5; const DOC = 30; // đi dọc viền từ DOC u trở lên mới coi là hai nhánh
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
    if (![[1, 0], [0, 1], [1, 1], [1, -1]].some(([a, b]) => { const q = o.get(`${x + a},${z + b}`); if (q === undefined) return false; const xa = Math.abs(q - s); return Math.min(xa, dai.at(-1) - xa) > DOC; })) continue;
    if (dac(x, z) || ra.some((v) => Math.hypot(v.x - x, v.z - z) < R)) continue;
    ra.push({ id: `DA-CHAN-${ra.length + 1}`, nhom: 'bo_dac', kind: 'Asteroid', shape: 'circle', x, z, r: R, h: 1.6 });
  }
  return ra;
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
  const them = [...D.vien.lo.flatMap((lo, i) => chenBo(lo, dac, `CHEN-${i + 1}`)), ...daChan(vien, dac)].map((v) => ({ ...v, coDinh: true }));
  vat = vat.concat(them);

  // Đá đổi mỗi chuyến nằm trong phòng ngách mà chừa khe dưới 3 u với vật khác thì bỏ, để ngách không bị bịt.
  const phong = D.ngach.flatMap((n) => n.phong ?? []);
  const trongPhong = (v) => phong.some((p) => Math.hypot(v.x - p.x, v.z - p.y) < Math.max(p.ban_kinh_dai, p.ban_kinh_ngan) + 2);
  for (const v of vat.filter((o) => o.nhom === 'cum_da' && trongPhong(o))) {
    if (vat.some((o) => o !== v && contactWith(o, v.x, v.z, v.r + 3))) vat = vat.filter((o) => o !== v);
  }

  const solid = (v) => ({
    ObstacleID: v.id, Group: v.nhom, Kind: v.kind, Shape: v.shape === 'circle' ? 'Circle' : 'Box', Center: [tron(v.x), tron(v.z)],
    ...(v.shape === 'circle' ? { Radius: v.r } : { Size: [tron(v.w), tron(v.d)], RotationDeg: tron(v.rotDeg) }), Height: v.h,
  });
  return {
    Note: 'Sinh bằng tools/dung-map-dang-a.mjs, đừng sửa tay. Hình dáng LOCKED (Lead 2026-12-24), mọi số PROPOSED. Trục như greybox-map.json: [x, z].',
    Outline: vien, Holes: D.vien.lo,
    DepthAreas: Object.fromEntries(Object.entries(D.ranh_khu.vien_khu).map(([k, v]) => [KHU[k], v])),
    Areas: D.vung.map((v) => ({ Name: v.ten, ...ten(v.ten), DepthTag: KHU[v.khu], LabelPosition: v.nhan })),
    Corridor: { Min: [-HANH_LANG, D.moc.recovery_corridor.y[0]], Max: [0, D.moc.recovery_corridor.y[1]] },
    Grid: { Columns: L.cot, Rows: L.hang, OriginZ: L.y0, Cells: L.o.map((o) => ({ GridPosition: o.o, DepthTag: o.khu, Kind: o.loai, Pocket: o.ngach ?? null })) },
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
      Hazards: D.hazard.map((h) => ({ HazardPlacementID: h.ma, HazardProfileID: h.loai, Start: h.tu, End: h.toi })),
      Nodes: D.tai_nguyen.map((t) => ({ NodeID: t.ma, ContentID: t.loai, Position: [t.x, t.y] })),
      Beacons: D.beacon.map((b) => ({ BeaconID: b.ma, Position: [b.x, b.y] })),
      Caches: D.oxygen_cache.map((c) => ({ CacheID: c.ma, Position: [c.x, c.y] })),
    },
  };
}

// ---------- đo ----------
const vaCham = (o) => (o.Shape === 'Circle' ? { id: o.ObstacleID, shape: 'circle', x: o.Center[0], z: o.Center[1], r: o.Radius }
  : { id: o.ObstacleID, shape: 'box', x: o.Center[0], z: o.Center[1], w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg });

const nhoVien = new WeakMap(); // khoảng cách ra ngoài viền của từng ô, dùng lại giữa hai lần đo
/** Quãng bay từ cửa khí trên lưới 0,5 u: chỉ trong viền, và khi được dùng cả dải ngoài viền. */
export function doDuong(M, vat, B, { banKinh = 0.4, xaNgoai = BAY_LO } = {}) {
  const G = 0.5;
  const k = khungVien(M.Outline);
  const [x0, z0] = [Math.floor(k.minX) - 16, Math.floor(k.minZ) - 16];
  const nx = Math.ceil((k.maxX + 12 - x0) / G);
  const nz = Math.ceil((k.maxZ + 16 - z0) / G);
  let xaVien = nhoVien.get(M.Outline);
  if (!xaVien) {
    nhoVien.set(M.Outline, xaVien = new Float32Array(nx * nz));
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * G; const z = z0 + j * G; xaVien[j * nx + i] = trongVien(M.Outline, x, z) ? 0 : ganVien(M.Outline, x, z).d; }
  }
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
  return { x0, z0, nx, nz, G, xaVien, trong, trongVien: lan(0.01), caNgoai: lan(xaNgoai), tai };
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
