// Quãng ngắn nhất trên lưới, chỉ dùng cho số đo trong file xuất.
// LOCKED: không bao giờ hiện quãng này hay đường này lên màn (không "Oxy cần để về", không vẽ đường).
// Từ 50% Oxy chỉ có một mũi theo đường thẳng (HUD-23, src/render/dau-ve.mjs), không dùng lưới này.

import { luoiNgoaiVien } from '../map/vien.mjs';

const BUOC = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1],
  [1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

// Khoảng cách từ điểm tới mép vật rắn (âm hoặc 0 là nằm trong).
export function cachVat(v, x, z) {
  if (v.shape === 'circle') return Math.sqrt((x - v.x) ** 2 + (z - v.z) ** 2) - v.r;
  const a = ((v.rotDeg ?? 0) * Math.PI) / 180;
  const dx = x - v.x;
  const dz = z - v.z;
  const lx = dx * Math.cos(a) + dz * Math.sin(a);
  const lz = -dx * Math.sin(a) + dz * Math.cos(a);
  const ox = Math.abs(lx) - v.w / 2;
  const oz = Math.abs(lz) - v.d / 2;
  if (ox <= 0 && oz <= 0) return Math.max(ox, oz);
  return Math.sqrt(Math.max(ox, 0) ** 2 + Math.max(oz, 0) ** 2);
}

// vien, xaVien: map có hình dáng, ô cách viền ra ngoài quá xaVien coi như chặn, vì dòng cuốn không cho bay tiếp.
export function taoLuoi({ solids, minX, maxX, minZ, maxZ, o = 0.5, banKinh = 0.4, vien = null, xaVien = 0 }) {
  const nx = Math.round((maxX - minX) / o);
  const nz = Math.round((maxZ - minZ) / o);
  const chan = vien ? luoiNgoaiVien(vien, { minX, minZ, nx, nz, o }, xaVien) : new Uint8Array(nx * nz);
  const tamX = (i) => minX + (i + 0.5) * o;
  const tamZ = (j) => minZ + (j + 0.5) * o;
  const luoi = { nx, nz, o, minX, minZ, chan, tamX, tamZ };
  chanVat(luoi, solids, banKinh);
  return luoi;
}

/** Đánh dấu thêm vật rắn lên một lưới có sẵn. */
export function chanVat({ nx, nz, o, minX, minZ, chan, tamX, tamZ }, solids, banKinh) {
  for (const v of solids) {
    const r = (v.shape === 'circle' ? v.r : Math.sqrt(v.w ** 2 + v.d ** 2) / 2) + banKinh;
    const i0 = Math.max(0, Math.floor((v.x - r - minX) / o));
    const i1 = Math.min(nx - 1, Math.floor((v.x + r - minX) / o));
    const j0 = Math.max(0, Math.floor((v.z - r - minZ) / o));
    const j1 = Math.min(nz - 1, Math.floor((v.z + r - minZ) / o));
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) if (!chan[j * nx + i] && cachVat(v, tamX(i), tamZ(j)) < banKinh) chan[j * nx + i] = 1;
    }
  }
}

/** Các ô tới được từ (x, z) khi đi bốn hướng: mảng 0/1. Nhanh hơn trường khoảng cách nhiều lần, dùng khi chỉ cần biết tới được hay không. */
export function oToiDuoc(luoi, x, z) {
  const { nx, nz, chan } = luoi;
  const seen = new Uint8Array(nx * nz);
  const stack = [Math.floor((z - luoi.minZ) / luoi.o) * nx + Math.floor((x - luoi.minX) / luoi.o)];
  seen[stack[0]] = 1;
  while (stack.length) {
    const q = stack.pop();
    const i = q % nx;
    for (const [p, ok] of [[q - 1, i > 0], [q + 1, i < nx - 1], [q - nx, q >= nx], [q + nx, q < nx * (nz - 1)]]) if (ok && !seen[p] && !chan[p]) { seen[p] = 1; stack.push(p); }
  }
  return seen;
}

// Dijkstra nhiều nguồn, 16 hướng (sai dưới 3% so với đường thẳng). laDich(x, z) chọn ô đích.
export function truongKhoangCach(luoi, laDich) {
  const { nx, nz, o, chan } = luoi;
  const d = new Float64Array(nx * nz).fill(Infinity);
  const dong = [];
  const day = (k, gt) => {
    let c = dong.push([gt, k]) - 1;
    while (c > 0) {
      const cha = (c - 1) >> 1;
      if (dong[cha][0] <= gt) break;
      dong[c] = dong[cha];
      c = cha;
    }
    dong[c] = [gt, k];
  };
  const lay = () => {
    const dau = dong[0];
    const cuoi = dong.pop();
    if (dong.length) {
      let c = 0;
      for (;;) {
        let con = 2 * c + 1;
        if (con >= dong.length) break;
        if (con + 1 < dong.length && dong[con + 1][0] < dong[con][0]) con++;
        if (dong[con][0] >= cuoi[0]) break;
        dong[c] = dong[con];
        c = con;
      }
      dong[c] = cuoi;
    }
    return dau;
  };
  const trong = (i, j) => i >= 0 && j >= 0 && i < nx && j < nz && !chan[j * nx + i];
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      if (trong(i, j) && laDich(luoi.tamX(i), luoi.tamZ(j))) { d[j * nx + i] = 0; day(j * nx + i, 0); }
    }
  }
  while (dong.length) {
    const [gt, k] = lay();
    if (gt > d[k]) continue;
    const i = k % nx;
    const j = (k - i) / nx;
    for (const [di, dj] of BUOC) {
      if (!trong(i + di, j + dj)) continue;
      // Không cắt góc: các ô đi ngang qua cũng phải trống.
      if (di && dj) {
        const giua = Math.abs(di) === 2 ? [[di / 2, 0], [di / 2, dj]] : Math.abs(dj) === 2 ? [[0, dj / 2], [di, dj / 2]] : [[di, 0], [0, dj]];
        if (!giua.every(([a, b]) => trong(i + a, j + b))) continue;
      }
      const moi = gt + o * Math.sqrt(di * di + dj * dj);
      const k2 = (j + dj) * nx + i + di;
      if (moi < d[k2]) { d[k2] = moi; day(k2, moi); }
    }
  }
  return d;
}

// Quãng từ một điểm bất kỳ: nhỏ nhất trên các ô quanh điểm. Không tới được thì null.
export function quangTai(luoi, truong, x, z) {
  const { nx, nz, o, minX, minZ } = luoi;
  const i = Math.floor((x - minX) / o);
  const j = Math.floor((z - minZ) / o);
  for (let vong = 1; vong <= 4; vong++) {
    let tot = Infinity;
    for (let b = j - vong; b <= j + vong; b++) {
      for (let a = i - vong; a <= i + vong; a++) {
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        const v = truong[b * nx + a];
        if (v === Infinity) continue;
        const them = v === 0 ? 0 : Math.sqrt((luoi.tamX(a) - x) ** 2 + (luoi.tamZ(b) - z) ** 2);
        tot = Math.min(tot, v + them);
      }
    }
    if (tot < Infinity) return tot;
  }
  return null;
}
