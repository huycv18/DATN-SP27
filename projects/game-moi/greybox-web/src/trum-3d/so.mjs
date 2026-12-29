// Số đo và phép toán của Scrapmaw 3D pha 1 (GD-163). Số của Art: art/C/33-scrapmaw-3d/so-do-pha-1.json.
// Trục như số đo của Art: X sang phải, Y lên, Z về sau lưng con vật, miệng nhìn -Z, gốc ở chân trụ, đơn vị u. Quay xong thì X, Z trùng trục game.
import { mayManCham } from '../data/cai-dat.mjs';

export const RAD = Math.PI / 180;
export const NO = 1.2; // thân và trụ cùng to hơn số của Art 1,2 lần cho bằng bản 2D, vùng va chạm giữ nguyên (GDM, Art)
/** Nhóm khối, ghi ở thuộc tính nhom của từng đỉnh, để chớp trắng riêng từng bộ phận (dot67 phần B). */
export const NHOM = ['than', 'duoi', 'dau', 'vo', 'NEO-N', 'NEO-S', 'NEO-E', 'cang', 'loi'];

export const SO = {
  than: [[-0.95, 0.72, -0.72, 0.01], [-1.34, 0.56, 0.12, 0.17], [-0.92, 0.46, 1.08, 0.34], [0.2, 0.52, 1.42, 0.46], [1.2, 0.6, 0.8, 0.54], [1.42, 0.66, -0.2, 0.58], [0.82, 0.7, -1.16, 0.58], [-0.2, 0.82, -1.38, 0.6], [-1.12, 1.1, -0.88, 0.66], [-1.42, 1.56, 0.1, 0.72], [-1.0, 2.04, 1.02, 0.78], [0.05, 2.52, 1.3, 0.82], [0.4, 2.86, 0.62, 0.8], [0.15, 2.94, -0.05, 0.76], [0.05, 2.9, -0.65, 0.76]],
  dau: { tam: [0, 2.88, -1.05], ngua: 0.4, r: 0.9, veCamera: 0.7, lech: 0.72, lechQuay: 1.02 }, // ngua: radian. veCamera: ngoài đòn mặt lệch về camera nhiều nhất chừng này để còn thấy họng. lech: cổ vươn sang một bên trụ, mặt vẫn nhìn đúng hướng. lechQuay: độ vươn đổi bên theo hướng nhìn (lechDau) để cổ luôn ngả về phía camera, đầu thấp và miệng không bị mép trên màn cắt
  hong: { sau: 1.15, dau: 0.78, cuoi: 0.14 },
  // Răng (Lead: phải sắc). Số của Art, tính theo bán kính miệng: to là [góc quanh miệng, dài] từng nanh, rong bề ngang gốc chia dài, troi [tới phần này của chiều dài thì trồi khỏi lợi, chừng này], nhoRa lưng nhô, cup mũi chìm vào họng, moc mũi ngoặt sang bên, dan màu ở chân và mũi. nho: vòng kim, mỗi cây đứng giữa khe hai nanh.
  nanh: { to: [[2, 0.7], [31, 0.54], [60, 0.6], [91, 0.72], [122, 0.52], [150, 0.58], [180, 0.7], [210, 0.55], [238, 0.57], [268, 0.74], [299, 0.54], [330, 0.6]], chan: 0.97, rong: 0.4, troi: [0.16, 0.24], nhoRa: 0.08, cup: -0.34, moc: 0.1, nho: { chan: 0.72, dai: 0.52, rong: 0.2, lui: 0.12, dan: [0.62, 1.3] }, dan: [0.8, 1.18] },
  tru: [[1.2, 0], [1.2, 0.35], [0.9, 0.35], [0.9, 0.65], [0.74, 0.65], [0.74, 1.49], [0.87, 1.49], [0.87, 1.62], [0.74, 1.62], [0.74, 2.32], [0.87, 2.32], [0.87, 2.45], [0.01, 2.45]],
  ngan: [0.33, 0.405, 0.48, 0.56, 0.64, 0.715, 0.79, 0.86, 0.925], // chỗ trên thân, 0 là chót đuôi, 1 là miệng
  vo: [[0.55, 35, 0.5, 45], [0.915, -8, 0.48, 58], [0.8, 25, 0.42, 40]], // chỗ trên thân, góc quanh ống (0 là đỉnh, dương ra ngoài trụ), nửa dài u, nửa góc
  dom: [[0.28, 80], [0.36, 70], [0.42, 95], [0.485, 100], [0.565, 80], [0.6, 50], [0.64, 100], [0.69, 70], [0.745, 50], [0.86, 85], [0.895, -80], [0.955, 80], [0.955, -82]],
  cap: [[[-0.75, 2.73, 1.5], [-0.6, 3.26, 1.1], [-0.3, 3.68, 0.6], [0, 3.74, 0.35]], [[0, 3.74, 0.35], [0.35, 3.66, 0.55], [0.72, 3.26, 0.85], [0.75, 2.65, 1.2]], [[-0.4, 3.22, 0.15], [-0.82, 2.92, 0], [-0.9, 2.54, -0.2], [-0.74, 2.28, -0.35]]],
  xucTu: { r: [[0.62, 0.66], [0.78, 0.55], [1.05, 0.45], [1.5, 0.38], [3, 0.32]], ngon: 0.22, vong: 0.25 }, // vong: giữa đường võng xuống
  // Ngọn xúc tu, tính từ trụ (trục game) và độ cao, đo trên ba tranh tấm neo BS-1_NEO-*_tam trong game: đúng tâm vành giác hút trên màn.
  neo: { 'NEO-N': [0, 6.26, 1.24], 'NEO-E': [8.23, 0, 1.36], 'NEO-S': [0.53, -5.7, 1.3] },
  lech: 60, // độ, đầu quay quá chừng này so với đuôi thì cả thân mới trượt quanh trụ
};
export const NGAN_SAU = 0.09;
/** Cổ vươn lệch khỏi hướng nhìn bao nhiêu radian: nhìn trước và trái thì +0,72, nhìn phải và sau thì -0,72. */
export const lechDau = (nhin) => -SO.dau.lechQuay * Math.cos(nhin);

export const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mem = (v) => { const t = kep(v); return t * t * (3 - 2 * t); };
export const goc = (g) => Math.atan2(Math.sin(g), Math.cos(g));
export const tron = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
/** Điểm trên đường Catmull-Rom qua các mốc, t từ 0 tới 1. */
export function cong(ds, t) {
  const q = kep(t) * (ds.length - 1);
  const i = Math.min(ds.length - 2, Math.floor(q));
  const f = q - i;
  const [b, c] = [ds[i], ds[i + 1]];
  const a = ds[i - 1] ?? b.map((v, j) => 2 * v - c[j]);
  const d = ds[i + 2] ?? c.map((v, j) => 2 * v - b[j]);
  return b.map((v, j) => 0.5 * (2 * v + (c[j] - a[j]) * f + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * f * f + (3 * v - a[j] - 3 * c[j] + d[j]) * f * f * f));
}

/** Hít 1,2 giây, giữ 0,2, thở 1,4. Trả 0 tới 1. */
export const nhipTho = (t) => { const g = ((t % 2.8) + 2.8) % 2.8; return g < 1.2 ? mem(g / 1.2) : g < 1.4 ? 1 : 1 - mem((g - 1.4) / 1.4); };

// ---- Vòng của thân: mỗi vòng là một lát ngang của ống, shader dựng da quanh vòng. ----
const dayDu = (() => { // đường nghỉ chia đều theo độ dài
  const m = SO.than.map((q) => q.map((v) => v * NO));
  const ds = Array.from({ length: 841 }, (_, i) => [...cong(m, i / 840), (i / 840) * (m.length - 1)]);
  const s = [0];
  for (let i = 1; i < ds.length; i++) s.push(s[i - 1] + Math.hypot(ds[i][0] - ds[i - 1][0], ds[i][1] - ds[i - 1][1], ds[i][2] - ds[i - 1][2]));
  return { ds, s };
})();
export const DAI_THAN = dayDu.s.at(-1);
const choNghi = (v) => {
  const { ds, s } = dayDu;
  const q = kep(v) * DAI_THAN;
  let i = 0;
  while (i < s.length - 2 && s[i + 1] < q) i++;
  return tron(ds[i], ds[i + 1], (q - s[i]) / (s[i + 1] - s[i]));
};
const DOC = mayManCham() ? 28 : 44; // số khúc dọc thân: máy tính nhìn gần nên phải dày hơn cho khỏi gãy (Art)
/** [chỗ trên thân, lõm] của từng vòng. */
export const CHO_THAN = [...Array.from({ length: DOC + 1 }, (_, i) => [i / DOC, 0]).filter(([v]) => !SO.ngan.some((n) => Math.abs(n - v) < 0.5 / DOC)), ...SO.ngan.flatMap((v) => [[v - 0.008, 0], [v, 1], [v + 0.008, 0]])].sort((a, b) => a[0] - b[0]);
export const NGHI = CHO_THAN.map(([v]) => { const [x, y, z, r, moc] = choNghi(v); return { v, x, y, z, r, k: mem((moc - 6) / 6) }; }); // k: 0 là khúc dưới, 1 là cổ và đầu

/** Dáng thân: gDuoi, gDau hướng của khúc dưới và của đầu (radian). van vặn quanh trụ, siet siết vào trụ, ha nhô lên, nga [x, z] ngả (u ở độ cao 3 u), tho giây của nhịp thở. */
export function bienThan({ gDau, gDuoi, van = 0, siet = 0, ha = 0, nga = [0, 0], tho = null }) {
  return ({ x, y, z, r, k, v }) => {
    const phong = tho === null ? 0 : nhipTho(tho - 0.35 * v);
    const g = gDuoi + van + (gDau - gDuoi) * k;
    const [c, s] = [Math.cos(g) * (1 - siet * (1 - k)), Math.sin(g) * (1 - siet * (1 - k))];
    const h = y + (0.06 * phong + ha) * (0.3 + 0.7 * k);
    return [x * c - z * s + (nga[0] * h) / 3, h, x * s + z * c + (nga[1] * h) / 3, r * (1 + 0.03 * phong)];
  };
}
export const hangThan = (dang) => NGHI.map(bienThan(dang));

/** Chỗ xúc tu mọc khỏi thân theo một hướng: thân quấn hơn một vòng nên hướng nào cũng cắt khúc trên, khúc dưới, hoặc cả hai.
 *  Ưu tiên khúc trên. Gần đầu và gần đuôi thì trượt dần sang khúc kia, nên thân quay tới đâu gốc cũng đi liền, không nhảy khúc. */
export function gocXucTu(hang, ux, uz) {
  const cat = []; // [chỗ trên thân, xa trụ, cao, bán kính]
  let truoc = null;
  hang.forEach((q, i) => {
    const { v } = NGHI[i];
    if (v < 0.03 || v > 0.94) return;
    const nay = [q[0] * ux + q[2] * uz, q[2] * ux - q[0] * uz, q, v]; // dọc và ngang so với hướng
    if (truoc && (truoc[1] <= 0) !== (nay[1] <= 0) && truoc[0] + nay[0] > 0) {
      const f = truoc[1] / (truoc[1] - nay[1]);
      cat.push([truoc[3] + (v - truoc[3]) * f, ...[truoc[0] + (nay[0] - truoc[0]) * f, truoc[2][1] + (q[1] - truoc[2][1]) * f, truoc[2][3] + (q[3] - truoc[2][3]) * f]]);
    }
    truoc = nay;
  });
  let ra = cat[0];
  let giua = 0; // 1 là đang nằm đúng giữa hai khúc
  for (const c of cat.slice(1)) { // đi từ đuôi lên: khúc trên được chọn, trừ khi nó đã sát đầu, hoặc khúc dưới đã sát chót đuôi
    const k = Math.max(1 - mem((c[0] - 0.66) / 0.2), (1 - mem((ra[0] - 0.03) / 0.19)) * (1 - mem((c[0] - 0.8) / 0.14)));
    ra = tron(ra, c, k);
    giua = 4 * k * (1 - k);
  }
  const xa = Math.max(1.25 * NO, ra[1]);
  return [ux * xa, ra[2], uz * xa, Math.max(0.5 * NO, ra[3]) * (1 + 0.15 * giua)]; // nằm giữa hai khúc thì phình ra cho chạm cả hai
}

// Vòng của xúc tu, theo độ dài từ chỗ mọc. Hai nếp ở gốc, bốn nếp thưa dọc thân tay.
const NEP_TU = [1.0, 1.35, 2.2, 3.1, 4.0, 5.0];
export const CHO_TU = [-0.05, 0.35, 0.55, 0.7, 0.85, 1.6, 1.85, 2.6, 3.5, 4.5, 5.4, 5.8, 6.2, 6.6].map((s) => [s, 0]).concat(NEP_TU.flatMap((s) => [[s - 0.07, 0], [s, 1], [s + 0.07, 0]])).sort((a, b) => a[0] - b[0]).map(([s, lom]) => [s / 6.6, lom]);
/** Bán kính xúc tu ở cách chỗ mọc s, dài L, gốc bằng da thân r0. */
export function dayTu(s, L, r0, ngon = SO.xucTu.ngon) {
  const m = [[-0.05, r0 * 0.9], [0.35, r0], ...SO.xucTu.r, [Math.max(L, 3.1), ngon]];
  let i = 0;
  while (i < m.length - 2 && m[i + 1][0] < s) i++;
  return m[i][1] + (m[i + 1][1] - m[i][1]) * kep((s - m[i][0]) / (m[i + 1][0] - m[i][0]));
}
/** Xúc tu căng từ gốc g tới ngọn n { x, z, h }. vong: võng xuống. lech(s): xê [x, y, z] ở cách gốc s. */
export function hangTuCang(g, [nx, nz, nh], vong, lech = null) {
  const v = [nx - g[0], nh - g[1], nz - g[2]];
  const L = Math.hypot(...v);
  return CHO_TU.map(([u]) => {
    const s = Math.min(L, u * Math.max(6.6, 0) <= 2.2 ? u * 6.6 : 2.2 + ((u * 6.6 - 2.2) / 4.4) * (L - 2.2)); // gần gốc giữ đúng chỗ, ngoài đó giãn theo độ dài
    const t = Math.max(0, s / L);
    const d = lech?.(s, L) ?? [0, 0, 0];
    return [g[0] + (v[0] * s) / L + d[0], g[1] + (v[1] * s) / L - vong * 4 * t * (1 - t) + d[1], g[2] + (v[2] * s) / L + d[2], dayTu(s, L, g[3])];
  });
}

// ---- Pha 2 (GD-169). Số của Art: so-do-pha-2.json, chưa nhân NO. Góc quanh ống ở đây ngược dấu với file của Art vì trục z của three.js lật. ----
export const SO2 = {
  than: [[-1.0, 3.7, 1.95, 0.05], [-1.1, 3.15, 2.2, 0.22], [-0.85, 2.45, 2.2, 0.44], [-0.4, 1.88, 1.6, 0.67], [-0.05, 1.62, 0.7, 0.9], [0, 1.7, -0.2, 1.08], [0, 2.2, -0.78, 1.04], [0, 2.8, -1.1, 0.95], [0, 3.1, -1.4, 0.9]],
  dau: [0, 3.1, -1.4, Math.atan(0.85)], // tâm miệng, ngửa (radian)
  cang: { // vai, khuỷu, cẳng, cổ có vòng kim loại, đầu móng
    C1: [[0.55, 1.95, -0.4, 0.34], [1.35, 2.3, -0.5, 0.3], [1.95, 1.95, -0.75, 0.27], [2.12, 1.45, -0.95, 0.25], [2.0, 0.75, -2.05, 0.02]],
    C2: [[-0.5, 1.6, -0.6, 0.34], [-1.0, 1.65, -1.05, 0.3], [-1.32, 1.25, -1.4, 0.27], [-1.4, 0.85, -1.55, 0.25], [-1.25, 0.1, -2.6, 0.02]],
    C3: [[-0.55, 1.7, 0.25, 0.34], [-1.4, 1.95, 0.2, 0.3], [-1.98, 1.5, 0.02, 0.27], [-2.12, 1.05, -0.12, 0.25], [-2.3, 0.3, -1.15, 0.02]],
  },
  mo: { // dáng mở ngực, cùng số mốc với dáng rình
    than: [[-1.9, 2.3, 2.2, 0.05], [-1.75, 1.7, 2.45, 0.22], [-1.3, 1.15, 2.4, 0.44], [-0.6, 0.88, 1.75, 0.67], [-0.05, 1.0, 0.85, 0.9], [0, 1.55, 0.15, 1.08], [0, 2.35, 0.28, 1.04], [0, 3.1, 0.55, 0.95], [0, 3.6, 0.45, 0.9]],
    dau: [0, 3.6, 0.45, Math.atan(1 / 0.62)],
    cang: {
      C1: [[0.6, 2.0, 0.1, 0.34], [1.4, 2.5, 0.2, 0.3], [2.05, 2.45, -0.1, 0.27], [2.35, 2.1, -0.35, 0.25], [2.55, 1.3, -1.45, 0.02]],
      C2: [[-0.55, 1.35, -0.2, 0.34], [-1.15, 1.35, -0.7, 0.3], [-1.55, 0.95, -0.95, 0.27], [-1.62, 0.55, -1.1, 0.25], [-1.5, -0.1, -2.15, 0.02]],
      C3: [[-0.6, 1.9, 0.3, 0.34], [-1.5, 2.3, 0.35, 0.3], [-2.15, 2.0, 0.2, 0.27], [-2.35, 1.6, 0.05, 0.25], [-2.55, 0.8, -1.0, 0.02]],
    },
  },
  canh: [[0.79, -134, 0.72, 43], [0.79, 134, 0.72, 43]], // hai cánh vỏ ngực: chỗ trên thân, góc, nửa dài, nửa góc
  vo: [[0.86, -62, 0.3, 24]], // tấm vai
  dom: [[0.35, -80], [0.35, 80], [0.47, -55], [0.47, 60], [0.58, -90], [0.6, 85], [0.68, -60]],
  gai: [[0.27, 0.2], [0.34, 0.28], [0.41, 0.36], [0.48, 0.44], [0.55, 0.52], [0.62, 0.58], [0.69, 0.6]], // chỗ trên sống lưng, dài
  cut: [[0.42, -62], [0.55, 52], [0.63, -40]], // ba gốc xúc tu đứt
  nguc: { cho: 0.76, r: 0.76, sau: 0.68, vo: 64, loi: [0.33, 0.6], loiLui: 0.1, gan: 6 },
};
const MAU_DUONG = 8; // số điểm mỗi đoạn của đường thân
const phong2 = (ds) => ds.map((q) => q.map((v) => v * NO));
/** Dáng gốc pha 2 đã nhân NO, trục của Art: x phía càng C1, y lên, z về sau. Khóa 0 là rình, 1 là mở ngực. */
export const GOC2 = [SO2, SO2.mo].map(({ than, dau: [x, y, z, ngua], cang }) => ({ than: phong2(than), dau: [x * NO, y * NO, z * NO], ngua, cang: Object.fromEntries(Object.entries(cang).map(([t, ds]) => [t, phong2(ds)])) }));

/** Dựng pha 2 từ mốc thân m, tâm miệng dau, tay cang (trục như GOC2). g: góc xoay quanh trục đứng, tức hướng mặt cộng 90 độ. doi: [x, z] dời cả con. phong: phình bán kính. ben: hướng hông bên C1, lăn nghiêng thì đổi theo.
 *  Trả hang như hangThan, len: hướng sống lưng ở từng vòng, trượt dọc thân nên đuôi văng ngang hay thân dựng đứng đều không lật vỏ. */
export function dungDang2({ m, dau, ngua, cang, ben = [1, 0, 0], g = 0, doi = [0, 0], phong = 1, tho = null, sauTho = 0.03 }) {
  const [c, s] = [Math.cos(g), Math.sin(g)];
  const xoay = ([x, y, z, ...con]) => [x * c - z * s + doi[0], y, x * s + z * c + doi[1], ...con];
  const huong = ([x, y, z]) => [x * c - z * s, y, x * s + z * c];
  const n = (m.length - 1) * MAU_DUONG;
  const ds = Array.from({ length: n + 1 }, (_, i) => cong(m, i / n));
  const dai = [0];
  for (let i = 1; i <= n; i++) dai.push(dai[i - 1] + Math.hypot(ds[i][0] - ds[i - 1][0], ds[i][1] - ds[i - 1][1], ds[i][2] - ds[i - 1][2]));
  const vong = CHO_THAN.length;
  const [hang, T, L] = [[], [], Array(vong)];
  let j = 0;
  for (const [v] of CHO_THAN) {
    const q = v * dai[n];
    while (j < n - 1 && dai[j + 1] < q) j++;
    const p = tron(ds[j], ds[j + 1], (q - dai[j]) / Math.max(1e-6, dai[j + 1] - dai[j]));
    const [a, b] = [ds[Math.max(0, j - 1)], ds[Math.min(n, j + 2)]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1;
    T.push([(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l]);
    p[3] = Math.max(0.01, p[3]) * phong * (tho === null ? 1 : 1 + sauTho * nhipTho(tho - 0.3 * (1 - v)));
    hang.push(xoay(p));
  }
  const vuong = (l, t) => { const d = l[0] * t[0] + l[1] * t[1] + l[2] * t[2]; const r = l.map((v, i) => v - d * t[i]); const k = Math.hypot(...r) || 1; return r.map((v) => v / k); };
  const giua = Math.round(vong * 0.6);
  const tg = T[giua];
  L[giua] = vuong([ben[1] * tg[2] - ben[2] * tg[1], ben[2] * tg[0] - ben[0] * tg[2], ben[0] * tg[1] - ben[1] * tg[0]], tg); // lưng vuông góc với hông bên C1 và với thân
  for (let i = giua + 1; i < vong; i++) L[i] = vuong(L[i - 1], T[i]);
  for (let i = giua - 1; i >= 0; i--) L[i] = vuong(L[i + 1], T[i]);
  return { hang, len: L.map(huong), dai: dai[n], phong, ngua, dau: xoay(dau), cang: Object.fromEntries(Object.entries(cang).map(([t, k]) => [t, k.map(xoay)])) };
}
/** Dáng đứng pha 2. mo: 0 là rình, 1 là mở ngực. */
export function dang2({ mo = 0, g = 0, tho = null } = {}) {
  const [a, b] = GOC2;
  const pha = (x, y) => x.map((q, i) => tron(q, y[i], mo));
  return dungDang2({ m: pha(a.than, b.than), dau: tron(a.dau, b.dau, mo), ngua: a.ngua + (b.ngua - a.ngua) * mo, cang: Object.fromEntries(Object.keys(a.cang).map((t) => [t, pha(a.cang[t], b.cang[t])])), g, tho });
}
