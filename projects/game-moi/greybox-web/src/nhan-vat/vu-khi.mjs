// Vũ khí cầm trên tay, dựng 3D theo tranh bảy món đã duyệt (art/C/20-vu-khi/bay-mon/), GD-122.
// Hệ riêng của súng, đơn vị u: nòng về +z, trên là +y, gốc là chỗ tay phải nắm.
// Số của dáng: chỗ nắm tính trong hệ thân lúc quay về hướng ngắm, đơn vị là chiều cao người. chuc, cheo, nghieng: độ.

const RAD = Math.PI / 180;
const BA_VAU = [90, 210, 330].map((a) => [Math.cos(a * RAD), Math.sin(a * RAD)]);

export const VU_KHI = {
  // Plasma Rifle: súng bắn tỉa, ống ngắm to, nòng lộ ống plasma.
  'TOL-603': {
    dai: 0.95, nong: [0, 0.055, 0.72], truoc: [0, -0.012, 0.155],
    dung: { cho: [-0.085, 0.705, 0.185], chuc: 0, cheo: 0, than: -35, dau: 9 },
    nghi: { cho: [-0.1, 0.665, 0.15], chuc: 35, cheo: 38, than: -16, dau: 0 },
    dung3d: (d) => [
      d.thanh([[-0.075, 0.03, 0.03], [-0.05, 0.036, 0.043], [0.25, 0.036, 0.043], [0.28, 0.026, 0.03]], 0.062, 'kemSung', 4),
      d.ong([[0, 0.088, -0.07], [0, 0.088, -0.2]], 0.013, 'kemSung'), d.ong([[0, 0.045, -0.07], [0, -0.005, -0.2]], 0.013, 'kemSung'),
      d.thanh([[-0.23, 0.02, 0.066], [-0.197, 0.022, 0.07]], 0.04, 'nauDa', 4), d.thanh([[-0.175, 0.017, 0.015], [-0.095, 0.017, 0.015]], 0.112, 'nauDa', 3),
      d.can([0, 0], [0.03, -0.055], [0.019, 0.022], 'nauDa', -0.022), d.can([0, 0.155], [0.03, -0.055], [0.018, 0.018], 'nauDa', 0),
      d.can([0, 0.082], [0.03, -0.04], [0.022, 0.026], 'plasma', 0), d.can([0, 0.082], [-0.036, -0.055], [0.026, 0.03], 'kemSung', 0),
      d.thanh([[0.27, 0.027, 0.027], [0.6, 0.024, 0.024]], 0.055, 'plasma', 2), d.thanh([[0.27, 0.012, 0.01], [0.6, 0.012, 0.01]], 0.027, 'thep', 3),
      ...[0.33, 0.42, 0.51].map((z) => d.thanh([[z - 0.014, 0.034, 0.034], [z + 0.014, 0.034, 0.034]], 0.055, 'thep', 2.4)),
      d.thanh([[0.595, 0.03, 0.03], [0.65, 0.04, 0.04]], 0.055, 'thep', 2), d.thanh([[0.65, 0.05, 0.05], [0.685, 0.05, 0.05]], 0.055, 'kemSung', 2), d.thanh([[0.68, 0.026, 0.026], [0.72, 0.024, 0.024]], 0.055, 'plasma', 2),
      ...[0.015, 0.14].map((z) => d.thanh([[z - 0.014, 0.014, 0.035], [z + 0.014, 0.014, 0.035]], 0.125, 'thep', 4)),
      d.thanh([[-0.02, 0.04, 0.04], [0.17, 0.04, 0.04]], 0.178, 'nauDa', 2), d.thanh([[-0.055, 0.046, 0.046], [-0.018, 0.046, 0.046]], 0.178, 'thepSang', 2),
      d.thanh([[0.165, 0.04, 0.04], [0.245, 0.062, 0.062]], 0.178, 'thepSang', 2), d.thanh([[0.24, 0.05, 0.05], [0.254, 0.048, 0.048]], 0.178, 'plasma', 2),
      ...[1, -1].flatMap((s) => [0.07, 0.125].map((z) => d.cau([0.012, 0.014, 0.014], [s * 0.035, 0.065, z], 'cam'))),
    ],
  },
  // Plasma Tether: súng phóng kẹp hông, miệng loe ba vấu ôm quả cầu plasma.
  'TOL-601': {
    dai: 0.7, nong: [0, 0.055, 0.41], truoc: [0, -0.02, 0.135],
    dung: { cho: [-0.105, 0.585, 0.14], chuc: 0, cheo: 0, than: -32, dau: 0 },
    nghi: { cho: [-0.125, 0.575, 0.11], chuc: 24, cheo: 14, than: -18, dau: 0 },
    dung3d: (d) => [
      d.thanh([[-0.075, 0.04, 0.045], [-0.05, 0.046, 0.055], [0.17, 0.046, 0.055], [0.195, 0.04, 0.046]], 0.055, 'kemSung', 4),
      d.ong([[0, 0.055, -0.07], [0, 0.055, -0.13]], 0.016, 'thep'), d.thanh([[-0.165, 0.024, 0.066], [-0.13, 0.026, 0.07]], 0.045, 'lamSung', 4),
      d.can([0, 0], [0.02, -0.06], [0.021, 0.026], 'lamSung', -0.02), d.can([0, 0.135], [0.01, -0.065], [0.023, 0.023], 'lamSung', 0),
      d.thanh([[-0.05, 0.03, 0.03], [-0.03, 0.045, 0.045], [0.13, 0.045, 0.045], [0.15, 0.03, 0.03]], 0.148, 'lamSung', 2), d.thanh([[-0.075, 0.018, 0.018], [-0.04, 0.02, 0.02]], 0.148, 'thep', 2),
      ...[-0.005, 0.105].map((z) => d.thanh([[z - 0.013, 0.05, 0.05], [z + 0.013, 0.05, 0.05]], 0.145, 'xamNhat', 2.4)),
      d.thanh([[0.185, 0.046, 0.046], [0.285, 0.085, 0.085]], 0.055, 'kemSung', 2), d.thanh([[0.232, 0.08, 0.08], [0.256, 0.088, 0.088]], 0.055, 'lamSung', 2), d.thanh([[0.28, 0.1, 0.1], [0.31, 0.1, 0.1]], 0.055, 'thep', 2.4),
      d.cau([0.055, 0.055, 0.055], [0, 0.055, 0.38], 'plasma'),
      ...BA_VAU.flatMap(([x, y]) => {
        const o = (r, z) => [x * r, 0.055 + y * r, z];
        return [d.ong([o(0.08, 0.3), o(0.128, 0.36), o(0.128, 0.43), o(0.1, 0.485)], 0.016, 'thepSang'), d.cau([0.03, 0.03, 0.034], o(0.095, 0.5), 'lamSung')];
      }),
    ],
  },
};

const [gioi, em] = [(v, a, b) => Math.min(b, Math.max(a, v)), (v) => v * v * (3 - 2 * v)];
const lech = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)); // góc ngắn nhất từ b tới a
const toi = (cu, moi, buoc) => cu + gioi(lech(moi, cu), -buoc, buoc);

const TOC_XOAY = 720 * RAD; // mỗi giây
const VAN_TOI_DA = 70 * RAD; // thân vặn quá chừng này thì hông theo
const DOI = 0.1; // giây cất, và chừng đó để rút

/** Dựng các món cho một model, ẩn sẵn. Trả { ma: nhóm }. */
export function dungVuKhi(k, m) {
  const { T } = k;
  const xoayZ = (o) => { o.g.rotateX(Math.PI / 2); return o; }; // khối ống dựng dọc trục y, đặt nằm theo nòng
  const d = {
    cau: k.cau, ong: (diem, r, mau) => k.ong(diem.length > 2 ? diem : [diem[0], diem[0].map((v, i) => (v + diem[1][i]) / 2), diem[1]], r, mau),
    // Khối nằm dọc nòng: hang [z, nửa ngang, nửa cao], y là độ cao trục.
    thanh: (hang, y, mau, mu) => xoayZ(k.ongDo({ hang: [...hang].reverse().map(([z, rx, ry]) => [z, 0, rx, -y, ry]), mu, uv: {}, mau, bo: 0.12 })),
    // Tay cầm dựng đứng: ở (x, z), từ cao tới thấp, ngả ra sau nga u.
    can: ([x, z], [tren, duoi], [rx, rz], mau, nga) => k.ongDo({ hang: [[tren, x, rx, z, rz], [duoi, x, rx, z + nga, rz]], mu: 3, uv: {}, mau, bo: 0.3 }),
  };
  const ra = {};
  for (const [ma, v] of Object.entries(VU_KHI)) {
    const g = ra[ma] = k.nhom(m.khop.goc, [0, 0, 0], ma);
    g.scale.setScalar(1 / m.cao);
    g.visible = false;
    k.gan(g, v.dung3d(d), [0, 0, 0], k.chatVe(null));
  }
  m.hongCho ??= ['P', 'T'].map((s) => m.khop[`hong${s}`].position.clone());
  m.sung = ra;
  m.T = T;
  return ra;
}

// Hệ trục từ hướng dọc và trục bản lề.
const he = (T, doc, ban) => {
  const y = doc.clone().normalize();
  const x = ban.clone().addScaledVector(y, -ban.dot(y)).normalize();
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, x.clone().cross(y)));
};

// Đặt một tay sao cho lòng bàn tay tới đúng dich (hệ thân), cùi chỏ hạ về phía cuiCho. muc 0 là giữ dáng cũ.
function datTay(m, s, dich, cuiCho, muc) {
  const { T, khop, long } = m;
  const [vai, khuyu] = [khop[`vai${s}`], khop[`khuyu${s}`]];
  const [u0, f0] = [khuyu.position, long[s]];
  const [a, b] = [u0.length(), f0.length()];
  const v = dich.clone().sub(vai.position);
  const xa = gioi(v.length(), Math.abs(a - b) + 1e-3, (a + b) * 0.999);
  v.normalize();
  const c = cuiCho.clone().addScaledVector(v, -cuiCho.dot(v)).normalize();
  const doc = (a * a + xa * xa - b * b) / (2 * xa);
  const E = v.clone().multiplyScalar(doc).addScaledVector(c, Math.sqrt(Math.max(0, a * a - doc * doc)));
  const F = v.clone().multiplyScalar(xa).sub(E);
  const ban = F.clone().cross(E); // trục bản lề khuỷu
  const X = new T.Vector3(1, 0, 0);
  const q1 = he(T, E, ban).multiply(he(T, u0, X).invert());
  const q2 = he(T, F, ban).multiply(he(T, f0, X).invert());
  vai.quaternion.slerp(q1, muc);
  khuyu.quaternion.slerp(q1.clone().invert().multiply(q2), muc);
}

/** Bộ nhớ dáng cầm của một người: hướng súng, hướng hông, mức giơ súng, nhịp cất và rút. */
export function createCam() {
  let st = null;
  const huongSung = { x: 0, y: 0 };
  return {
    huongSung,
    /** Chỉnh d (dáng đã tính) trước khi datDang. o: { ma, dung, ban, giat, goc: hướng ngắm, trai: tay trái còn rảnh }. Trả d mới. */
    truoc(d, o, dt) {
      st ??= { goc: o.goc, hong: o.goc, yenTu: 0, muc: 0, trai: 1, ma: o.ma, rut: 1 };
      st.goc = toi(st.goc, o.goc, (o.ban ? 4 : 1) * TOC_XOAY * dt);
      if (st.ma !== o.ma) { st.rut = o.ban ? 0 : st.rut - dt / DOI; if (st.rut <= 0) { st.ma = o.ma; st.rut = o.ban ? 1 : 0; } } else st.rut = o.ban ? 1 : Math.min(1, st.rut + dt / DOI);
      st.muc = gioi(st.muc + (o.dung ? dt / (o.ban ? 0.04 : 0.12) : -dt / 0.25), 0, 1);
      st.trai = gioi(st.trai + (o.trai ? dt : -dt) / 0.15, 0, 1);
      const v = VU_KHI[st.ma];
      if (!v) return d;
      const k = em(st.muc);
      const van = (v.nghi.than + (v.dung.than - v.nghi.than) * k) * RAD;
      // Hông đứng yên khi thân vặn trong tầm, quá tầm thì bị kéo theo, yên một lúc thì xoay về.
      const than = st.goc + van;
      const du = lech(than, st.hong);
      if (Math.abs(du) > VAN_TOI_DA) { st.hong = than - Math.sign(du) * VAN_TOI_DA; st.yenTu = 0; } else st.yenTu += dt;
      if (st.yenTu > 0.35) st.hong = toi(st.hong, than, 200 * RAD * dt);
      return { ...d, goc: st.goc, van, dauX: d.dauX * (1 - k), dauY: d.dauY * (1 - k) - van, dauZ: (v.dung.dau * RAD) * k };
    },
    /** Sau datDang: xoay chân về hông, đặt súng, khóa hai tay. Trả nhóm súng đang hiện. */
    sau(m, d, o) {
      const { T, khop } = m;
      const v = VU_KHI[st.ma];
      for (const [ma, g] of Object.entries(m.sung)) g.visible = !!v && ma === st.ma;
      khop.dau.rotation.z = v ? d.dauZ : 0;
      const vanHong = v ? lech(st.hong, st.goc + d.van) : 0;
      const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), vanHong);
      ['P', 'T'].forEach((s, i) => { const h = khop[`hong${s}`]; h.position.copy(m.hongCho[i]).applyQuaternion(q); h.quaternion.premultiply(q); });
      if (!v) return null;
      const g = m.sung[st.ma];
      const k = em(st.muc);
      const cat = 1 - em(gioi(st.rut, 0, 1)); // 1 là đang cất
      const tron = (ten) => v.nghi[ten] + (v.dung[ten] - v.nghi[ten]) * k;
      const cho = v.nghi.cho.map((c, i) => c + (v.dung.cho[i] - c) * k);
      khop.goc.updateMatrixWorld(true);
      const [chuc, cheo] = [tron('chuc') + cat * 40, tron('cheo')];
      g.rotation.set((chuc - 30 * o.giat) * RAD, st.goc + cheo * RAD, 0, 'YXZ');
      const p = khop.goc.worldToLocal(khop.nga.localToWorld(new T.Vector3(cho[0], cho[1] - 0.5 - cat * 0.08, cho[2])));
      g.position.copy(p).add(new T.Vector3(0, 0, -o.giat / m.cao).applyQuaternion(g.quaternion));
      g.updateMatrixWorld(true);
      // Tay ngắn (Niamh) với không tới tay cầm trước thì ép súng sát người thêm cho vừa, khuỷu vẫn còn gập.
      if (st.trai > 0) {
        const vai = khop.goc.worldToLocal(khop.vaiT.getWorldPosition(new T.Vector3()));
        const xa = khop.goc.worldToLocal(g.localToWorld(new T.Vector3(...v.truoc))).sub(vai);
        const du = xa.length() - 0.93 * (khop.khuyuT.position.length() + m.long.T.length());
        if (du > 0) { g.position.addScaledVector(xa.normalize(), -du * em(st.trai)); g.updateMatrixWorld(true); }
      }
      const nam = (diem) => khop.than.worldToLocal(g.localToWorld(new T.Vector3(...diem)));
      datTay(m, 'P', nam([0, -0.012, 0]), new T.Vector3(-0.75, -1, -0.35), 1);
      datTay(m, 'T', nam(v.truoc), new T.Vector3(0.45, -1, 0.1), em(st.trai));
      khop.goc.updateMatrixWorld(true);
      return g;
    },
    get muc() { return st?.muc ?? 0; },
    get ma() { return st?.ma ?? null; },
  };
}
