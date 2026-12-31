#!/usr/bin/env node
// Cổng kiểm greybox (GD-088): ban-giao/greybox-web/greybox-map.json so với gdd/he-thong/map.md, config/ và hình học thật.
// Chạy trong projects/game-moi:
//   node tools/kiem-greybox.mjs                 kiểm file mặc định
//   node tools/kiem-greybox.mjs <file.json>     kiểm file khác (đường dẫn tương đối từ thư mục đang đứng)
//   node tools/kiem-greybox.mjs --tu-thu        cố ý làm hỏng từng thứ trong bộ nhớ, cổng phải bắt được hết
//   thêm --phan 1/3                            chỉ chạy một phần các ca hỏng, để chạy song song
//   node tools/kiem-greybox.mjs --seed 7        in map ghép từ một seed (bản tham chiếu cho mốc 3)
//   thêm --chi-tiet                             in mọi lỗi, không cắt
// Phép kiểm số, nhãn và khung map (K12) nằm ở kiem-greybox-so.mjs.
// Thoát 1 khi có lỗi. Không ghi file nào.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rngTu, vn, pt, bangMd } from './lib.mjs';
import { kiemSo, rongLoi, caHongSo, nhanQuyetDinh } from './kiem-greybox-so.mjs';
import { raiNoiDung } from '../greybox-web/src/map/ghep.mjs';
import { themBanLat } from '../greybox-web/src/map/lat.mjs'; // bản lật vẫn qua đủ K3 tới K9 như bản gốc

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..');
const O = 0.25;           // ô lưới đo (u)
const R_NGUOI = 0.4;      // bán kính người, nguoi-choi.md 2.1
const NHO = 1;            // vật cản được nhô qua ranh chunk tối đa 1 u
const EPS = 1e-6;
const doc = (p) => readFileSync(join(GOC, p), 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');

// ---------- hình học ----------
const rad = (d) => (d * Math.PI) / 180;
export function dinh(o) {
  const [w, h] = o.Size, c = Math.cos(rad(o.RotationDeg)), s = Math.sin(rad(o.RotationDeg));
  return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([a, b]) => [o.Center[0] + a * c - b * s, o.Center[1] + a * s + b * c]);
}
export function sdf(o, x, y) {
  const dx = x - o.Center[0], dy = y - o.Center[1];
  if (o.Shape === 'Circle') return Math.hypot(dx, dy) - o.Radius;
  const c = Math.cos(rad(o.RotationDeg)), s = Math.sin(rad(o.RotationDeg));
  const qx = Math.abs(dx * c + dy * s) - o.Size[0] / 2, qy = Math.abs(-dx * s + dy * c) - o.Size[1] / 2;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0);
}
// Phần hình của mốc nhìn thấy được khi camera ở cam (0 đến 1): lưới điểm trên hình, trong khung và không bị khối L1 che.
// Mốc nằm ở L2 nên hiện lệch theo Parallax f, và nằm thấp nên khối đứng phía camera che được nó.
export function phanLo(v, tam, cam, vat, { f, cot, ngang, doc }) {
  const xoay = rad(v.Kind === 'Silhouette' ? -45 : v.RotationDeg), c = Math.cos(xoay), s = Math.sin(xoay), q = Math.SQRT1_2; let lo = 0;
  const gan = vat.filter((o) => Math.hypot(o.Center[0] - tam[0], o.Center[1] - tam[1]) < 14 + (o.Radius ?? Math.hypot(...o.Size) / 2));
  for (const a of [-0.4, -0.2, 0, 0.2, 0.4]) for (const b of [-0.35, 0, 0.35]) {
    const x = cam[0] + f * (tam[0] - cam[0]) + a * v.Size[0] * c - b * v.Size[1] * s, y = cam[1] + f * (tam[1] - cam[1]) + a * v.Size[0] * s + b * v.Size[1] * c, dx = x - cam[0], dy = y - cam[1];
    if (Math.abs(dx - dy) * q > ngang || Math.abs((dx + dy) * q + v.Height * cot) > doc) continue;
    if (!gan.some((o) => { for (let h = 0; h <= o.Height; h += 0.4) { const k = (h - v.Height) * cot * q; if (sdf(o, x - k, y - k) < 0) return true; } return false; })) lo++;
  }
  return lo / 15;
}
const hop = (x0, y0, x1, y1) => ({ Shape: 'Box', Center: [(x0 + x1) / 2, (y0 + y1) / 2], Size: [x1 - x0, y1 - y0], RotationDeg: 0, Radius: null });
const tron = (x, y, r) => ({ Shape: 'Circle', Center: [x, y], Radius: r, RotationDeg: 0, Size: null });
const thanh = (a, b, w) => ({ Shape: 'Box', Center: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Size: [Math.hypot(b[0] - a[0], b[1] - a[1]), w], RotationDeg: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, Radius: null });
const bao = (o) => {
  if (o.Shape === 'Circle') return [o.Center[0] - o.Radius, o.Center[1] - o.Radius, o.Center[0] + o.Radius, o.Center[1] + o.Radius];
  const d = dinh(o), xs = d.map((p) => p[0]), ys = d.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};
const doi = (o, dx, dy) => ({ ...o, Center: [o.Center[0] + dx, o.Center[1] + dy] });
function gan(p, a, b) { const vx = b[0] - a[0], vy = b[1] - a[1], L = vx * vx + vy * vy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L)) : 0; return [a[0] + t * vx, a[1] + t * vy]; }
// Khoảng cách hai vật và hai điểm gần nhau nhất. Chạm hoặc đè nhau thì d = 0.
function cach(a, b) {
  if (a.Shape === 'Circle' && b.Shape === 'Circle') {
    const L = Math.hypot(b.Center[0] - a.Center[0], b.Center[1] - a.Center[1]) || EPS, ux = (b.Center[0] - a.Center[0]) / L, uy = (b.Center[1] - a.Center[1]) / L;
    return { d: Math.max(0, L - a.Radius - b.Radius), p: [a.Center[0] + ux * a.Radius, a.Center[1] + uy * a.Radius], q: [b.Center[0] - ux * b.Radius, b.Center[1] - uy * b.Radius] };
  }
  if (a.Shape === 'Circle') { const r = cach(b, a); return { d: r.d, p: r.q, q: r.p }; }
  const A = dinh(a);
  if (b.Shape === 'Circle') {
    if (sdf(a, ...b.Center) <= b.Radius) return { d: 0 };
    let m = { d: Infinity };
    for (let i = 0; i < 4; i++) { const g = gan(b.Center, A[i], A[(i + 1) % 4]), L = Math.hypot(g[0] - b.Center[0], g[1] - b.Center[1]); if (L < m.d) m = { d: L, p: g }; }
    const k = b.Radius / m.d; return { d: m.d - b.Radius, p: m.p, q: [b.Center[0] + (m.p[0] - b.Center[0]) * k, b.Center[1] + (m.p[1] - b.Center[1]) * k] };
  }
  const B = dinh(b);
  let tach = false;
  for (const g of [a.RotationDeg, a.RotationDeg + 90, b.RotationDeg, b.RotationDeg + 90]) {
    const ux = Math.cos(rad(g)), uy = Math.sin(rad(g)), pa = A.map((p) => p[0] * ux + p[1] * uy), pb = B.map((p) => p[0] * ux + p[1] * uy);
    if (Math.max(...pa) < Math.min(...pb) - EPS || Math.max(...pb) < Math.min(...pa) - EPS) tach = true;
  }
  if (!tach) return { d: 0 };
  let m = { d: Infinity };
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const g = gan(A[i], B[j], B[(j + 1) % 4]), L = Math.hypot(g[0] - A[i][0], g[1] - A[i][1]); if (L < m.d) m = { d: L, p: A[i], q: g };
    const k = gan(B[i], A[j], A[(j + 1) % 4]), M = Math.hypot(k[0] - B[i][0], k[1] - B[i][1]); if (M < m.d) m = { d: M, p: k, q: B[i] };
  }
  return m;
}
// Mọi cặp vật cản: hoặc chạm nhau thành một khối, hoặc hở ít nhất `can`. Đoạn nối bị vật thứ ba lấp thì bỏ qua.
// Khe giữa hai mảnh của cùng một khối trả riêng ở `trong`: bậc nông thì vô hại, khe thông vào phòng thì hepTrong() bắt.
function kheHep(ds, can, chiKhac = null) {
  const loi = [], trong = [], b = ds.map(bao), cha = ds.map((_, i) => i), tim = (i) => (cha[i] === i ? i : (cha[i] = tim(cha[i]))), cho = [];
  let nho = Infinity;
  for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) {
    if (b[i][0] > b[j][2] + can + 2 || b[j][0] > b[i][2] + can + 2 || b[i][1] > b[j][3] + can + 2 || b[j][1] > b[i][3] + can + 2) continue;
    const c = cach(ds[i], ds[j]);
    if (c.d <= 0.01) cha[tim(i)] = tim(j); else cho.push([i, j, c]);
  }
  for (const [i, j, c] of cho) {
    let ho = 0, run = 0; const n = Math.max(8, Math.ceil(c.d / 0.05));
    for (let k = 0; k <= n; k++) {
      const x = c.p[0] + ((c.q[0] - c.p[0]) * k) / n, y = c.p[1] + ((c.q[1] - c.p[1]) * k) / n;
      const lap = ds.some((o, m) => m !== i && m !== j && b[m][0] <= x && x <= b[m][2] && b[m][1] <= y && y <= b[m][3] && sdf(o, x, y) <= 0);
      run = lap ? 0 : run + c.d / n; ho = Math.max(ho, run);
    }
    const lien = tim(i) === tim(j);
    if (ho < 0.05 || (lien && ho < 2 * R_NGUOI)) continue; // bị lấp, hoặc vết nứt trong cùng một khối mà người không lọt
    if (chiKhac && !chiKhac(ds[i], ds[j])) continue;
    const e = { a: ds[i].ObstacleID || 'biên map', b: ds[j].ObstacleID || 'biên map', d: c.d };
    if (lien) { if (c.d < can - 0.005) trong.push(e); continue; }
    if (c.d < nho) nho = c.d;
    if (c.d < can - 0.005) loi.push(e);
  }
  return { loi, trong, nho };
}

// ---------- lưới khoảng hở ----------
function luoi(x0, y0, x1, y1) { const nx = Math.round((x1 - x0) / O), ny = Math.round((y1 - y0) / O); return { x0, y0, nx, ny, c: new Float32Array(nx * ny).fill(8), at(x, y) { const i = Math.floor((x - x0) / O), j = Math.floor((y - y0) / O); return i < 0 || j < 0 || i >= nx || j >= ny ? -1 : j * nx + i; }, xy(k) { return [x0 + ((k % nx) + 0.5) * O, y0 + (Math.floor(k / nx) + 0.5) * O]; } }; }
function do1(L, ds, tran = 8) {
  for (const o of ds) {
    const b = bao(o), i0 = Math.max(0, Math.floor((b[0] - tran - L.x0) / O)), i1 = Math.min(L.nx - 1, Math.ceil((b[2] + tran - L.x0) / O)), j0 = Math.max(0, Math.floor((b[1] - tran - L.y0) / O)), j1 = Math.min(L.ny - 1, Math.ceil((b[3] + tran - L.y0) / O));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = sdf(o, L.x0 + (i + 0.5) * O, L.y0 + (j + 0.5) * O), k = j * L.nx + i; if (d < L.c[k]) L.c[k] = d; }
  }
  return L;
}
const chep = (L) => ({ ...L, c: L.c.slice() });
function vung(L, r, tu) {
  const v = new Uint8Array(L.c.length), q = [];
  for (const k of tu) if (k >= 0 && L.c[k] >= r && !v[k]) { v[k] = 1; q.push(k); }
  while (q.length) { const k = q.pop(), i = k % L.nx; for (const m of [i > 0 ? k - 1 : -1, i < L.nx - 1 ? k + 1 : -1, k - L.nx, k + L.nx]) if (m >= 0 && m < v.length && !v[m] && L.c[m] >= r) { v[m] = 1; q.push(m); } }
  return v;
}
// Lối rộng nhất nối mọi điểm: trả bề rộng chỗ hẹp nhất trên lối đó (2 lần khoảng hở).
function loiRong(L, diem) {
  const ks = diem.map((p) => L.at(...p)); let lo = 0, hi = 8;
  if (ks.some((k) => k < 0)) return 0;
  const noi = (r) => { const v = vung(L, r, [ks[0]]); return ks.every((k) => v[k]); };
  if (!noi(0.01)) return 0;
  while (hi - lo > 0.02) { const m = (lo + hi) / 2; if (noi(m)) lo = m; else hi = m; }
  return 2 * lo;
}
// Hốc hẹp: chỗ người chui vào được nhưng vòng tròn đường kính 3 u không vào, sâu hơn 1,5 u.
function hocHep(L, tu) {
  const n = L.c.length, INF = 1e9, d = new Float32Array(n), v = vung(L, R_NGUOI + 0.01, tu);
  for (let k = 0; k < n; k++) d[k] = L.c[k] >= R3U ? 0 : INF;
  const mot = (f, m) => { const g = new Float32Array(m), vt = new Int32Array(m), z = new Float32Array(m + 1); let k = 0; vt[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < m; q++) { let s; do { const p = vt[k]; s = (f[q] + q * q - f[p] - p * p) / (2 * q - 2 * p); } while (s <= z[k] && --k > -1); k++; vt[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < m; q++) { while (z[k + 1] < q) k++; g[q] = (q - vt[k]) ** 2 + f[vt[k]]; } return g; };
  for (let i = 0; i < L.nx; i++) { const f = new Float32Array(L.ny); for (let j = 0; j < L.ny; j++) f[j] = d[j * L.nx + i]; const g = mot(f, L.ny); for (let j = 0; j < L.ny; j++) d[j * L.nx + i] = g[j]; }
  for (let j = 0; j < L.ny; j++) { const g = mot(d.slice(j * L.nx, (j + 1) * L.nx), L.nx); d.set(g, j * L.nx); }
  let xa = 0, o = -1;
  for (let k = 0; k < n; k++) if (v[k]) { const s = Math.sqrt(d[k]) * O; if (s > xa) { xa = s; o = k; } }
  return { sau: Math.max(0, xa - 1.5), tai: o >= 0 ? L.xy(o) : null };
}
// Khe hẹp dưới 3 u dẫn vào một khoảng rộng: người chui qua được nhưng lối 3 u thì không. Trả chỗ bị tách.
const R3U = 1.37; // lối đúng 3 u đo trên lưới 0,25 u có thể đọc thấp hơn thật 0,125 u mỗi bên
function hepTrong(L, tu = null) {
  const n = L.c.length, nguoi = new Int32Array(n), da = new Uint8Array(n); let ma = 0;
  const loang = (k0, r, nhan) => { if (!nhan(k0)) return; const q = [k0]; while (q.length) { const k = q.pop(), i = k % L.nx; for (const m of [i > 0 ? k - 1 : -1, i < L.nx - 1 ? k + 1 : -1, k - L.nx, k + L.nx]) if (m >= 0 && m < n && L.c[m] >= r && nhan(m)) q.push(m); } };
  const bat = tu || Array.from({ length: n }, (_, i) => i);
  for (const k of bat) if (k >= 0 && L.c[k] >= R_NGUOI && !nguoi[k]) { ma++; loang(k, R_NGUOI, (m) => (nguoi[m] ? false : ((nguoi[m] = ma), true))); }
  const cum = new Map();
  for (let k = 0; k < n; k++) if (nguoi[k] && L.c[k] >= R3U && !da[k]) { let s = 0; loang(k, R3U, (m) => (da[m] ? false : ((da[m] = 1), s++, true))); if (s >= 8) { if (!cum.has(nguoi[k])) cum.set(nguoi[k], []); cum.get(nguoi[k]).push([s, k]); } }
  for (const c of cum.values()) if (c.length > 1) return L.xy(c.sort((a, b) => a[0] - b[0])[0][1]);
  return null;
}
const dVi = (p) => p.map((v) => vn(v, 1)).join(' ');
// Quãng ngắn nhất từ một điểm, đi theo 16 hướng trên lưới.
export function quang(L, tu, r = R_NGUOI) {
  const D = new Float32Array(L.c.length).fill(Infinity), nut = [], B = [];
  for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if ((a || b) && !(Math.abs(a) === 2 && Math.abs(b) !== 1) && !(Math.abs(b) === 2 && Math.abs(a) !== 1)) nut.push([a, b, Math.hypot(a, b) * O]);
  const them = (k, d) => { D[k] = d; (B[Math.floor(d / O)] ||= []).push(k); };
  them(L.at(...tu), 0);
  for (let t = 0; t < B.length; t++) for (let i = 0; B[t] && i < B[t].length; i++) {
    const k = B[t][i], x = k % L.nx, y = (k - x) / L.nx; if (Math.floor(D[k] / O) < t) continue;
    for (const [a, b, w] of nut) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= L.nx || Y >= L.ny) continue; const m = Y * L.nx + X; if (L.c[m] >= r && D[k] + w < D[m] - 1e-4) them(m, D[k] + w); }
  }
  const xa = (p) => { const k = L.at(...p); return k < 0 ? Infinity : D[k]; };
  // đường ngắn nhất từ p về điểm đầu, từng ô lưới
  xa.duong = (p) => { const ra = []; let k = L.at(...p); while (D[k] > 0 && D[k] < Infinity) { ra.push(L.xy(k)); const x = k % L.nx, y = (k - x) / L.nx; let m = k; for (const [a, b, w] of nut) { const X = x + a, Y = y + b, n = Y * L.nx + X; if (X >= 0 && Y >= 0 && X < L.nx && Y < L.ny && D[n] < D[k] && Math.abs(D[n] + w - D[k]) < 2e-3 && D[n] < D[m]) m = n; } if (m === k) break; k = m; } return ra; };
  return xa;
}

// ---------- hazard ----------
const dangTia = (h) => h.HazardProfileID !== 'H01';
const vungHz = (h, P) => (h.HazardProfileID === 'H01' ? { ...thanh(h.Start, h.End, 2 * P.H01.Radius), vien: true } : thanh(h.Start, h.End, P[h.HazardProfileID].Width));
function cachVung(h, P, p) { // khoảng cách từ điểm tới mép vùng gây hại hoặc đẩy, tính cả đường quét của mảnh trôi
  if (h.HazardProfileID === 'H01') { const g = gan(p, h.Start, h.End); return Math.hypot(p[0] - g[0], p[1] - g[1]) - P.H01.Radius; }
  return sdf(vungHz(h, P), ...p);
}
const daiHz = (h) => Math.hypot(h.End[0] - h.Start[0], h.End[1] - h.Start[1]);
function latH01(h, buoc = 1) { const n = Math.max(1, Math.ceil(daiHz(h) / buoc)); return Array.from({ length: n + 1 }, (_, i) => [h.Start[0] + ((h.End[0] - h.Start[0]) * i) / n, h.Start[1] + ((h.End[1] - h.Start[1]) * i) / n]); }
const PHIA = { W: 180, E: 0, N: 90, S: 270 };
const TAM = { W: [0, 12], E: [40, 12], N: [20, 24], S: [20, 0] };
const TRONG = { W: [0.125, 12.125], E: [39.875, 12.125], N: [20.125, 23.875], S: [20.125, 0.125] };
const CUA = { W: [-1, 8, 1, 16], E: [39, 8, 41, 16], N: [16, 23, 24, 25], S: [16, -1, 24, 1] };
// Khung giả định khi đo riêng một chunk: coi hàng xóm nhô vào 1 u ở mọi chỗ trừ 8 u cổng mở.
function khung(mo) {
  const k = [];
  for (const [p, ds] of Object.entries({ W: [[-9, -9, 1, 8], [-9, 16, 1, 33]], E: [[39, -9, 49, 8], [39, 16, 49, 33]], N: [[-9, 23, 16, 33], [24, 23, 49, 33]], S: [[-9, -9, 16, 1], [24, -9, 49, 1]] })) {
    ds.forEach((d) => k.push(hop(...d)));
    if (!mo.includes(p)) k.push({ W: hop(-9, 8, 0, 16), E: hop(40, 8, 49, 16), N: hop(16, 24, 24, 33), S: hop(16, -9, 24, 0) }[p]);
  }
  return k;
}

// ---------- đọc GDD và config ----------
function bangTu(md, tieuDe, dauCot) {
  const i = md.indexOf(tieuDe); if (i < 0) throw new Error(`Không thấy mục "${tieuDe}" trong map.md`);
  const dong = md.slice(i).split('\n'), k = dong.findIndex((d) => d.startsWith(`| ${dauCot}`)); if (k < 0) throw new Error(`Không thấy bảng "${dauCot}" sau "${tieuDe}"`);
  const ra = []; for (let j = k + 2; dong[j]?.startsWith('|'); j++) ra.push(dong[j].split('|').slice(1, -1).map((s) => s.trim())); return ra;
}
const csv = (t) => t.split('\n').filter(Boolean).map((d) => { const o = []; let s = '', q = false; for (const c of d) { if (c === '"') q = !q; else if (c === ',' && !q) { o.push(s); s = ''; } else s += c; } o.push(s); return o; });
let GDD = null;
function napGdd() {
  if (GDD) return GDD;
  const md = doc('gdd/he-thong/map.md'), KHU = { Gần: 'Near', Giữa: 'Mid', Xa: 'Far' };
  const chunk = {};
  for (const r of bangTu(md, 'Kho 16 chunk. Cổng ghi theo thứ tự', 'ID')) {
    const loai = { 'Mở': 'OpenArea', 'Hành lang': 'Corridor', 'Ổ': 'CreatureNest', 'Xác lớn': 'LargeWreck', 'Thưởng': 'RewardArea' }[r[1]];
    chunk[r[0]] = { loai, cong: r[2], R: +r[3], D: +r[4], H: r[5] === 'không' ? [] : r[5].split(',').map((s) => s.trim()), B: +r[6], khu: r[7].split(',').map((s) => KHU[s.trim()]) };
  }
  const soH = {}, rui = {};
  for (const r of bangTu(md, '### 3.3 Loại chunk và marker', 'Loại chunk (')) { const m = r[0].match(/\((\w+)\)/)[1], s = r[5].split(' đến ').map(Number); soH[m] = [s[0], s[1] ?? s[0]]; rui[m] = r[2]; }
  const duPhong = {}; // cột Hàng ghi số hàng, 0 là hàng ngay phía nam Ember Mooring
  for (const r of bangTu(md, 'Map dự phòng dựng tay.', 'Hàng')) r.slice(1).forEach((c, i) => { duPhong[`${i},${parseInt(r[0], 10)}`] = { 'Lối vào Cinder': 'AN-CINDER', 'Ember Doorstep': 'AN-EMBER' }[c] || c; });
  const i = md.indexOf('### 6.5 Greybox Station Cinder');
  const reg = csv(doc('config/FieldRegistry.csv')), h = reg[0], bang = {};
  for (const r of reg.slice(1)) (bang[r[h.indexOf('Table')]] ||= {})[r[h.indexOf('Field')]] = { kieu: r[h.indexOf('DataType')], enum: (r[h.indexOf('EnumValues')] || '').split(',').filter(Boolean), macDinh: r[h.indexOf('Default')], trangThai: r[h.indexOf('Status')] };
  return (GDD = { chunk, soH, rui, duPhong, cinder: md.slice(i, md.indexOf('## 7. Yêu cầu', i)), bang, tsd: csv(doc('config/chuong-1/ThamSoDon.csv')).slice(1), rai: csv(doc('config/chuong-1/SpawnEntry.csv')).slice(1), vd: csv(doc('config/VisualDepth.csv')).slice(1), quyetDinh: nhanQuyetDinh(doc('config/DecisionRegister.csv')), soQuyetDinh: doc('DECISIONS.md') });
}

// ---------- ghép map theo seed: bản tham chiếu cho mốc 3, thuật toán ghi ở mô tả mục 8 ----------
export function congLech(o, cong) { const ra = []; for (const [k, id] of Object.entries(o)) { const [x, y] = k.split(',').map(Number); for (const [p, q, m] of [['E', 'W', o[`${x + 1},${y}`]], ['N', 'S', o[`${x},${y + 1}`]]]) if (m && cong[id].includes(p) !== cong[m].includes(q)) ra.push([id, p, m, q, cong[id].includes(p) ? id : m]); } return ra; }
const HUONG = { E: [1, 0, 'W'], W: [-1, 0, 'E'], N: [0, 1, 'S'], S: [0, -1, 'N'] };
const HUONG_DS = Object.entries(HUONG);
export function congCua(J) { const c = {}; for (const k of J.Connector) (c[k.ChunkID] ||= []).push(Object.keys(PHIA).find((p) => PHIA[p] === k.Facing)); return c; }
export function kiemDoThi(o, cong) {
  const ke = (k) => { const [x, y] = k.split(',').map(Number), ra = []; for (const [p, [dx, dy, q]] of Object.entries(HUONG)) { const m = `${x + dx},${y + dy}`; if (o[m] && cong[o[k]].includes(p) && cong[o[m]].includes(q)) ra.push(m); } return ra; };
  const tay = Object.keys(o).filter((k) => k.startsWith('0,')), den = new Set(tay.filter((k) => cong[o[k]].includes('W'))), q = [...den];
  while (q.length) for (const m of ke(q.pop())) if (!den.has(m)) { den.add(m); q.push(m); }
  let canh = 0; for (const k of den) canh += ke(k).filter((m) => den.has(m)).length; canh /= 2;
  // số vòng khi không tính Recovery Corridor: cạnh - đỉnh + số cụm
  const xem = new Set(); let cum = 0; for (const k of den) if (!xem.has(k)) { cum++; const s = [k]; xem.add(k); while (s.length) for (const m of ke(s.pop())) if (!xem.has(m)) { xem.add(m); s.push(m); } }
  return { den: den.size, tong: Object.keys(o).length, vong: canh - den.size + cum, cotTayMo: tay.every((k) => cong[o[k]].includes('W')), ke };
}
// Dữ liệu đã có bản lật, tính một lần cho mỗi file. Ghép nghìn seed mà dựng lại mỗi lần thì quá chậm.
const nhoGhep = new WeakMap();
function choGhep(tho) {
  if (nhoGhep.has(tho)) return nhoGhep.get(tho);
  const J = themBanLat(tho), G = J.GeneratorSettings, L = J.MapLayout.find((m) => m.GenerationMode === 'AnchoredProcedural'), cong = congCua(J), theo = Object.fromEntries(J.ChunkDefinition.map((c) => [c.ChunkDefinitionID, { ...c, goc: c.MirrorOf ?? c.ChunkDefinitionID }])), neo = {}, kho = {};
  for (const a of J.MapAnchorInstance) if (a.LayoutID === L.MapLayoutID && a.ChunkID) neo[a.GridPosition.join(',')] = a.ChunkID;
  for (const [z, ti] of Object.entries(G.ZoneTypeWeights)) { const ds = Object.values(theo).filter((c) => !c.IsAnchor && !c.ClusterID && c.DepthTags.includes(z)), n = {}; for (const c of ds) n[c.ChunkType] = (n[c.ChunkType] || 0) + 1; kho[z] = ds.map((c) => ({ id: c.ChunkDefinitionID, w: ti[c.ChunkType] / n[c.ChunkType] })).filter((c) => c.w > 0); }
  const beacon = J.SpawnMarker.filter((m) => m.MarkerType === 'Beacon');
  const ra = { G, L, cong, theo, neo, kho, beacon }; nhoGhep.set(tho, ra); return ra;
}
export function ghep(tho, seed) {
  const { G, L, cong, theo, neo, kho, beacon } = choGhep(tho), khu = G.ColumnDepthTags, oDong = new Set(G.CellOrder.map((c) => c.join(',')));
  const quanh = (o, x, y) => HUONG_DS.map(([p, [dx, dy, q]]) => [p, o[`${x + dx},${y + dy}`], q]).filter((e) => e[1]);
  for (let lan = 0; lan < L.MaxGenerationAttempts; lan++) {
    const r = rngTu((seed + Math.imul(lan, 0x9e3779b9)) >>> 0), o = { ...neo }, dung = new Set();
    // cụm mốc trước: đủ ô trống, đúng khu, không chạm cạnh chunk neo hay cụm khác
    const datCum = G.Clusters.every((c) => { const cho = G.CellOrder.filter(([x, y]) => c.Cells.every(({ Offset: [a, b] }) => { const X = x + a, Y = y + b; return khu[X] === c.DepthTag && oDong.has(`${X},${Y}`) && !o[`${X},${Y}`] && HUONG_DS.every(([, [dx, dy]]) => !o[`${X + dx},${Y + dy}`]); })); if (!cho.length) return false; const [x, y] = cho[r.int(cho.length)]; for (const { Offset: [a, b], ChunkID } of c.Cells) o[`${x + a},${y + b}`] = ChunkID; return true; });
    if (!datCum) continue;
    const thuTu = G.CellOrder.filter((c) => !o[c.join(',')]), conLai = [];
    const ungVien = ([x, y]) => { const ben = quanh(o, x, y); return kho[khu[x]].filter(({ id }) => {
      if (dung.has(id) || (x === 0 && !cong[id].includes('W'))) return false;
      let noi = x === 0;
      for (const [p, m, q] of ben) { const ta = cong[id].includes(p), ho = cong[m].includes(q); if (theo[m].goc === theo[id].goc || (G.RequireMatchingConnectors && ta !== ho)) return false; if (ta && ho) { if (theo[id].RiskTag === 'High' && theo[m].RiskTag === 'High') return false; noi = true; } }
      return noi;
    }); };
    let i = 0, lui = 0;
    while (i >= 0 && i < thuTu.length && lui <= G.MaxBacktracks) {
      const ds = (conLai[i] ??= ungVien(thuTu[i]));
      if (ds.length) { let t = r() * ds.reduce((s, c) => s + c.w, 0), n = ds.findIndex((c) => (t -= c.w) < 0); if (n < 0) n = ds.length - 1; const [{ id }] = ds.splice(n, 1); o[thuTu[i++].join(',')] = id; dung.add(id); continue; }
      conLai[i--] = undefined; lui++;
      if (i >= 0) { const k = thuTu[i].join(','); dung.delete(o[k]); delete o[k]; }
    }
    if (i < thuTu.length) continue;
    const g = kiemDoThi(o, cong); if (g.den !== g.tong || g.vong < L.MinimumAlternateRoutes || !g.cotTayMo) continue;
    const cot = Object.fromEntries(Object.entries(o).map(([k, id]) => [id, +k.split(',')[0]])), bc = [];
    for (const [a, b] of G.BeaconColumns) { const ds = beacon.filter((m) => cot[m.ChunkID] >= a && cot[m.ChunkID] <= b && !bc.some((k) => Math.abs(cot[k.ChunkID] - cot[m.ChunkID]) < G.BeaconMinColumnGap)); if (ds.length) bc.push(ds[r.int(ds.length)]); else break; }
    if (bc.length < G.BeaconColumns.length) continue;
    return { o, lan: lan + 1, beacon: bc.map((m) => m.SpawnMarkerID) };
  }
  return null;
}
const inMap = (o) => { const k = Object.keys(o).map((c) => c.split(',').map(Number)), day = (i) => [...new Set(k.map((c) => c[i]))].sort((a, b) => a - b); return day(1).reverse().map((y) => day(0).map((x) => o[`${x},${y}`].padEnd(9)).join(' ')).join('\n'); };

// Mã bố cục: đổi bất cứ thứ gì ảnh hưởng hình dạng map thì mã đổi theo, để không quên tăng LayoutVersion.
export function maBoCuc(J) { let h = 0x811c9dc5; for (const c of JSON.stringify([J.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c.Weight, c.Obstacles]), J.Connector, J.SpawnMarker, J.HazardPlacement, J.MapBounds, J.FallbackLayout, J.GeneratorSettings, J.CinderScene, J.Landmark.map((l) => l.Obstacles)])) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); }
// ---------- kiểm ----------
export function kiem(tho, { soSeed = 1000, seedDo = 24, nhanh = false, chiSo = false } = {}) {
  const G = napGdd(), loi = [], canh = [], bang = [], sai = (ma, s) => loi.push({ ma, s });
  const ket = { bang, soDo: {} };
  let J = tho;
  // K1 định dạng
  const BAT = ['schemaVersion', 'LayoutVersion', 'LayoutHash', 'Meta', 'MapLayout', 'ZoneDefinition', 'ChunkDefinition', 'Connector', 'SpawnMarker', 'HazardProfile', 'Landmark', 'MapAnchorInstance', 'PlayerMovement', 'DashProfile', 'OxygenProfile', 'OxyWarningProfile', 'ExtractionProfile', 'LayerVisualProfile', 'HazardMotion', 'HazardPlacement', 'FallbackLayout', 'GeneratorSettings', 'CinderScene', 'TempValues', 'NavigationProfile', 'PlaytestThresholds', 'FieldStatus'];
  for (const k of BAT) if (J[k] === undefined) sai('K1', `Thiếu khóa gốc ${k}`);
  if (loi.length) return { loi, canh, ket };
  J = themBanLat(tho);
  (function di(v, d) { if (v && typeof v === 'object') { if (!Array.isArray(v)) for (const k of Object.keys(v)) if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(k)) sai('K1', `Khóa không phải ASCII: ${d}.${k}`); for (const k in v) di(v[k], `${d}.${k}`); } else if (typeof v === 'number' && !Number.isFinite(v)) sai('K1', `Số không hợp lệ ở ${d}`); })(J, 'goc');
  const MO_RONG = { ChunkDefinition: ['ChunkName', 'RecognitionMark', 'IsAnchor', 'Obstacles', 'MirrorOf', 'ClusterID'], SpawnEntryScope: ['ClusterID'], MapAnchorInstance: ['ChunkID'], HazardPlacement: ['Mirror'], SpawnMarker: ['Mirror'], Landmark: ['Obstacles'] };
  for (const [t, rows] of Object.entries(J)) {
    if (!Array.isArray(rows) || !G.bang[t]) continue;
    const f = G.bang[t], ids = new Set(), kId = `${t}ID`;
    for (const r of rows) {
      const ten = r[kId] ?? '?';
      if (ids.has(ten)) sai('K1', `${t}: trùng ID ${ten}`); ids.add(ten);
      if (!/^[A-Za-z][A-Za-z0-9_:-]*$/.test(ten)) sai('K1', `${t}: ID sai mẫu "${ten}"`);
      for (const k of Object.keys(f)) if (r[k] === undefined) sai('K1', `${t} ${ten}: thiếu trường ${k}`);
      for (const k of Object.keys(r)) if (!f[k] && !(MO_RONG[t] || []).includes(k)) sai('K1', `${t} ${ten}: trường lạ ${k}, không có trong FieldRegistry`);
      for (const [k, d] of Object.entries(f)) {
        const v = r[k]; if (v === null || v === undefined) continue;
        if (d.enum.length && !d.enum.includes(v)) sai('K1', `${t} ${ten}: ${k} = ${v}, ngoài enum`);
        if (d.kieu === 'vec2' && !(Array.isArray(v) && v.length === 2 && v.every(Number.isFinite))) sai('K1', `${t} ${ten}: ${k} phải là [x, z]`);
        if (/^(decimal|int)$/.test(d.kieu) && typeof v !== 'number') sai('K1', `${t} ${ten}: ${k} phải là số`);
      }
    }
  }
  const theo = Object.fromEntries(J.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c])), P = Object.fromEntries(J.HazardProfile.map((h) => [h.HazardProfileID, h]));
  const cong = congCua(J), mk = {}, mkId = {}; for (const m of J.SpawnMarker) { (mk[m.ChunkID] ||= []).push(m); mkId[m.SpawnMarkerID] = m; if (!theo[m.ChunkID]) sai('K1', `Marker ${m.SpawnMarkerID} trỏ chunk không có: ${m.ChunkID}`); }
  const hz = {}, hzId = {}; for (const h of J.HazardPlacement) { hzId[h.HazardPlacementID] = h; const m = mkId[h.SpawnMarkerID]; if (!m || m.MarkerType !== 'Hazard') sai('K1', `${h.HazardPlacementID}: không có marker Hazard ${h.SpawnMarkerID}`); else (hz[m.ChunkID] ||= []).push(h); }
  for (const c of J.ChunkDefinition) {
    const a = [...c.SpawnMarkerIDs].sort().join(), b = (mk[c.ChunkDefinitionID] || []).map((m) => m.SpawnMarkerID).sort().join(); if (a !== b) sai('K1', `${c.ChunkDefinitionID}: SpawnMarkerIDs không khớp bảng SpawnMarker`);
    const d = [...c.ConnectorIDs].sort().join(), e = J.Connector.filter((k) => k.ChunkID === c.ChunkDefinitionID).map((k) => k.ConnectorID).sort().join(); if (d !== e) sai('K1', `${c.ChunkDefinitionID}: ConnectorIDs không khớp bảng Connector`);
    for (const o of c.Obstacles) for (const k of ['ObstacleID', 'Shape', 'Center', 'Size', 'Radius', 'RotationDeg', 'Height', 'Role', 'Kind']) if (o[k] === undefined) sai('K1', `${c.ChunkDefinitionID}: vật cản thiếu ${k}`);
  }
  if (loi.length) return { loi, canh, ket };
  // số so với config
  const so = (t, dong, tr) => { const r = G.tsd.find((x) => x[0] === t && x[1] === dong && x[2] === tr); return r ? +r[3] : NaN; };
  for (const [t, dong, tr] of [['OxygenProfile', 'oxy_lv0', 'OxygenCapacity'], ['OxygenProfile', 'oxy_lv0', 'BaseConsumption'], ['PlayerMovement', 'thruster_lv0', 'MaxMoveSpeed']]) if (J[t][0][tr] !== so(t, dong, tr)) sai('K2', `${t}.${tr} = ${J[t][0][tr]}, config ghi ${so(t, dong, tr)}`);
  for (const [z, w] of Object.entries(J.GeneratorSettings.ZoneTypeWeights)) for (const k of Object.keys(w)) if (!G.bang.ChunkTypeWeight?.[k]) sai('K2', `Trọng số ${z}.${k}: FieldRegistry không có trường ChunkTypeWeight.${k}`);
  for (const t of ['PlayerMovement', 'DashProfile', 'ExtractionProfile', 'OxyWarningProfile', 'MapLayout', 'SpawnProfile']) for (const [k, d] of Object.entries(G.bang[t])) if (/^(decimal|int)$/.test(d.kieu) && d.macDinh !== '' && d.macDinh !== 'null' && !(t === 'SpawnProfile' && d.trangThai === 'REFERENCE') && J[t][0][k] !== +d.macDinh) sai('K2', `${t}.${k} = ${J[t][0][k]}, FieldRegistry ghi ${d.macDinh}`);
  for (const l of J.LayerVisualProfile) for (const [k, v] of [['Parallax', l.Parallax], ['Fog', l.Fog], ['BrightnessCap', l.BrightnessCap]]) { const r = G.vd.find((x) => x[0] === 'LayerVisualProfile' && x[1] === l.LayerID && x[2] === k); if (r && +r[3] !== v) sai('K2', `${l.LayerID}.${k} = ${v}, VisualDepth.csv ghi ${r[3]}`); }
  if (!Number.isInteger(J.LayoutVersion) || J.LayoutVersion < 1) sai('K2', 'LayoutVersion phải là số nguyên từ 1');
  if (maBoCuc(tho) !== J.LayoutHash) sai('K0', `Bố cục đã đổi mà LayoutHash chưa đổi. Tăng LayoutVersion rồi ghi LayoutHash = "${maBoCuc(tho)}"`);
  for (const [t, rows] of Object.entries(J)) if (Array.isArray(rows) && G.bang[t]) for (const [k, d] of Object.entries(G.bang[t])) if (rows.every((r) => r[k] === null) && d.trangThai === 'TBD' && /^(decimal|int)$/.test(d.kieu) && !J.TempValues.some((v) => v.Table === t && v.Field === k)) canh.push(`${t}.${k} là TBD, chưa có giá trị tạm trong TempValues`);
  // K12 số, nhãn, khung map
  loi.push(...kiemSo(J, { ...G, sdf, theo, hzId, mkId, daiVung: (h, x, y) => cachVung(h, P, [x, y]) }));
  if (chiSo) return { loi, canh, ket };
  // K2 marker, cổng so với map.md
  const dem = (id, t) => (mk[id] || []).filter((m) => m.MarkerType === t).length;
  // cổng ghi theo thứ tự tây, đông, bắc, nam
  const doiCong = (g, [a, b, c, e]) => ({ ...g, cong: g.cong[a] + g.cong[b] + g.cong[c] + g.cong[e] }), khoGdd = Object.entries(G.chunk).flatMap(([id, g]) => [[id, g], [`${id}-L`, doiCong(g, [0, 1, 3, 2])], [`${id}-D`, doiCong(g, [1, 0, 2, 3])], [`${id}-LD`, doiCong(g, [1, 0, 3, 2])]]);
  for (const [id, g] of khoGdd) {
    const c = theo[id]; if (!c) { sai('K2', `Thiếu chunk ${id}`); continue; }
    const mo = ['W', 'E', 'N', 'S'].map((p) => (cong[id]?.includes(p) ? 1 : 0)).join('');
    if (mo !== g.cong) sai('K2', `${id}: cổng ${mo}, map.md ghi ${g.cong}`);
    for (const [t, n] of [['Resource', g.R], ['Creature', g.D], ['Beacon', g.B]]) if (dem(id, t) !== n) sai('K2', `${id}: ${dem(id, t)} marker ${t}, map.md ghi ${n}`);
    const nH = dem(id, 'Hazard'), [a, b] = G.soH[g.loai], loaiH = [...new Set((hz[id] || []).map((h) => h.HazardProfileID))].sort();
    if (nH < a || nH > b) sai('K2', `${id}: ${nH} marker Hazard, map.md cho ${a} đến ${b}`);
    if (loaiH.join() !== [...g.H].sort().join()) sai('K2', `${id}: hazard ${loaiH.join(', ') || 'không'}, map.md cho ${g.H.join(', ') || 'không'}`);
    if (c.ChunkType !== g.loai || c.RiskTag !== G.rui[g.loai]) sai('K2', `${id}: loại hoặc rủi ro sai`);
    if (c.DepthTags.join() !== g.khu.join()) sai('K2', `${id}: DepthTags ${c.DepthTags.join()}, map.md ghi ${g.khu.join()}`);
  }
  for (const c of J.ChunkDefinition) if (!c.IsAnchor && !c.ClusterID && !G.chunk[c.MirrorOf ?? c.ChunkDefinitionID]) sai('K2', `Chunk lạ ${c.ChunkDefinitionID}`);
  if (dem('AN-EMBER', 'Resource') !== 6 || dem('AN-EMBER', 'Creature') !== 1 || dem('AN-EMBER', 'Hazard') !== 0 || cong['AN-EMBER']?.length !== 4) sai('K2', 'Ember Mooring phải có 6 tài nguyên, 1 Driftlife, 0 hazard, mở bốn phía');
  if ([...(cong['AN-CINDER'] || [])].sort().join('') !== 'ESW') sai('K2', 'Lối vào Cinder phải mở tây, đông, nam');
  const oCum = J.GeneratorSettings.Clusters.flatMap((c) => c.Cells.map((q) => q.ChunkID)), phanCum = J.ChunkDefinition.filter((c) => c.ClusterID);
  if ([...oCum].sort().join() !== phanCum.map((c) => c.ChunkDefinitionID).sort().join()) sai('K2', 'GeneratorSettings.Clusters không khớp các chunk có ClusterID');
  for (const c of phanCum) if (c.RiskTag !== G.rui[c.ChunkType]) sai('K2', `${c.ChunkDefinitionID}: rủi ro ${c.RiskTag}, loại ${c.ChunkType} phải là ${G.rui[c.ChunkType]}`);
  for (const c of J.GeneratorSettings.Clusters) for (const [t, loai] of [['ResourceNode', 'Resource'], ['CreatureDefinition', 'Creature']]) { const can = J.SpawnEntryScope.filter((s) => s.ClusterID === c.ClusterID).map((s) => J.SpawnEntry.find((e) => e.SpawnEntryID === s.SpawnEntryID)).filter((e) => e.ContentType === t).reduce((s, e) => s + e.MinCount, 0), co = c.Cells.reduce((s, q) => s + dem(q.ChunkID, loai), 0); if (!can || co < can) sai('K2', `${c.ClusterID}: ${co} marker ${loai}, nội dung cố định cần ${can}`); }
  for (const k of J.Connector) { const p = Object.keys(PHIA).find((q) => PHIA[q] === k.Facing); if (!p || k.Position.join() !== TAM[p].join() || k.PassageWidth !== 8) sai('K2', `${k.ConnectorID}: vị trí, hướng hoặc bề rộng cổng sai`); }
  const L0 = J.LayerVisualProfile.find((l) => l.LayerID === 'L0').HeightRange[0]; for (const c of J.ChunkDefinition) for (const o of c.Obstacles) if (!(o.Height > 0 && o.Height < L0)) sai('K2', `${c.ChunkDefinitionID} ${o.ObstacleID}: cao ${o.Height} u, phải trên 0 và dưới lớp L0 (${L0} u)`);
  { const v = theo['AN-CINDER'].Obstacles.filter((o) => o.Role === 'Interior' || o.ObstacleID === 'V2').map(bao), w = Math.max(...v.map((b) => b[2])) - Math.min(...v.map((b) => b[0])), h = Math.min(24, Math.max(...v.map((b) => b[3]))) - Math.min(...v.map((b) => b[1])); if (Math.abs(w - 32) > 0.05 || Math.abs(h - 16) > 0.05) sai('K2', `Vỏ xác Cinder phủ ${vn(w, 2)} x ${vn(h, 2)} u, map.md ghi 32 x 16`); }
  const net = J.ChunkDefinition.map((c) => c.RecognitionMark); if (new Set(net).size !== net.length || net.some((s) => !s)) sai('K2', 'Mỗi chunk phải có một nét nhận ra riêng');

  // K3 tới K7 từng chunk
  for (const c of J.ChunkDefinition) {
    const id = c.ChunkDefinitionID, ds = c.Obstacles, mo = cong[id] || [], ms = mk[id] || [], hs = hz[id] || [], truoc = loi.length;
    // K3 mép chunk
    for (const o of ds) {
      const b = bao(o), n = { W: -b[0], E: b[2] - 40, S: -b[1], N: b[3] - 24 };
      for (const p in n) if (n[p] > NHO + 0.01) sai('K3', `${id} ${o.ObstacleID}: nhô qua ranh ${p} ${vn(n[p], 2)} u, tối đa 1`);
      for (const p of mo) if (cach(o, hop(...CUA[p])).d <= 0) sai('K3', `${id} ${o.ObstacleID}: lấn vào cổng ${p}`);
    }
    for (const p of ['W', 'E', 'N', 'S']) if (!mo.includes(p)) {
      const L = p === 'W' || p === 'E' ? 24 : 40; let ho = null;
      for (let t = 0; t <= L; t += 0.125) { const q = { W: [0, t], E: [40, t], N: [t, 24], S: [t, 0] }[p]; if (!ds.some((o) => sdf(o, ...q) <= 0.01)) { ho = q; break; } }
      if (ho) sai('K3', `${id}: phía ${p} phải đóng nhưng hở ở [${ho.map((v) => vn(v, 1)).join(' ')}]`);
    }
    // vật cản gần ranh mở phải thuộc khối ôm góc chunk, nếu không thì cách ranh ít nhất 4 u
    const cum = ds.map((_, i) => i), tim = (i) => (cum[i] === i ? i : (cum[i] = tim(cum[i])));
    for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) if (cach(ds[i], ds[j]).d <= 0.01) cum[tim(i)] = tim(j);
    for (const p of mo) {
      const goc = { W: [[0, 0], [0, 24]], E: [[40, 0], [40, 24]], N: [[0, 24], [40, 24]], S: [[0, 0], [40, 0]] }[p];
      ds.forEach((o, i) => { const b = bao(o), d = { W: b[0], E: 40 - b[2], S: b[1], N: 24 - b[3] }[p]; if (d >= 4 - 0.01) return; if (!ds.some((q, j) => tim(j) === tim(i) && goc.some((g) => sdf(q, ...g) <= 0.01))) sai('K3', `${id} ${o.ObstacleID}: cách ranh mở ${p} ${vn(d, 2)} u mà không dính góc chunk`); });
    }
    // K4 khe
    const khe = kheHep(ds, 3); for (const k of khe.loi) sai('K4', `${id}: khe ${k.a} và ${k.b} rộng ${vn(k.d, 2)} u, cần 3`);
    const L = do1(luoi(0, 0, 40, 24), [...ds, ...khung(mo)]), tu = mo.map((p) => TRONG[p]);
    const Lm = do1(luoi(-2, -2, 42, 26), [...ds, ...['W', 'E', 'N', 'S'].filter((p) => !mo.includes(p)).map((p) => ({ W: hop(-3, -3, 0, 27), E: hop(40, -3, 43, 27), N: hop(-3, 24, 43, 27), S: hop(-3, -3, 43, 0) }[p]))]), tm = tu.map((q) => Lm.at(...q)), hoc = hocHep(Lm, tm), tach = hepTrong(Lm, tm);
    if (tach) sai('K4', `${id}: khoảng quanh [${dVi(tach)}] chỉ vào được qua khe dưới 3 u`);
    if (hoc.sau > 1.5) sai('K4', `${id}: hốc hẹp sâu ${vn(hoc.sau, 2)} u ở [${hoc.tai.map((v) => vn(v, 1)).join(' ')}]`);
    // K5 lối chính
    const chinh = loiRong(L, tu); if (chinh < 6) sai('K5', `${id}: lối nối các cổng chỉ rộng ${vn(chinh, 2)} u, cần 6`);
    // K6 marker
    const main = vung(L, 1.5, tu.map((q) => L.at(...q)));
    const toi = (x, y) => { for (let a = -1.5; a <= 1.5; a += O) for (let b = -1.5; b <= 1.5; b += O) if (Math.hypot(a, b) <= 1.5) { const k = L.at(x + a, y + b); if (k >= 0 && main[k]) return true; } return false; };
    for (const m of ms) {
      const [x, y] = m.LocalPosition, ten = m.SpawnMarkerID;
      if (m.MarkerType === 'Hazard') continue;
      const ho = Math.min(...ds.map((o) => sdf(o, x, y)), 99); if (ho < 0.6) sai('K6', `${ten}: nằm trong hoặc sát vật cản, hở ${vn(ho, 2)} u`);
      for (const o of ds) for (let s = 0; s <= o.Height - 1; s += 0.1) if (sdf(o, x - s * Math.SQRT1_2, y - s * Math.SQRT1_2) < 0) { sai('K6', `${ten}: bị ${o.ObstacleID} cao ${vn(o.Height, 1)} u che hết khi nhìn từ camera`); break; }
      if (x < 2 || y < 2 || x > 38 || y > 22) sai('K6', `${ten}: cách ranh chunk dưới 2 u`);
      if (!toi(x, y)) sai('K6', `${ten}: không tới được bằng lối rộng 3 u`);
      for (const n of ms) if (n !== m && n.MarkerType !== 'Hazard') { const d = Math.hypot(x - n.LocalPosition[0], y - n.LocalPosition[1]); if (d < Math.max(m.MinSpacing, n.MinSpacing) - 0.001) sai('K6', `${ten} và ${n.SpawnMarkerID}: cách ${vn(d, 2)} u, cần ${m.MinSpacing}`); }
      for (const h of hs) { const d = cachVung(h, P, m.LocalPosition); if (m.MarkerType === 'Resource' && d < 2 - 0.001) sai('K6', `${ten}: cách vùng ${h.HazardPlacementID} ${vn(d, 2)} u, cần 2`); if (m.MarkerType === 'Beacon' && d < 8 - 0.001) sai('K6', `${ten}: Beacon cách ${h.HazardPlacementID} ${vn(d, 2)} u, cần 8`); }
      const tags = m.HabitatTags; if (m.MarkerType === 'Creature' && !c.IsAnchor) { const dien = c.ChunkType === 'LargeWreck' || G.chunk[c.MirrorOf ?? id]?.H.includes('H02'), vun = c.ChunkType === 'OpenArea' || c.ChunkType === 'CreatureNest'; if (dien && !tags.includes('PoweredWreck')) sai('K6', `${ten}: thiếu tag PoweredWreck`); if (vun && !tags.includes('SmallDebris')) sai('K6', `${ten}: thiếu tag SmallDebris`); }
    }
    for (const p of J.OxygenCachePoint.filter((q) => q.ChunkID === id)) {
      const [x, y] = p.LocalPosition, ho = Math.min(...ds.map((o) => sdf(o, x, y)), 99);
      if (ho < 1.5 || !toi(x, y)) sai('K6', `${p.OxygenCachePointID}: Oxygen Cache sát vật cản (hở ${vn(ho, 2)} u) hoặc không tới được bằng lối rộng 3 u`);
    }
    const rs = ms.filter((m) => m.MarkerType === 'Resource'); if (!c.IsAnchor || rs.length) for (const m of rs) { const n = rs.filter((q) => q !== m && Math.hypot(q.LocalPosition[0] - m.LocalPosition[0], q.LocalPosition[1] - m.LocalPosition[1]) <= 4.001).length; if (n < 1) sai('K6', `${m.SpawnMarkerID}: đứng lẻ, cụm cần 2 đến 3 node trong 4 u`); if (n > 2) sai('K6', `${m.SpawnMarkerID}: cụm quá 3 node`); }
    for (const h of hs) if (h.HazardProfileID === 'H02') { const g = rs.filter((m) => cachVung(h, P, m.LocalPosition) <= 4).length; if (!g) sai('K6', `${h.HazardPlacementID}: không có node nào trong 2 đến 4 u, thiếu mặt cơ hội`); }
    // K7 hazard và lối né
    let ne = null, neBen = null;
    for (const h of hs) {
      const ten = h.HazardPlacementID, m = mkId[h.SpawnMarkerID], dai = daiHz(h);
      if (!hs.some((q) => q.SpawnMarkerID === h.SpawnMarkerID && q.Start.join() === m.LocalPosition.join())) sai('K7', `${ten}: Start khác LocalPosition của marker`);
      if (h.HazardProfileID === 'H01') {
        if ([h.Start, h.End].some((p) => p[0] < 1 || p[0] > 39 || p[1] < 1 || p[1] > 23)) sai('K7', `${ten}: đường trôi ra ngoài chunk`);
        const v = Math.min(...latH01(h, 0.25).map((p) => Math.min(...ds.map((o) => sdf(o, ...p))))); if (v < P.H01.Radius) sai('K7', `${ten}: đường trôi cắt vật cản (hở ${vn(v, 2)} u)`);
        // né ngang: dọc đường trôi luôn có một bên trống đủ 3 u
        const ux = (h.End[0] - h.Start[0]) / dai, uy = (h.End[1] - h.Start[1]) / dai; let it = Infinity;
        for (const p of latH01(h, 0.5)) { const ben = [1, -1].map((s) => { let t = P.H01.Radius; while (t < 12 && Math.min(...ds.map((o) => sdf(o, p[0] - uy * s * t, p[1] + ux * s * t)), 9) > 0 && p[0] - uy * s * t > 0 && p[0] - uy * s * t < 40 && p[1] + ux * s * t > 0 && p[1] + ux * s * t < 24) t += 0.1; return t - P.H01.Radius; }); it = Math.min(it, Math.max(...ben)); }
        neBen = it; if (it < 3) sai('K7', `${ten}: có chỗ không né ngang được, bên trống nhất chỉ ${vn(it, 2)} u`);
      }
      if (h.HazardProfileID === 'H02') { if (dai < 4 - 0.01 || dai > 8.01) sai('K7', `${ten}: tia dài ${vn(dai, 2)} u, cần 4 đến 8`); const d = Math.min(...ds.map((o) => sdf(o, ...h.Start))); if (Math.abs(d) > 0.3) sai('K7', `${ten}: đầu cáp không bám vật cản (lệch ${vn(d, 2)} u)`); }
      if (h.HazardProfileID === 'H03') { const g = (Math.atan2(h.End[1] - h.Start[1], h.End[0] - h.Start[0]) * 180) / Math.PI; if (Math.abs(dai - P.H03.Length) > 0.01 || Math.abs(g / 45 - Math.round(g / 45)) > 1e-3) sai('K7', `${ten}: luồng phải dài ${P.H03.Length} u và theo 8 hướng`); const d = Math.min(...ds.map((o) => sdf(o, ...h.Start))); if (Math.abs(d) > 0.5) sai('K7', `${ten}: miệng ống không bám vật cản (lệch ${vn(d, 2)} u)`); }
      if (h.HazardProfileID !== 'H01') { const [ax, ay] = h.Start, n = 20; let xuyen = 0; for (let i = 2; i < n - 1; i++) { const x = ax + ((h.End[0] - ax) * i) / n, y = ay + ((h.End[1] - ay) * i) / n; if (ds.some((o) => sdf(o, x, y) < -0.05)) xuyen++; } if (xuyen) sai('K7', `${ten}: vùng tác động đi xuyên vật cản`); }
    }
    if (hs.length) { // mọi hazard bật cùng lúc, mảnh trôi ở từng vị trí trên đường của nó, trừ hai phương án chung một marker
      const nhom = {}; for (const h of hs) (nhom[h.SpawnMarkerID] ||= []).push(h);
      const to = Object.values(nhom).reduce((a, g) => a.flatMap((x) => g.map((h) => [...x, h])), [[]]); ne = Infinity;
      for (const bo of to) { const T = do1(chep(L), bo.filter(dangTia).map((h) => vungHz(h, P))), troi = bo.filter((h) => h.HazardProfileID === 'H01'); for (const p of troi.length ? latH01(troi[0]) : [null]) ne = Math.min(ne, loiRong(p ? do1(chep(T), [tron(...p, P.H01.Radius)]) : T, tu)); }
      if (ne < 3) sai('K7', `${id}: khi hazard bật, lối né chỉ rộng ${vn(ne, 2)} u, cần 3`);
    }
    bang.push([id, c.ChunkName, mo.join(''), `${dem(id, 'Resource')}/${dem(id, 'Creature')}/${dem(id, 'Hazard')}/${dem(id, 'Beacon')}`, ds.length, Number.isFinite(khe.nho) ? vn(khe.nho, 2) : 'trên 5', vn(chinh, 2), ne === null ? 'không hazard' : vn(ne, 2), neBen === null ? '-' : vn(neBen, 2), loi.length === truoc ? 'đạt' : 'LỖI']);
  }
  if (nhanh && loi.length) return { loi, canh, ket };

  // K8 mọi cặp chunk có thể đứng cạnh nhau, và cặp chéo góc: khe hai bên ranh
  let capMin = Infinity, soCap = 0;
  const xa = new Map(J.ChunkDefinition.filter((c) => !/-\d+$/.test(c.ChunkDefinitionID)).map((c) => [c.ChunkDefinitionID, c.Obstacles]));
  for (const [a, A] of xa) for (const [b, B] of xa) for (const [dx, dy] of [[40, 0], [0, 24], [40, 24], [-40, 24]]) {
    if (a === b || (!(dx && dy) && (theo[a].MirrorOf ?? a) === (theo[b].MirrorOf ?? b))) continue; soCap++; // bản gốc và bản lật không đứng kề nhau, chỉ gặp nhau chéo góc
    const lay = (ds, x, y) => ds.map((o) => doi(o, x, y)).filter((o) => { const v = bao(o); return dx === 0 || (dx > 0 ? v[2] > 33 && v[0] < 47 : v[2] > -7 && v[0] < 7); }).filter((o) => { const v = bao(o); return dy === 0 || (v[3] > 17 && v[1] < 31); });
    const t = lay(A, 0, 0), u = lay(B, dx, dy), S = new Set(t);
    // chỉ cặp vật cản khác chunk. Vật cản lấp giữa của hai chunk còn lại quanh góc chưa biết nên đây là phép kiểm chặt
    const k = kheHep([...t, ...u], 3, (p, q) => S.has(p) !== S.has(q)); capMin = Math.min(capMin, k.nho);
    if (k.trong.length) { // hai chunk dính nhau thành một khối: soi xem khe hẹp có dẫn vào đâu không
      const x0 = dx < 0 ? -40 : 0, W2 = dx ? 80 : 40, H2 = dy ? 48 : 24, che = dx && dy ? (dx > 0 ? [hop(41, 0, 80, 23), hop(0, 25, 39, 48)] : [hop(-40, 0, -1, 23), hop(1, 25, 40, 48)]) : [];
      const t2 = hepTrong(do1(luoi(x0, 0, x0 + W2, H2), [...A, ...B.map((o) => doi(o, dx, dy)), ...che], 3)); if (t2) sai('K8', `${a} cạnh ${b} (${dx ? (dy ? 'chéo góc' : 'đông tây') : 'nam bắc'}): khoảng quanh [${dVi(t2)}] chỉ vào được qua khe dưới 3 u`);
    }
    for (const e of k.loi) sai('K8', `${a} cạnh ${b} (${dx ? (dy ? 'chéo góc' : 'đông tây') : 'nam bắc'}): khe ${e.a} và ${e.b} chỉ ${vn(e.d, 2)} u`);
  }
  ket.soDo.capChunk = { soCap, capMin };

  // K9 map ghép
  const rong = J.TempValues.find((t) => t.Table === 'ExtractionProfile' && t.Field === 'CorridorWidth')?.Value ?? J.ExtractionProfile[0].CorridorWidth;
  if (!(rong > 0)) sai('K9', 'Không có bề rộng Recovery Corridor');
  const LM = J.MapLayout.find((m) => m.GenerationMode === 'AnchoredProcedural'), RX = LM.GridColumns * 40, R0 = J.MapBounds.PlayArea.Min[1], RZ = R0 + LM.GridRows * 24;
  const dungMap = (o) => { const ds = [hop(-rong - 4, R0 - 4, -rong, RZ + 4), hop(-rong - 4, R0 - 4, RX + 12, R0), hop(-rong - 4, RZ, RX + 12, RZ + 4), hop(RX, R0, RX + 12, RZ)]; for (const [k, id] of Object.entries(o)) { const [x, y] = k.split(',').map(Number); for (const b of theo[id].Obstacles) ds.push({ ...doi(b, x * 40, y * 24), ObstacleID: `${id}:${b.ObstacleID}` }); } for (const l of J.Landmark) for (const b of l.Obstacles || []) ds.push({ ...doi(b, ...l.Position), ObstacleID: `${l.LandmarkID}:${b.ObstacleID}` }); return ds; };
  const doMap = (o, ten, day) => {
    const ds = dungMap(o), k = kheHep(ds, 3); for (const e of k.loi) sai('K9', `${ten}: khe ${e.a} và ${e.b} chỉ ${vn(e.d, 2)} u`);
    // bu: Recovery Corridor rộng đúng 6 u, tâm rơi vào ranh ô lưới nên đọc thấp nửa ô. Trong map không bù.
    const L = do1(luoi(-rong, R0, RX, RZ), ds), goc = L.at(-rong / 2, 36), bu = { ...L, c: L.c.map((v, q) => (L.xy(q)[0] < 0 ? v + O / 2 : v)) }, v3 = vung(bu, 2.95, [goc]), v15 = vung(L, 1.5, [goc]), v0 = vung(L, R_NGUOI, [goc]);
    for (const [a, p, b, q, mo] of congLech(o, cong)) sai('K9', `${ten}: cổng lệch, ${a} phía ${p} và ${b} phía ${q}, chỉ ${mo} mở nên bên đó thành ngõ cụt`);
    const g = kiemDoThi(o, cong); if (g.den !== g.tong) sai('K9', `${ten}: ${g.tong - g.den} chunk không về được Corridor`); if (g.vong < 1) sai('K9', `${ten}: không có đường vòng`); if (!g.cotTayMo) sai('K9', `${ten}: cột 1 có chunk đóng phía hành lang`);
    for (const c of Object.keys(o)) { const [x, y] = c.split(',').map(Number); for (const m of g.ke(c)) { const [a, b] = m.split(',').map(Number), q = [a === x ? x * 40 + 20.1 : Math.max(a, x) * 40 + 0.1, b === y ? y * 24 + 12.1 : Math.max(b, y) * 24 + 0.1]; if (!v3[L.at(...q)]) sai('K9', `${ten}: cổng giữa ${o[c]} và ${o[m]} không nối với Corridor bằng lối 6 u`); } }
    for (const [c, id] of Object.entries(o)) { const [x, y] = c.split(',').map(Number); for (const m of mk[id] || []) if (m.MarkerType !== 'Hazard') { const px = x * 40 + m.LocalPosition[0], py = y * 24 + m.LocalPosition[1]; let t = false; for (let a = -1.5; a <= 1.5; a += O) for (let b = -1.5; b <= 1.5; b += O) if (Math.hypot(a, b) <= 1.5) { const q = L.at(px + a, py + b); if (q >= 0 && v15[q]) t = true; } if (!t) sai('K9', `${ten}: ${m.SpawnMarkerID} không về được Corridor bằng lối 3 u`); } }
    const cinder = J.Landmark.find((l) => l.LandmarkType === 'Story'), cua = [cinder.Position[0], cinder.Position[1] - 3.1]; if (!v3[L.at(...cua)]) sai('K9', `${ten}: không tới được cửa Cinder bằng lối 6 u`);
    let tuDo = 0, kin = 0; for (let q = 0; q < v0.length; q++) if (L.c[q] >= R_NGUOI) { if (v0[q]) tuDo++; else kin++; }
    const t2 = hepTrong(L, [goc]); if (t2) sai('K9', `${ten}: khoảng quanh [${dVi(t2)}] chỉ vào được qua khe dưới 3 u`);
    const h = day ? hocHep(L, [goc]) : null; if (h && h.sau > 1.5) sai('K9', `${ten}: hốc hẹp sâu ${vn(h.sau, 2)} u ở [${h.tai.map((v) => vn(v, 1)).join(' ')}]`);
    return { L, khe: k.nho, g, vaoDuoc: tuDo * O * O, kin: kin * O * O, ds, cua, hoc: h };
  };
  const F = J.FallbackLayout, o = Object.fromEntries(F.Cells.map((c) => [c.GridPosition.join(','), c.ChunkID]));
  const thay = Object.fromEntries(F.GddOverrides.map((t) => [t.GridPosition.join(','), t]));
  for (const [k, id] of Object.entries(G.duPhong)) { const t = thay[k]; if (o[k] !== id && !(t && t.ChunkID === o[k])) sai('K9', `Map dự phòng ô ${k}: ${o[k]}, map.md ghi ${id}, không có dòng GddOverrides giải thích`); else if (t && t.GddChunkID !== id) canh.push(`GddOverrides ô ${k} đã cũ: map.md giờ ghi ${id}`); else if (t) canh.push(`Map dự phòng ô ${k} dùng ${t.ChunkID} thay ${id} của map.md: ${t.Reason}`); }
  if (new Set(Object.values(o)).size !== Object.keys(o).length) sai('K9', 'Map dự phòng dùng một chunk hai lần');
  for (const [k, id] of Object.entries(o)) { const c = theo[id], kv = J.GeneratorSettings.ColumnDepthTags[+k.split(',')[0]]; if (!c.DepthTags.includes(kv)) sai('K9', `Map dự phòng: ${id} không được đặt ở khu ${kv}`); }
  for (const l of congLech(G.duPhong, cong)) canh.push(`Bảng map dự phòng trong map.md mục 6.4 lệch cổng: ${l[0]} phía ${l[1]} và ${l[2]} phía ${l[3]}, chỉ ${l[4]} mở`);
  const soO = LM.GridColumns * LM.GridRows; if (Object.keys(o).length !== soO) sai('K9', `Map dự phòng phải đủ ${soO} ô`);
  F.BeaconMarkerIDs.forEach((b, i) => { const c = Object.entries(o).find(([, v]) => v === mkId[b]?.ChunkID), [tu, den] = J.GeneratorSettings.BeaconColumns[i] ?? [1, 0], x = c && +c[0].split(',')[0]; if (mkId[b]?.MarkerType !== 'Beacon' || !c || x < tu || x > den) sai('K9', `Beacon map dự phòng ${b} phải ở cột ${tu + 1} đến ${den + 1}`); });
  if (!(J.GeneratorSettings.BeaconMinColumnGap >= 2)) sai('K9', `BeaconMinColumnGap = ${J.GeneratorSettings.BeaconMinColumnGap}, map.md 3.7 ghi hai Beacon cách ít nhất 2 cột`);
  { const cb = F.BeaconMarkerIDs.map((b) => +(Object.entries(o).find(([, v]) => v === mkId[b]?.ChunkID)?.[0].split(',')[0] ?? NaN)); cb.forEach((x, i) => { if (cb.slice(0, i).some((y) => Math.abs(x - y) < 2)) sai('K9', `Beacon map dự phòng ở cột ${cb.map((c) => c + 1).join(', ')}, phải cách nhau ít nhất 2 cột`); }); }
  if (F.BeaconMarkerIDs.length !== J.GeneratorSettings.BeaconColumns.length) sai('K9', `Map dự phòng có ${F.BeaconMarkerIDs.length} Beacon, cần ${J.GeneratorSettings.BeaconColumns.length}`);
  if (loi.some((e) => e.ma === 'K9')) return { loi, canh, ket };
  if (Object.keys(G.duPhong).length !== soO) sai('K9', `Bảng map dự phòng ở map.md mục 6.4 có ${Object.keys(G.duPhong).length} ô, cần ${soO}`);
  const M = doMap(o, 'Map dự phòng', true), viTri = (id) => { const c = Object.entries(o).find(([, v]) => v === mkId[id].ChunkID)[0].split(',').map(Number), p = mkId[id].LocalPosition; return [c[0] * 40 + p[0], c[1] * 24 + p[1]]; };
  // hazard đang bật trên map dự phòng: lối 3 u tới mọi chunk và cửa Cinder ở mọi thời điểm
  const bat = F.ActiveHazardPlacementIDs.map((id) => { const h = hzId[id]; if (!h) { sai('K9', `Hazard bật không có: ${id}`); return null; } const c = Object.entries(o).find(([, v]) => v === mkId[h.SpawnMarkerID].ChunkID)[0].split(',').map(Number), d = (p) => [p[0] + c[0] * 40, p[1] + c[1] * 24]; return { ...h, Start: d(h.Start), End: d(h.End) }; }).filter(Boolean);
  const tam = Object.keys(o).flatMap((c) => M.g.ke(c).map((m) => { const [x, y] = c.split(',').map(Number), [a, b] = m.split(',').map(Number); return [a === x ? x * 40 + 20.1 : Math.max(a, x) * 40 + 0.1, b === y ? y * 24 + 12.1 : Math.max(b, y) * 24 + 0.1]; }));
  const T = do1(chep(M.L), bat.filter(dangTia).map((h) => vungHz(h, P))), troi = bat.filter((h) => h.HazardProfileID === 'H01').map((h) => latH01(h)); let lat = 0;
  for (let i = 0; i < Math.max(1, ...troi.map((t) => t.length)); i++) { const S = do1(chep(T), troi.map((t) => tron(...t[i % t.length], P.H01.Radius))), v = vung(S, 1.5, [S.at(-rong / 2, 36)]); lat++; if (![...tam, M.cua].every((p) => v[S.at(...p)])) { sai('K9', `Map dự phòng: ở lát ${i}, hazard bật chặn hết lối 3 u`); break; } }
  for (const id of F.BeaconMarkerIDs) for (const h of bat) { const d = cachVung(h, P, viTri(id)); if (d < 8) sai('K9', `${id} cách hazard bật ${h.HazardPlacementID} ${vn(d, 2)} u, cần 8`); }
  // nội dung mẫu
  const S = F.SpawnSample, cot = (id) => +Object.entries(o).find(([, v]) => v === id)[0].split(',')[0];
  for (const s of S) { const m = mkId[s.SpawnMarkerID]; if (!m || !Object.values(o).includes(m.ChunkID)) sai('K9', `Nội dung mẫu trỏ marker không có trên map: ${s.SpawnMarkerID}`); else if ((m.MarkerType === 'Creature') !== (s.ContentType === 'CreatureDefinition')) sai('K9', `${s.SpawnMarkerID}: nội dung sai loại marker`); else if (s.ContentID === 'DL-G05' && !m.HabitatTags.includes('PoweredWreck')) sai('K9', `${s.SpawnMarkerID}: Arc Eel cần PoweredWreck`); }
  let nR = 0, nD = 0, tR = 0, tD = 0; const SP = J.SpawnProfile[0];
  for (const kv of ['Near', 'Mid', 'Far']) {
    const ds = Object.entries(o).filter(([k, x]) => x !== 'AN-EMBER' && !theo[x].ClusterID && J.GeneratorSettings.ColumnDepthTags[+k.split(',')[0]] === kv).map(([, x]) => x), he = SP[`DensityMultiplier${kv}`];
    const co = (dl) => S.filter((s) => (s.ContentType === 'CreatureDefinition') === dl && ds.includes(mkId[s.SpawnMarkerID]?.ChunkID)).length, mk = (loai) => ds.reduce((s, x) => s + dem(x, loai), 0);
    const r = co(false), d = co(true), mr = mk('Resource'), md = mk('Creature'), cr = Math.round(mr * SP.ResourceMarkerFillRatio * he), cd = Math.round(md * SP.CreatureMarkerFillRatio * he);
    if (r !== cr || d !== cd) sai('K9', `Nội dung mẫu khu ${kv}: ${r} tài nguyên, ${d} Driftlife, cần ${cr} và ${cd}`);
    nR += r; nD += d; tR += mr; tD += md;
  }
  const RN = J.SpawnRules[0].RequiredNodes, gan = new Set(Object.entries(o).filter(([k, x]) => x !== 'AN-EMBER' && RN.DepthTags.includes(J.GeneratorSettings.ColumnDepthTags[+k.split(',')[0]])).map(([, x]) => x));
  for (const { ContentID: id, Count: n } of RN.MinCount) { const co = S.filter((s) => s.ContentID === id && gan.has(mkId[s.SpawnMarkerID]?.ChunkID)).length; if (co < n) sai('K9', `Nội dung mẫu có ${co} ${id} ở khu ${RN.DepthTags.join(', ')}, cần ít nhất ${n}`); }
  // nội dung cố định của Ember Mooring và năm cụm mốc: đúng loại, đủ số, không thêm gì khác
  for (const [ten, trong, loc] of [['Ember Mooring', (x) => x === 'AN-EMBER', (s) => s.ChunkID === 'AN-EMBER'], ...J.GeneratorSettings.Clusters.map((c) => [c.ClusterID, (x) => theo[x].ClusterID === c.ClusterID, (s) => s.ClusterID === c.ClusterID])]) {
    const gom = (ds) => { const n = {}; for (const [id, k] of ds) n[id] = (n[id] || 0) + k; return Object.entries(n).sort().map((e) => e.join(' x ')).join(', '); };
    const can = gom(J.SpawnEntryScope.filter(loc).map((s) => J.SpawnEntry.find((e) => e.SpawnEntryID === s.SpawnEntryID)).map((e) => [e.ContentID, e.MinCount])), co = gom(S.filter((s) => trong(mkId[s.SpawnMarkerID]?.ChunkID ?? 'AN-CINDER')).map((s) => [s.ContentID, 1]));
    if (co !== can) sai('K9', `Nội dung mẫu ở ${ten}: ${co || 'không có'}, cần ${can}`);
  }
  const D = quang(M.L, [0.1, 36.1]), veR = (p) => { const E = quang(M.L, p); let m = Infinity; for (let y = R0 + 0.1; y < RZ; y += 0.5) m = Math.min(m, E([-0.1, y])); return m; };
  const moc = [['Cửa Station Cinder', M.cua], ...F.BeaconMarkerIDs.map((b) => [`Beacon ${b}`, viTri(b)]), ...J.MapBounds.DepthColumns.map((c) => [`Cuối khu ${c.DepthTag}, y = 36`, [Math.min(c.MaxX, RX - 2), 36]])];
  ket.soDo.duPhong = { ...M, lat, tR, tD, nR, nD, moc: moc.map(([t, p]) => [t, p, D(p), veR(p)]) };

  // K10 Station Cinder
  const C = J.CinderScene, w = C.Walls, cd = Object.fromEntries(C.Doors.map((d) => [d.DoorID, d])), daMo = (mo) => [...w, ...C.Props.filter((p) => p.Collides).map((p) => p.Collider), ...C.Doors.filter((d) => !mo.includes(d.DoorID)).map((d) => d.Collider)];
  const diem = (p) => `(${String(p[0]).replace('.', ',')}, ${String(p[1]).replace('.', ',')})`;
  for (const it of [...C.Beacons, ...C.Props]) if (it.PositionSource === 'map.md 6.5' && !G.cinder.includes(diem(it.Position))) sai('K10', `${it.BeaconID || it.PropID}: ${diem(it.Position)} không có trong map.md mục 6.5`);
  const Zc = Object.fromEntries(C.Zones.map((z) => [z.ZoneID, z])), BC = [['Chưa mở gì', [], ['C1', 'C2', 'C3']], ['Mở D1', ['D1'], ['C1', 'C2', 'C3', 'C5']], ['Mở D1, D2', ['D1', 'D2'], ['C1', 'C2', 'C3', 'C5', 'C6']], ['Hạ boss', ['D1', 'D2', 'D3'], ['C1', 'C2', 'C3', 'C5', 'C6', 'C7']]];
  ket.soDo.cinder = [];
  for (const [ten, mo, can] of BC) {
    const K = do1(luoi(0, 0, 64, 24), [...daMo(mo), hop(-3, -3, 0, C.ExitGap[0]), hop(-3, C.ExitGap[1], 0, 27), hop(-3, -3, 67, 0), hop(-3, 24, 67, 27), hop(64, -3, 67, 27)]), v = vung(K, 1.35, [K.at(0.4, 6.1)]), den = Object.keys(Zc).filter((z) => v[K.at(...Zc[z].Probe)]).sort();
    if (den.join() !== can.join()) sai('K10', `Cinder "${ten}": tới được ${den.join(', ')}, cần ${can.join(', ')}`);
    ket.soDo.cinder.push([ten, den.join(', '), vn(loiRong(K, [[0.4, 6.1], ...can.map((z) => Zc[z].Probe)]), 2)]);
    if (mo.length === 3) {
      for (const p of C.Openings) { const d = rongLoi(sdf, daMo(mo).concat(hop(-3, -3, 0, C.ExitGap[0]), hop(-3, C.ExitGap[1], 0, 27)), p); if (Math.abs(Math.hypot(p.To[0] - p.From[0], p.To[1] - p.From[1]) - p.Width) > 0.01 || d < p.Width - 0.01 || d < 3 - 0.01) sai('K10', `Cinder ${p.OpeningID}: ghi rộng ${vn(p.Width)} u, đo được ${vn(d, 2)} u, tối thiểu 3`); }
      for (const it of [...C.Beacons, ...C.Props]) { const [x, y] = it.Position; let t = false; const R = 2 + (it.Collider?.Radius || 0); for (let a = -R; a <= R; a += O) for (let b = -R; b <= R; b += O) if (Math.hypot(a, b) <= R) { const q = K.at(x + a, y + b); if (q >= 0 && v[q]) t = true; } if (!t) sai('K10', `Cinder ${it.BeaconID || it.PropID}: không tới được trong 2 u`); }
      for (const h of C.HazardPlacement) { const d = daiHz(h); if (h.HazardProfileID === 'H02' && (d < 4 || d > 8)) sai('K10', `${h.HazardPlacementID}: tia dài ${vn(d, 2)}`); for (const p of latH01(h, 0.25)) if (h.HazardProfileID === 'H01' && Math.min(...w.map((o) => sdf(o, ...p))) < 0.75) { sai('K10', `${h.HazardPlacementID}: cắt vách`); break; } }
      const h1 = C.HazardPlacement.filter((h) => h.HazardProfileID === 'H01'), Q = do1(chep(K), [...h1.map((h) => thanh(h.Start, h.End, 2)), ...h1.flatMap((h) => [tron(...h.Start, 1), tron(...h.End, 1)]), ...C.HazardPlacement.filter(dangTia).map((h) => vungHz(h, P))]);
      const n = loiRong(Q, [[0.4, 6.1], [22.1, 7.2], [39.1, 6.1], [54.1, 6.1], Zc.C7.Probe]); if (n < 2 * R3U) sai('K10', `Cinder: lối né khi mọi hazard bật chỉ ${vn(n, 2)} u`); ket.soDo.cinderNe = n;
    }
  }
  if (nhanh) return { loi, canh, ket };

  // K11 ghép theo seed
  let lanDau = 0, duPhong = 0, tongLan = 0; const khac = new Set(), khoSeed = [];
  for (let s = 1; s <= soSeed; s++) { const r = ghep(J, s); if (!r) { duPhong++; continue; } if (r.lan === 1) lanDau++; tongLan += r.lan; const t = Object.keys(r.o).sort().map((k) => r.o[k]).join(); khac.add(t); if (khoSeed.length < seedDo) khoSeed.push([s, r]); }
  if (duPhong / soSeed >= 0.01) sai('K11', `${pt(duPhong / soSeed)} seed phải dùng map dự phòng, cần dưới 1%`);
  // Mốc nhìn (map.md 2.11): chunk nào của khu Gần, Giữa cũng có, nằm trong chunk và không nằm dưới vật cản.
  for (const c of J.ChunkDefinition) if (!c.IsAnchor && !c.ClusterID && c.DepthTags.some((t) => t !== 'Far') && !(J.SightMark ?? []).some((v) => v.ChunkID === c.ChunkDefinitionID)) sai('K13', `${c.ChunkDefinitionID}: thiếu mốc nhìn`);
  for (const v of J.SightMark ?? []) { const c = theo[v.ChunkID], [x, y] = v.LocalPosition; if (!c || !['LitWreck', 'Silhouette'].includes(v.Kind) || (v.Kind === 'Silhouette') !== !!v.ContentID || x < 0 || y < 0 || x > 40 || y > 24 || Math.min(...c.Obstacles.map((o) => sdf(o, x, y))) < 1) sai('K13', `${v.SightMarkID}: sai loại, ra ngoài chunk hoặc bị vật cản che`); }
  // Quãng bay trống (map-gap-bon.md): bay đường ngắn nhất từ cửa khí tới 4 ô bất kỳ mỗi khu. Trống là không có điểm khai thác, Driftlife,
  // hazard đang bật, Beacon, Cinder hay cụm mốc trong tầm nhìn. Tầm nhìn là đúng khung hình camera chiếu xuống mặt bay.
  const [CR, CC] = J.Camera[0].ReferenceResolution, NUA_NGANG = J.Camera[0].Size * CR / CC, NUA_DOC = J.Camera[0].Size / Math.sin(J.Camera[0].EulerAngles[0] * Math.PI / 180), TOC = J.PlayerMovement[0].MaxMoveSpeed, trong = [], trongKhu = { Near: [], Mid: [], Far: [] }, trongNhin = [];
  // Mốc nhìn nằm ở L2: lệch theo Parallax và thấp hơn mặt bay, nên tính đúng chỗ hiện trên màn.
  const F2 = J.LayerVisualProfile.find((l) => l.LayerID === 'L2').Parallax, COT = 1 / Math.tan(J.Camera[0].EulerAngles[0] * Math.PI / 180), KHUNG = { f: F2, cot: COT, ngang: NUA_NGANG, doc: NUA_DOC };
  for (const v of J.SightMark ?? []) if (theo[v.ChunkID] && phanLo(v, v.LocalPosition, v.LocalPosition, theo[v.ChunkID].Obstacles, KHUNG) < 0.5) sai('K13', `${v.SightMarkID}: khối của chunk che quá nửa, không lộ ra khi bay ngang`);
  const doTrong = (r, xa, s) => {
    const o = r.o, oCua = Object.fromEntries(Object.entries(o).map(([k, id]) => [id, k.split(',').map(Number)])), dat = (id, p) => [oCua[id][0] * 40 + p[0], oCua[id][1] * 24 + p[1]];
    const nd = raiNoiDung(J, { cells: Object.entries(oCua).map(([chunkId, [col, row]]) => ({ col, row, chunkId })), beaconMarkerIds: r.beacon }, s);
    const diem = [...nd.samples.map((q) => q.SpawnMarkerID), ...r.beacon].map((id) => dat(mkId[id].ChunkID, mkId[id].LocalPosition));
    const vat = [...nd.hazardIds.map((id) => hzId[id]).map((h) => { const c = mkId[h.SpawnMarkerID].ChunkID; return vungHz({ ...h, Start: dat(c, h.Start), End: dat(c, h.End) }, P); }), ...Object.keys(oCua).filter((id) => id === 'AN-CINDER' || theo[id].ClusterID).flatMap((id) => theo[id].Obstacles.map((v) => doi(v, oCua[id][0] * 40, oCua[id][1] * 24)))];
    const L = do1({ ...xa.L, c: new Float32Array(xa.L.c.length).fill(NUA_DOC + 1) }, vat, NUA_DOC + 1), q = rngTu(s);
    // khối lớn tính theo cạnh hẹp của khung hình, điểm nhỏ tính đúng khung hình xoay 45 độ
    const thay = ([x, y]) => L.c[L.at(x, y)] <= NUA_DOC || diem.some(([a, b]) => Math.abs(a - x - b + y) * Math.SQRT1_2 <= NUA_NGANG && Math.abs(a - x + b - y) * Math.SQRT1_2 <= NUA_DOC);
    // Chỉ tính mốc lộ ra ít nhất một nửa hình. Nhớ theo ô 1 u cho nhanh.
    const mocNhin = (J.SightMark ?? []).filter((v) => oCua[v.ChunkID] && J.GeneratorSettings.ColumnDepthTags[oCua[v.ChunkID][0]] !== 'Far').map((v) => ({ v, tam: dat(v.ChunkID, v.LocalPosition), nho: new Map() }));
    const khoi = Object.keys(oCua).flatMap((id) => theo[id].Obstacles.map((k) => doi(k, oCua[id][0] * 40, oCua[id][1] * 24)));
    const ngam = ([x, y]) => mocNhin.some(({ v, tam, nho }) => {
      if (Math.hypot(tam[0] - x, tam[1] - y) > 16) return false;
      const k = `${Math.round(x)},${Math.round(y)}`; if (!nho.has(k)) nho.set(k, phanLo(v, tam, [Math.round(x), Math.round(y)], khoi, KHUNG) >= 0.5);
      return nho.get(k);
    });
    const ghi = (dai, x) => { trong.push(dai / TOC); trongKhu[J.GeneratorSettings.ColumnDepthTags[Math.min(LM.GridColumns - 1, Math.floor(x / 40))]].push(dai / TOC); };
    for (const kv of ['Near', 'Mid', 'Far']) { const ds = Object.entries(o).filter(([k]) => J.GeneratorSettings.ColumnDepthTags[+k.split(',')[0]] === kv); for (let i = 0; i < 4; i++) {
      const [k, id] = ds[q.int(ds.length)], c = k.split(',').map(Number), p = cong[id][0], [x, y] = TRONG[p]; let dai = 0, daiNhin = 0, truoc = null;
      for (const v of xa.D.duong([c[0] * 40 + x, c[1] * 24 + y])) { const trongDay = truoc && v[0] > 0 && !thay(v), buoc = trongDay && Math.hypot(v[0] - truoc[0], v[1] - truoc[1]); if (trongDay) dai += buoc; else { if (dai) ghi(dai, truoc[0]); dai = 0; } if (trongDay && !ngam(v)) daiNhin += buoc; else { if (daiNhin) trongNhin.push(daiNhin / TOC); daiNhin = 0; } truoc = v; }
      if (dai) ghi(dai, truoc[0]);
      if (daiNhin) trongNhin.push(daiNhin / TOC);
    } }
  };
  let kheMin = Infinity, vongMin = Infinity; const xaCinder = [];
  for (const [s, r] of khoSeed) { const m = doMap(r.o, `Seed ${s}`, true); kheMin = Math.min(kheMin, m.khe); vongMin = Math.min(vongMin, m.g.vong); const D = quang(m.L, [0.1, 36.1]); xaCinder.push(D(m.cua)); doTrong(r, { L: m.L, D }, s); }
  trong.sort((a, b) => a - b); const p90 = trong[Math.floor(0.9 * trong.length)] ?? 0;
  trongNhin.sort((a, b) => a - b); const nhin90 = trongNhin[Math.floor(0.9 * trongNhin.length)] ?? 0;
  if (seedDo >= 6 && nhin90 > 8) sai('K13', `Quãng bay không gặp thứ đáng nhìn P90 là ${vn(nhin90, 1)} giây, tối đa 8`);
  for (const r of J.GeneratorSettings.ReferenceSeeds) { const g = ghep(J, r.Seed), t = g && Object.fromEntries(r.Cells.map((c) => [c.GridPosition.join(','), c.ChunkID])); if (!g || Object.keys(g.o).some((k) => g.o[k] !== t[k]) || g.lan !== r.Attempts || g.beacon.join() !== r.BeaconMarkerIDs.join()) sai('K11', `Seed mẫu ${r.Seed}: JSON không khớp kết quả ghép`); }
  xaCinder.sort((a, b) => a - b); const pv = (p) => xaCinder[Math.min(xaCinder.length - 1, Math.floor(p * xaCinder.length))];
  ket.soDo.seed = { trong: { nhin90, nhinMax: trongNhin.at(-1) ?? 0, n: trong.length, p50: trong[trong.length >> 1], p90, max: trong.at(-1), khu: Object.fromEntries(Object.entries(trongKhu).map(([z, v]) => [z, v.sort((a, b) => a - b)[Math.floor(0.9 * v.length)] ?? 0])) }, soSeed, lanDau, duPhong, tb: tongLan / (soSeed - duPhong), khac: khac.size, seedDo: khoSeed.length, kheMin, vongMin, p10: pv(0.1), p50: pv(0.5), p90: pv(0.9) };
  return { loi, canh, ket };
}

// ---------- in ----------
function inKet(r, chiTiet) {
  const { loi, ket } = r, s = ket.soDo;
  if (ket.bang.length) console.log(`Từng chunk (u). Marker ghi theo thứ tự tài nguyên / Driftlife / hazard / Beacon.\n${bangMd(['Chunk', 'Tên', 'Cổng mở', 'Marker', 'Vật cản', 'Khe hẹp nhất (cần 3)', 'Lối chính (cần 6)', 'Lối né khi hazard bật (cần 3)', 'Né ngang mảnh trôi (cần 3)', 'Kết quả'], ket.bang)}\n`);
  if (s.capChunk) console.log(`Ghép cạnh nhau: ${s.capChunk.soCap} cách đặt hai chunk, khe hẹp nhất qua ranh ${vn(s.capChunk.capMin, 2)} u (cần 3).\n`);
  if (s.duPhong) { const d = s.duPhong; console.log(`Map dự phòng: ${d.g.den}/${d.g.tong} chunk về được Corridor, ${d.g.vong} vòng khép kín không tính Corridor, khe hẹp nhất ${vn(d.khe, 2)} u, hốc hẹp sâu nhất ${vn(d.hoc.sau, 2)} u.\nVùng vào được ${vn(d.vaoDuoc, 0)} u2, vùng kín không vào được ${vn(d.kin, 1)} u2. Lối 3 u còn thông ở cả ${d.lat} lát thời gian của hazard.\nNội dung mẫu ngoài Ember Mooring: ${d.nR}/${d.tR} tài nguyên, ${d.nD}/${d.tD} Driftlife.\n${bangMd(['Từ cửa khí tới', 'Tọa độ', 'Quãng ngắn nhất (u)', 'Giây ở 6 u/s', 'Quãng về Corridor (u)'], d.moc.map(([t, p, a, b]) => [t, p.map((v) => vn(v, 1)).join(' ; ').replace(' ; ', ' và '), vn(a, 0), vn(a / 6, 0), vn(b, 0)]))}\n`); }
  if (s.cinder) console.log(`Station Cinder, lối né khi mọi hazard bật ${vn(s.cinderNe, 2)} u (cần 3).\n${bangMd(['Trạng thái cửa', 'Khu tới được', 'Lối hẹp nhất (u)'], s.cinder)}\n`);
  if (s.seed) { const d = s.seed; console.log(`Ghép theo seed: ${d.soSeed} seed, đạt ngay lần đầu ${pt(d.lanDau / d.soSeed)}, trung bình ${vn(d.tb, 2)} lần thử, phải dùng map dự phòng ${d.duPhong}, ${d.khac} bố cục khác nhau.\nĐo hình học ${d.seedDo} map: khe hẹp nhất ${vn(d.kheMin, 2)} u, ít nhất ${d.vongMin} vòng, quãng tới cửa Cinder p10 / p50 / p90 là ${vn(d.p10, 0)} / ${vn(d.p50, 0)} / ${vn(d.p90, 0)} u.\nQuãng bay không gặp thứ đáng nhìn (tính cả mốc nhìn): P90 ${vn(d.trong.nhin90, 1)} giây (tối đa 8), dài nhất ${vn(d.trong.nhinMax, 1)} giây.\nQuãng bay không gặp thứ đáng dừng, ${d.trong.n} quãng, chỉ ghi số: P50 ${vn(d.trong.p50, 1)} giây, P90 ${vn(d.trong.p90, 1)} giây, dài nhất ${vn(d.trong.max, 1)} giây. P90 theo khu Gần / Giữa / Xa: ${Object.values(d.trong.khu).map((v) => vn(v, 1)).join(' / ')}.\n`); }
  if (r.canh.length) console.log(`Lưu ý, không tính là lỗi:\n${[...new Set(r.canh)].map((c) => `  - ${c}`).join('\n')}\n`);
  if (loi.length) { console.log(`LỖI: ${loi.length}`); for (const e of chiTiet ? loi : loi.slice(0, 40)) console.log(`  [${e.ma}] ${e.s}`); if (!chiTiet && loi.length > 40) console.log(`  ... còn ${loi.length - 40} lỗi, thêm --chi-tiet để xem hết`); } else console.log('KẾT QUẢ: ĐẠT, 0 lỗi');
}
// Ca sai cố ý: mỗi ca sửa một bản sao trong bộ nhớ, cổng phải báo đúng mã lỗi.
export function caHong() {
  // Cửa tròn chỉ còn một trụ: dựng lại trụ đối diện thì hai ca về cửa khí mới có khe để thử.
  const haiTru = (J, x, z) => { const l = J.Landmark.find((v) => v.LandmarkID === 'LM-AIRLOCK'), [t] = l.Obstacles; l.Obstacles = [1, -1].map((d) => ({ ...t, ObstacleID: `P${d}`, Center: [x ?? t.Center[0], d * z] })); };
  const ch = (J, id) => J.ChunkDefinition.find((c) => c.ChunkDefinitionID === id), m0 = (J, id, t) => J.SpawnMarker.find((m) => m.ChunkID === id && m.MarkerType === t);
  const vat = (x, y, w, h) => ({ ObstacleID: 'THU', Shape: 'Box', Center: [x, y], Size: [w, h], Radius: null, RotationDeg: 0, Height: 1.6, Role: 'Interior', Kind: 'Wreck' });
  return [
    ['Bỏ một trường của HazardProfile', 'K1', (J) => { delete J.HazardProfile[0].OxyDamage; }],
    ['Đặt MarkerType ngoài enum', 'K1', (J) => { J.SpawnMarker[0].MarkerType = 'Loot'; }],
    ['Đổi dung lượng Oxy', 'K2', (J) => { J.OxygenProfile[0].OxygenCapacity = 400; }],
    ['Bớt một marker tài nguyên của G-M01', 'K2', (J) => { const m = m0(J, 'G-M01', 'Resource'); J.SpawnMarker.splice(J.SpawnMarker.indexOf(m), 1); const c = ch(J, 'G-M01'); c.SpawnMarkerIDs = c.SpawnMarkerIDs.filter((x) => x !== m.SpawnMarkerID); }],
    ['Mở thêm cổng bắc cho G-H01', 'K2', (J) => { J.Connector.push({ ...J.Connector[0], ConnectorID: 'G-H01:N', ChunkID: 'G-H01', Position: [20, 24], Facing: 90 }); ch(J, 'G-H01').ConnectorIDs.push('G-H01:N'); }],
    ['Bỏ một khối vách bắc của G-M03', 'K3', (J) => { const c = ch(J, 'G-M03'); c.Obstacles = c.Obstacles.filter((o) => o.Role !== 'ClosedSide' || sdf(o, 20, 24) > 0); }],
    ['Thả khối sát ranh mở của G-M04', 'K3', (J) => { ch(J, 'G-M04').Obstacles.push(vat(4, 5, 2, 2)); }],
    ['Đặt khối tạo khe 2 u trong G-M01', 'K4', (J) => { const c = ch(J, 'G-M01'), o = c.Obstacles.find((q) => q.Role === 'Interior'), b = bao(o); c.Obstacles.push(vat(b[2] + 3, (b[1] + b[3]) / 2, 2, 2)); }],
    ['Bịt lòng hẻm của G-H01', 'K5', (J) => { ch(J, 'G-H01').Obstacles.push(vat(30, 12, 2, 12)); }],
    ['Đẩy một marker vào vật cản', 'K6', (J) => { const c = ch(J, 'G-X01'); m0(J, 'G-X01', 'Resource').LocalPosition = [...c.Obstacles[0].Center]; }],
    ['Đẩy điểm Oxygen Cache vào vật cản', 'K6', (J) => { J.OxygenCachePoint.find((p) => p.ChunkID === 'G-X01').LocalPosition = [...ch(J, 'G-X01').Obstacles[0].Center]; }],
    ['Trụ cửa khí lấn vào Corridor', 'K9', (J) => haiTru(J, 0, 2.35), 'lối 6 u'],
    ['Lòng cửa khí chỉ 2,5 u', 'K9', (J) => haiTru(J, null, 1.6), 'khe'],
    ['Đặt Beacon sát hazard', 'K6', (J) => { const h = J.HazardPlacement.find((q) => q.HazardPlacementID.startsWith('G-M01')); m0(J, 'G-M01', 'Beacon').LocalPosition = [h.Start[0] + 10, h.Start[1] + 3]; }],
    ['Kéo dài tia G-H01 bịt hết hẻm', 'K7', (J) => { const h = J.HazardPlacement.find((q) => q.HazardPlacementID.startsWith('G-H01')); h.End = [h.End[0], h.Start[1] + Math.sign(h.End[1] - h.Start[1]) * 8]; }],
    ['Dời đường trôi G-M02 xuyên cánh tàu', 'K7', (J) => { const h = J.HazardPlacement.find((q) => q.HazardPlacementID.startsWith('G-M02') && q.HazardProfileID === 'H01'); h.Start = [2, 12]; h.End = [38, 12]; }, 'cắt vật cản'],
    ['Map dự phòng ghép hai chunk lệch cổng', 'K9', (J) => { // chunk chưa dùng, thiếu đúng cổng mà ô bên cạnh đang mở
      const C = J.FallbackLayout.Cells, T = themBanLat(J), cong = congCua(T), khu = J.GeneratorSettings.ColumnDepthTags, o = Object.fromEntries(C.map((c) => [c.GridPosition.join(), c.ChunkID])), dung = new Set(Object.values(o));
      const thu = (c) => T.ChunkDefinition.find(({ ChunkDefinitionID: id, DepthTags }) => id.startsWith('G-') && !dung.has(id) && DepthTags.includes(khu[c.GridPosition[0]]) && HUONG_DS.some(([p, [dx, dy, q]]) => !cong[id].includes(p) && cong[o[`${c.GridPosition[0] + dx},${c.GridPosition[1] + dy}`]]?.includes(q)));
      const c = C.find((q) => q.ChunkID.startsWith('G-') && thu(q)), moi = thu(c).ChunkDefinitionID;
      J.FallbackLayout.GddOverrides = [{ GridPosition: c.GridPosition, GddChunkID: c.ChunkID, ChunkID: moi, Reason: 'thử' }]; c.ChunkID = moi; }, 'cổng lệch'],
    ['Nội dung mẫu không còn SLV-104', 'K9', (J) => { for (const s of J.FallbackLayout.SpawnSample) if (s.ContentID === 'SLV-104') s.ContentID = 'SLV-105'; }, 'ít nhất 10'],
    ['Cho ghép theo seed nhận cổng lệch', 'K9', (J) => { J.GeneratorSettings.RequireMatchingConnectors = false; }, 'cổng lệch'],
    ['Bịt cửa nam của chunk Cinder ở map dự phòng', 'K5', (J) => { ch(J, 'AN-CINDER').Obstacles.push(vat(20, 5.5, 26, 3)); }],
    ['Đổi bố cục mà không tăng phiên bản', 'K0', (J) => { ch(J, 'G-M04').Obstacles[0].RotationDeg = 40; }],
    ['Kê một tháp cao che node', 'K6', (J) => { const m = m0(J, 'G-M04', 'Resource'); ch(J, 'G-M04').Obstacles.push({ ...vat(m.LocalPosition[0] - 1.6, m.LocalPosition[1] - 1.6, 2, 2), Height: 2.4 + 0.05 }); }, 'che hết'],
    ['Dời Beacon B1 của Cinder', 'K10', (J) => { J.CinderScene.Beacons[0].Position = [5, 5.5]; }],
    ['Bỏ cửa D1, khu Linh mở sẵn', 'K10', (J) => { J.CinderScene.Doors.find((d) => d.DoorID === 'D1').Collider.Center = [32, 30]; }],
    ...caHongSo().map(([ten, sua]) => [ten, 'K12', sua]),
    ['Bóp lối C2 sang C3 còn 2,8 u', 'K10', (J) => { const p = J.CinderScene.Openings.find((o) => o.OpeningID === 'C2-C3'); J.CinderScene.Walls.push(vat(p.From[0] + 0.1, p.From[1], 0.2, 0.4)); }, 'C2-C3'],
    ['Mật độ khu Gần lệch mặc định FieldRegistry', 'K2', (J) => { J.SpawnProfile[0].DensityMultiplierNear = 0.6; }, 'FieldRegistry'],
    ['Trọng số cho loại chunk không có trong FieldRegistry', 'K2', (J) => { J.GeneratorSettings.ZoneTypeWeights.Near.EmptyArea = 5; }, 'ChunkTypeWeight'],
    ['Cho hai Beacon ở cột kề nhau', 'K9', (J) => { J.GeneratorSettings.BeaconMinColumnGap = 1; }, 'cách ít nhất 2 cột'],
    ['Kê khối lớn che mốc nhìn', 'K13', (J) => { const v = J.SightMark[0]; ch(J, v.ChunkID).Obstacles.push(vat(v.LocalPosition[0] - 3.2, v.LocalPosition[1] - 3.2, 5, 5)); }, 'lộ'],
    ['Khu Gần và Giữa trống trơn', 'K13', (J) => { J.SightMark = []; J.SpawnProfile[0].DensityMultiplierNear = 0; J.SpawnProfile[0].DensityMultiplierMid = 0; }],
    ['Sửa một ô của seed mẫu', 'K11', (J) => { const c = J.GeneratorSettings.ReferenceSeeds[0].Cells.find((q) => !q.ChunkID.startsWith('AN')); c.ChunkID = c.ChunkID === 'G-M01' ? 'G-M02' : 'G-M01'; }],
  ];
}

if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === process.argv[1].replace(/\//g, '\\').toLowerCase() || process.argv.some((a) => a.endsWith('kiem-greybox.mjs'))) {
  const a = process.argv.slice(2), file = a.find((x) => x.endsWith('.json')), chiTiet = a.includes('--chi-tiet'); let J, t0 = Date.now();
  try { J = JSON.parse(file ? readFileSync(file, 'utf8') : doc('ban-giao/greybox-web/greybox-map.json')); } catch (e) { console.log(`LỖI: 1\n  [K1] Không đọc được JSON: ${e.message}`); process.exit(1); }
  if (a.includes('--seed')) { const s = +a[a.indexOf('--seed') + 1], r = ghep(J, s); console.log(r ? `Seed ${s}, lần thử ${r.lan}, Beacon ${r.beacon}\n${inMap(r.o)}` : `Seed ${s}: hết lượt thử, dùng map dự phòng`); process.exit(0); }
  if (a.includes('--tu-thu')) {
    const nen = kiem(structuredClone(J), { soSeed: 50, seedDo: 1 }).loi, san = new Set(nen.map((e) => e.s)), dong = []; let hong = nen.length ? 1 : 0; if (nen.length) console.log(`File gốc đang có ${nen.length} lỗi, sửa trước đã.`);
    const phan = a.includes('--phan') ? a[a.indexOf('--phan') + 1].split('/').map(Number) : [1, 1];
    if (!(phan.length === 2 && phan.every(Number.isInteger) && phan[0] >= 1 && phan[0] <= phan[1] && phan[1] <= caHong().length)) { console.log('--phan phải có dạng i/n, ví dụ 1/3'); process.exit(1); }
    for (const [ten, ma, sua, chu] of caHong().filter((_, i) => i % phan[1] === phan[0] - 1)) { const B = structuredClone(J); sua(B); const l = kiem(B, { chiSo: ma === 'K12', nhanh: !['K9', 'K10', 'K11', 'K13'].includes(ma), soSeed: 20, seedDo: 6 }).loi.filter((e) => !san.has(e.s)), dung = l.filter((e) => e.ma === ma && (!chu || e.s.includes(chu))); if (!dung.length) hong++; dong.push([ten, ma, dung.length ? 'bắt được' : `KHÔNG BẮT (${l.map((e) => e.ma).join() || 'không lỗi'})`, dung[0]?.s || '-']); }
    console.log(`${bangMd(['Ca làm hỏng', 'Mã chờ', 'Kết quả', 'Lỗi đầu tiên cổng báo'], dong)}\n\n${hong ? 'TỰ THỬ: HỎNG' : `TỰ THỬ: ĐẠT, bắt được ${dong.length}/${dong.length} ca`} (${vn((Date.now() - t0) / 1000)} giây)`); process.exit(hong ? 1 : 0);
  }
  const r = kiem(J); inKet(r, chiTiet); console.log(`Chạy ${vn((Date.now() - t0) / 1000)} giây.`); process.exit(r.loi.length ? 1 : 0);
}
