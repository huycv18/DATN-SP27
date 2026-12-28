// Da bám xương (GD-150): nối các khối ống đo từ tranh thành một ống liền qua khớp, gắn mỗi đỉnh vào xương gần nó.
// Hình phủ ba góc và nét mực dùng nguyên của khoi.mjs, chỉ thêm phần bám xương vào shader đỉnh.
const VONG = 28; // số đỉnh một vòng, theo khoi.mjs
const NAP = 3; // số vòng nắp mỗi đầu của khối ống
const BUOC = 0.0075; // hai vòng cách nhau, đủ dày để chỗ gập không gãy cạnh
const kep = (v) => Math.min(1, Math.max(0, v));
export const em = (v) => { const u = kep(v); return u * u * (3 - 2 * u); };

const BAM = `
#include <skinbase_vertex>
  vec3 objectNormal = normal;
#include <skinnormal_vertex>
  objectNormal = normalize(objectNormal);`;
const DINH = `
#include <common>
#include <skinning_pars_vertex>
attribute vec2 uvT; attribute vec2 uvN; attribute vec2 uvS; attribute vec3 huong; attribute vec3 co; attribute vec4 mau;
varying vec2 vT; varying vec2 vS; varying vec2 vB; varying vec3 vH; varying vec3 vC; varying vec4 vM; varying vec3 vN;
void main() {
  vT = uvT; vS = uvN; vB = uvS; vH = huong; vC = co; vM = mau;${BAM}
  vN = normalize(normalMatrix * objectNormal);
  vec3 transformed = position;
#include <skinning_vertex>
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}`;
const VIEN_DINH = `
#include <common>
#include <skinning_pars_vertex>
uniform float net;
void main() {${BAM}
  vec3 transformed = position;
#include <skinning_vertex>
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed + objectNormal * net, 1.0);
}`;
/** Bản có bám xương của một chất vẽ trong khoi.mjs, dùng chung số (ngạt, nét) với bản gốc. */
const themBam = (T, chat, vertexShader) => new T.ShaderMaterial({ vertexShader, fragmentShader: chat.fragmentShader, side: chat.side, uniforms: chat.uniforms });
export const chatDa = (T, chat) => themBam(T, chat, DINH);
export const vienDa = (T, chat) => themBam(T, chat, VIEN_DINH);

const hangO = (ds, y) => {
  if (y >= ds[0][0]) return [y, ...ds[0].slice(1)];
  const i = ds.findIndex((h) => h[0] <= y);
  if (i < 0) return [y, ...ds.at(-1).slice(1)];
  const [a, b] = [ds[i - 1], ds[i]];
  const t = (a[0] - y) / (a[0] - b[0] || 1);
  return [y, ...[1, 2, 3, 4].map((k) => a[k] + (b[k] - a[k]) * t)];
};
// Lấy đoạn từ tren tới duoi của một khối, chia lại hàng cho đều, hình phủ cắt theo.
const catKhoi = (b, tren, duoi, hang = (y) => hangO(b.hang, y)) => {
  const [y0, y1] = [b.hang[0][0], b.hang.at(-1)[0]];
  const n = Math.max(3, Math.ceil((tren - duoi) / BUOC));
  const v = (o, y) => o[1] + (o[3] - o[1]) * kep((y0 - y) / (y0 - y1));
  return { ...b, hang: Array.from({ length: n + 1 }, (_, i) => hang(tren + ((duoi - tren) * i) / n)), uv: Object.fromEntries(Object.entries(b.uv).map(([g, o]) => [g, [o[0], v(o, tren), o[2], v(o, duoi)]])) };
};
// Bỏ nắp một đầu cho ống liền sang khối kế, tính lại pháp tuyến.
const boNap = (m, dau) => {
  const vong = m.g.attributes.position.count / VONG;
  const ix = [...m.g.index.array].filter((_, i, ds) => { const v = Math.floor(ds[i - (i % 3)] / VONG); return dau === 'tren' ? v >= NAP : v < vong - 1 - NAP; });
  m.g.setIndex(ix);
  m.g.computeVertexNormals();
  m.h = m.g.attributes.normal.clone();
  return m;
};
/** Nối hai khối ống của một tay hay chân thành ống liền. Trả hai mảnh chung một vòng đỉnh ở chỗ nối: cùng chỗ, cùng pháp tuyến. */
export function noiOng(k, tren, duoi) {
  const noi = (tren.hang.at(-1)[0] + duoi.hang[0][0]) / 2;
  const DEM = 0.022; // chỗ chuyển từ cỡ khối trên sang cỡ khối dưới
  const hang = (y) => { const [a, b, t] = [hangO(tren.hang, y), hangO(duoi.hang, y), em((noi + DEM - y) / (2 * DEM))]; return a.map((v, i) => v + (b[i] - v) * t); };
  const [a, b] = [boNap(k.ongDo({ ...catKhoi(tren, tren.hang[0][0], noi, hang) }), 'duoi'), boNap(k.ongDo({ ...catKhoi(duoi, noi, duoi.hang.at(-1)[0], hang) }), 'tren')];
  const [ia, ib] = [a.g.attributes.position.count - (NAP + 1) * VONG, NAP * VONG];
  for (const ten of ['g', 'h']) {
    const [na, nb] = [a, b].map((m) => (ten === 'g' ? m.g.attributes.normal : m.h));
    for (let j = 0; j < VONG; j++) {
      const v = [0, 1, 2].map((q) => na.getComponent(ia + j, q) + nb.getComponent(ib + j, q));
      const l = Math.hypot(...v);
      for (let q = 0; q < 3; q++) { na.setComponent(ia + j, q, v[q] / l); nb.setComponent(ib + j, q, v[q] / l); }
    }
  }
  return [a, b];
}

/** Trọng số dọc theo một chuỗi xương từ trên xuống. moc: [cao của khớp, nửa bề rộng chỗ gập, xương dưới, xương phụ nếu có], bề rộng là số hay hàm (x, z). */
export const theoDoc = (dau, moc) => (x, y, z) => {
  let tren = dau;
  for (const [cao, be, duoi, phu] of moc) {
    const rong = typeof be === 'number' ? be : be(x, z);
    const t = kep((cao + rong - y) / (2 * rong));
    if (t < 1) return phu ? (t < 0.5 ? [[tren, 1 - em(2 * t)], [phu, em(2 * t)]] : [[phu, 1 - em(2 * t - 1)], [duoi, em(2 * t - 1)]]) : [[tren, 1 - em(t)], [duoi, em(t)]];
    tren = duoi;
  }
  return [[tren, 1]];
};

const GAP = [0.2, 0.8]; // nửa bề rộng ở mặt trong và mặt ngoài, nhân bán kính
/** Bề rộng chỗ gập của khuỷu, gối: mặt trong hẹp cho ra một nếp gọn, mặt ngoài rộng cho tròn. truoc: 1 là gập về trước (khuỷu), -1 là gập về sau (gối). */
export const gapMotPhia = (zKhop, r, truoc, [trong, ngoai] = GAP) => (x, z) => r * (ngoai + (trong - ngoai) * em(0.5 + (truoc * (z - zKhop)) / (1.6 * r)));

/** Gộp mọi mảnh thành một lưới bám xương và một lưới nét mực. manh: [mảnh của khoi.mjs, hàm trọng số (x, y, z) trả [[tên xương, phần], ...] tối đa 4]. */
export function ganDa(T, cha, manh, bo, { chat, vien, mauVien }) {
  const du = { position: [], normal: [], huong: [], uvT: [], uvN: [], uvS: [], co: [], mau: [], skinWeight: [] };
  const [chiSo, ix] = [[], []];
  for (const [m, trong] of manh) {
    const [p, n] = [m.g.attributes.position, m.g.attributes.normal];
    const dau = du.position.length / 3;
    for (let i = 0; i < p.count; i++) {
      const v = [p.getX(i), p.getY(i), p.getZ(i)];
      du.position.push(...v);
      du.normal.push(n.getX(i), n.getY(i), n.getZ(i));
      du.huong.push(m.h.getX(i), m.h.getY(i), m.h.getZ(i));
      du.co.push(...m.co);
      const toi = m.toi ? m.toi(i) : 1;
      du.mau.push(...(m.muc?.(i) ? [...mauVien, 1] : m.rieng?.(i) ?? [m.mau[0] * toi, m.mau[1] * toi, m.mau[2] * toi, m.mau[3]]));
      const w = trong(...v).sort((a, b) => b[1] - a[1]).slice(0, 4);
      const tong = w.reduce((s, q) => s + q[1], 0);
      for (let q = 0; q < 4; q++) { chiSo.push(w[q] ? bo.so[w[q][0]] : 0); du.skinWeight.push(w[q] ? w[q][1] / tong : 0); }
    }
    ['uvT', 'uvN', 'uvS'].forEach((ten, q) => du[ten].push(...m.uvs[q]));
    for (const q of m.g.index.array) ix.push(q + dau);
  }
  const g = new T.BufferGeometry();
  for (const [ten, ds] of Object.entries(du)) g.setAttribute(ten, new T.Float32BufferAttribute(ds, ten.startsWith('uv') ? 2 : ten === 'mau' || ten === 'skinWeight' ? 4 : 3));
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(chiSo, 4));
  g.setIndex(ix);
  return [chat, vien].map((c) => { const l = new T.SkinnedMesh(g, c); l.frustumCulled = false; cha.add(l); return l; });
}
