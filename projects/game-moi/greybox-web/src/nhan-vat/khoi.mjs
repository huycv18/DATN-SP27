// Đồ nghề dựng model. Model quay mặt về +Z, đầu về +Y, tay trái ở +X. 1 đơn vị là chiều cao cả người.
// Khối dựng theo đường bao trong tranh của Art, nét vẽ ba góc (trước, nghiêng, sau) phủ lên theo hướng bề mặt.
import { MAU, VIEN, NGAT } from './mau.mjs';

const DINH = `
attribute vec2 uvT; attribute vec2 uvN; attribute vec2 uvS; attribute vec3 huong; attribute vec3 co; attribute vec4 mau;
varying vec2 vT; varying vec2 vS; varying vec2 vB; varying vec3 vH; varying vec3 vC; varying vec4 vM; varying vec3 vN;
void main() {
  vT = uvT; vS = uvN; vB = uvS; vH = huong; vC = co; vM = mau;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
// Tranh đã có sẵn mảng bóng, ở đây chỉ ngả tối phần khuất đèn. Đèn đứng yên theo màn: từ trên trái như trong tranh.
const MANH = `
uniform sampler2D hinh; uniform vec3 ngat; uniform float mucNgat;
varying vec2 vT; varying vec2 vS; varying vec2 vB; varying vec3 vH; varying vec3 vC; varying vec4 vM; varying vec3 vN;
void main() {
  vec3 h = normalize(vH);
  vec3 w = vec3(pow(max(h.z, 0.0), 9.0), 0.8 * pow(abs(h.x), 9.0), pow(max(-h.z, 0.0), 9.0)) * vC + vC * 1e-4;
  w /= w.x + w.y + w.z + 1e-6;
  vec3 c = texture2D(hinh, vT).rgb * w.x + texture2D(hinh, vS).rgb * w.y + texture2D(hinh, vB).rgb * w.z;
  c = mix(c, vM.rgb, vM.a);
  vec3 n = normalize(vN);
  float d = dot(n, normalize(vec3(-0.55, 0.3, 0.78)));
  c *= mix(vec3(0.74, 0.71, 0.84), vec3(1.0), smoothstep(-0.08, 0.0, d));
  gl_FragColor = vec4(mix(min(c, 1.0), ngat, mucNgat), 1.0);
}`;
const VIEN_DINH = `
uniform float net;
void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * net, 1.0); }`;
const VIEN_MANH = `
uniform vec3 mau;
void main() { gl_FragColor = vec4(mau, 1.0); }`;
// Kính mũ: trong ở giữa, đục dần ra rìa, vệt sáng cong đứng yên theo màn.
const KINH_DINH = `
varying vec3 vN;
void main() { vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const KINH_MANH = `
varying vec3 vN;
void main() {
  vec3 n = normalize(vN);
  if (n.z < 0.0) discard;
  float r = length(n.xy);
  float g = atan(n.y, n.x);
  float vet = 1.0 - smoothstep(0.85, 1.0, length(vec2((r - 0.8) / 0.05, (g - 0.78) / 0.3)));
  gl_FragColor = mix(vec4(0.71, 0.8, 0.93, 0.05 + 0.3 * r * r * r * r), vec4(1.0, 1.0, 1.0, 0.9), vet);
}`;
// Đèn tròn: nhìn từ hướng nào cũng ra mặt đèn sáng viền màu, đúng như ba góc trong tranh.
const DEN_MANH = `
uniform vec3 vanh; uniform vec3 muc; uniform vec3 ngat; uniform float mucNgat;
varying vec3 vN;
void main() {
  float r = length(normalize(vN).xy);
  vec3 c = mix(vec3(1.0, 0.97, 0.88), vec3(0.99, 0.85, 0.6), smoothstep(0.1, 0.66, r));
  c = mix(mix(c, muc, smoothstep(0.64, 0.67, r)), vanh, smoothstep(0.73, 0.76, r));
  gl_FragColor = vec4(mix(c, ngat, mucNgat), 1.0);
}`;
const PHANG_MANH = `
uniform vec3 mau; uniform vec3 ngat; uniform float mucNgat;
void main() { gl_FragColor = vec4(mix(mau, ngat, mucNgat), 1.0); }`;

const VONG = 28; // số đỉnh một vòng
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function taoDoNghe(T) {
  const ngat = { value: 0 };
  const net = { value: 0.004 };
  const vien = new T.ShaderMaterial({ vertexShader: VIEN_DINH, fragmentShader: VIEN_MANH, side: T.BackSide, uniforms: { net, mau: { value: new T.Vector3(...rgb(VIEN)) } } });
  const chatVe = (anh) => {
    const hinh = new T.Texture(anh);
    Object.assign(hinh, { flipY: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4, magFilter: T.LinearFilter, needsUpdate: !!anh });
    return new T.ShaderMaterial({ vertexShader: DINH, fragmentShader: MANH, side: T.DoubleSide, uniforms: { hinh: { value: hinh }, ngat: { value: new T.Vector3(...rgb(NGAT)) }, mucNgat: ngat } });
  };
  const chatKinh = new T.ShaderMaterial({ vertexShader: KINH_DINH, fragmentShader: KINH_MANH, transparent: true, depthWrite: false });

  const nhom = (cha, [x, y, z] = [0, 0, 0], ten = '') => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.name = ten;
    cha?.add(g);
    return g;
  };

  // Hàng của bộ phận ở độ cao y: [ngang giữa, nửa ngang, dày giữa, nửa dày, vị trí 0 đỉnh 1 đáy].
  const hangO = (ds, y) => {
    const n = ds.length - 1;
    let i = 0;
    while (i < n - 1 && ds[i + 1][0] > y) i++;
    const [a, b] = [ds[i], ds[i + 1]];
    const t = Math.min(1, Math.max(0, (a[0] - y) / (a[0] - b[0] || 1)));
    return [1, 2, 3, 4].map((k) => a[k] + (b[k] - a[k]) * t).concat((i + t) / n);
  };
  const oUv = (o, u, v) => (o ? [o[0] + (o[2] - o[0]) * u, o[1] + (o[3] - o[1]) * v] : [0, 0]);
  const kep = (v) => Math.min(1, Math.max(0, v));
  const uvHang = (uv, x, z, v) => [oUv(uv.T, kep((1 + x) / 2), v), oUv(uv.N, kep((1 + z) / 2), v), oUv(uv.S, kep((1 - x) / 2), v)];
  const co = (uv) => ['T', 'N', 'S'].map((g) => (uv[g] ? 1 : 0));

  // Một mảnh: danh sách đỉnh, mặt, toạ độ nét vẽ. Gộp nhiều mảnh cùng khớp thành một lưới cho nhẹ.
  const manhTu = (g, { uvCua, uv = {}, mau = null, xoay = 0, tai = null } = {}) => {
    if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position;
    const h = g.attributes.normal.clone();
    const uvs = [[], [], []];
    for (let i = 0; i < p.count; i++) {
      const ba = uvCua ? uvCua(p.getX(i), p.getY(i), p.getZ(i), i) : [[0, 0], [0, 0], [0, 0]];
      ba.forEach((b, k) => uvs[k].push(...b));
    }
    if (xoay) g.rotateY(xoay);
    if (tai) g.translate(...tai);
    return { g, h, uvs, co: co(uv), mau: mau ? [...rgb(MAU[mau]), 1] : [0, 0, 0, 0], toi: null };
  };

  // Khối ống theo từng hàng đo được, mặt cắt từ bầu dục (mu 2) tới gần vuông (mu 5 trở lên), hai đầu bo tròn.
  // net: kẻ nét mực dày chừng đó ở mép trên và mép dưới.
  const ongDo = ({ hang: hangDo, mu, uv, quay, tai, mau, bo: boRieng, net: day = 0 }) => {
    const hang = day ? [...hangDo] : hangDo;
    const giua = (y) => { let i = 0; while (i < hangDo.length - 2 && hangDo[i + 1][0] > y) i++; const [a, b] = [hangDo[i], hangDo[i + 1]]; const t = (a[0] - y) / (a[0] - b[0]); return a.map((v, k) => v + (b[k] - v) * t); };
    if (day) {
      const [tren, duoi] = [hangDo[0][0], hangDo[hangDo.length - 1][0]];
      const them = [tren - day, tren - day * 1.15, duoi + day * 1.15, duoi + day];
      hang.splice(0, hang.length, hangDo[0], ...[...hangDo.slice(1, -1).filter((h) => h[0] < them[1] && h[0] > them[2]), ...them.map(giua)].sort((a, b) => b[0] - a[0]), hangDo[hangDo.length - 1]);
    }
    const vt = [];
    const uvDs = [];
    const e = 2 / mu;
    const ep = (v) => Math.sign(v) * Math.abs(v) ** e;
    const bo = boRieng ?? (mau ? 0.03 : mu > 3.4 ? 0.18 : 0.42); // vòng cổ màu trơn thì đỉnh phẳng
    const vongDs = [];
    const them = (y, h, tl, v) => vongDs.push([y, h, tl, v]);
    const [d0, d1] = [hang[0], hang[hang.length - 1]];
    const cao = (h) => Math.min(h[2], h[4]) * bo;
    for (const a of [90, 60, 30]) them(d0[0] + cao(d0) * Math.sin((a * Math.PI) / 180), d0, Math.max(0.001, Math.cos((a * Math.PI) / 180)), 0);
    hang.forEach((h, i) => them(h[0], h, 1, i / (hang.length - 1)));
    for (const a of [30, 60, 90]) them(d1[0] - cao(d1) * Math.sin((a * Math.PI) / 180), d1, Math.max(0.001, Math.cos((a * Math.PI) / 180)), 1);
    for (const [y, [, cx, rx, cz, rz], tl, v] of vongDs) {
      for (let j = 0; j < VONG; j++) {
        const a = (j / VONG) * Math.PI * 2;
        const [x, z] = [ep(Math.sin(a)) * tl, ep(Math.cos(a)) * tl];
        vt.push((quay ? 0 : cx) + x * rx, y, (quay ? 0 : cz) + z * rz);
        uvDs.push(uvHang(uv, x, z, v));
      }
    }
    const ix = [];
    for (let i = 0; i < vongDs.length - 1; i++) for (let j = 0; j < VONG; j++) {
      const [a, b] = [i * VONG + j, i * VONG + ((j + 1) % VONG)];
      ix.push(a, a + VONG, b, b, a + VONG, b + VONG);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(vt, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    const m = manhTu(g, { uv, mau, uvCua: (x, y, z, i) => uvDs[i], xoay: quay ?? 0, tai: quay ? [tai[0], 0, tai[1]] : null });
    if (day) m.muc = (i) => { const v = Math.floor(i / VONG); const n = vongDs.length; return v === 3 || v === 4 || v === n - 5 || v === n - 4; };
    return m;
  };

  // Miếng đệm gối: nửa bầu dục úp ra trước. Giữa phủ nét vẽ góc trước, rồi vòng mực, rồi vành màu dia.
  const diaGoi = ({ hang, uv, dia }) => {
    const giua = hang[hang.length >> 1];
    const [y, ry, z] = [(hang[0][0] + hang[hang.length - 1][0]) / 2, (hang[0][0] - hang[hang.length - 1][0]) / 2, giua[3]];
    const vong = [0, 0.25, 0.5, 0.68, 0.75, 0.751, 0.83, 0.831, 0.93, 1]; // bán kính từng vòng, phần của cả miếng
    const vt = [0, 1].flatMap((sau) => vong.flatMap((r) => Array.from({ length: VONG }, (_, j) => { const a = (j / VONG) * Math.PI * 2; return [giua[1] + Math.sin(a) * r * giua[2], y + Math.cos(a) * r * ry, z + (sau ? -0.4 : 1) * Math.sqrt(1 - r * r) * giua[4]]; }))).flat();
    const ix = [];
    for (const sau of [0, 1]) for (let i = 0; i < vong.length - 1; i++) for (let j = 0; j < VONG; j++) {
      const [a, b] = [j, (j + 1) % VONG].map((q) => (sau * vong.length + i) * VONG + q);
      ix.push(...(sau ? [a, a + VONG, b, b, a + VONG, b + VONG] : [a, b, a + VONG, b, b + VONG, a + VONG]));
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(vt, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    const m = manhTu(g, { uv, uvCua: (px, py) => { const v = (py - y) / ry; const u = (px - giua[1]) / (giua[2] * Math.sqrt(Math.max(0.05, 1 - v * v))); return [oUv(uv.T, kep((1 + u) / 2), kep((1 - v) / 2)), [0, 0], [0, 0]]; } });
    const o = (i) => Math.floor(i / VONG);
    m.muc = (i) => o(i) === 5 || o(i) === 6;
    m.rieng = (i) => (o(i) > 6 ? [...rgb(MAU[dia]), 1] : null);
    return m;
  };

  // Miệng mũ khoét sâu về hai bên, nhìn nghiêng thành đường cong như trong tranh: trên đỉnh mở hơn dưới cằm. ho là góc mở trung bình của hai chỗ đó.
  // Nửa trên mở thêm tới 22 độ (0,38), mép kính vòng qua đỉnh mũ: camera game chúc 45 độ mới thấy trọn mặt.
  const moMu = (ho, a) => ho + 0.775 * Math.cos(a) ** 2 + 0.325 * Math.sin(a) + 0.38 * Math.max(0, Math.sin(a)) ** 2;
  // sau: mũ dài theo chiều trước sau hơn chiều ngang bao nhiêu lần.
  const cauMu = (r, ho, trong, sau = 1) => {
    const g = new T.SphereGeometry(r, 40, 24, 0, Math.PI * 2, trong ? 0 : ho, trong ? ho : Math.PI - ho).rotateX(Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getY(i), p.getX(i));
      const t = Math.acos(Math.max(-1, Math.min(1, p.getZ(i) / r)));
      const m = moMu(ho, a);
      const u = trong ? (t / ho) * m : m + ((t - ho) / (Math.PI - ho)) * (Math.PI - m);
      p.setXYZ(i, r * Math.sin(u) * Math.cos(a), r * Math.sin(u) * Math.sin(a), r * Math.cos(u));
    }
    g.computeVertexNormals();
    for (let i = 0; i < p.count; i++) g.attributes.normal.setXYZ(i, p.getX(i) / r, p.getY(i) / r, p.getZ(i) / r);
    return g.scale(1, 1, sau);
  };
  // Vỏ mũ: cầu hở phía trước, nét vẽ lấy theo hàng như khối ống.
  const voCau = ({ hang, uv, cau: [x, y, z, r], ho, sau }) => {
    return manhTu(cauMu(r, ho, false, sau).translate(x, y, z), { uv, uvCua: (a, b, c) => { const h = hangO(hang, b); return uvHang(uv, (a - h[0]) / h[1], (c - h[2]) / h[3], h[4]); } });
  };

  // Khăn vai: từ cổ xòe ra vai, mép trước là hai đường thẳng chụm ở mũi nhọn. Có mặt trong nên mép có độ dày.
  const khanVai = ({ T: kT, uv }, { co: [rx, rz, yCo, zCo], vai: [xVai, yVai], mui: [zMui, yMui], gay: [zGay, yGay] }) => {
    const A = 64;
    const R = 12;
    const vt = [];
    const ix = [];
    const dong = R + 5;
    for (let i = 0; i <= A; i++) {
      const a = (i / A) * Math.PI * 2;
      const [s, c] = [Math.sin(a), Math.cos(a)];
      const truoc = c > 0;
      const x1 = Math.sign(s) * Math.abs(s) ** 0.8 * xVai;
      const z1 = zCo + (truoc ? c ** 0.9 * (zMui - zCo) : -((-c) ** 0.8) * (zCo - zGay));
      const k = 1 - Math.abs(x1) / xVai;
      const y1 = yVai + (truoc ? (yMui - yVai) * k : (yGay - yVai) * Math.min(1, k * 1.6));
      for (let j = 0; j < dong; j++) {
        const trong = j > R;
        const t = trong ? 1 - ((j - R) / 4) * 0.35 : j / R;
        const ra = Math.sin((t * Math.PI) / 2) ** 0.85;
        const lui = trong ? 0.9 : 1;
        vt.push((s * rx + (x1 - s * rx) * ra) * lui, yCo + (y1 - yCo) * t ** 1.7 - (trong ? 0.006 : 0), zCo + (c * rz + (z1 - zCo - c * rz) * ra) * lui);
        if (i < A && j < dong - 1) {
          const q = i * dong + j;
          ix.push(q, q + 1, q + dong, q + 1, q + dong + 1, q + dong);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(vt, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    // Đỉnh đầu và cuối trùng chỗ (sau gáy là chỗ nối ở trước mũi): lấy chung pháp tuyến cho khỏi hở nét.
    const n = g.attributes.normal;
    for (let j = 0; j < dong; j++) {
      const v = new T.Vector3().fromBufferAttribute(n, j).add(new T.Vector3().fromBufferAttribute(n, A * dong + j)).normalize();
      n.setXYZ(j, v.x, v.y, v.z);
      n.setXYZ(A * dong + j, v.x, v.y, v.z);
    }
    const o = (k, u, y) => [kep((u - k[0]) / (k[2] - k[0])), kep((k[1] - y) / (k[1] - k[3]))];
    return manhTu(g, { uv, uvCua: (x, y, z) => [oUv(uv.T, ...o(kT, x, y)), oUv(uv.N, 0.5, 0.5), oUv(uv.S, 0.5, 0.5)] });
  };

  // Ống mềm qua các điểm, gan > 0 thì có gân như ống thở.
  const ong = (diem, r, mau, gan = 0) => {
    const c = new T.CatmullRomCurve3(diem.map((d) => new T.Vector3(...d)));
    const n = gan ? gan * 4 : 20;
    const g = new T.TubeGeometry(c, n, r, 9);
    if (gan) {
      const p = g.attributes.position;
      for (let i = 0; i <= n; i++) {
        const tam = c.getPointAt(i / n);
        const tl = [1.12, 1.12, 0.86, 0.86][i % 4];
        for (let j = 0; j <= 9; j++) {
          const q = i * 10 + j;
          p.setXYZ(q, tam.x + (p.getX(q) - tam.x) * tl, tam.y + (p.getY(q) - tam.y) * tl, tam.z + (p.getZ(q) - tam.z) * tl);
        }
      }
      g.computeVertexNormals();
    }
    const m = manhTu(g, { mau });
    if (gan) m.toi = (i) => [1.04, 1.04, 0.76, 0.76][Math.floor(i / 10) % 4]; // rãnh ống tối
    return m;
  };
  // Quai dẹt qua các điểm, mặt rộng ôm theo thân. tam: tâm phần thân nằm trong quai.
  const quai = (diem, rong, day, tam, mau) => {
    const c = new T.CatmullRomCurve3(diem.map((d) => new T.Vector3(...d)));
    const [N, M, tamV] = [36, 8, new T.Vector3(...tam)];
    const vt = [];
    const ix = [];
    for (let i = 0; i <= N; i++) {
      const p = c.getPointAt(i / N);
      const doc = c.getTangentAt(i / N);
      const ra = p.clone().sub(tamV);
      ra.addScaledVector(doc, -ra.dot(doc)).normalize();
      const ngang = doc.clone().cross(ra);
      for (let j = 0; j < M; j++) {
        const a = (j / M) * Math.PI * 2;
        const [u, v] = [Math.cos(a), Math.sin(a)].map((q) => Math.sign(q) * Math.abs(q) ** 0.6);
        vt.push(...p.clone().addScaledVector(ngang, (u * rong) / 2).addScaledVector(ra, (v * day) / 2).toArray());
        if (i < N) {
          const [q, s] = [i * M + j, i * M + ((j + 1) % M)];
          ix.push(q, q + M, s, s, q + M, s + M);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(vt, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    return manhTu(g, { mau });
  };
  const vanhMu = (r, ho, day, [x, y, z], mau, sau = 1) => {
    const ds = Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2;
      const m = moMu(ho, a);
      return new T.Vector3(x + r * Math.sin(m) * Math.cos(a), y + r * Math.sin(m) * Math.sin(a), z + r * Math.cos(m) * sau);
    });
    return manhTu(new T.TubeGeometry(new T.CatmullRomCurve3(ds, true), 80, day, 8, true), { mau });
  };
  const cau = ([rx, ry, rz], [x, y, z], mau) => manhTu(new T.SphereGeometry(1, 18, 12).scale(rx, ry, rz).translate(x, y, z), { mau });
  const longMu = (r, ho, [x, y, z], mau, sau) => manhTu(cauMu(r, ho, false, sau).translate(x, y, z), { mau });

  // Gộp các mảnh của một khớp thành lưới vẽ và lưới nét mực. goc là chỗ khớp lúc đứng thẳng.
  const gan = (cha, manh, goc, chat) => {
    const du = { position: [], normal: [], huong: [], uvT: [], uvN: [], uvS: [], co: [], mau: [] };
    const ix = [];
    for (const m of manh) {
      const [p, n] = [m.g.attributes.position, m.g.attributes.normal];
      const dau = du.position.length / 3;
      for (let i = 0; i < p.count; i++) {
        du.position.push(p.getX(i) - goc[0], p.getY(i) - goc[1], p.getZ(i) - goc[2]);
        du.normal.push(n.getX(i), n.getY(i), n.getZ(i));
        du.huong.push(m.h.getX(i), m.h.getY(i), m.h.getZ(i));
        du.co.push(...m.co);
        const toi = m.toi ? m.toi(i) : 1;
        if (m.muc?.(i)) du.mau.push(...rgb(VIEN), 1);
        else if (m.rieng?.(i)) du.mau.push(...m.rieng(i));
        else du.mau.push(m.mau[0] * toi, m.mau[1] * toi, m.mau[2] * toi, m.mau[3]);
      }
      du.uvT.push(...m.uvs[0]);
      du.uvN.push(...m.uvs[1]);
      du.uvS.push(...m.uvs[2]);
      const q = m.g.index;
      for (let i = 0; i < q.count; i++) ix.push(q.getX(i) + dau);
    }
    const g = new T.BufferGeometry();
    for (const [ten, ds] of Object.entries(du)) g.setAttribute(ten, new T.Float32BufferAttribute(ds, ten.startsWith('uv') ? 2 : ten === 'mau' ? 4 : 3));
    g.setIndex(ix);
    cha.add(new T.Mesh(g, chat));
    cha.add(new T.Mesh(g, vien));
  };
  const chatRieng = (vertexShader, fragmentShader, mau, them = {}) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...Object.fromEntries(Object.entries(mau).map(([ten, v]) => [ten, { value: new T.Vector3(...rgb(v)) }])), ngat: { value: new T.Vector3(...rgb(NGAT)) }, mucNgat: ngat }, ...them });
  const den = (cha, r, tam, vanh) => {
    const g = new T.SphereGeometry(r, 24, 16);
    for (const chat of [chatRieng(KINH_DINH, DEN_MANH, { vanh: MAU[vanh], muc: VIEN }), vien]) {
      const m = new T.Mesh(g, chat);
      m.position.set(...tam);
      cha.add(m);
    }
  };
  // nen: màu lòng mũ, tô mặt trong phía xa của kính để nhìn nghiêng vẫn thấy nền sau mặt.
  const kinhMu = (cha, r, ho, tam, sau, nen) => {
    const n = new T.Mesh(cauMu(r * 0.985, ho, true, sau), chatRieng(KINH_DINH, PHANG_MANH, { mau: MAU[nen] }, { side: T.BackSide }));
    n.position.set(...tam);
    cha.add(n);
    const m = new T.Mesh(cauMu(r, ho, true, sau), chatKinh);
    m.position.set(...tam);
    m.renderOrder = 2;
    cha.add(m);
  };

  return { T, vien, nhom, chatVe, ongDo, diaGoi, voCau, khanVai, ong, quai, vanhMu, cau, longMu, gan, kinhMu, den, datNgat: (v) => { ngat.value = v; }, datNet: (v) => { net.value = v; } };
}
