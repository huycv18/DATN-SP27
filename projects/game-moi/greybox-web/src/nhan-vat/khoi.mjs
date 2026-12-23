// Đồ nghề dựng khối. Model quay mặt về +Z, đầu về +Y, tay trái ở +X. 1 đơn vị là chiều cao cả người.
import { MAU, NGAT } from './mau.mjs';

const DINH = `
varying vec3 vN;
void main() {
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
// Hai mức sáng tối, đèn đứng yên theo màn như trong tranh (từ trên trái). Rìa khối ngả tối để tách tay khỏi thân.
const MANH = `
uniform vec3 sang; uniform vec3 toi; uniform vec3 ngat; uniform float mucNgat; uniform float duc; uniform float phang;
varying vec3 vN;
void main() {
  vec3 n = normalize(vN);
  if (n.z < 0.0) n = -n;
  float d = dot(n, normalize(vec3(-0.5, 0.45, 0.74)));
  vec3 mau = phang > 0.5 || (d > 0.2 && n.z > 0.3) ? sang : toi;
  gl_FragColor = vec4(mix(mau, ngat, mucNgat), duc);
}`;

export function taoDoNghe(T) {
  const ngat = { value: 0 };
  const kho = new Map();
  const rgb = (hex) => new T.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const chat = (ten, { duc = 1, phang = false } = {}) => {
    const khoa = `${ten}|${duc}|${phang}`;
    if (!kho.has(khoa)) {
      const [a, b] = MAU[ten];
      kho.set(khoa, new T.ShaderMaterial({
        vertexShader: DINH, fragmentShader: MANH, side: T.DoubleSide, transparent: duc < 1, depthWrite: duc === 1,
        uniforms: { sang: { value: rgb(a) }, toi: { value: rgb(b) }, ngat: { value: rgb(NGAT) }, mucNgat: ngat, duc: { value: duc }, phang: { value: phang ? 1 : 0 } },
      }));
    }
    return kho.get(khoa);
  };

  const dat = (cha, hinh, mau, [x, y, z] = [0, 0, 0], { xoay, tiLe, ...them } = {}) => {
    const m = new T.Mesh(hinh, chat(mau, them));
    m.position.set(x, y, z);
    if (xoay) m.rotation.set(...xoay);
    if (tiLe) m.scale.set(...tiLe);
    cha.add(m);
    return m;
  };
  const nhom = (cha, [x, y, z] = [0, 0, 0], ten = '') => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.name = ten;
    cha?.add(g);
    return g;
  };

  // Dáng tròn xoay: danh sách [y, bán kính], làm mượt. sz là độ dẹt trước sau.
  const muot = (ds) => new T.SplineCurve([...ds].sort((a, b) => a[0] - b[0]).map(([y, r]) => new T.Vector2(r, y))).getPoints(ds.length * 5);
  const tien = (ds, { sz = 1, tu = 0, dai = Math.PI * 2, phong = 0 } = {}) => {
    const g = new T.LatheGeometry(muot(ds).map((p) => new T.Vector2(Math.max(0.0005, p.x + phong), p.y)), 28, tu, dai);
    g.scale(1, 1, sz);
    return g;
  };
  // Dải ôm theo dáng ở khoảng y0 tới y1, nhô ra một chút.
  const dai = (ds, y0, y1, { sz = 1, nho = 0.004 } = {}) => {
    const p = muot(ds);
    const r = (y) => {
      const i = Math.max(1, p.findIndex((q) => q.y >= y));
      const [a, b] = [p[i - 1], p[i]];
      return a.x + (b.x - a.x) * Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y || 1)));
    };
    const g = new T.LatheGeometry([[r(y0), y0], [r(y0) + nho, y0], [r((y0 + y1) / 2) + nho, (y0 + y1) / 2], [r(y1) + nho, y1], [r(y1), y1]].map(([x, y]) => new T.Vector2(x, y)), 28);
    g.scale(1, 1, sz);
    return g;
  };
  // Hộp bo góc: e càng nhỏ càng vuông, 1 là hình bầu dục.
  const hop = (w, h, d, e = 0.3) => {
    const g = new T.SphereGeometry(1, 28, 20);
    const p = g.attributes.position;
    const ep = (v) => Math.sign(v) * Math.abs(v) ** e;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, (ep(p.getX(i)) * w) / 2, (ep(p.getY(i)) * h) / 2, (ep(p.getZ(i)) * d) / 2);
    g.computeVertexNormals();
    return g;
  };
  const cau = (rx, ry = rx, rz = rx) => new T.SphereGeometry(1, 24, 16).scale(rx, ry, rz);
  const tru = (r, h, r2 = r) => new T.CylinderGeometry(r2, r, h, 20);
  const vong = (r, day, sz = 1) => new T.TorusGeometry(r, day, 10, 28).scale(1, 1, sz);
  const ong = (diem, r) => new T.TubeGeometry(new T.CatmullRomCurve3(diem.map((d) => new T.Vector3(...d))), 24, r, 8);

  // Khăn vai: từ cổ xòe ra vai, mũi nhọn ở giữa ngực, ho là nửa góc để hở phía trước. ngang, sau, truoc là tầm với, mui là độ sâu của mũi nhọn.
  const khanVai = ({ cao, r0, ngang, truoc, sau, vai, mui, rong = 1.15, ho = 0 }) => {
    const A = 48;
    const R = 8;
    const vt = [];
    const ix = [];
    for (let i = 0; i <= A; i++) {
      const a = ho + (i / A) * (Math.PI - ho) * 2;
      const nhon = mui * Math.max(0, 1 - Math.min(a, Math.PI * 2 - a) / rong);
      const dz = Math.cos(a) > 0 ? truoc : sau;
      for (let j = 0; j <= R; j++) {
        const t = j / R;
        const ra = Math.sin((t * Math.PI) / 2);
        vt.push(Math.sin(a) * (r0 + (ngang - r0) * ra), cao + (vai - cao) * t ** 1.8 - nhon * t ** 1.5, Math.cos(a) * (r0 + (dz - r0) * ra));
        if (i < A && j < R) {
          const k = i * (R + 1) + j;
          ix.push(k, k + 1, k + R + 1, k + 1, k + R + 2, k + R + 1);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(vt, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  };

  // Ký hiệu rỗng trên ngực: ▽ hoặc ◇.
  const kyHieu = (loai, r, day) => {
    const n = loai === 'tam-giac' ? 3 : 4;
    const dinh = (k) => Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return new T.Vector2(Math.cos(a) * k, Math.sin(a) * k);
    });
    const s = new T.Shape(dinh(r));
    s.holes.push(new T.Path(dinh(r - day * (n === 3 ? 2 : 1.4))));
    return new T.ShapeGeometry(s);
  };

  return { T, dat, nhom, tien, dai, hop, cau, tru, vong, ong, khanVai, kyHieu, datNgat: (v) => { ngat.value = v; } };
}
