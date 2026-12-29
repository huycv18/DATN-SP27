// Khối của Scrapmaw 3D pha 1 (GD-163). Màu và hoa văn của Art: art/C/33-scrapmaw-3d/.
// Ống mềm (thân, xúc tu, càng) uốn trong shader: máy chỉ tính vài chục vòng mỗi khung, da, vỏ vá, đốm và viền đều bám theo vòng.
import { RAD, NO, NHOM, SO, NGAN_SAU, DAI_THAN, CHO_THAN, CHO_TU, NGHI as NGHI_THAN, hangThan, bienThan, nhipTho, mem, goc as gocKep } from './so.mjs';

const MAU = {
  da: '#725C72', // vật cảnh
  daNgan: '#3E3142', // vật cảnh
  loi: '#A75E5E', // vật cảnh
  hong: '#442833', // vật cảnh
  hongSau: '#2D1B2B', // vật cảnh
  rang: '#F2C6A3', // vật cảnh
  vo: '#AC8D80', // vật cảnh
  voKe: '#71575B', // vật cảnh
  dom: '#8E3E45', // vật cảnh
  domVien: '#3A2233', // vật cảnh
  dinh: '#C9AC98', // vật cảnh
  cap: '#A47A6A', // vật cảnh
  thit: '#B0606A', // vật cảnh
};
const LOI = [0, 1.55 * NO, 0]; // tâm sáng của trụ lõi
const SO_QUANH = 20; // số quả cầu dọc thân dùng để tính khe tối

// ---- Shader ----
// Tô hai nấc ranh cứng như tranh. vT khe áp nhau, vA ánh lõi, vI mặt trong khúc uốn, vS chỗ dọc ống tính bằng số nếp, vG nhóm để chớp trắng.
const MANH = `
uniform sampler2D hinh; uniform float coHinh; uniform vec3 nenHinh; uniform float damHinh; uniform float trang[8];
varying vec2 vU; varying vec3 vM; varying vec3 vN; varying float vT; varying float vA; varying float vI; varying float vS; varying float vG;
void main() {
  vec3 v = texture2D(hinh, vU).rgb;
  v = clamp(nenHinh * pow(v / nenHinh, vec3(damHinh)), 0.0, 1.0); // nét trong hoa văn đậm thêm, màu nền giữ nguyên
  vec3 c = mix(vec3(1.0), v, coHinh) * vM;
  float d = dot(normalize(vN), normalize(vec3(-0.5, 0.55, 0.67)));
  float ho = 1.0 - smoothstep(0.5, 0.75, vT);
  c *= mix(vec3(1.0), vec3(1.14, 1.08, 1.03), smoothstep(0.55, 0.58, d) * ho);
  c *= mix(vec3(1.0), vec3(1.25, 1.23, 1.19), smoothstep(0.76, 0.86, d) * step(vT, 0.12)); // vệt sáng rộng dọc lưng ống cho thân tròn
  c *= mix(vec3(0.7, 0.6, 0.7), vec3(1.0), smoothstep(0.2, 0.24, d - vT * 0.7));
  c *= mix(vec3(0.72, 0.66, 0.74), vec3(1.0), smoothstep(-0.3, -0.26, d)); // gầm tối thêm một nấc
  float nep = abs(fract(vS + 0.1 * sin(vU.x * 12.566)) - 0.5) * 2.0;
  c *= 1.0 - 0.5 * smoothstep(0.76, 0.9, nep) * smoothstep(0.05, 0.4, vI);
  c *= mix(1.0, 0.4, smoothstep(0.52, 0.58, vI)); // thành trong tối hẳn
  float a = 0.35 * smoothstep(0.3, 0.62, vA) + 0.65 * smoothstep(0.62, 0.85, vA); // ánh lõi mềm, ngả vàng
  c += vec3(0.5, 0.34, 0.02) * a * (0.42 + 0.8 * c) * ho;
  c *= mix(1.0, 0.32, smoothstep(0.66, 0.78, vT));
  c = mix(c, vec3(0.114, 0.098, 0.188), smoothstep(0.88, 0.93, vT)); // nét mực ở chỗ khúc này đè khúc kia
  gl_FragColor = vec4(mix(min(c, 1.0), vec3(1.0), trang[int(vG + 0.5)]), 1.0);
}`;
const RA = 'varying vec2 vU; varying vec3 vM; varying vec3 vN; varying float vT; varying float vA; varying float vI; varying float vS; varying float vG;';
const CHUNG = `
const vec3 LOI = vec3(${LOI.map((v) => v.toFixed(3)).join(', ')});
float anhLoi(vec3 p, vec3 n, float vong) { vec3 l = LOI - p; float xa = length(l); return max(0.0, dot(n, l / xa) + vong) * clamp(1.75 - xa / ${(1.7 * NO).toFixed(3)}, 0.0, 1.0); }
float bongDo(vec3 p) { return 0.12 * p.y; }`;
// Đỉnh của khối cứng. BONG: đổ xuống sàn.
const DINH_CUNG = `${CHUNG}
attribute vec2 uvH; attribute vec3 mau; attribute float toi; attribute float am; attribute float trong; attribute float nep; attribute float nhom;
uniform float net;
${RA}
void main() {
#ifdef BONG
  vec4 w = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(w.x + bongDo(w.xyz), 0.01, w.z - bongDo(w.xyz), 1.0);
#else
  vU = uvH; vM = mau; vT = toi; vA = am; vI = trong; vS = nep; vG = nhom; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
#endif
}`;
// Đỉnh bám ống. H: tâm và bán kính từng vòng, D: hướng dọc và độ loe, U: véc tơ uốn và chỗ dọc ống (u), L: hướng lên của vòng khi ống dựng đứng được.
const DINH_ONG = `${CHUNG}
uniform vec4 H[SO_VONG]; uniform vec4 D[SO_VONG]; uniform vec4 U[SO_VONG];
#ifdef CO_LEN
uniform vec4 L[SO_VONG];
#endif
#ifndef THAN
uniform vec4 Q[${SO_QUANH}];
#endif
attribute vec4 cho; // vòng, góc quanh ống, cao hơn da, lõm
attribute vec2 uvH; attribute vec3 mau; attribute float vien; attribute float nhom;
uniform float net;
${RA}
float khe(vec3 p, float s) {
  float xa = length(p.xz) - ${(0.8 * NO).toFixed(3)};
  float ho = p.y > ${(2.45 * NO).toFixed(3)} ? length(vec2(max(0.0, xa), p.y - ${(2.45 * NO).toFixed(3)})) : xa;
#ifdef THAN
  for (int i = 3; i < SO_VONG; i += 2) if (abs(U[i].w - s) > ${(2.4 * NO).toFixed(3)}) ho = min(ho, length(p - H[i].xyz) - H[i].w);
#else
  for (int i = 0; i < ${SO_QUANH}; i++) ho = min(ho, length(p - Q[i].xyz) - Q[i].w);
#endif
  return clamp(1.0 - ho / 0.34, 0.0, 1.0);
}
void main() {
  int i = int(min(floor(cho.x), float(SO_VONG - 2)));
  float f = cho.x - float(i);
  vec4 h = mix(H[i], H[i + 1], f); vec4 d = mix(D[i], D[i + 1], f); vec4 u = mix(U[i], U[i + 1], f);
  vec3 t = normalize(d.xyz);
#ifdef CO_LEN
  vec3 len = mix(L[i], L[i + 1], f).xyz; len = normalize(len - t * dot(len, t));
#else
  vec3 len = normalize(vec3(0.0, 1.0, 0.0) - t * t.y);
#endif
  vec3 e = len * cos(cho.y) + cross(len, t) * sin(cho.y);
#ifdef THAN
  float ban = h.w - cho.w * mix(0.5, 1.0, smoothstep(-0.2, 0.5, -dot(e.xz, normalize(h.xz)))); // ngấn sâu ở phía sát trụ, mặt ngoài còn một nửa cho viền khỏi lồi như quả bí
#else
  float ban = h.w - cho.w;
#endif
  float kc = dot(u.xyz, e);
  if (kc * ban > 0.75) ban = 0.75 / kc; // phía trong khúc uốn gắt thì ép lại cho da không gập nếp
  vec3 p = h.xyz + e * (ban + cho.z);
  vec3 n = normalize(e - t * d.w);
#ifdef VIEN
  p += n * net * vien;
#endif
#ifdef BONG
  vec4 w = modelMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(w.x + bongDo(w.xyz), 0.01, w.z - bongDo(w.xyz), 1.0);
#else
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
#endif
#if !defined(VIEN) && !defined(BONG)
  vN = normalize(normalMatrix * n); vM = mau; vG = nhom; vS = u.w / 0.3;
#ifdef UV_THEO_ONG
  vU = vec2(uvH.x, u.w * 0.5);
#else
  vU = uvH;
#endif
  float xa = length(p.xz);
  vT = xa > 3.2 ? 0.0 : max(khe(p, u.w) * vien, 0.15 * (1.0 - vien));
  vI = xa > 2.9 ? 0.0 : max(0.0, -dot(n.xz, p.xz) / max(xa, 0.01)) * vien;
  vA = anhLoi(p, n, 0.1) * vien;
#endif
}`;
const DINH_BONG_TRU = `
uniform vec4 Q[${SO_QUANH}]; varying float vT;
void main() { float ho = 9.0; for (int i = 0; i < ${SO_QUANH}; i++) ho = min(ho, length(position - Q[i].xyz) - Q[i].w); vT = clamp(1.0 - ho / 0.55, 0.0, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const MANH_VIEN = 'uniform vec3 mucVien; void main() { gl_FragColor = vec4(mucVien, 1.0); }';
const MANH_BONG = 'void main() { gl_FragColor = vec4(0.02, 0.02, 0.06, 0.38); }';

/** hv: { da, vo, loi, rang } hoa văn của Art, thiếu thì tô màu trơn. canh: số cạnh quanh thân. */
export function taoKhoi(T, k, hv = {}, canh = 24) {
  const rgb = Object.fromEntries(Object.entries(MAU).map(([ten, h]) => [ten, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)]));
  const trang = { value: new Float32Array(8) }; // độ trắng của từng nhóm
  const quanh = { value: new Float32Array(SO_QUANH * 4) };
  const net = k.vien.uniforms.net;
  const mucVien = { value: k.vien.uniforms.mau.value };
  const hinhCua = {};
  const matHinh = (ten) => (hinhCua[ten] ??= (() => {
    const anh = hv[ten] ?? null;
    const hinh = new T.Texture(anh);
    Object.assign(hinh, { flipY: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4, needsUpdate: !!anh });
    return { hinh: { value: hinh }, coHinh: { value: anh ? 1 : 0 }, nenHinh: { value: new T.Vector3(...(rgb[ten] ?? [1, 1, 1])) }, damHinh: { value: { da: 1, loi: 1.7 }[ten] ?? 1.3 }, trang };
  })());
  const lamBong = { transparent: true, depthFunc: T.LessDepth };
  const cung = {}; // chất của khối cứng theo hoa văn
  const chatCung = (ten) => (cung[ten] ??= new T.ShaderMaterial({ vertexShader: DINH_CUNG, fragmentShader: MANH, side: T.DoubleSide, uniforms: matHinh(ten) }));
  const bongCung = new T.ShaderMaterial({ vertexShader: DINH_CUNG, fragmentShader: MANH_BONG, defines: { BONG: 1 }, uniforms: {}, ...lamBong });
  // Hoa văn đã mang màu mặt thường, nên đỉnh chỉ nhân tỉ lệ so với màu đó.
  const mauDinh = (ten, nen) => (nen && hv[nen] ? rgb[ten].map((v, i) => v / rgb[nen][i]) : rgb[ten]);
  const themLuoi = (cha, g, chat, lop = 0) => { const m = new T.Mesh(g, chat); m.frustumCulled = false; m.layers.set(lop); cha.add(m); return m; };

  // ---- Khối cứng ----
  // ds: [hình của three.js, màu hoặc hàm màu]. Lớp 0 là hình, lớp 4 là bóng trên sàn.
  const gop = (cha, ds, nhom, { vien = 1, bong = true, nen = null, uv = null, nep = null, trong = 0, toi = 0 } = {}) => { // vien: độ dày viền so với viền thân, 0 là không
    const o = { P: [], N: [], mau: [], uv: [], nep: [], vien: [] };
    const ix = [];
    ds.forEach(([g, mau], n) => {
      const dau = o.P.length / 3;
      const p = g.attributes.position;
      o.P.push(...p.array);
      o.N.push(...g.attributes.normal.array);
      for (let i = 0; i < p.count; i++) {
        const u = g.attributes.u?.getX(i) ?? 0; // răng, móng, gai: chỗ dọc theo từ chân tới mũi
        const dan = g.attributes.u ? SO.nanh.dan[0] + (SO.nanh.dan[1] - SO.nanh.dan[0]) * u : 1; // mũi sáng nhất
        o.mau.push(...mauDinh(typeof mau === 'function' ? mau(i) : mau, nen).map((v) => v * dan));
        o.vien.push(vien * (1 - u) ** 0.8); // nét viền hết ở mũi nhọn
        o.uv.push(...(uv ? uv(g, i, n) : [p.getX(i) / 2.5 + n * 0.37, (p.getY(i) + p.getZ(i)) / 2.5]));
        o.nep.push(nep ? nep(i) : 0);
      }
      for (let i = 0; i < g.index.count; i++) ix.push(g.index.getX(i) + dau);
    });
    const g = new T.BufferGeometry();
    const n = o.nep.length;
    for (const [ten, a, c] of [['position', o.P, 3], ['normal', o.N, 3], ['mau', o.mau, 3], ['uvH', o.uv, 2], ['nep', o.nep, 1]]) g.setAttribute(ten, new T.Float32BufferAttribute(a, c));
    for (const [ten, v] of [['nhom', NHOM.indexOf(nhom)], ['toi', toi], ['trong', trong], ['am', 0]]) g.setAttribute(ten, new T.BufferAttribute(new Float32Array(n).fill(v), 1));
    g.setIndex(ix);
    themLuoi(cha, g, chatCung(nen ?? 'tron'));
    if (vien) {
      const v = new T.BufferGeometry();
      v.setAttribute('position', g.attributes.position);
      v.setAttribute('normal', new T.Float32BufferAttribute(o.N.map((q, i) => q * o.vien[Math.floor(i / 3)]), 3));
      v.setIndex(ix);
      themLuoi(cha, v, k.vien);
    }
    if (bong) themLuoi(cha, g, bongCung, 4);
    return g;
  };

  // ---- Ống ----
  // so: số vòng. than: tính khe theo chính các vòng của nó. len: ống có lúc dựng đứng nên phải tự giữ hướng lên.
  const taoOng = (cha, so, { than = false, len = false } = {}) => {
    const mang = () => ({ value: new Float32Array(so * 4) });
    const du = { H: mang(), D: mang(), U: mang(), ...(len && { L: mang() }), ...(!than && { Q: quanh }) };
    const defines = { SO_VONG: so, ...(than && { THAN: 1 }), ...(len && { CO_LEN: 1 }) };
    const chat = (them, uniforms, manh, khac) => new T.ShaderMaterial({ vertexShader: DINH_ONG, fragmentShader: manh, defines: { ...defines, ...them }, uniforms: { ...du, ...uniforms }, ...khac });
    const chatVien = chat({ VIEN: 1 }, { net, mucVien }, MANH_VIEN, { side: T.BackSide });
    const chatBong = chat({ BONG: 1 }, {}, MANH_BONG, lamBong);
    return {
      /** dinh: [{ cho: [vòng, góc, cao, lõm], uv, mau, vien, nhom }] */
      luoi(dinh, ix, { nen = null, vien = true, bong = true, theoOng = false } = {}) {
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(dinh.length * 3), 3)); // three.js đòi có, shader không dùng
        for (const [ten, c, lay] of [['cho', 4, (d) => d.cho], ['uvH', 2, (d) => d.uv ?? [0, 0]], ['mau', 3, (d) => mauDinh(d.mau, nen)], ['vien', 1, (d) => [d.vien ?? 1]], ['nhom', 1, (d) => [NHOM.indexOf(d.nhom)]]]) g.setAttribute(ten, new T.Float32BufferAttribute(dinh.flatMap(lay), c));
        g.setIndex(ix);
        themLuoi(cha, g, chat(theoOng ? { UV_THEO_ONG: 1 } : {}, matHinh(nen ?? 'tron'), MANH, { side: T.DoubleSide }));
        if (vien) themLuoi(cha, g, chatVien);
        if (bong) themLuoi(cha, g, chatBong, 4);
        return g;
      },
      /** hang: [[x, cao, z, bán kính], ...] trục game. */
      dat(hang) {
        const [H, D, U] = [du.H.value, du.D.value, du.U.value];
        let s = 0;
        for (let i = 0; i < so; i++) {
          const o = i * 4;
          const q = hang[i];
          H[o] = q[0]; H[o + 1] = q[1]; H[o + 2] = -q[2]; H[o + 3] = q[3];
          if (i) s += Math.hypot(H[o] - H[o - 4], H[o + 1] - H[o - 3], H[o + 2] - H[o - 2]);
          U[o + 3] = s;
        }
        for (let i = 0; i < so; i++) { // hướng ở mỗi vòng lấy theo tỉ lệ hai đoạn kề vì các vòng cách nhau không đều
          const o = i * 4;
          const [a, b] = [Math.max(0, i - 1) * 4, Math.min(so - 1, i + 1) * 4];
          const da = Math.max(1e-5, U[o + 3] - U[a + 3]); const db = Math.max(1e-5, U[b + 3] - U[o + 3]);
          const [ka, kb] = [i === 0 ? 0 : i === so - 1 ? 1 : db / (da + db), i === 0 ? 1 : i === so - 1 ? 0 : da / (da + db)];
          let dai = 0;
          for (let c = 0; c < 3; c++) { const v = ((H[o + c] - H[a + c]) / da) * ka + ((H[b + c] - H[o + c]) / db) * kb; D[o + c] = v; dai += v * v; }
          dai = Math.sqrt(dai) || 1;
          for (let c = 0; c < 3; c++) D[o + c] /= dai;
          D[o + 3] = (H[b + 3] - H[a + 3]) / Math.max(0.05, U[b + 3] - U[a + 3]);
        }
        for (let i = 0; i < so; i++) { // độ uốn đo trên đoạn dài chừng 0,9 u cho khỏi nhiễu ở chỗ các vòng sát nhau
          const o = i * 4;
          let [a, b] = [i, i];
          while (a > 0 && U[o + 3] - U[a * 4 + 3] < 0.45) a--;
          while (b < so - 1 && U[b * 4 + 3] - U[o + 3] < 0.45) b++;
          const l = Math.max(0.05, U[b * 4 + 3] - U[a * 4 + 3]);
          for (let c = 0; c < 3; c++) U[o + c] = (D[b * 4 + c] - D[a * 4 + c]) / l;
        }
        if (!len) return;
        const L = du.L.value;
        const v = [0, 1, 0]; // trượt hướng lên dọc ống, không xoắn
        for (let i = 0; i < so; i++) {
          const o = i * 4;
          let d = v[0] * D[o] + v[1] * D[o + 1] + v[2] * D[o + 2];
          for (let c = 0; c < 3; c++) v[c] -= d * D[o + c];
          d = Math.hypot(...v) || 1;
          for (let c = 0; c < 3; c++) { v[c] /= d; L[o + c] = v[c]; }
        }
      },
      du,
    };
  };
  // Da quanh ống. cho: [_, lõm] của từng vòng. nua: nếp chỉ ôm nửa trên. vien(i): viền mỏng đi ở chỗ mọc.
  const da = (ong, cho, vong, { lap, nua = false, nhom, vien = () => 1, bit = false }) => {
    const [dinh, ix, M] = [[], [], vong + 1];
    cho.forEach(([, lom], i) => { for (let j = 0; j < M; j++) {
      const g = (j / vong) * Math.PI * 2;
      const om = nua ? Math.max(0, Math.cos(g)) : 1;
      dinh.push({ cho: [i, g, 0, lom * om * NGAN_SAU], uv: [(j / vong) * lap, 0], mau: lom && om > 0.25 ? 'daNgan' : 'da', vien: vien(i), nhom: nhom(i) });
    } });
    for (let i = 0; i < cho.length - 1; i++) for (let j = 0; j < vong; j++) { const [a, b] = [i * M + j, i * M + j + 1]; ix.push(a, a + M, b, b, a + M, b + M); }
    if (bit) { // đầu đứt: mặt cắt đỏ
      const [tam, dau] = [dinh.length, (cho.length - 1) * M];
      dinh.push({ cho: [cho.length - 1, 0, -0.18, 0], mau: 'thit', nhom: nhom(0) });
      for (let j = 0; j < vong; j++) ix.push(dau + j, tam, dau + j + 1);
    }
    return ong.luoi(dinh, ix, { nen: 'da', theoOng: true });
  };

  // Hộp vuông mép vát, pháp tuyến liền nên vỏ viền không hở ở góc.
  const hop = (r) => {
    const g = new T.BoxGeometry(2, 2, 2, 3, 3, 3);
    const p = g.attributes.position;
    const v = Math.min(...r) * 0.4;
    for (let i = 0; i < p.count; i++) {
      const q = [p.getX(i), p.getY(i), p.getZ(i)];
      const n = new T.Vector3(...q.map((t) => (Math.abs(t) > 0.9 ? Math.sign(t) : 0))).normalize();
      g.attributes.normal.setXYZ(i, n.x, n.y, n.z);
      p.setXYZ(i, ...q.map((t, c) => Math.sign(t) * (r[c] - v) + n.getComponent(c) * v));
    }
    return g;
  };

  const goc = new T.Group();

  // ---- Thân ----
  const than = taoOng(goc, CHO_THAN.length, { than: true });
  da(than, CHO_THAN, canh, { lap: 2, nhom: (i) => (CHO_THAN[i][0] < 0.25 ? 'duoi' : CHO_THAN[i][0] > 0.87 ? 'dau' : 'than') });
  // Đồ bám trên da: đổi chỗ dọc thân sang số vòng.
  const vongCua = (v) => { let i = 0; while (i < CHO_THAN.length - 2 && CHO_THAN[i + 1][0] < v) i++; return i + (v - CHO_THAN[i][0]) / (CHO_THAN[i + 1][0] - CHO_THAN[i][0]); };
  const nghi = hangThan({ gDau: 0, gDuoi: 0 });
  const banO = (v) => { const q = vongCua(v); const i = Math.floor(q); return nghi[i][3] + (nghi[i + 1][3] - nghi[i][3]) * (q - i); };
  const bam = (v, a, cao, dx = 0, dy = 0) => [vongCua(v + dx / DAI_THAN), a * RAD + dy / banO(v), cao, 0]; // dx dọc thân, dy quanh ống, u
  {
    const LV = 5;
    const [dinh, ix] = [[], []];
    SO.vo.forEach(([v, a, l, w], n) => {
      const dau = dinh.length;
      const o = (i, j) => dau + i * LV + j;
      const mep = [];
      for (let j = 0; j < LV - 1; j++) mep.push([0, j]);
      for (let i = 0; i < LV - 1; i++) mep.push([i, LV - 1]);
      for (let j = LV - 1; j > 0; j--) mep.push([LV - 1, j]);
      for (let i = LV - 1; i > 0; i--) mep.push([i, 0]);
      const [ux, uy] = [[0.24, 0.14], [0.95, 0.42], [0.22, 0.96]][n];
      const them = (i, j, cao, mau) => {
        const [x, y] = [(i / (LV - 1)) * 2 - 1, (j / (LV - 1)) * 2 - 1];
        const vat = Math.abs(x) === 1 && Math.abs(y) === 1 ? 0.86 : 1; // góc vát
        dinh.push({ cho: bam(v, a + y * vat * w, cao, x * vat * l * NO), uv: [(x * vat * l * NO) / 2.5 + ux, (y * vat * w) / 170 + uy], mau, nhom: 'vo' });
      };
      for (let i = 0; i < LV; i++) for (let j = 0; j < LV; j++) them(i, j, 0.13, 'vo');
      for (const [i, j] of mep) them(i, j, -0.05, 'voKe');
      for (let i = 0; i < LV - 1; i++) for (let j = 0; j < LV - 1; j++) ix.push(o(i, j), o(i + 1, j), o(i, j + 1), o(i, j + 1), o(i + 1, j), o(i + 1, j + 1));
      mep.forEach((m, i) => { const [p, q] = [o(...m), o(...mep[(i + 1) % mep.length])]; const [x, y] = [i, (i + 1) % mep.length].map((e) => dau + LV * LV + e); ix.push(p, q, x, q, y, x); });
    });
    than.luoi(dinh, ix, { nen: 'vo' });
  }
  {
    const [dinh, ix] = [[], []];
    const chom = (v, a, dx, dy, cao, ds, so, nhom) => { // chỏm tròn nhiều vành [bán kính, độ cao, màu]
      const dau = dinh.length;
      dinh.push({ cho: bam(v, a, cao, dx, dy), mau: ds[0][2], nhom });
      for (const [ban, h, mau] of ds) for (let i = 0; i < so; i++) { const g = (i / so) * Math.PI * 2; dinh.push({ cho: bam(v, a, h, dx + Math.cos(g) * ban, dy + Math.sin(g) * ban), mau, nhom }); }
      for (let i = 0; i < so; i++) {
        const j = (i + 1) % so;
        ix.push(dau, dau + 1 + i, dau + 1 + j);
        for (let q = 0; q < ds.length - 1; q++) { const [x, y] = [dau + 1 + q * so, dau + 1 + (q + 1) * so]; ix.push(x + i, y + i, x + j, x + j, y + i, y + j); }
      }
    };
    for (const [v, a] of SO.dom) chom(v, a, 0, 0, 0.08, [[0.135, 0.055, 'dom'], [0.14, 0.05, 'domVien'], [0.185, 0.01, 'domVien']], 12, 'than');
    for (const [v, a, l, w] of SO.vo) {
      const rong = w * RAD * banO(v);
      for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) chom(v, a, x * l * NO * 0.7, y * rong * 0.7, 0.21, [[0.06, 0.18, 'dinh'], [0.085, 0.13, 'voKe']], 10, 'vo');
      for (let c = 0; c < 4; c++) for (let i = 0; i < 6; i++) { // đường hàn: vạch đứt chạy quanh, cách mép một đoạn
        const [t0, t1] = [-0.78 + i * 0.27, -0.78 + i * 0.27 + 0.17];
        const dau = dinh.length;
        for (const [t, e] of [[t0, 0.83], [t1, 0.83], [t0, 0.86], [t1, 0.86]]) { const [x, y] = [[t, e], [t, -e], [e, t], [-e, t]][c]; dinh.push({ cho: bam(v, a, 0.145, x * l * NO, y * rong), mau: 'voKe', nhom: 'vo' }); }
        ix.push(dau, dau + 1, dau + 2, dau + 2, dau + 1, dau + 3);
      }
    }
    than.luoi(dinh, ix, { vien: false, bong: false });
  }

  // ---- Đầu: miệng, răng, cáp. Khối cứng, đi theo ngọn cổ. ----
  const dau = new T.Group();
  const mieng = new T.Group(); // miệng ở gốc nhóm, nhìn +z của three.js
  goc.add(dau);
  dau.add(mieng);
  dau.scale.setScalar(NO);
  mieng.position.set(SO.dau.tam[0], SO.dau.tam[1], -SO.dau.tam[2]);
  const { r } = SO.dau;
  const h = SO.hong;
  // Lợi dày: vành phồng ra trước, rồi phễu họng.
  const mat = [[r * 0.8, -0.3, 'loi'], [r * 0.95, -0.22, 'loi'], [r * 1.04, -0.08, 'loi'], [r * 1.09, 0.08, 'loi'], [r * 1.06, 0.22, 'loi'], [r * 0.96, 0.3, 'loi'], [r * 0.86, 0.28, 'loi'], [r * h.dau, 0.18, 'loi'], [r * h.dau * 0.98, 0.1, 'hong'], [r * 0.72, -0.08, 'hong'], [r * 0.6, -0.1, 'hong'], [r * 0.59, -0.19, 'hong'], [r * 0.5, 0.1 - r * h.sau * 0.45, 'hong'], [r * 0.34, 0.1 - r * h.sau * 0.7, 'hongSau'], [0.01, 0.1 - r * h.sau, 'hongSau']];
  const MUI = 44; // cạnh quanh miệng, mỗi múi lợi bốn cạnh
  const gMieng = new T.LatheGeometry(mat.map(([x, y]) => new T.Vector2(x, y)), MUI);
  for (let i = 0; i < gMieng.attributes.position.count; i++) { // lợi sần thành múi
    const [q, m] = [(Math.floor(i / mat.length) / MUI) * Math.PI * 2, i % mat.length];
    if (m < 2 || m > 7) continue;
    const c = 1 + 0.022 * Math.sin(q * 11);
    const p = gMieng.attributes.position;
    p.setXYZ(i, p.getX(i) * c, p.getY(i) + 0.02 * Math.sin(q * 11 + 1), p.getZ(i) * c);
  }
  // Khớp cầu sau vành lợi: mặt xoay lệch so với cổ mà không hở và không lòi ống cổ ra miệng.
  gop(mieng, [[new T.SphereGeometry(r * 0.97, 26, 14, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58).rotateX(Math.PI / 2).translate(0, 0, -0.18), 'da']], 'dau', { nen: 'da', uv: (g, i) => [g.attributes.uv.getX(i) * 3, g.attributes.uv.getY(i) * 2] });
  const gLoi = gop(mieng, [[gMieng.rotateX(Math.PI / 2), (i) => mat[i % mat.length][2]]], 'dau', { nen: 'loi', uv: (g, i) => [(Math.floor(i / mat.length) / MUI) * 5, (i % mat.length) * 0.13] });
  // Răng, móng, gai: ống quanh một đường cong, bán kính giảm thẳng từ gốc tới một điểm. ds: [x, y, z, bán kính], trục three.js.
  const nhon = (ds) => {
    const VONG = 8;
    const [P, N, U, ix] = [[], [], [], []];
    ds.forEach((c, i) => {
      const [a, b] = [ds[Math.max(0, i - 1)], ds[Math.min(ds.length - 1, i + 1)]];
      const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      const ngang = new T.Vector3(-d.y, d.x, 0); // vuông góc với trục trong mặt phẳng miệng
      if (ngang.length() < 0.01) ngang.set(1, 0, 0);
      ngang.normalize();
      const sau = new T.Vector3().crossVectors(d, ngang);
      for (let j = 0; j < VONG; j++) {
        const g = (j / VONG) * Math.PI * 2;
        const n = ngang.clone().multiplyScalar(Math.cos(g)).addScaledVector(sau, Math.sin(g));
        P.push(c[0] + n.x * c[3], c[1] + n.y * c[3], c[2] + n.z * c[3]);
        N.push(n.x, n.y, n.z);
        U.push(i / (ds.length - 1));
        if (i < ds.length - 1) { const [x, y] = [i * VONG + j, i * VONG + ((j + 1) % VONG)]; ix.push(x, y, x + VONG, y, y + VONG, x + VONG); }
      }
    });
    const g = new T.BufferGeometry();
    for (const [ten, a, c] of [['position', P, 3], ['normal', N, 3], ['u', U, 1]]) g.setAttribute(ten, new T.Float32BufferAttribute(a, c));
    g.setIndex(ix);
    return g;
  };
  const nh = SO.nanh;
  const CHAN_Z = 0.1; // mặt lợi ở chân răng, u
  const motRang = (goc, { chan, dai, rong, lui = 0, troi = 0, nho, cup, moc }) => nhon(Array.from({ length: 8 }, (_, i) => {
    const u = i / 7;
    const R = r * (chan - dai * u);
    const g = goc + (moc * u * u) / Math.max(chan - dai * u, 0.2);
    return [R * Math.cos(g), R * Math.sin(g), CHAN_Z + r * (troi * Math.sin((Math.PI / 2) * Math.min(1, u / nh.troi[0])) + nho * Math.sin(Math.PI * u) + cup * u * u - lui), (r * dai * rong * (1 - u)) / 2];
  }));
  const vanh = (ds, toi) => { // một vành răng, mỗi cái xoay được quanh chân của nó
    const g = gop(mieng, ds.map(([goc, o]) => [motRang(goc, o), 'rang']), 'dau', { nen: 'rang', bong: false, toi });
    const p = g.attributes.position;
    const goc0 = p.array.slice();
    const moi = p.count / ds.length;
    let cu = 0;
    return (a) => { // a dương là xòe mũi ra trước, âm là chụm vào họng
      if (Math.abs(a - cu) < 0.004) return;
      cu = a;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      ds.forEach(([goc, o], n) => {
        const [ex, ey, R, z0] = [Math.cos(goc), Math.sin(goc), r * o.chan, CHAN_Z - r * (o.lui ?? 0)];
        for (let i = n * moi; i < (n + 1) * moi; i++) {
          const [x, y, z] = [goc0[i * 3], goc0[i * 3 + 1], goc0[i * 3 + 2] - z0];
          const da = x * ex + y * ey - R;
          const them = da * c + z * s - da;
          p.setXYZ(i, x + ex * them, y + ey * them, z0 + z * c - da * s);
        }
      });
      p.needsUpdate = true;
    };
  };
  const rang = [
    vanh(nh.to.map(([a, dai]) => [a * RAD, { chan: nh.chan, dai, rong: nh.rong, troi: nh.troi[1], nho: nh.nhoRa, cup: nh.cup, moc: nh.moc }]), 0),
    vanh(Array.from({ length: nh.nho.so }, (_, i) => [((i + 0.5) / nh.nho.so) * Math.PI * 2, { ...nh.nho, nho: 0.06, cup: 0.02, moc: 0.05 }]), 0.12),
  ];
  gop(dau, SO.cap.map((ds) => [new T.TubeGeometry(new T.CatmullRomCurve3(ds.map(([x, y, z]) => new T.Vector3(x, y, -z))), 10, 0.075, 7), 'cap']), 'vo', { trong: 0.45, nep: (i) => Math.floor(i / 8) * 1.2 }); // ống dẫn có gân: mượn nếp của shader
  gop(dau, [[hop([0.3, 0.2, 0.22]).translate(0.02, 4.13, -0.35), 'vo']], 'vo', { nen: 'vo', bong: false, vien: 0.5 });
  gop(dau, [0, 1, 2].map((i) => [new T.BoxGeometry(0.26, 0.03, 0.03).translate(0.02, 4.2 - i * 0.075, -0.13), 'domVien']), 'vo', { vien: 0, bong: false }); // khe thoáng của hộp
  { // Ánh lõi hắt lên cằm, tính một lần. Chỉ mặt ngoài của lợi: chiếu vào họng thì họng thành nâu sáng, mất chiều sâu (Art).
    mieng.rotation.set(-SO.dau.ngua, -SO.dau.lech, 0, 'YXZ');
    dau.updateMatrixWorld(true);
    const m = mieng.matrixWorld;
    const nm = new T.Matrix3().getNormalMatrix(m);
    const [p, n, l] = [0, 1, 2].map(() => new T.Vector3());
    for (let i = 0; i < gLoi.attributes.am.count; i++) {
      if (i % mat.length > 5) continue;
      p.fromBufferAttribute(gLoi.attributes.position, i).applyMatrix4(m);
      n.fromBufferAttribute(gLoi.attributes.normal, i).applyMatrix3(nm).normalize();
      l.set(...LOI).sub(p);
      const xa = l.length();
      gLoi.attributes.am.array[i] = Math.min(1, 2.6 * Math.max(0, n.dot(l) / xa + 0.42) * Math.max(0, Math.min(1, 1.75 - xa / (1.7 * NO))));
    }
  }

  // ---- Xúc tu. Tấm neo là tranh 2D, scrapmaw.mjs đặt. ----
  const canhTu = Math.max(12, Math.round(canh * 0.6));
  const xucTu = Object.fromEntries(Object.keys(SO.neo).map((id) => {
    const nhom = new T.Group();
    goc.add(nhom);
    const ong = taoOng(nhom, CHO_TU.length, { len: true });
    da(ong, CHO_TU, canhTu, { lap: 1, nua: true, nhom: () => id, vien: (i) => { const s = CHO_TU[i][0] * 6.6; return Math.max(0, Math.min(1, (s - 0.6) / 0.25)); }, bit: true });
    return [id, { nhom, ong }];
  }));

  // ---- Càng: tay ống và bàn móng ba ngón. ----
  const SO_CANG = 24;
  const cang = { nhom: new T.Group(), ong: null, ban: new T.Group() };
  goc.add(cang.nhom);
  cang.nhom.visible = false;
  cang.ong = taoOng(cang.nhom, SO_CANG, { len: true });
  da(cang.ong, Array.from({ length: SO_CANG }, (_, i) => [i, i > 2 && i % 4 === 0 ? 0.6 : 0]), canhTu, { lap: 1, nua: true, nhom: () => 'cang' });
  cang.nhom.add(cang.ban);
  gop(cang.ban, [[new T.CylinderGeometry(0.42, 0.4, 0.34, 14).rotateX(Math.PI / 2), 'vo']], 'cang', { nen: 'vo' });
  const ngon = [90, 210, 330].map((g) => { const n = new T.Group(); n.rotation.z = (g - 90) * RAD; const c = new T.Group(); c.position.set(0, 0.2, 0.12); n.add(c); gop(c, [[nhon(Array.from({ length: 8 }, (_, i) => { const u = i / 7; return [0, 0.12 * u + 0.55 * u * (1 - u) - 0.16 * u * u, 1.05 * u, 0.2 * (1 - u)]; })), 'rang']], 'cang', { nen: 'rang' }); cang.ban.add(n); return c; });

  // Trụ lõi vẽ bằng tranh 2D. Khối ở đây ghi chiều sâu để thân khuất sau trụ cho đúng, và tô bóng của vòng quấn lên tranh.
  const sau = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide });
  const gTru = new T.LatheGeometry([...SO.tru.slice(0, 5), [0.74, 0.86], [0.74, 1.07], [0.74, 1.28], ...SO.tru.slice(5, 10), [0.74, 1.85], [0.74, 2.08], ...SO.tru.slice(10)].sort((a, b) => a[1] - b[1] || b[0] - a[0]).map(([x, y]) => new T.Vector2(x * NO, y * NO)), 16);
  themLuoi(goc, gTru, sau, 1).renderOrder = -1;
  themLuoi(goc, gTru, new T.ShaderMaterial({ vertexShader: DINH_BONG_TRU, fragmentShader: 'varying float vT; void main() { float a = 0.72 * smoothstep(0.35, 0.85, vT); gl_FragColor = vec4(vec3(0.09, 0.04, 0.09) * a, a); }', uniforms: { Q: quanh }, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, depthFunc: T.LessEqualDepth, depthWrite: false }), 3);

  const DAU = { x: SO.dau.tam[0] * NO, y: SO.dau.tam[1] * NO, z: SO.dau.tam[2] * NO, r: 1, k: 1, v: 1 };
  return {
    goc, xucTu, cang, sau, trang: trang.value, hangThan: null, dau, mieng,
    /** dang: xem bienThan. mat: hướng miệng nhìn (radian, hệ game, đã gồm phần lệch về camera). cui: chúi xuống, radian. ham: độ há của vành lợi. xoe: răng xòe quanh chân, radian, âm là chụm vào họng. */
    datThan(dang, { mat: huong, cui = 0, ham = 1, xoe = 0 }) {
      const hang = hangThan(dang);
      const [mx, my, mz] = bienThan(dang)(DAU);
      const ngua = SO.dau.ngua - cui;
      const [hx, hy, hz] = [Math.cos(huong) * Math.cos(ngua), Math.sin(ngua), Math.sin(huong) * Math.cos(ngua)];
      for (let i = hang.length - 6; i < hang.length; i++) { // ngọn cổ chụm về lưng miệng theo đúng hướng miệng, dừng sau vành lợi
        const { v } = NGHI_THAN[i];
        const w = mem((v - 0.86) / 0.14);
        const lui = 0.5 * NO + (1 - v) * DAI_THAN;
        const q = hang[i];
        for (const [c, dich] of [[0, mx - hx * lui], [1, my - hy * lui], [2, mz - hz * lui]]) q[c] += (dich - q[c]) * w;
      }
      this.hangThan = hang;
      than.dat(hang);
      const buoc = (CHO_THAN.length - 4) / (SO_QUANH - 1);
      for (let i = 0; i < SO_QUANH; i++) { const q = hang[3 + Math.round(i * buoc)]; quanh.value.set([q[0], q[1], -q[2], q[3]], i * 4); }
      // Nhóm đầu quay quanh trục trụ như cổ, rồi xê theo phần ngả và nhô của thân.
      const [x, y, z] = bienThan(dang)(DAU);
      const [x0, y0, z0] = bienThan({ gDau: dang.gDau, gDuoi: dang.gDau })(DAU);
      dau.rotation.y = dang.gDau + (dang.van ?? 0);
      const [c, s] = [Math.cos(dang.van ?? 0), Math.sin(dang.van ?? 0)];
      dau.position.set(x - (x0 * c - z0 * s), y - y0, -(z - (x0 * s + z0 * c)));
      mieng.rotation.set(-SO.dau.ngua + cui, gocKep(huong + Math.PI / 2 - dau.rotation.y), 0, 'YXZ');
      const mo = ham > 1 ? ham : 0.6 + 0.4 * ham; // khép thì vành lợi chỉ bóp nhẹ, không nhỏ hơn cổ
      mieng.scale.set(mo, mo, 1);
      const nhip = dang.tho === null || dang.tho === undefined ? 0 : 0.05 * nhipTho(dang.tho - 0.35);
      rang[0](xoe + nhip); rang[1](xoe * 0.6 + nhip);
      return hang;
    },
    datXucTu(id, hang) { xucTu[id].nhom.visible = !!hang; if (hang) xucTu[id].ong.dat(hang); },
    /** hang: các vòng của tay, null là giấu. huong: [x, cao, z] móng chĩa. chum: 1 là ba ngón chụm, 0 là xòe. */
    datCang(hang, huong, chum = 0) {
      cang.nhom.visible = !!hang;
      if (!hang) return;
      cang.ong.dat(hang);
      const q = hang.at(-1);
      cang.ban.position.set(q[0], q[1], -q[2]);
      cang.ban.up.set(0, 1, 0);
      cang.ban.lookAt(q[0] + huong[0], q[1] + huong[1], -(q[2] + huong[2]));
      for (const n of ngon) n.rotation.x = 0.12 * chum - 0.5 * (1 - chum);
    },
    SO_CANG,
    tamGiac() { let n = 0; goc.traverseVisible((m) => { if (m.isMesh && m.layers.mask === 1) n += m.geometry.index.count / 3; }); return n; },
  };
}
