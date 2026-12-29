// Khối thô Scrapmaw pha 1 (GD-163). Số đo của Art: art/C/33-scrapmaw-3d/so-do-pha-1.json, màu: bang-mau.json cùng thư mục.
// Trục như số đo của Art: X sang phải, Y lên, Z về sau lưng con vật, miệng nhìn -Z, gốc ở chân trụ, đơn vị u. Vào three.js thì Z đổi dấu.
const RAD = Math.PI / 180;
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
  giac: '#B1DCFC', // vật cảnh
};
/** Nhóm khối, ghi ở thuộc tính nhom của từng đỉnh, để sau này chớp trắng riêng từng bộ phận (dot67 phần B). */
export const NHOM = ['than', 'duoi', 'dau', 'vo', 'NEO-N', 'NEO-S', 'NEO-E', 'tam'];

export const SO = {
  than: [[-1.0, 0.3, -0.5, 0.06], [-1.3, 0.34, 0.3, 0.2], [-0.85, 0.42, 1.1, 0.34], [0.2, 0.52, 1.42, 0.46], [1.2, 0.6, 0.8, 0.54], [1.42, 0.66, -0.2, 0.58], [0.82, 0.7, -1.16, 0.58], [-0.2, 0.82, -1.38, 0.6], [-1.12, 1.1, -0.88, 0.66], [-1.42, 1.56, 0.1, 0.72], [-1.0, 2.12, 1.02, 0.78], [0.05, 2.7, 1.3, 0.83], [0.38, 3.08, 0.62, 0.85], [0.12, 3.18, -0.12, 0.85], [0, 3.2, -0.72, 0.8]],
  // Miệng ngửa thêm về camera, răng to và thưa hơn số của Art (GDM).
  dau: { tam: [0, 3.24, -0.76], ngua: 0.44, r: 0.88, veCamera: 0.42, lech: 0.4 }, // veCamera: radian, nhìn ngang thì mặt lệch về phía camera chừng này để còn thấy họng. lech: cổ vươn lệch sang bên chừng này, mặt vẫn nhìn đúng hướng, để không che vòng quấn
  hong: { sau: 1.15, dau: 0.78, cuoi: 0.14, rangTo: [11, 0.86, 0.4, 0.098], rangNho: [9, 0.56, 0.2, 0.055, 0.3] }, // số cái, cách tâm, dài, nửa bề ngang, lùi vào họng
  tru: [[1.2, 0], [1.2, 0.35], [0.9, 0.35], [0.9, 0.65], [0.74, 0.65], [0.74, 1.49], [0.87, 1.49], [0.87, 1.62], [0.74, 1.62], [0.74, 2.32], [0.87, 2.32], [0.87, 2.45], [0.01, 2.45]],
  ngan: [0.33, 0.405, 0.48, 0.56, 0.64, 0.715, 0.79, 0.86, 0.925], // chỗ trên thân, 0 là chót đuôi, 1 là miệng
  vo: [[0.53, 35, 0.5, 45], [0.915, -8, 0.48, 58], [0.8, 25, 0.42, 40]], // chỗ trên thân, góc quanh ống (0 là đỉnh, dương ra ngoài trụ), nửa dài u, nửa góc
  dom: [[0.28, 80], [0.36, 70], [0.42, 95], [0.485, 100], [0.565, 80], [0.6, 50], [0.64, 100], [0.69, 70], [0.745, 50], [0.86, 85], [0.895, -80], [0.955, 80], [0.955, -82]],
  cap: [[[-0.75, 2.9, 1.5], [-0.6, 3.6, 1.1], [-0.3, 4.02, 0.6], [0, 4.08, 0.35]], [[0, 4.08, 0.35], [0.35, 4.0, 0.55], [0.72, 3.6, 0.85], [0.75, 2.8, 1.2]], [[-0.4, 3.55, 0.15], [-0.82, 3.15, 0], [-0.9, 2.65, -0.2], [-0.74, 2.3, -0.35]]],
  xucTu: { r: [[0.62, 0.66], [0.78, 0.55], [1.05, 0.45], [1.5, 0.38], [3, 0.32]], ngon: 0.22, ngan: [0.95, 1.15, 1.5, 2.2, 3, 4], vong: 0.25 }, // vong: giữa đường võng xuống. Gốc loe hơn số của Art và bỏ hai nếp sát thân, vì ống 3D đâm qua da ở 0,6 u
  tam: { canh: 0.95, day: 0.1 }, // nửa cạnh, nửa dày của tấm neo, bằng tranh 2D
  lech: 60, // độ, đầu quay quá chừng này so với đuôi thì cả thân mới trượt quanh trụ
};
const NO = 1.15; // cả thân to hơn số của Art 1,15 lần, trụ và vùng va chạm giữ nguyên (GDM)
const NGAN_SAU = 0.09; // u, đậm hơn số của Art (0,035) để còn đọc được ở cỡ điện thoại
const V3 = (a, k = 1) => a.map((v) => v * k);
const cong = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dv = (a) => V3(a, 1 / (Math.hypot(...a) || 1));
const mem = (v) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
const quayY = ([x, y, z], g) => [x * Math.cos(g) - z * Math.sin(g), y, x * Math.sin(g) + z * Math.cos(g)];

/** Đường giữa thân lúc nghỉ, chia đều theo độ dài (Catmull-Rom như khoi.py). Trả hàm v -> [x, y, z, r, mốc]. */
const duongNghi = (() => {
  const m = SO.than.map((q) => q.map((v) => v * NO));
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
    return { p: cong(cong([gx, gy, gz], v, s / L), [0, -vong * 4 * t * (1 - t), 0]), r: day(s), lom: lom * 0.7, vien: mem((s - 0.6) / 0.25) }; // chỗ mọc không viền, để liền với da thân
  });
}

// Tô hai nấc ranh cứng như tranh: mặt thường và mặt khuất, thêm vệt sáng hẹp dọc lưng ống. toi: khe và chỗ áp vào nhau, am: ánh lõi hắt lên.
const DINH = `
attribute vec2 uvH; attribute vec3 mau; attribute float toi; attribute float am; attribute float trong;
varying vec2 vU; varying vec3 vM; varying vec3 vN; varying float vT; varying float vA; varying float vI;
void main() { vU = uvH; vM = mau; vT = toi; vA = am; vI = trong; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const MANH = `
uniform sampler2D hinh; uniform float coHinh; uniform vec3 nenHinh; uniform float damHinh;
varying vec2 vU; varying vec3 vM; varying vec3 vN; varying float vT; varying float vA; varying float vI;
void main() {
  vec3 v = texture2D(hinh, vU).rgb;
  v = clamp(nenHinh * pow(v / nenHinh, vec3(damHinh)), 0.0, 1.0); // nét trong hoa văn đậm thêm, màu nền giữ nguyên
  vec3 c = mix(vec3(1.0), v, coHinh) * vM;
  float d = dot(normalize(vN), normalize(vec3(-0.5, 0.55, 0.67)));
  float ho = 1.0 - smoothstep(0.5, 0.75, vT);
  c *= mix(vec3(1.0), vec3(1.14, 1.12, 1.06), smoothstep(0.72, 0.75, d) * ho);
  c *= mix(vec3(1.0), vec3(1.16, 1.15, 1.1), smoothstep(0.93, 0.95, d) * step(vT, 0.12));
  c *= mix(vec3(0.6, 0.55, 0.64), vec3(1.0), smoothstep(0.2, 0.24, d - vT * 0.7));
  float nep = abs(fract(vU.y * 5.0 + 0.1 * sin(vU.x * 12.566)) - 0.5) * 2.0; // nếp cách 0,3 u, đậm ở mặt trong khúc uốn, mờ hết ở mặt ngoài
  c *= 1.0 - 0.5 * smoothstep(0.76, 0.9, nep) * smoothstep(0.05, 0.4, vI);
  c *= mix(1.0, 0.4, smoothstep(0.52, 0.58, vI)); // thành trong tối hẳn
  float a = 0.35 * smoothstep(0.5, 0.54, vA) + 0.65 * smoothstep(0.72, 0.76, vA); // ánh lõi hai nấc, ranh cứng như bóng
  c += vec3(0.46, 0.22, 0.03) * a * (0.35 + c) * ho;
  c *= mix(1.0, 0.32, smoothstep(0.66, 0.78, vT));
  c = mix(c, vec3(0.114, 0.098, 0.188), smoothstep(0.88, 0.93, vT)); // nét mực ở chỗ khúc này đè khúc kia
  gl_FragColor = vec4(min(c, 1.0), 1.0);
}`;

/** hv: { da, vo, loi, rang } hoa văn của Art, thiếu thì tô màu trơn. */
export function taoKhoi(T, k, hv = {}) {
  const rgb = Object.fromEntries(Object.entries(MAU).map(([ten, h]) => [ten, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)]));
  const chats = {};
  const chat = (ten) => (chats[ten] ??= (() => {
    const anh = hv[ten] ?? null;
    const hinh = new T.Texture(anh);
    Object.assign(hinh, { flipY: false, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4, needsUpdate: !!anh });
    return new T.ShaderMaterial({ vertexShader: DINH, fragmentShader: MANH, side: T.DoubleSide, uniforms: { hinh: { value: hinh }, coHinh: { value: anh ? 1 : 0 }, nenHinh: { value: new T.Vector3(...(rgb[ten] ?? [1, 1, 1])) }, damHinh: { value: { da: 2.4, loi: 1.7 }[ten] ?? 1.3 } } });
  })());
  // Hoa văn đã mang màu mặt thường, nên đỉnh chỉ nhân tỉ lệ so với màu đó.
  const AM_DA = [1.04, 1.0, 0.96]; // da ấm lên theo đèn phòng, tranh 2D cũng ấm hơn bảng màu
  const mauDinh = (ten, nen) => (nen && hv[nen] ? rgb[ten].map((v, i) => v / rgb[nen][i]) : rgb[ten]).map((v, i) => (nen === 'da' ? v * AM_DA[i] : v));

  // Lưới từ danh sách đỉnh. mau, nhom, uv: theo số thứ tự đỉnh. nen: tên hoa văn.
  const luoi = (cha, { P, N, ix, mau, nhom, uv = () => [0, 0], nen = null }, net = true) => {
    const g = new T.BufferGeometry();
    const n = P.length / 3;
    const ds = Array.from({ length: n }, (_, i) => i);
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
    g.setAttribute('mau', new T.Float32BufferAttribute(ds.flatMap((i) => mauDinh(mau(i), nen)), 3));
    g.setAttribute('uvH', new T.Float32BufferAttribute(ds.flatMap((i) => uv(i)), 2));
    g.setAttribute('nhom', new T.Float32BufferAttribute(ds.map((i) => NHOM.indexOf(nhom(i))), 1));
    for (const ten of ['toi', 'am', 'trong']) g.setAttribute(ten, new T.BufferAttribute(new Float32Array(n), 1));
    g.setIndex(ix);
    const gVien = net && new T.BufferGeometry(); // vỏ viền có pháp tuyến riêng: chỗ nào pháp tuyến ngắn thì viền mỏng đi
    if (net) { gVien.setAttribute('position', g.attributes.position); gVien.setAttribute('normal', g.attributes.normal); gVien.setIndex(g.index); }
    for (const [h, c] of net ? [[g, chat(nen ?? 'tron')], [gVien, k.vien]] : [[g, chat(nen ?? 'tron')]]) { const m = new T.Mesh(h, c); m.frustumCulled = false; cha.add(m); }
    return Object.assign(g, { gVien });
  };
  const gop = (cha, ds, nhom, { net = true, nen = null, uv = null } = {}) => { // ds: [hình của three.js, màu hoặc hàm màu]
    const o = { P: [], N: [], ix: [], ten: [], uv: [] };
    ds.forEach(([g, mau], n) => {
      const dau = o.P.length / 3;
      const p = g.attributes.position;
      o.P.push(...p.array);
      o.N.push(...g.attributes.normal.array);
      for (let i = 0; i < p.count; i++) { o.ten.push(typeof mau === 'function' ? mau(i) : mau); o.uv.push(uv ? uv(g, i, n) : [p.getX(i) / 2.5 + n * 0.37, (p.getY(i) + p.getZ(i)) / 2.5]); }
      for (let i = 0; i < g.index.count; i++) o.ix.push(g.index.getX(i) + dau);
    });
    return luoi(cha, { ...o, nen, mau: (i) => o.ten[i], uv: (i) => o.uv[i], nhom: () => nhom }, net);
  };

  // Chỗ nào áp sát khúc thân khác hay áp vào trụ thì tối. quanh: các quả cầu dọc thân [x, y, z, r, cung], cung là chỗ dọc thân (u).
  let quanh = [];
  const khe = (x, y, z, cung) => {
    const xa = Math.sqrt(x * x + z * z) - 0.8;
    let ho = y > 2.45 ? Math.sqrt(Math.max(0, xa) ** 2 + (y - 2.45) ** 2) : xa;
    for (let i = 0; i < quanh.length; i++) {
      const q = quanh[i];
      if (cung !== null && Math.abs(q[4] - cung) < 2.4) continue;
      const [a, b, c] = [x - q[0], y - q[1], z - q[2]];
      const h = Math.sqrt(a * a + b * b + c * c) - q[3];
      if (h < ho) ho = h;
    }
    return Math.max(0, Math.min(1, 1 - ho / 0.3));
  };

  // Ánh hổ phách từ lõi (tâm kính cao 1,55 u): mặt nào quay về lõi và ở gần thì sáng.
  const anhLoi = (x, y, z, nx, ny, nz) => {
    const h = 1.55 - y;
    const xa = Math.sqrt(x * x + h * h + z * z) || 1;
    return Math.max(0, (ny * h - nx * x - nz * z) / xa + 0.1) * Math.max(0, Math.min(1, 1.75 - xa / 1.7));
  };

  // Ống theo các vòng [{ p, r }]. dat() tính lại tại chỗ. Phía trong khúc uốn gắt thì ép bán kính lại cho da không gập nếp.
  // vong + 1 đỉnh mỗi vòng: đỉnh cuối trùng đỉnh đầu để hoa văn nối kín. lap: số ô hoa văn quanh ống. nua: nếp chỉ ôm nửa trên.
  const ong = (cha, dem, vong, { mau, nhom, lap, nua = false, cung = null }) => {
    const M = vong + 1;
    const ix = [];
    for (let i = 0; i < dem - 1; i++) for (let j = 0; j < vong; j++) {
      const [a, b] = [i * M + j, i * M + j + 1];
      ix.push(a, a + M, b, b, a + M, b + M);
    }
    const [COS, SIN] = [Math.cos, Math.sin].map((f) => Float64Array.from({ length: M }, (_, j) => f((j / vong) * Math.PI * 2)));
    const om = (j) => (nua ? Math.max(0, Math.cos((j / vong) * Math.PI * 2)) : 1);
    const g = luoi(cha, { P: Array(dem * M * 3).fill(0), N: Array(dem * M * 3).fill(0), ix, nen: 'da', mau: (i) => (mau(Math.floor(i / M)) === 'daNgan' && om(i % M) > 0.25 ? 'daNgan' : 'da'), nhom: (i) => nhom(Math.floor(i / M)) });
    const [P, N, U, TO, AM, TR] = ['position', 'normal', 'uvH', 'toi', 'am', 'trong'].map((t) => g.attributes[t].array);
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
        const { p, r: rong, lom = 0, vien = 1 } = hang[i];
        const ti = t[i];
        for (let j = 0; j < M; j++) { // số rời, không tạo mảng: chỗ này chạy chừng 1.500 lần mỗi khung
          const [c, si] = [COS[j], SIN[j]];
          const ex = len[0] * c + ngoai[0] * si; const ey = len[1] * c + ngoai[1] * si; const ez = len[2] * c + ngoai[2] * si;
          const kc = uon[0] * ex + uon[1] * ey + uon[2] * ez;
          const ban = rong - lom * NGAN_SAU * om(j);
          const bk = kc * ban > 0.75 ? 0.75 / kc : ban;
          const d = i * M + j; const o = d * 3;
          let nx = ex - ti[0] * doc; let ny = ey - ti[1] * doc; let nz = ez - ti[2] * doc;
          const dai = Math.sqrt(nx * nx + ny * ny + nz * nz); nx /= dai; ny /= dai; nz /= dai;
          const x = p[0] + ex * bk; const y = p[1] + ey * bk; const z = p[2] + ez * bk;
          P[o] = x; P[o + 1] = y; P[o + 2] = -z;
          N[o] = nx; N[o + 1] = ny; N[o + 2] = -nz;
          NV[o] = nx * vien; NV[o + 1] = ny * vien; NV[o + 2] = -nz * vien;
          U[d * 2] = (j / vong) * lap; U[d * 2 + 1] = s[i] / 1.5;
          const xa = Math.sqrt(x * x + z * z) || 1;
          TO[d] = xa > 2.6 ? 0 : Math.max(khe(x, y, z, cung === null ? null : s[i]) * vien, 0.15 * (1 - vien));
          TR[d] = xa > 2.4 ? 0 : Math.max(0, -(nx * x + nz * z) / xa) * vien;
          AM[d] = anhLoi(x, y, z, nx, ny, nz) * vien;
        }
      }
      for (const ten of ['position', 'normal', 'uvH', 'toi', 'am', 'trong']) g.attributes[ten].needsUpdate = true;
      g.gVien.attributes.normal.needsUpdate = true;
    };
  };

  // Hộp bo tròn, pháp tuyến liền nên vỏ viền không hở ở góc. mu lớn thì vuông.
  const hop = ([rx, ry, rz], mu = 6) => {
    if (mu > 4) { // hộp vuông mép vát
      const g = new T.BoxGeometry(2, 2, 2, 3, 3, 3);
      const p = g.attributes.position;
      const v = Math.min(rx, ry, rz) * 0.4;
      const [a, b] = [new T.Vector3(), new T.Vector3()];
      for (let i = 0; i < p.count; i++) {
        a.fromBufferAttribute(p, i);
        b.set(...[[a.x, rx], [a.y, ry], [a.z, rz]].map(([t, h]) => Math.sign(t) * (h - v)));
        a.set(...[a.x, a.y, a.z].map((t) => (Math.abs(t) > 0.9 ? Math.sign(t) : 0)));
        if (!a.lengthSq()) a.z = 1;
        a.normalize();
        g.attributes.normal.setXYZ(i, a.x, a.y, a.z);
        p.setXYZ(i, b.x + a.x * v, b.y + a.y * v, b.z + a.z * v);
      }
      return g;
    }
    const g = new T.SphereGeometry(1, 8, 4);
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
  const datOng = ong(goc, cho.length, 18, { mau: (i) => (cho[i][1] ? 'daNgan' : 'da'), nhom: (i) => (cho[i][0] < 0.25 ? 'duoi' : cho[i][0] > 0.87 ? 'dau' : 'than'), lap: 2, cung: true });

  // Mảnh vỏ, đinh và đốm bám trên da: tính lại theo thân mỗi lần đổi dáng. Mỗi điểm: [chỗ dọc thân, góc quanh ống, cao hơn da, xê dọc u, xê ngang u]
  const [LV, DV] = [5, 8]; // lưới của một mảnh vỏ, số cạnh của một đốm
  const [bamVo, bamDom, ixVo, ixDom, mauVo, mauDom] = [[], [], [], [], [], []];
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
      return [v + (x * vat * l * NO * nho) / DAI_THAN, a + y * vat * w * nho];
    };
    for (let i = 0; i < LV; i++) for (let j = 0; j < LV; j++) { bamVo.push([...diem(i, j, 1), 0.13]); mauVo.push('vo'); }
    for (const [i, j] of mep) { bamVo.push([...diem(i, j, 1.02), -0.05]); mauVo.push('voKe'); }
    for (let i = 0; i < LV - 1; i++) for (let j = 0; j < LV - 1; j++) ixVo.push(o(i, j), o(i + 1, j), o(i, j + 1), o(i, j + 1), o(i + 1, j), o(i + 1, j + 1));
    mep.forEach((m, i) => { const [p, q] = [o(...m), o(...mep[(i + 1) % mep.length])]; const [x, y] = [i, (i + 1) % mep.length].map((e) => dau + LV * LV + e); ixVo.push(p, q, x, q, y, x); });
  });
  const cham3 = (v, a, cao, ds, canh) => { // chỏm tròn nhiều vành [bán kính, độ cao, màu]
    const dau = bamDom.length;
    bamDom.push([v, a, cao]);
    mauDom.push(ds[0][2]);
    for (const [ban, h, mau] of ds) for (let i = 0; i < canh; i++) { const g = (i / canh) * Math.PI * 2; bamDom.push([v, a, h, Math.cos(g) * ban, Math.sin(g) * ban]); mauDom.push(mau); }
    for (let i = 0; i < canh; i++) {
      const j = (i + 1) % canh;
      ixDom.push(dau, dau + 1 + i, dau + 1 + j);
      for (let q = 0; q < ds.length - 1; q++) { const [x, y] = [dau + 1 + q * canh, dau + 1 + (q + 1) * canh]; ixDom.push(x + i, y + i, x + j, x + j, y + i, y + j); }
    }
  };
  for (const [v, a] of SO.dom) cham3(v, a, 0.07, [[0.13, 0.055, 'dom'], [0.135, 0.05, 'domVien'], [0.18, 0.01, 'domVien']], DV);
  for (const [v, a, l, w] of SO.vo) for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) cham3(v + (x * l * NO * 0.7) / DAI_THAN, a + y * w * 0.7, 0.21, [[0.06, 0.18, 'dinh'], [0.085, 0.13, 'voKe']], 6);
  // Đường hàn: vạch đứt chạy quanh, cách mép một đoạn.
  for (const [v, a, l, w] of SO.vo) for (let c = 0; c < 4; c++) for (let i = 0; i < 6; i++) {
    const [t0, t1] = [-0.78 + i * 0.27, -0.78 + i * 0.27 + 0.17];
    const dau = bamDom.length;
    for (const [t, e] of [[t0, 0.83], [t1, 0.83], [t0, 0.86], [t1, 0.86]]) { const [x, y] = [[t, e], [t, -e], [e, t], [-e, t]][c]; bamDom.push([v + (x * l * NO) / DAI_THAN, a + y * w, 0.145]); mauDom.push('voKe'); }
    ixDom.push(...(c === 0 || c === 3 ? [dau, dau + 1, dau + 2, dau + 2, dau + 1, dau + 3] : [dau, dau + 2, dau + 1, dau + 1, dau + 2, dau + 3]));
  }
  const rong = (ds) => Array(ds.length * 3).fill(0);
  const gVo = luoi(goc, { P: rong(bamVo), N: rong(bamVo), ix: ixVo, nen: 'vo', mau: (i) => mauVo[i], uv: (i) => { const n = Math.floor(i / 41); const [v, a] = SO.vo[n]; const [x, y] = [[0.24, 0.14], [0.95, 0.42], [0.22, 0.96]][n]; return [((bamVo[i][0] - v) * DAI_THAN) / 2.5 + x, (bamVo[i][1] - a) / 170 + y]; }, nhom: () => 'vo' });
  const gDom = luoi(goc, { P: rong(bamDom), N: rong(bamDom), ix: ixDom, mau: (i) => mauDom[i], nhom: () => 'than' }, false);
  const datBam = (duong) => {
    const nho = new Map(); // nhiều điểm chung một vòng thân
    for (const [g, ds] of [[gVo, bamVo], [gDom, bamDom]]) {
      ds.forEach(([v, a, cao, dx = 0, dy = 0], i) => {
        const w = v + dx / DAI_THAN;
        if (!nho.has(w)) nho.set(w, khungO(duong, w));
        const { p, len, ngoai } = nho.get(w);
        const q = a * RAD + dy / p[3];
        const e = cong(V3(len, Math.cos(q)), ngoai, Math.sin(q));
        const d = cong(p.slice(0, 3), e, p[3] + cao);
        g.attributes.position.setXYZ(i, d[0], d[1], -d[2]);
        g.attributes.normal.setXYZ(i, e[0], e[1], -e[2]);
        g.attributes.toi.array[i] = 0.8 * khe(...d, v * DAI_THAN);
      });
      for (const ten of ['position', 'normal', 'toi']) g.attributes[ten].needsUpdate = true;
    }
  };

  // ---- Đầu: miệng, răng, cáp. Đi cứng theo góc quay của đầu. ----
  const dau = new T.Group();
  const mieng = new T.Group(); // miệng ở gốc nhóm, nhìn +z của three.js
  goc.add(dau);
  dau.add(mieng);
  dau.scale.setScalar(NO);
  mieng.position.set(SO.dau.tam[0], SO.dau.tam[1], -SO.dau.tam[2]);
  mieng.rotation.set(-SO.dau.ngua, -SO.dau.lech, 0, 'YXZ');
  const { r } = SO.dau;
  const h = SO.hong;
  // Lợi dày: vành phồng ra trước, rồi phễu họng.
  const mat = [[r * 0.93, -0.22, 'loi'], [r * 1.04, -0.08, 'loi'], [r * 1.1, 0.08, 'loi'], [r * 1.06, 0.22, 'loi'], [r * 0.96, 0.3, 'loi'], [r * 0.86, 0.28, 'loi'], [r * h.dau, 0.18, 'loi'], [r * h.dau * 0.98, 0.1, 'hong'], [r * 0.66, 0.1 - r * h.sau * 0.22, 'hong'], [r * 0.5, 0.1 - r * h.sau * 0.45, 'hong'], [r * 0.34, 0.1 - r * h.sau * 0.7, 'hongSau'], [0.01, 0.1 - r * h.sau, 'hongSau']];
  const gMieng = new T.LatheGeometry(mat.map(([x, y]) => new T.Vector2(x, y)), 33);
  for (let i = 0; i < gMieng.attributes.position.count; i++) { // lợi sần thành múi
    const [q, m] = [(Math.floor(i / mat.length) / 33) * Math.PI * 2, i % mat.length];
    if (m < 1 || m > 6) continue;
    const k = 1 + 0.028 * Math.sin(q * 11);
    const p = gMieng.attributes.position;
    p.setXYZ(i, p.getX(i) * k, p.getY(i) + 0.025 * Math.sin(q * 11 + 1), p.getZ(i) * k);
  }
  gop(mieng, [[gMieng.rotateX(Math.PI / 2), (i) => mat[i % mat.length][2]]], 'dau', { nen: 'loi', uv: (g, i) => [(Math.floor(i / mat.length) / 33) * 5, (i % mat.length) * 0.13] });
  // Răng: nón cong, gốc ở vành, ngọn chụm vào giữa và hơi chìa ra trước.
  const nanh = (ban, dai, day, doc) => {
    const g = new T.ConeGeometry(1, 1, 7, doc).translate(0, 0.5, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = Math.min(1, Math.max(0, p.getY(i)));
      const k = t > 0.99 ? 0 : (day * Math.sqrt(1 - t) * (1 + 0.35 * Math.sin(Math.PI * Math.min(1, t * 1.6)))) / (1 - t); // phình ở phần dưới rồi mới thon, như móng
      p.setXYZ(i, p.getX(i) * k, dai * t * (1 - 0.1 * t), p.getZ(i) * k + dai * (0.95 * t - 0.85 * t * t));
    }
    g.computeVertexNormals();
    return g.rotateZ(Math.PI).translate(0, ban, 0);
  };
  const vanh = ([so, tam, dai, day, lui = 0], doc) => Array.from({ length: so }, (_, i) => [nanh(tam * r, dai, day, doc).translate(0, 0, 0.17 - lui).rotateZ(((i + (lui ? 0.5 : 0)) / so) * Math.PI * 2), 'rang']);
  const rang = [vanh(h.rangTo, 4), vanh(h.rangNho, 2)].map((ds, i) => { const g = new T.Group(); gop(g, ds, 'dau', { nen: 'rang' }).attributes.toi.array.fill(i ? 0.5 : 0); mieng.add(g); return g; }); // hai vòng riêng để co bóp, vòng trong tối hơn một nấc
  const gCap = gop(dau, SO.cap.map((ds) => [new T.TubeGeometry(new T.CatmullRomCurve3(ds.map(([x, y, z]) => new T.Vector3(x, y, -z))), 10, 0.075, 6), 'cap']), 'vo', { uv: (g, i) => [0, Math.floor(i / 7) * 0.24] });
  gCap.attributes.trong.array.fill(0.45); // ống dẫn có gân: mượn nếp của shader
  gop(dau, [[hop([0.3, 0.2, 0.22]).translate(0.02, 4.13, -0.35), 'vo']], 'vo', { nen: 'vo' });
  gop(dau, [0, 1, 2].map((i) => [new T.BoxGeometry(0.26, 0.03, 0.03).translate(0.02, 4.2 - i * 0.075, -0.13), 'domVien']), 'vo', { net: false }); // khe thoáng của hộp
  // Ánh lõi hắt lên cằm: phần đầu quay cứng quanh trục trụ nên tính một lần.
  dau.updateMatrixWorld(true);
  const [pd, nd, nm] = [new T.Vector3(), new T.Vector3(), new T.Matrix3()];
  dau.traverse((m) => {
    const g = m.geometry;
    if (!g?.attributes.am || g.attributes.nhom.getX(0) !== NHOM.indexOf('dau')) return;
    nm.getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < g.attributes.am.count; i++) {
      pd.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m.matrixWorld);
      nd.fromBufferAttribute(g.attributes.normal, i).applyMatrix3(nm).normalize();
      g.attributes.am.array[i] = Math.min(1, 2.6 * anhLoi(pd.x, pd.y, pd.z, nd.x, nd.y, nd.z));
    }
  });

  // ---- Xúc tu và tấm neo. Tranh neo 2D vẽ dính cả khúc xúc tu nên tấm neo cũng dựng khối. ----
  const neo = [];
  const themNeo = (n) => {
    const nhom = new T.Group();
    goc.add(nhom);
    const mau = vongXucTu(duongThan(0, 0), n);
    const datTu = ong(nhom, mau.length, 11, { mau: (i) => (mau[i].lom ? 'daNgan' : 'da'), nhom: () => n.id, lap: 1, nua: true });
    const { canh, day } = SO.tam;
    const tam = new T.Group();
    const lat = n.z < -3; // neo nam: giác hút quay ra camera như tranh 2D để đọc được chỗ bắn, dù mặt đó ở phía ngoài phòng (GDM)
    tam.position.set(n.x, n.h, -n.z);
    tam.rotation.y = Math.atan2(-n.x, n.z) + (lat ? Math.PI : 0); // +z của tấm quay về trụ
    nhom.add(tam);
    gop(tam, [[hop([canh, canh, day]), 'vo']], 'tam', { nen: 'vo' });
    gop(tam, [[hop([0.64, 0.64, 0.08], 2.6).translate(0, 0, 0.11), 'loi']], 'tam', { nen: 'loi' });
    const vongGiac = 0.44;
    gop(tam, [...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [hop([0.115, 0.115, 0.05], 2.2).translate(Math.cos(a) * vongGiac, Math.sin(a) * vongGiac, 0.18), 'giac']; }),
      ...(lat ? [[hop([0.26, 0.26, 0.04], 2.2).translate(0, 0, 0.18), 'hongSau']] : []),
      ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [new T.SphereGeometry(0.09, 6, 3).translate(a * canh * 0.78, b * canh * 0.78, 0.1), 'dinh'])], 'tam', { net: false });
    neo.push({ ...n, nhom, datTu });
  };

  // Trụ lõi vẽ bằng tranh 2D. Khối ở đây ghi chiều sâu để thân khuất sau trụ cho đúng, và tô bóng của vòng quấn lên tranh.
  const sau = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide });
  const gTru = new T.LatheGeometry([...SO.tru.slice(0, 5), [0.74, 0.86], [0.74, 1.07], [0.74, 1.28], ...SO.tru.slice(5, 10), [0.74, 1.85], [0.74, 2.08], ...SO.tru.slice(10)].sort((a, b) => a[1] - b[1] || b[0] - a[0]).map(([x, y]) => new T.Vector2(x, y)), 16);
  gTru.setAttribute('toi', new T.BufferAttribute(new Float32Array(gTru.attributes.position.count), 1));
  const tru = new T.Mesh(gTru, sau);
  const bongTru = new T.Mesh(gTru, new T.ShaderMaterial({ vertexShader: 'attribute float toi; varying float vT; void main() { vT = toi; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying float vT; void main() { float a = 0.72 * smoothstep(0.35, 0.85, vT); gl_FragColor = vec4(vec3(0.09, 0.04, 0.09) * a, a); }', transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, depthFunc: T.LessEqualDepth, depthWrite: false }));
  tru.layers.set(1);
  bongTru.layers.set(3);
  goc.add(tru, bongTru);

  const huongCam = -135 * RAD; // hướng từ trụ về camera, hệ game
  const kepGoc = (g) => Math.atan2(Math.sin(g), Math.cos(g));
  let gDuoi = null;
  return {
    goc, neo, rang, sau,
    /** neo: [{ id, x, z, h, broken }], trục game, tính từ trụ. nhin: hướng đầu, radian trong hệ game. tho: giây của nhịp thở, null là đứng yên. */
    dat({ neo: ds, nhin, tho = null }) {
      const gDau = nhin - SO.dau.veCamera * Math.sin(nhin - huongCam) + SO.dau.lech + Math.PI / 2; // trục game sang trục của Art lúc miệng nhìn về -Z
      gDuoi ??= huongCam + SO.dau.lech * 0.5 + Math.PI / 2; // lúc nghỉ miệng nhìn thẳng ra camera
      const lech = kepGoc(gDau - gDuoi);
      const vua = Math.max(-SO.lech * RAD, Math.min(SO.lech * RAD, lech));
      gDuoi += lech - vua;
      const duong = duongThan(gDuoi + vua, gDuoi, tho);
      quanh = Array.from({ length: 30 }, (_, i) => { const v = 0.08 + (i / 29) * 0.9; return [...duong(v).slice(0, 4), v * DAI_THAN]; });
      datOng(cho.map(([v, lom]) => { const [x, y, z, ban] = duong(v); return { p: [x, y, z], r: ban, lom }; }));
      datBam(duong);
      const [pT, tT] = [gTru.attributes.position, gTru.attributes.toi];
      for (let i = 0; i < pT.count; i++) { // bóng trên trụ: chỉ tính khoảng hở tới thân
        const [x, y, z] = [pT.getX(i), pT.getY(i), -pT.getZ(i)];
        let ho = 9;
        for (const q of quanh) ho = Math.min(ho, Math.sqrt((x - q[0]) ** 2 + (y - q[1]) ** 2 + (z - q[2]) ** 2) - q[3]);
        tT.array[i] = Math.max(0, Math.min(1, 1 - ho / 0.5));
      }
      tT.needsUpdate = true;
      dau.rotation.y = gDau; // gồm cả phần cổ vươn lệch, miệng đã xoay bù trong nhóm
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
