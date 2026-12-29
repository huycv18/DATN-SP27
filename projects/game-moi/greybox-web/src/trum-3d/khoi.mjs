// Khối thô Scrapmaw pha 1 (GD-163). Số đo của Art: art/C/33-scrapmaw-3d/so-do-pha-1.json, màu: bang-mau.json cùng thư mục.
// Trục như số đo của Art: X sang phải, Y lên, Z về sau lưng con vật, miệng nhìn -Z, gốc ở chân trụ, đơn vị u. Vào three.js thì Z đổi dấu.
const RAD = Math.PI / 180;
const MAU = {
  da: '#725C72', // vật cảnh
  daNgan: '#514250', // vật cảnh
  loi: '#A75E5E', // vật cảnh
  hong: '#442833', // vật cảnh
  hongSau: '#2D1B2B', // vật cảnh
  rang: '#F2C6A3', // vật cảnh
  vo: '#AC8D80', // vật cảnh
  voKe: '#71575B', // vật cảnh
  dom: '#924649', // vật cảnh
  cap: '#A47A6A', // vật cảnh
  giac: '#B1DCFC', // vật cảnh
};
/** Nhóm khối, ghi ở thuộc tính nhom của từng đỉnh, để sau này chớp trắng riêng từng bộ phận (dot67 phần B). */
export const NHOM = ['than', 'duoi', 'dau', 'vo', 'NEO-N', 'NEO-S', 'NEO-E', 'tam'];

export const SO = {
  than: [[-1.0, 0.3, -0.5, 0.06], [-1.3, 0.34, 0.3, 0.2], [-0.85, 0.42, 1.1, 0.34], [0.2, 0.52, 1.42, 0.46], [1.2, 0.6, 0.8, 0.54], [1.42, 0.66, -0.2, 0.58], [0.82, 0.7, -1.16, 0.58], [-0.2, 0.82, -1.38, 0.6], [-1.12, 1.1, -0.88, 0.66], [-1.42, 1.56, 0.1, 0.72], [-1.0, 2.12, 1.02, 0.78], [0.05, 2.7, 1.3, 0.83], [0.38, 3.08, 0.62, 0.85], [0.12, 3.18, -0.12, 0.85], [0, 3.2, -0.72, 0.86]],
  dau: { tam: [0, 3.2, -0.72], huong: [0, 0.22, -1], r: 0.86 },
  hong: { sau: 1.15, dau: 0.8, cuoi: 0.14, rangTo: [12, 0.84, 0.4], rangNho: [10, 0.6, 0.24, 0.3] },
  tru: [[1.2, 0], [1.2, 0.35], [0.9, 0.35], [0.9, 0.65], [0.74, 0.65], [0.74, 1.49], [0.87, 1.49], [0.87, 1.62], [0.74, 1.62], [0.74, 2.32], [0.87, 2.32], [0.87, 2.45], [0.01, 2.45]],
  ngan: [0.33, 0.405, 0.48, 0.56, 0.64, 0.715, 0.79, 0.86, 0.925], // chỗ trên thân, 0 là chót đuôi, 1 là miệng
  vo: [[0.53, 35, 0.5, 45], [0.915, -8, 0.48, 58], [0.8, 25, 0.42, 40]], // chỗ trên thân, góc quanh ống (0 là đỉnh, dương ra ngoài trụ), nửa dài u, nửa góc
  dom: [[0.28, 80], [0.36, 70], [0.42, 95], [0.485, 100], [0.565, 80], [0.6, 50], [0.64, 100], [0.69, 70], [0.745, 50], [0.86, 85], [0.895, -80], [0.955, 80], [0.955, -82]],
  cap: [[[-0.75, 2.9, 1.5], [-0.6, 3.6, 1.1], [-0.3, 4.02, 0.6], [0, 4.08, 0.35]], [[0, 4.08, 0.35], [0.35, 4.0, 0.55], [0.72, 3.6, 0.85], [0.75, 2.8, 1.2]], [[-0.4, 3.55, 0.15], [-0.82, 3.15, 0], [-0.9, 2.65, -0.2], [-0.74, 2.3, -0.35]]],
  xucTu: { r: [[0.62, 0.66], [0.78, 0.55], [1.05, 0.45], [1.5, 0.38], [3, 0.32]], ngon: 0.22, ngan: [0.95, 1.15, 1.5, 2.2, 3, 4], vong: 0.25 }, // vong: giữa đường võng xuống. Gốc loe hơn số của Art và bỏ hai nếp sát thân, vì ống 3D đâm qua da ở 0,6 u
  tam: { canh: 0.95, day: 0.1 }, // nửa cạnh, nửa dày của tấm neo, bằng tranh 2D
  lech: 60, // độ, đầu quay quá chừng này so với đuôi thì cả thân mới trượt quanh trụ
};
const NGAN_SAU = 0.05; // u, đậm hơn số của Art (0,035) để còn đọc được ở cỡ điện thoại
const V3 = (a, k = 1) => a.map((v) => v * k);
const cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dv = (a) => V3(a, 1 / (Math.hypot(...a) || 1));
const mem = (v) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
const quayY = ([x, y, z], g) => [x * Math.cos(g) - z * Math.sin(g), y, x * Math.sin(g) + z * Math.cos(g)];

/** Đường giữa thân lúc nghỉ, chia đều theo độ dài (Catmull-Rom như khoi.py). Trả hàm v -> [x, y, z, r, mốc]. */
const duongNghi = (() => {
  const m = SO.than;
  const p = [m[0].map((v, i) => 2 * v - m[1][i]), ...m, m.at(-1).map((v, i) => 2 * v - m.at(-2)[i])];
  const ds = [];
  for (let i = 1; i < p.length - 2; i++) for (let k = 0; k < 60; k++) {
    const t = k / 60;
    ds.push([...[0, 1, 2, 3].map((j) => 0.5 * (2 * p[i][j] + (p[i + 1][j] - p[i - 1][j]) * t + (2 * p[i - 1][j] - 5 * p[i][j] + 4 * p[i + 1][j] - p[i + 2][j]) * t * t + (3 * p[i][j] - p[i - 1][j] - 3 * p[i + 1][j] + p[i + 2][j]) * t ** 3)), i - 1 + t]);
  }
  ds.push([...m.at(-1), m.length - 1]);
  const s = [0];
  for (let i = 1; i < ds.length; i++) s.push(s[i - 1] + Math.hypot(...[0, 1, 2].map((j) => ds[i][j] - ds[i - 1][j])));
  const O = 1440; // chia đều sẵn để mỗi khung không phải dò
  const deu = [];
  for (let n = 0, i = 0; n <= O; n++) {
    const q = (n / O) * s.at(-1);
    while (i < s.length - 2 && s[i + 1] < q) i++;
    const t = (q - s[i]) / (s[i + 1] - s[i]);
    deu.push(ds[i].map((a, j) => a + (ds[i + 1][j] - a) * t));
  }
  const ham = (v) => {
    const q = Math.min(1, Math.max(0, v)) * O;
    const i = Math.min(O - 1, Math.floor(q));
    return deu[i].map((a, j) => a + (deu[i + 1][j] - a) * (q - i));
  };
  return Object.assign(ham, { dai: s.at(-1) });
})();
export const DAI_THAN = duongNghi.dai;

/** Hít 1,2 giây, giữ 0,2, thở 1,4. Trả 0 tới 1. */
export const nhipTho = (t) => { const g = ((t % 2.8) + 2.8) % 2.8; return g < 1.2 ? mem(g / 1.2) : g < 1.4 ? 1 : 1 - mem((g - 1.4) / 1.4); };

/** Đường giữa thân lúc đầu và đuôi quay khác nhau, radian. Khúc dưới theo đuôi, cổ và đầu theo đầu, đoạn giữa chia đều phần lệch. */
export const duongThan = (gDau, gDuoi, tho = null) => (v) => {
  const [x, y, z, r, moc] = duongNghi(v);
  const k = mem((moc - 6) / 6);
  const phong = tho === null ? 0 : nhipTho(tho - 0.35 * v);
  return [...quayY([x, y + 0.06 * phong * k, z], gDuoi + (gDau - gDuoi) * k), r * (1 + 0.03 * phong)];
};
// Trục trên thân: dọc, lên, ra ngoài trụ. Thân không chỗ nào dựng đứng nên hướng lên luôn dùng được.
const khungO = (duong, v) => {
  const [a, b] = [duong(Math.max(0, v - 0.006)), duong(Math.min(1, v + 0.006))];
  const t = dv([0, 1, 2].map((i) => b[i] - a[i]));
  const len = dv(cong([0, 1, 0], t, -t[1]));
  return { p: duong(v), t, len, ngoai: cheo(t, len) };
};

/** Chỗ xúc tu mọc khỏi thân: khúc vừa gần neo vừa ở cao. Lấy trung bình mềm nên đầu quay tới đâu gốc cũng trượt liền, không nhảy khúc. */
export function gocXucTu(duong, [ux, uz]) {
  let [tong, p] = [0, [0, 0, 0, 0]];
  for (let v = 0.3; v <= 0.84; v += 0.02) {
    const q = duong(v);
    const w = Math.exp(6 * (q[0] * ux + q[2] * uz + 0.35 * q[1]));
    tong += w;
    p = cong(p, q, w);
  }
  p = V3(p, 1 / tong);
  const thieu = Math.max(0, 1.25 - Math.hypot(p[0], p[2])); // đang chuyển giữa hai khúc thì đẩy ra khỏi trụ
  return [p[0] + ux * thieu, p[1], p[2] + uz * thieu, p[3]];
}

/** Các vòng của một xúc tu từ trong thân tới tấm neo n { x, z, h } (trục của Art): gốc loe bằng da thân rồi thon lại. */
export function vongXucTu(duong, n, vong = SO.xucTu.vong) {
  const xa = Math.hypot(n.x, n.z);
  const [gx, gy, gz, r0] = gocXucTu(duong, [n.x / xa, n.z / xa]);
  const v = [n.x - gx, n.h - gy, n.z - gz];
  const L = Math.hypot(...v);
  const { r, ngon, ngan } = SO.xucTu;
  const moc = [[-0.05, r0 * 0.9], [0.35, r0], ...r, [L, ngon]];
  const day = (s) => { let i = 0; while (i < moc.length - 2 && moc[i + 1][0] < s) i++; const [a, b] = [moc[i], moc[i + 1]]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0]))); };
  const cho = [-0.05, 0.35, 0.5, 0.62, 0.7, 0.78, 0.86, 1.3, 1.8, 2.6, 3.5, L * 0.8, L * 0.9, L].map((s) => [s, 0]);
  for (const s of ngan) cho.push([s - 0.06, 0], [s, 1], [s + 0.06, 0]);
  return cho.sort((a, b) => a[0] - b[0]).map(([s, lom]) => {
    const t = Math.max(0, s / L);
    return { p: cong(cong([gx, gy, gz], v, s / L), [0, -vong * 4 * t * (1 - t), 0]), r: day(s) - lom * NGAN_SAU * 0.7, lom, vien: mem((s - 0.6) / 0.25) }; // chỗ mọc không viền, để liền với da thân
  });
}

export function taoKhoi(T, k) {
  const chat = k.chatVe(null); // mọi đỉnh tô màu trơn, có hoa văn của Art thì thay ở đây
  const rgb = Object.fromEntries(Object.entries(MAU).map(([ten, h]) => [ten, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)]));

  // Lưới từ danh sách đỉnh. mau, nhom: theo số thứ tự đỉnh. Thuộc tính huong thiếu thì shader của nhân vật chia cho 0, ra trắng.
  const luoi = (cha, { P, N, ix, mau, nhom }, net = true) => {
    const g = new T.BufferGeometry();
    const n = P.length / 3;
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
    g.setAttribute('huong', g.attributes.normal);
    g.setAttribute('mau', new T.Float32BufferAttribute(Array.from({ length: n }, (_, i) => [...rgb[mau(i)], 1]).flat(), 4));
    g.setAttribute('nhom', new T.Float32BufferAttribute(Array.from({ length: n }, (_, i) => NHOM.indexOf(nhom(i))), 1));
    g.setIndex(ix);
    const gVien = net && new T.BufferGeometry(); // vỏ viền có pháp tuyến riêng: chỗ nào pháp tuyến ngắn thì viền mỏng đi
    if (net) { gVien.setAttribute('position', g.attributes.position); gVien.setAttribute('normal', g.attributes.normal); gVien.setIndex(g.index); }
    for (const [h, c] of net ? [[g, chat], [gVien, k.vien]] : [[g, chat]]) { const m = new T.Mesh(h, c); m.frustumCulled = false; cha.add(m); }
    return Object.assign(g, { gVien });
  };
  const gop = (cha, ds, nhom, net = true) => { // ds: [hình của three.js, màu hoặc hàm màu]
    const o = { P: [], N: [], ix: [], ten: [] };
    for (const [g, mau] of ds) {
      const dau = o.P.length / 3;
      o.P.push(...g.attributes.position.array);
      o.N.push(...g.attributes.normal.array);
      for (let i = 0; i < g.attributes.position.count; i++) o.ten.push(typeof mau === 'function' ? mau(i) : mau);
      for (let i = 0; i < g.index.count; i++) o.ix.push(g.index.getX(i) + dau);
    }
    return luoi(cha, { ...o, mau: (i) => o.ten[i], nhom: () => nhom }, net);
  };

  // Ống theo các vòng [{ p, r }]. dat() tính lại tại chỗ. Phía trong khúc uốn gắt thì ép bán kính lại cho da không gập nếp.
  const ong = (cha, dem, vong, mau, nhom) => {
    const ix = [];
    for (let i = 0; i < dem - 1; i++) for (let j = 0; j < vong; j++) {
      const [a, b] = [i * vong + j, i * vong + ((j + 1) % vong)];
      ix.push(a, a + vong, b, b, a + vong, b + vong);
    }
    const g = luoi(cha, { P: Array(dem * vong * 3).fill(0), N: Array(dem * vong * 3).fill(0), ix, mau: (i) => mau(Math.floor(i / vong)), nhom: (i) => nhom(Math.floor(i / vong)) });
    const [P, N] = [g.attributes.position.array, g.attributes.normal.array];
    const NV = new Float32Array(N.length);
    g.gVien.setAttribute('normal', new T.BufferAttribute(NV, 3));
    return (hang) => {
      const s = [0];
      const doan = []; // hướng của từng đoạn giữa hai vòng
      for (let i = 1; i < dem; i++) { const d = cong(hang[i].p, hang[i - 1].p, -1); s.push(s[i - 1] + Math.hypot(...d)); doan.push(dv(d)); }
      // Các vòng cách nhau không đều nên hướng ở mỗi vòng lấy theo tỉ lệ hai đoạn kề, không thì da ở ngấn gập nếp.
      const t = hang.map((_, i) => (i === 0 ? doan[0] : i === dem - 1 ? doan[dem - 2] : dv(cong(V3(doan[i - 1], s[i + 1] - s[i]), doan[i], s[i] - s[i - 1]))));
      for (let i = 0; i < dem; i++) {
        let [a, b] = [i, i]; // đo độ uốn trên đoạn dài chừng 0,8 u, các vòng ở ngấn sát nhau quá thì số bị nhiễu
        while (a > 0 && s[i] - s[a] < 0.4) a--;
        while (b < dem - 1 && s[b] - s[i] < 0.4) b++;
        const uon = V3(cong(t[b], t[a], -1), 1 / (s[b] - s[a])); // véc tơ cong, độ dài là 1 / bán kính uốn
        const [a1, b1] = [Math.max(0, i - 1), Math.min(dem - 1, i + 1)];
        const doc = (hang[b1].r - hang[a1].r) / (s[b1] - s[a1]);
        const len = dv(cong([0, 1, 0], t[i], -t[i][1]));
        const ngoai = cheo(t[i], len);
        for (let j = 0; j < vong; j++) {
          const q = (j / vong) * Math.PI * 2;
          const e = cong(V3(len, Math.cos(q)), ngoai, Math.sin(q));
          const kc = cham(uon, e);
          const r = kc * hang[i].r > 0.75 ? 0.75 / kc : hang[i].r;
          const o = (i * vong + j) * 3;
          const n = dv(cong(e, t[i], -doc));
          P[o] = hang[i].p[0] + e[0] * r; P[o + 1] = hang[i].p[1] + e[1] * r; P[o + 2] = -(hang[i].p[2] + e[2] * r);
          N[o] = n[0]; N[o + 1] = n[1]; N[o + 2] = -n[2];
          for (let q = 0; q < 3; q++) NV[o + q] = N[o + q] * (hang[i].vien ?? 1);
        }
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.gVien.attributes.normal.needsUpdate = true;
    };
  };

  // Hộp bo tròn, pháp tuyến liền nên vỏ viền không hở ở góc. mu lớn thì vuông.
  const hop = ([rx, ry, rz], mu = 6) => {
    const g = mu < 4 ? new T.SphereGeometry(1, 8, 4) : new T.SphereGeometry(1, 12, 8);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) || 1;
      const d = (Math.abs(x / m) ** mu + Math.abs(y / m) ** mu + Math.abs(z / m) ** mu) ** (1 / mu);
      const f = (v, b) => (Math.sign(v) * Math.abs(v / m / d) ** (mu - 1)) / b;
      g.attributes.normal.setXYZ(i, f(x, rx), f(y, ry), f(z, rz));
      p.setXYZ(i, (x / m / d) * rx, (y / m / d) * ry, (z / m / d) * rz);
    }
    g.normalizeNormals();
    return g;
  };

  const goc = new T.Group();

  // ---- Thân ----
  const cho = [...Array.from({ length: 31 }, (_, i) => [i / 30, 0]).filter(([v]) => !SO.ngan.some((n) => Math.abs(n - v) < 0.016)), ...SO.ngan.flatMap((v) => [[v - 0.008, 0], [v, 1], [v + 0.008, 0]])].sort((a, b) => a[0] - b[0]);
  const datOng = ong(goc, cho.length, 15, (i) => (cho[i][1] ? 'daNgan' : 'da'), (i) => (cho[i][0] < 0.25 ? 'duoi' : cho[i][0] > 0.87 ? 'dau' : 'than'));

  // Mảnh vỏ và đốm bám trên da: tính lại theo thân mỗi lần đổi dáng.
  const [LV, DV] = [5, 8]; // lưới của một mảnh vỏ, số cạnh của một đốm
  const bam = [];
  const [ixVo, ixDom, mauVo, mauDom] = [[], [], [], []];
  SO.vo.forEach(([v, a, l, w], n) => {
    const dau = n * (LV * LV + 4 * (LV - 1));
    const o = (i, j) => dau + i * LV + j;
    const mep = [];
    for (let j = 0; j < LV - 1; j++) mep.push([0, j]);
    for (let i = 0; i < LV - 1; i++) mep.push([i, LV - 1]);
    for (let j = LV - 1; j > 0; j--) mep.push([LV - 1, j]);
    for (let i = LV - 1; i > 0; i--) mep.push([i, 0]);
    const diem = (i, j, nho) => { // góc vát
      const [x, y] = [(i / (LV - 1)) * 2 - 1, (j / (LV - 1)) * 2 - 1];
      const vat = Math.abs(x) === 1 && Math.abs(y) === 1 ? 0.86 : 1;
      return [v + (x * vat * l * nho) / DAI_THAN, a + y * vat * w * nho];
    };
    for (let i = 0; i < LV; i++) for (let j = 0; j < LV; j++) bam.push([...diem(i, j, 1), 0.07]);
    for (const [i, j] of mep) bam.push([...diem(i, j, 1.05), -0.06]);
    for (let i = 0; i < LV - 1; i++) for (let j = 0; j < LV - 1; j++) ixVo.push(o(i, j), o(i + 1, j), o(i, j + 1), o(i, j + 1), o(i + 1, j), o(i + 1, j + 1));
    mep.forEach((m, i) => { const [p, q] = [o(...m), o(...mep[(i + 1) % mep.length])]; const [r, s] = [i, (i + 1) % mep.length].map((x) => dau + LV * LV + x); ixVo.push(p, q, r, q, s, r); });
    for (let i = 0; i < LV * LV; i++) mauVo.push('vo');
    for (let i = 0; i < mep.length; i++) mauVo.push('voKe');
  });
  const soVo = bam.length;
  SO.dom.forEach(([v, a], n) => {
    const dau = n * (1 + DV * 2);
    bam.push([v, a, 0.05]);
    mauDom.push('dom');
    for (const [ban, cao, mau] of [[0.11, 0.035, 'dom'], [0.15, -0.01, 'daNgan']]) for (let i = 0; i < DV; i++) { const g = (i / DV) * Math.PI * 2; bam.push([v, a, cao, Math.cos(g) * ban, Math.sin(g) * ban]); mauDom.push(mau); }
    for (let i = 0; i < DV; i++) { const j = (i + 1) % DV; ixDom.push(dau, dau + 1 + i, dau + 1 + j, dau + 1 + i, dau + 1 + DV + i, dau + 1 + j, dau + 1 + j, dau + 1 + DV + i, dau + 1 + DV + j); }
  });
  const rong = (n) => Array(n * 3).fill(0);
  const gVo = luoi(goc, { P: rong(soVo), N: rong(soVo), ix: ixVo, mau: (i) => mauVo[i], nhom: () => 'vo' });
  const gDom = luoi(goc, { P: rong(bam.length - soVo), N: rong(bam.length - soVo), ix: ixDom, mau: (i) => mauDom[i], nhom: () => 'than' }, false);
  const datBam = (duong) => {
    bam.forEach(([v, a, cao, dx = 0, dy = 0], i) => {
      const { p, len, ngoai } = khungO(duong, v + dx / DAI_THAN);
      const q = a * RAD + dy / p[3];
      const e = cong(V3(len, Math.cos(q)), ngoai, Math.sin(q));
      const d = cong(p.slice(0, 3), e, p[3] + cao);
      const [g, o] = i < soVo ? [gVo, i] : [gDom, i - soVo];
      g.attributes.position.setXYZ(o, d[0], d[1], -d[2]);
      g.attributes.normal.setXYZ(o, e[0], e[1], -e[2]);
    });
    for (const g of [gVo, gDom]) g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  };

  // ---- Đầu: miệng, răng, cáp. Đi cứng theo góc quay của đầu. ----
  const dau = new T.Group();
  const mieng = new T.Group(); // miệng ở gốc nhóm, nhìn +z của three.js
  goc.add(dau);
  dau.add(mieng);
  mieng.position.set(SO.dau.tam[0], SO.dau.tam[1], -SO.dau.tam[2]);
  mieng.rotation.x = -Math.atan2(SO.dau.huong[1], -SO.dau.huong[2]);
  const { r } = SO.dau;
  const h = SO.hong;
  const mat = [[r * 0.9, -0.1, 'loi'], [r * 0.92 + 0.15, -0.01, 'loi'], [r * 0.92 + 0.17, 0.09, 'loi'], [r * 0.92 + 0.1, 0.2, 'loi'], [r * 0.92 - 0.04, 0.23, 'loi'], [r * h.dau + 0.02, 0.15, 'loi'], [r * h.dau, 0.1, 'hong'], [r * 0.62, 0.1 - r * h.sau * 0.3, 'hong'], [r * 0.42, 0.1 - r * h.sau * 0.62, 'hong'], [r * h.cuoi * 1.6, 0.1 - r * h.sau * 0.9, 'hongSau'], [0.01, 0.1 - r * h.sau, 'hongSau']];
  gop(mieng, [[new T.LatheGeometry(mat.map(([x, y]) => new T.Vector2(x, y)), 22).rotateX(Math.PI / 2), (i) => mat[i % mat.length][2]]], 'dau');
  // Răng: nón cong, gốc ở vành, ngọn chụm vào giữa và hơi chìa ra trước.
  const nanh = (ban, dai, day, doc) => {
    const g = new T.ConeGeometry(day, dai, 6, doc).translate(0, dai / 2, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = Math.max(0, p.getY(i) / dai); p.setXYZ(i, p.getX(i), p.getY(i) * (1 - 0.1 * t), p.getZ(i) + dai * (0.75 * t - 0.7 * t * t)); }
    g.computeVertexNormals();
    return g.rotateZ(Math.PI).translate(0, ban, 0);
  };
  const vanh = ([so, tam, dai, lui = 0], day, doc) => Array.from({ length: so }, (_, i) => [nanh(tam * r, dai, day, doc).translate(0, 0, 0.12 - lui).rotateZ(((i + (lui ? 0.5 : 0)) / so) * Math.PI * 2), 'rang']);
  const rang = [vanh(h.rangTo, 0.12, 4), vanh(h.rangNho, 0.07, 2)].map((ds, i) => { const g = new T.Group(); gop(g, ds, 'dau', !i); mieng.add(g); return g; }); // hai vòng riêng để co bóp
  gop(dau, [...SO.cap.map((ds) => [new T.TubeGeometry(new T.CatmullRomCurve3(ds.map(([x, y, z]) => new T.Vector3(x, y, -z))), 9, 0.06, 6), 'cap']), [hop([0.26, 0.15, 0.17]).translate(0.02, 4.1, -0.35), 'vo']], 'vo');

  // ---- Xúc tu và tấm neo. Tranh neo 2D vẽ dính cả khúc xúc tu nên tấm neo cũng dựng khối. ----
  const neo = [];
  const themNeo = (n) => {
    const nhom = new T.Group();
    goc.add(nhom);
    const mau = vongXucTu(duongThan(0, 0), n);
    const datTu = ong(nhom, mau.length, 10, (i) => (mau[i].lom ? 'daNgan' : 'da'), () => n.id);
    const { canh, day } = SO.tam;
    const tam = new T.Group();
    tam.position.set(n.x, n.h, -n.z);
    tam.rotation.y = Math.atan2(-n.x, n.z); // +z của tấm quay về trụ
    nhom.add(tam);
    gop(tam, [[hop([canh, canh, day], 9), 'vo'], [hop([0.62, 0.62, 0.07], 5).translate(0, 0, 0.12), 'loi']], 'tam');
    gop(tam, [...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [hop([0.11, 0.11, 0.05], 2.2).translate(Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0.17), 'giac']; }),
      ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [new T.SphereGeometry(0.08, 5, 3).translate(a * canh * 0.78, b * canh * 0.78, 0.1), 'voKe'])], 'tam', false);
    neo.push({ ...n, nhom, datTu });
  };

  // Trụ lõi vẽ bằng tranh 2D, ở đây chỉ ghi chiều sâu để thân khuất sau trụ cho đúng.
  const sau = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide });
  const tru = new T.Mesh(new T.LatheGeometry(SO.tru.map(([x, y]) => new T.Vector2(x, y)), 24), sau);
  tru.layers.set(1);
  goc.add(tru);

  let gDuoi = null;
  return {
    goc, neo, rang, sau,
    /** neo: [{ id, x, z, h, broken }], trục game, tính từ trụ. nhin: hướng đầu, radian trong hệ game. tho: giây của nhịp thở, null là đứng yên. */
    dat({ neo: ds, nhin, tho = null }) {
      const gDau = nhin + Math.PI / 2; // trục game sang trục của Art lúc miệng nhìn về -Z
      gDuoi ??= -135 * RAD + Math.PI / 2; // lúc nghỉ miệng nhìn thẳng ra camera
      const lech = Math.atan2(Math.sin(gDau - gDuoi), Math.cos(gDau - gDuoi));
      gDuoi += lech - Math.max(-SO.lech * RAD, Math.min(SO.lech * RAD, lech));
      const duong = duongThan(gDuoi + Math.max(-SO.lech * RAD, Math.min(SO.lech * RAD, lech)), gDuoi, tho);
      datOng(cho.map(([v, lom]) => { const [x, y, z, ban] = duong(v); return { p: [x, y, z], r: ban - lom * NGAN_SAU }; }));
      datBam(duong);
      dau.rotation.y = gDau;
      dau.position.y = tho === null ? 0 : 0.06 * nhipTho(tho - 0.35);
      const no = tho === null ? 1 : 1 + 0.06 * nhipTho(tho - 0.35);
      for (const g of rang) g.scale.set(no, no, 1);
      for (const n of ds) {
        if (!neo.some((o) => o.id === n.id)) themNeo(n);
        const o = neo.find((q) => q.id === n.id);
        o.nhom.visible = !n.broken;
        if (!n.broken) o.datTu(vongXucTu(duong, o, tho === null ? undefined : 0.25 - 0.1 * nhipTho(tho)));
      }
      return { gDau, gDuoi };
    },
    tamGiac() { let n = 0; goc.traverseVisible((m) => { if (m.isMesh) n += m.geometry.index.count / 3; }); return n; },
  };
}
