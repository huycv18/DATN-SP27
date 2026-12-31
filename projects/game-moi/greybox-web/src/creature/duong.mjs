// Sinh vật vòng qua vật cản (GD-125, combat-driftlife.md 2.8 luật 49b): đường ngắn nhất trên ô 1 u khi có đích, xoay hướng khi chỉ có hướng bơi.
import { oDuoc } from './geometry.mjs';

const HO = 0.12; // u, chừa thêm quanh thân để không cọ mép
const MO_TOI_DA = 1400; // ô mở nhiều nhất mỗi lần tìm, đủ vòng một thân tàu 40 u
const DOI_PHIA = 6; // hệ số giá của ô trên đường cũ khi đường đó kẹt, để lần sau đi phía kia
const GIU_PHIA = 0.7; // hệ số giá của ô trên đường cũ khi còn đi được, để hai phía gần bằng nhau thì không đổi qua lại
const BUOC = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
const N = 4096;
const khoaO = (i, j) => (i + 2048) * N + j + 2048;
const tam = (k) => ({ x: Math.floor(k / N) - 2048 + 0.5, z: (k % N) - 2048 + 0.5 });

/** Thân bán kính r bơi thẳng từ a tới b có lọt không. */
export function thong(map, a, b, r, quaCua = false) {
  const L = Math.hypot(b.x - a.x, b.z - a.z);
  const n = Math.ceil(L / 0.4);
  for (let i = 1; i <= n; i++) if (!oDuoc(map, a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n, r - 0.05, quaCua)) return false;
  return true;
}

// Ô nào thân r đứng được, nhớ theo map và số cửa đang mở.
const nho = new WeakMap();
function oTrong(map, r, quaCua) {
  const khoa = `${r}|${(map.doors ?? []).filter((d) => d.open).length}|${map.solids.length}|${quaCua}`;
  if (!nho.has(map)) nho.set(map, new Map());
  const theo = nho.get(map);
  if (!theo.has(khoa)) theo.set(khoa, new Map());
  const o = theo.get(khoa);
  return (k) => {
    let v = o.get(k);
    if (v === undefined) { const p = tam(k); o.set(k, v = oDuoc(map, p.x, p.z, r + HO, quaCua)); }
    return v;
  };
}

/** Các điểm từ a tới gần b nhất có thể. cu: đường đang đi, ket: đường đó vừa kẹt. Không nhích được thì trả null. */
export function timDuong(map, a, b, r, cu = null, ket = false, quaCua = false) {
  const trong = oTrong(map, r, quaCua);
  const h = (k) => { const p = tam(k); return Math.hypot(p.x - b.x, p.z - b.z); };
  const quen = new Set((cu ?? []).map((p) => khoaO(Math.floor(p.x), Math.floor(p.z))));
  const gia = new Map();
  const truoc = new Map();
  const xong = new Set();
  const hang = []; // đống nhỏ nhất theo [ưu tiên, ô]
  const them = (u, k) => { let i = hang.push([u, k]) - 1; while (i) { const c = (i - 1) >> 1; if (hang[c][0] <= hang[i][0]) break; [hang[c], hang[i]] = [hang[i], hang[c]]; i = c; } };
  const lay = () => {
    const dau = hang[0]; const cuoi = hang.pop();
    if (hang.length) { hang[0] = cuoi; for (let i = 0; ;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < hang.length && hang[c][0] < hang[m][0]) m = c; if (m === i) break; [hang[m], hang[i]] = [hang[i], hang[m]]; i = m; } }
    return dau[1];
  };
  // Con vật có thể đang nép sát mép, nên bắt đầu từ các ô quanh nó mà bơi thẳng tới được.
  const [ci, cj] = [Math.floor(a.x), Math.floor(a.z)];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const k = khoaO(ci + i, cj + j);
    if (!trong(k) || !thong(map, a, tam(k), r, quaCua)) continue;
    const g = Math.hypot(tam(k).x - a.x, tam(k).z - a.z);
    gia.set(k, g); them(g + h(k), k);
  }
  let nhat = null;
  let ganNhat = Infinity;
  while (hang.length && xong.size < MO_TOI_DA) {
    const k = lay();
    if (xong.has(k)) continue;
    xong.add(k);
    const d = h(k);
    if (d < ganNhat) { ganNhat = d; nhat = k; }
    if (d < 0.8) break;
    const [i, j] = [Math.floor(k / N) - 2048, (k % N) - 2048];
    for (const [di, dj, dai] of BUOC) {
      const q = khoaO(i + di, j + dj);
      if (xong.has(q) || !trong(q) || (di && dj && !(trong(khoaO(i + di, j)) && trong(khoaO(i, j + dj))))) continue;
      const g = gia.get(k) + dai * (quen.has(q) ? (ket ? DOI_PHIA : GIU_PHIA) : 1);
      if (g < (gia.get(q) ?? Infinity)) { gia.set(q, g); truoc.set(q, k); them(g + h(q) * GIU_PHIA, q); }
    }
  }
  if (nhat === null) return null;
  const ra = [];
  for (let k = nhat; k !== undefined; k = truoc.get(k)) ra.push(tam(k));
  return ra.reverse();
}

const GOC = [0, 30, 60, 90, 120, 150, 180];
/** Chỉ có hướng (chạy trốn, bơi theo đàn, giằng co): xoay hướng tới khi phía trước xa u trống. Trả góc lệch (rad), phia là phía đang giữ, 0 là chưa chọn. */
export function gocTranh(map, v, ux, uz, xa, phia, quaCua) {
  for (const p of phia ? [phia, -phia] : [0]) {
    for (const g of GOC) {
      for (const s of p ? [p] : [1, -1]) {
        const a = (g * s * Math.PI) / 180;
        const [c, n] = [Math.cos(a), Math.sin(a)];
        if (thong(map, v, { x: v.x + (ux * c - uz * n) * xa, z: v.z + (ux * n + uz * c) * xa }, v.radius, quaCua)) return a;
      }
    }
  }
  return 0;
}
