// Đồ gắn thêm của Scrapmaw pha 2 (GD-169): ba càng, gai lưng, gốc xúc tu đứt, vỏ ngực, khoang ngực và lõi pha lê. Thân và miệng dùng lại của pha 1 (khoi.mjs).
// Món cứng gom theo hoa văn thành vài lưới, shader dời từng món theo ma trận của nó.
import { mayManCham } from '../data/cai-dat.mjs';
import { RAD, NO, NHOM, SO2, CHO_THAN, dang2, cong } from './so.mjs';

const CHO_TAY = [0, 0.09, 0.18, 0.27, 0.35, 0.38, 0.41, 0.5, 0.6, 0.67, 0.7, 0.73, 0.82, 0.91, 1]; // các vòng của tay, hai nếp ở 0,38 và 0,7
export const LOP_LOI = 5; // lớp riêng của pha lê: vẽ thêm một lượt để nằm trên quầng sáng của nó
// Pha lê tô phẳng bốn nấc. Mỗi nấc rạn đổi cả bóng dáng: 1 mẻ vai phải, 2 mẻ thêm chóp trên, 3 gãy nốt mũi dưới. Vết nứt có nét mực ngoài, ruột sáng nháy theo nhay.
const ME_GOC = 'if ((soRan > 0.5 && p.x + 0.5 * p.y > 0.37) || (soRan > 1.5 && p.y - 0.4 * p.x > 0.47) || (soRan > 2.5 && p.y + 0.55 * p.x < -0.36)) discard;';
const DINH_LOI = 'varying vec3 vC; varying float vD; void main() { vC = position; vD = dot(normalize(normalMatrix * normal), normalize(vec3(-0.5, 0.55, 0.67))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const MANH_LOI = `
uniform float soRan; uniform float nhay; uniform float trang[${NHOM.length}];
varying vec3 vC; varying float vD;
float doan(vec2 p, vec2 a, vec2 b) { vec2 v = b - a; return length(p - a - v * clamp(dot(p - a, v) / dot(v, v), 0.0, 1.0)); }
void main() {
  vec2 p = vC.xy;
  ${ME_GOC}
  vec3 c = vD > 0.86 ? vec3(0.66, 0.84, 1.0) : vD > 0.62 ? vec3(0.45, 0.67, 0.96) : vD > 0.35 ? vec3(0.31, 0.51, 0.86) : vec3(0.23, 0.4, 0.74); // đậm hơn loiPhaLe của Art vì đèn trụ còn làm chói lên một nấc
  if (!gl_FrontFacing) c = vec3(0.09, 0.13, 0.27); // lòng viên lộ ra ở chỗ mẻ
  float d = 9.0;
  if (soRan > 0.5) d = min(d, min(doan(p, vec2(-0.03, 0.47), vec2(-0.17, 0.29)), min(doan(p, vec2(-0.17, 0.29), vec2(-0.05, 0.17)), doan(p, vec2(-0.05, 0.17), vec2(-0.15, -0.05)))));
  if (soRan > 1.5) d = min(d, min(doan(p, vec2(-0.05, 0.17), vec2(0.13, 0.05)), doan(p, vec2(0.13, 0.05), vec2(0.07, -0.22))));
  if (soRan > 2.5) d = min(d, min(doan(p, vec2(-0.4, 0.02), vec2(-0.15, -0.05)), min(doan(p, vec2(-0.15, -0.05), vec2(-0.09, -0.28)), doan(p, vec2(0.13, 0.05), vec2(0.4, 0.0)))));
  c *= 1.0 + 0.09 * soRan * nhay;
  c = mix(vec3(0.114, 0.098, 0.188), c, smoothstep(0.04, 0.047, d));
  c = mix(mix(vec3(0.62, 0.87, 1.0), vec3(1.0), nhay), c, smoothstep(0.022, 0.03, d));
  gl_FragColor = vec4(mix(c, vec3(1.0), trang[${NHOM.indexOf('loi')}]), 1.0);
}`;

export function themPha2({ T, goc, than, taoOng, da, gop, nhon, themLuoi, veVo, veDom, boGoc, datDoBam, vongCua, canhTu, hv, trang, thung, thungH, maTran }) {
  const V = (...a) => new T.Vector3(...a);
  const nhom = new T.Group();
  goc.add(nhom);

  // Số thứ tự ma trận: ba móng, bảy gai, ba vòng cổ tay, hai cánh vỏ, ba gốc xúc tu đứt.
  const [MONG, GAI, CO, CANH, CUT] = [0, 3, 10, 13, 15];
  const cum = (ds, nen, mon, khac) => gop(nhom, ds, 'vo', { nen, mon, ...khac }).userData.luoi;

  // Khung bám da ở một chỗ trên thân: p trên da, t dọc thân về miệng, n ra ngoài, b = t x n.
  const { H, D, L } = Object.fromEntries(Object.entries(than.du).map(([t, u]) => [t, u.value]));
  const lay = (a, i, f) => V(a[i * 4] + (a[i * 4 + 4] - a[i * 4]) * f, a[i * 4 + 1] + (a[i * 4 + 5] - a[i * 4 + 1]) * f, a[i * 4 + 2] + (a[i * 4 + 6] - a[i * 4 + 2]) * f);
  const khung = (v, a) => {
    const q = vongCua(v);
    const i = Math.min(CHO_THAN.length - 2, Math.floor(q));
    const f = q - i;
    const t = lay(D, i, f).normalize();
    const len = lay(L, i, f);
    len.addScaledVector(t, -len.dot(t)).normalize();
    const n = len.clone().multiplyScalar(Math.cos(a * RAD)).addScaledVector(V().crossVectors(len, t), Math.sin(a * RAD));
    const r = H[i * 4 + 3] + (H[i * 4 + 7] - H[i * 4 + 3]) * f;
    return { p: lay(H, i, f).addScaledVector(n, r), t, n, b: V().crossVectors(t, n), r };
  };
  const bang = (x, y, z, p) => new T.Matrix4().makeBasis(x, y, z).setPosition(p);

  // ---- Dựng ở dáng rình, mặt nhìn -z ----
  const nghi = dang2();
  than.dat(nghi.hang, nghi.len);
  datDoBam({ dai: nghi.dai, ban: (v) => khung(v, 0).r });
  const tren = [...veVo(SO2.vo), ...veDom(SO2.dom, SO2.vo)]; // món bám da như pha 1

  // Tay càng: ống mềm. Móng: thon tới một điểm, cong theo hướng của cẳng tay.
  const tay = Object.keys(SO2.cang).map((ten) => {
    const g = new T.Group();
    nhom.add(g);
    const ong = taoOng(g, CHO_TAY.length, { len: true });
    da(ong, CHO_TAY.map((u) => [u, u === 0.38 || u === 0.7 ? 0.7 : 0]), canhTu, { lap: 1, nua: true, nhom: () => 'cang', vien: (i) => Math.max(0, Math.min(1, (i - 1.2) / 1.5)) });
    return { ten, ong };
  });
  const ba = ([x, y, z]) => V(x, y, -z);
  const khungMong = (k) => { // gốc ở cổ tay, z ra mũi móng, x về phía cẳng tay đang hướng tới
    const [cang, co, mui] = [ba(k[2]), ba(k[3]), ba(k[4])];
    const z = mui.clone().sub(co);
    const dai = z.length();
    z.divideScalar(dai);
    const huong = co.clone().sub(cang).normalize();
    const x = huong.clone().addScaledVector(z, -huong.dot(z)).normalize();
    return { co, x, y: V().crossVectors(z, x), z, dai, lech: [huong.dot(x), huong.dot(z)] };
  };
  const mongNghi = tay.map(({ ten }) => khungMong(nghi.cang[ten]));
  const hinhMong = mongNghi.map(({ dai, lech: [lx, lz] }) => nhon(Array.from({ length: 9 }, (_, i) => {
    const u = i / 8;
    const [g, b] = [0.1 * NO, [0.5 * NO * lx, 0.1 * NO + 0.5 * NO * lz]];
    return [2 * u * (1 - u) * b[0], 0, g * (1 - u) ** 2 + 2 * u * (1 - u) * b[1] + u * u * dai, 0.25 * NO * (1 - u)];
  })));
  const hinhGai = SO2.gai.map(([, l0]) => { const l = l0 * NO; return nhon(Array.from({ length: 6 }, (_, i) => { const u = i / 5; return [-(2 * u * (1 - u) * 0.08 + u * u * 0.55) * l, -0.08 * NO * (1 - u) ** 2 + (2 * u * (1 - u) * 0.6 + u * u * 1.1) * l, 0, 0.27 * l * (1 - u)]; })); });
  cum([...hinhMong.map((g) => [g, 'rang', 'cang']), ...hinhGai.map((g) => [g, 'rang', 'than'])], 'rang', [0, 1, 2, ...hinhGai.map((_, i) => GAI + i)]);

  // Hai cánh vỏ ngực: ôm theo da lúc khép, bật quanh mép ngoài. Mặt trong là lưới riêng vì hoa văn khác.
  const LV = 7;
  const mauCanh = (i) => (i < (LV + 1) ** 2 ? 'giap' : 'muc');
  const rVo = khung(SO2.canh[0][0], 90).r;
  const banLe = SO2.canh.map(([v, a, , w]) => [v, a - Math.sign(a) * w]);
  const canhVo = (n, mat) => { // mat: 1 mặt ngoài kèm mép, -1 mặt trong
    const [v, a, l, w] = SO2.canh[n];
    const nguoc = bang(...((k) => [k.t, k.n, k.b, k.p])(khung(...banLe[n]))).invert();
    const [P, N, UV, ix] = [[], [], [], []];
    const them = (i, j, cao, nga, ra = 0) => {
      const [x, y] = [(i / LV) * 2 - 1, (j / LV) * 2 - 1];
      const [bx, by] = boGoc(x, y);
      const xa = ra && ra / Math.hypot(bx, by);
      const k = khung(v + (bx * (l * NO + xa)) / nghi.dai, a + by * (w + xa / (rVo * RAD)));
      const p = k.p.clone().addScaledVector(k.n, cao).applyMatrix4(nguoc);
      const nn = k.n.clone().multiplyScalar(nga ? 0.35 : mat);
      if (Math.abs(x) === 1) nn.addScaledVector(k.t, 0.9 * x);
      if (Math.abs(y) === 1) nn.addScaledVector(V().crossVectors(k.n, k.t), 0.9 * y);
      nn.normalize().transformDirection(nguoc);
      P.push(p.x, p.y, p.z); N.push(nn.x, nn.y, nn.z); UV.push((x * l * NO) / 2.5 + 0.3 + n * 0.5, (y * w) / 170 + 0.4 + n * 0.45);
      return P.length / 3 - 1;
    };
    const o = Array.from({ length: LV + 1 }, (_, i) => Array.from({ length: LV + 1 }, (_, j) => them(i, j, mat > 0 ? 0.13 : 0.03, false)));
    for (let i = 0; i < LV; i++) for (let j = 0; j < LV; j++) ix.push(o[i][j], o[i + 1][j], o[i][j + 1], o[i][j + 1], o[i + 1][j], o[i + 1][j + 1]);
    if (mat > 0) {
      const mep = [...Array.from({ length: LV }, (_, j) => [0, j]), ...Array.from({ length: LV }, (_, i) => [i, LV]), ...Array.from({ length: LV }, (_, j) => [LV, LV - j]), ...Array.from({ length: LV }, (_, i) => [LV - i, 0])];
      const tren = mep.map(([i, j]) => them(i, j, 0.128, false)); // dải mực ôm mép như giáp pha 1
      const duoi = mep.map(([i, j]) => them(i, j, 0.02, true, (j === LV) === (a > 0) && (j === 0 || j === LV) ? 0.075 : 0.03)); // mép giữa ngực dày hơn cho hai cánh chạm mực nhau, thấy là sẽ mở ra
      mep.forEach((_, q) => { const r = (q + 1) % mep.length; const [x, y] = [tren[q], tren[r]]; ix.push(x, y, duoi[q], y, duoi[r], duoi[q]); });
    }
    const g = new T.BufferGeometry();
    for (const [t, d, c] of [['position', P, 3], ['normal', N, 3], ['uv', UV, 2]]) g.setAttribute(t, new T.Float32BufferAttribute(d, c));
    g.setIndex(ix);
    return g;
  };
  const dinhTan = (n) => { // bốn đinh ở góc cánh vỏ
    const [v, a, l, w] = SO2.canh[n];
    const nguoc = bang(...((k) => [k.t, k.n, k.b, k.p])(khung(...banLe[n]))).invert();
    return [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => { const k = khung(v + (x * 0.74 * l * NO) / nghi.dai, a + y * 0.74 * w); const p = k.p.clone().addScaledVector(k.n, 0.14).applyMatrix4(nguoc); return new T.SphereGeometry(0.075, 6, 4).translate(p.x, p.y, p.z); });
  };
  const theoO = (g, i) => [g.attributes.uv.getX(i), g.attributes.uv.getY(i)];
  const vienNho = mayManCham() ? 0 : 1; // đinh và mấu cụt: ở cỡ điện thoại nét viền chưa tới 2 px
  const vongCo = () => new T.CylinderGeometry(0.3 * NO, 0.31 * NO, 0.28 * NO, 14).rotateX(Math.PI / 2);
  const dinhCo = (i) => new T.SphereGeometry(0.05, 5, 3).translate(Math.cos(i * 1.05) * 0.31 * NO, Math.sin(i * 1.05) * 0.31 * NO, 0);
  cum([...tay.map(() => [vongCo(), 'giap', 'cang']), [canhVo(0, 1), mauCanh, 'vo'], [canhVo(1, 1), mauCanh, 'vo']], 'vo', [CO, CO + 1, CO + 2, CANH, CANH + 1], { uv: theoO });
  cum([...tay.flatMap(() => [0, 1, 2, 3, 4, 5].map((i) => [dinhCo(i), 'dinh', 'cang'])), ...[0, 1].flatMap((n) => dinhTan(n).map((g) => [g, 'dinh', 'vo']))], null, [...tay.flatMap((_, i) => Array(6).fill(CO + i)), ...Array(4).fill(CANH), ...Array(4).fill(CANH + 1)], { bong: false, vien: vienNho * 0.45 });
  const voTrong = cum([[canhVo(0, -1), 'voTrong', 'vo'], [canhVo(1, -1), 'voTrong', 'vo']], 'voTrong', [CANH, CANH + 1], { uv: theoO, bong: false, vien: 0 });
  cum(SO2.cut.map(() => [new T.LatheGeometry([[0.25, -0.12], [0.2, 0.0], [0.17, 0.1], [0.15, 0.2], [0.11, 0.24], [0.01, 0.17]].map(([x, y]) => new T.Vector2(x * NO * 0.85, y * NO * 0.85)), 9), 'loi', 'than']), 'gan', [CUT, CUT + 1, CUT + 2], { bong: false, vien: vienNho, uv: (g, i) => [g.attributes.uv.getX(i) * 2, g.attributes.uv.getY(i)] });

  // ---- Khoang ngực: khối cứng ở chỗ khoét. x ngang, y dọc thân, z ra ngoài. ----
  const nguc = new T.Group();
  nhom.add(nguc);
  const n = SO2.nguc;
  const rDa = khung(n.cho, 180).r / NO;
  const mep = (x) => Math.sqrt(Math.max(0.01, rDa * rDa - x * x)) - rDa; // mặt da cong đi ở hai bên
  const long = new T.LatheGeometry(Array.from({ length: 8 }, (_, i) => { const k = (i / 7) * (Math.PI / 2); return new T.Vector2(Math.max(0.001, n.r * Math.sin(k)), Math.cos(k)); }), 24);
  { const [p, q] = [long.attributes.position, long.attributes.normal]; for (let i = 0; i < p.count; i++) { const [x, sau, y] = [p.getX(i), p.getY(i), p.getZ(i)]; const m = Math.hypot(x, y) / n.r; p.setXYZ(i, x, y, -n.sau * sau - 0.06 * (1 - m) + (mep(x) - 0.02) * m); q.setXYZ(i, -x / n.r, -y / n.r, 0.35 + sau); } }
  gop(nguc, [[long.scale(NO, NO, NO), 'khoang']], 'than', { nen: 'khoang', vien: 0, bong: false, toi: 0.4, uv: (g, i) => [g.attributes.uv.getX(i) * 4, g.attributes.uv.getY(i) * 1.1] });
  const vanhKin = Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; return V(Math.cos(a) * n.r, Math.sin(a) * n.r, mep(Math.cos(a) * n.r) - 0.02).multiplyScalar(NO); });
  gop(nguc, [[new T.TubeGeometry(new T.CatmullRomCurve3(vanhKin, true), 36, 0.075 * NO, 7, true), 'da']], 'than', { nen: 'da', bong: false, vien: 0.6 });
  const [w, h] = n.loi;
  const zLoi = -(n.loiLui + 0.16);
  gop(nguc, Array.from({ length: n.gan }, (_, i) => {
    const ben = i % 2 ? 1 : -1;
    const y = (Math.floor(i / 2) - 1) * 0.3;
    const e = V(ben * n.r * 0.93 * Math.cos(y), y * 1.5, -0.2 + mep(n.r * 0.9) * 0.5);
    const f = V(ben * w * 0.7, y * 0.9, zLoi);
    const day = [0.1, 0.06, 0.05, 0.08];
    const g = new T.TubeGeometry(new T.CatmullRomCurve3([e, e.clone().lerp(f, 0.3), e.clone().lerp(f, 0.72), f]), 6, 1, 7);
    const [p, q] = [g.attributes.position, g.attributes.normal];
    for (let j = 0; j < p.count; j++) { const r = cong(day.map((v) => [v]), Math.floor(j / 8) / 6)[0]; p.setXYZ(j, p.getX(j) + q.getX(j) * (r - 1), p.getY(j) + q.getY(j) * (r - 1), p.getZ(j) + q.getZ(j) * (r - 1)); }
    return [g.scale(NO, NO, NO), 'gan'];
  }), 'than', { nen: 'gan', bong: false, vien: 0.6, uv: (g, i) => [g.attributes.uv.getX(i) * 1.2, g.attributes.uv.getY(i)] });
  // Pha lê: hai chóp sáu mặt úp đáy, mỗi mặt một nấc màu.
  const chatLoi = new T.ShaderMaterial({ vertexShader: DINH_LOI, fragmentShader: MANH_LOI, side: T.DoubleSide, uniforms: { soRan: { value: 0 }, nhay: { value: 0 }, trang } });
  const tamLoi = new T.Group();
  nguc.add(tamLoi);
  tamLoi.position.set(0, 0, zLoi * NO);
  {
    const [P, N] = [[], []];
    const vanh = (i) => V(Math.cos((i * Math.PI) / 3) * w, h * 0.12, Math.sin((i * Math.PI) / 3) * w);
    for (let i = 0; i < 6; i++) for (const dinhY of [h, -h]) {
      const ds = [V(0, dinhY, 0), vanh(i), vanh(i + 1)];
      const m = V().crossVectors(ds[1].clone().sub(ds[0]), ds[2].clone().sub(ds[0])).normalize();
      if (m.dot(V((ds[1].x + ds[2].x) / 2, 0, (ds[1].z + ds[2].z) / 2)) < 0) { m.negate(); ds.reverse(); }
      for (const d of ds) { P.push(d.x * NO, d.y * NO, d.z * NO); N.push(m.x, m.y, m.z); }
    }
    const g = new T.BufferGeometry();
    for (const [t, d] of [['position', P], ['normal', N]]) g.setAttribute(t, new T.Float32BufferAttribute(d, 3));
    g.setIndex(Array.from({ length: P.length / 3 }, (_, i) => i));
    themLuoi(tamLoi, g, chatLoi).layers.enable(LOP_LOI);
    const vien = themLuoi(tamLoi, g, new T.ShaderMaterial({ side: T.BackSide, uniforms: chatLoi.uniforms, vertexShader: 'varying vec3 vC; void main() { vC = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `uniform float soRan; varying vec3 vC; void main() { vec3 p = vC; ${ME_GOC} gl_FragColor = vec4(0.114, 0.098, 0.188, 1.0); }` }));
    vien.scale.set(1.12, 1.07, 1.12);
  }

  const giap = SO2.canh.map((_, i) => { // tâm và hướng ngoài của từng cánh trong khung bản lề, để đặt nó nằm phẳng khi rời ra
    const g = canhVo(i, 1);
    const [p, q] = [g.attributes.position, g.attributes.normal];
    const [tam, ra] = [V(), V()];
    for (let j = 0; j < p.count; j++) { tam.add(V(p.getX(j), p.getY(j), p.getZ(j))); ra.add(V(q.getX(j), q.getY(j), q.getZ(j))); }
    return { tam: tam.divideScalar(p.count), quay: new T.Quaternion().setFromUnitVectors(ra.normalize(), V(0, 1, 0)).premultiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), i ? 2.2 : 0.5)) };
  });
  return {
    loi: null,
    hien(p) { nhom.visible = p; for (const m of tren) m.visible = p; },
    /** d: dang2(). vo: 0 khép, 1 bật hết 64 độ. nac: số nấc lõi đã rạn, 0 tới 4. */
    dat(d, { vo: mo, nac, moc = 1, giapRoi = 0, nhay = 0 }) {
      const to = Math.max(0.001, moc);
      tay.forEach(({ ten, ong }, i) => {
        const k = d.cang[ten];
        ong.dat(CHO_TAY.map((u) => { const q = cong(k.slice(0, 4), u); return moc < 1 ? [k[0][0] + (q[0] - k[0][0]) * to, k[0][1] + (q[1] - k[0][1]) * to, k[0][2] + (q[2] - k[0][2]) * to, q[3] * to] : q; }));
        const m = khungMong(k);
        if (moc < 1) m.co.lerp(ba(k[0]), 1 - to);
        maTran[MONG + i].makeBasis(m.x, m.y, m.z.clone().multiplyScalar(m.dai / mongNghi[i].dai)).setPosition(m.co).scale(V(to, to, to));
        maTran[CO + i].makeBasis(m.x, m.y, m.z).setPosition(m.co).scale(V(to, to, to));
      });
      const datDa = (i, v, a) => { const k = khung(v, a); maTran[i].makeBasis(k.t, k.n, k.b).setPosition(k.p).scale(V(to, to, to)); };
      SO2.gai.forEach(([v], i) => datDa(GAI + i, v, 0));
      SO2.cut.forEach(([v, a], i) => datDa(CUT + i, v, a));
      banLe.forEach(([v, a], i) => { datDa(CANH + i, v, a); if (d.phong && d.phong !== 1) maTran[CANH + i].scale(V(d.phong, d.phong, d.phong)); maTran[CANH + i].multiply(new T.Matrix4().makeRotationX(Math.sign(a) * n.vo * mo * RAD)); });
      if (giapRoi > 0) giap.forEach(({ tam, quay }, i) => {
        const [cho, xoay, to2] = [V(), new T.Quaternion(), V()];
        const m = maTran[CANH + i];
        const tu = tam.clone().applyMatrix4(m);
        m.decompose(cho, xoay, to2);
        const [x, y, z] = d.cang[`giap${i}`][0];
        tu.lerp(V(x, y, -z), giapRoi).add(V(0, 1.2 * Math.sin(Math.PI * giapRoi), 0));
        m.compose(tu, xoay.slerp(quay, giapRoi), V(1, 1, 1)).multiply(new T.Matrix4().makeTranslation(-tam.x, -tam.y, -tam.z));
      });
      const ho = mo > 0.02;
      nguc.visible = ho;
      for (const m of voTrong) m.visible = ho;
      const k = khung(n.cho, 180);
      nguc.position.copy(k.p);
      nguc.setRotationFromMatrix(bang(V().crossVectors(k.t, k.n), k.t, k.n, V()));
      thung.value.set(k.p.x, k.p.y, k.p.z, ho ? n.r * NO : -1);
      thungH.value.copy(k.n);
      tamLoi.visible = nac < 4; // nấc cuối: lõi vỡ, khoang rỗng
      chatLoi.uniforms.soRan.value = nac;
      chatLoi.uniforms.nhay.value = nhay;
      nguc.updateMatrixWorld(true);
      this.loi = ho ? tamLoi.getWorldPosition(V()) : null; // tâm pha lê, trục three.js, tính từ con vật
    },
  };
}
