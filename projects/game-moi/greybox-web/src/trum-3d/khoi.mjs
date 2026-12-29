// Khối thô Scrapmaw pha 1 (GD-163), theo số đo của Art ở art/C/33-scrapmaw-3d/so-do-pha-1.json. Đơn vị u, gốc là chân trụ lõi, trục Z ngược với game.
// Khối đứng yên gộp thành một lưới, ống mềm (cổ, xúc tu) tính lại đỉnh mỗi lần đổi dáng.

const MAU = {
  da: '#7A6885', // vật cảnh
  loi: '#C77B7F', // vật cảnh
  hong: '#7D4750', // vật cảnh
  hongSau: '#4E2632', // vật cảnh
  rang: '#EADCC0', // vật cảnh
  vo: '#AA927A', // vật cảnh
  kim: '#5C5560', // vật cảnh
  ho: '#F0A92E', // vật cảnh
  ong: '#8A7A6C', // vật cảnh
  dom: '#8E3440', // vật cảnh
  giac: '#BED7F5', // vật cảnh
};
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const RAD = Math.PI / 180;

// Số đo, u. goc: độ theo mặt phẳng game (0 là +x, 90 là +z).
export const SO = {
  tru: { r: 0.72, cao: 2.45, deR: 0.98, deCao: 0.46 },
  vong: { R: 1.41, r: 0.58, cao: 0.66 }, // vòng quấn dưới, khép kín để đế cổ trượt được đủ 360 độ
  // Cuộn trên và cổ: [về phía đang nhìn, cao, sang phải của hướng nhìn từ trước mặt, bán kính]
  co: [[1.16, 0.7, 0.82, 0.56], [1.38, 0.82, -0.2, 0.6], [0.96, 1.21, -1.07, 0.66], [0.01, 1.72, -1.53, 0.69], [-1.25, 2.28, -1.18, 0.7], [-1.37, 2.64, -0.26, 0.64], [-1, 2.86, 0.11, 0.62], [-0.24, 3.02, 0.16, 0.74]],
  dau: { r: 0.86, dai: 1.02, truoc: 0.72, cao: 3.2, ngua: 0.22 }, // tâm miệng, và ngửa lên bao nhiêu radian
  xucTu: { goc: 1.45, cao: 0.8, r0: 0.46, r1: 0.24, vong: 0.28 }, // vong: chỗ giữa võng xuống bấy nhiêu
  tam: { canh: 0.95, day: 0.1 }, // nửa cạnh, nửa dày của tấm neo
  cang: [135, 205, 315], // ba càng nằm giữa các xúc tu
};

const theoHuong = (goc) => { const [c, s] = [Math.cos(goc), Math.sin(goc)]; return ([t, cao, n, r]) => [t * c - n * s, cao, t * s + n * c, r]; };
/** Đường giữa của cuộn trên và cổ khi đầu nhìn về goc: cả đoạn trượt quanh trụ theo đầu nên cổ không bao giờ xoắn. [x, cao, z, bán kính] */
export const duongCo = (goc) => SO.co.map(theoHuong(goc));

/** Đường giữa của một xúc tu, từ trong thân ra tấm neo n { x, z, h } tính từ trụ. Võng nhiều nhất ở giữa. */
export function duongXucTu(n, so = 6) {
  const { goc, cao, r0, r1, vong } = SO.xucTu;
  const xa = Math.hypot(n.x, n.z);
  const [ux, uz] = [n.x / xa, n.z / xa];
  return Array.from({ length: so + 1 }, (_, i) => {
    const t = i / so;
    const d = goc + (xa - goc) * t;
    return [ux * d, cao + (n.h - cao) * t - vong * 4 * t * (1 - t), uz * d, r0 + (r1 - r0) * t];
  });
}

export function taoKhoi(T, k) {
  const chat = k.chatVe(null); // mọi đỉnh tô màu trơn, có hoa văn của Art thì thay ở đây
  const V = (x, y, z) => new T.Vector3(x, y, -z); // từ hệ game

  const thuocTinh = (g, mau) => { // các ô mà shader của nhân vật đòi. mau: tên màu, hoặc hàm theo số thứ tự đỉnh
    const n = g.attributes.position.count;
    const c = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) c.set([...rgb(MAU[typeof mau === 'function' ? mau(i) : mau]), 1], i * 4);
    g.setAttribute('mau', new T.BufferAttribute(c, 4));
    g.setAttribute('huong', g.attributes.normal); // thiếu thì shader chia cho 0, ra trắng
    return g;
  };
  const luoi = (cha, ds, net = true) => { // gộp thành một lưới, kèm vỏ lật mặt trong làm nét viền. Món nhỏ thì khỏi viền
    const [p, n, m, ix] = [[], [], [], []];
    for (const g of ds) {
      const dau = p.length / 3;
      p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); m.push(...g.attributes.mau.array);
      for (let i = 0; i < g.index.count; i++) ix.push(g.index.getX(i) + dau);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
    g.setAttribute('mau', new T.Float32BufferAttribute(m, 4));
    g.setAttribute('huong', g.attributes.normal);
    g.setIndex(ix);
    return haiLop(cha, g, net);
  };
  const haiLop = (cha, g, net = true) => { for (const c of net ? [chat, k.vien] : [chat]) { const m = new T.Mesh(g, c); m.frustumCulled = false; cha.add(m); } return g; };

  // Ống qua các điểm [x, cao, z, bán kính] trong hệ game. dat() tính lại tại chỗ.
  const ong = (diem, doc, vong, mau) => {
    const g = new T.BufferGeometry();
    const dem = (doc + 1) * vong;
    const [P, N] = [new Float32Array(dem * 3), new Float32Array(dem * 3)];
    g.setAttribute('position', new T.BufferAttribute(P, 3));
    g.setAttribute('normal', new T.BufferAttribute(N, 3));
    const ix = [];
    for (let i = 0; i < doc; i++) for (let j = 0; j < vong; j++) {
      const [a, b] = [i * vong + j, i * vong + ((j + 1) % vong)];
      ix.push(a, b, a + vong, b, b + vong, a + vong);
    }
    g.setIndex(ix);
    const [tt, u, v, truc] = [new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3()];
    const dat = (ds) => {
      const c = new T.CatmullRomCurve3(ds.map((d) => V(d[0], d[1], d[2])), false, 'centripetal');
      for (let i = 0; i <= doc; i++) {
        const t = i / doc;
        const tam = c.getPoint(t);
        c.getTangent(t, tt);
        if (!i) u.set(0, 1, 0);
        u.addScaledVector(tt, -u.dot(tt)).normalize(); // khung trượt theo ống, không xoắn
        v.crossVectors(tt, u);
        const q = t * (ds.length - 1);
        const o = Math.min(ds.length - 2, Math.floor(q));
        const r = ds[o][3] + (ds[o + 1][3] - ds[o][3]) * (q - o);
        for (let j = 0; j < vong; j++) {
          const a = (j / vong) * Math.PI * 2;
          truc.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a));
          const s = (i * vong + j) * 3;
          N.set([truc.x, truc.y, truc.z], s);
          P.set([tam.x + truc.x * r, tam.y + truc.y * r, tam.z + truc.z * r], s);
        }
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
    };
    dat(diem);
    return Object.assign(thuocTinh(g, mau), { dat });
  };
  // Hộp bo tròn, pháp tuyến liền nên vỏ viền không hở ở góc. mu lớn thì vuông.
  const hop = ([rx, ry, rz], mau, mu = 6) => {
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
    return thuocTinh(g, mau);
  };
  const cau = (r, mau) => thuocTinh(new T.SphereGeometry(r, 5, 3), mau);
  // Răng, móng: nón cong về phía +y của nó. dai theo +z.
  const nanh = (r, dai, cong, mau) => {
    const g = new T.ConeGeometry(r, dai, 5, cong > 0.2 ? 5 : 2).translate(0, dai / 2, 0).rotateX(Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + cong * (p.getZ(i) / dai) ** 2);
    g.computeVertexNormals();
    return thuocTinh(g, mau);
  };

  const goc = new T.Group();
  const dau = new T.Group(); // miệng ở +z của nhóm
  goc.add(dau);

  // Vòng quấn dưới, đứng yên: xúc tu và càng mọc từ đây.
  const { R, r, cao } = SO.vong;
  const vongDuoi = new T.TorusGeometry(R, r, 10, 30).rotateX(Math.PI / 2).translate(0, cao, 0);
  const manh = [thuocTinh(vongDuoi, 'da')];
  const nho = [];
  const datO = (g, d, xa, h, lat = 0) => g.rotateX(lat).rotateY(d * RAD + Math.PI / 2).translate(Math.cos(d * RAD) * xa, h, -Math.sin(d * RAD) * xa); // +z của mảnh quay ra ngoài
  for (const d of [22, 68, 112, 158, 182, 228, 248, 292, 338]) nho.push(datO(hop([0.13, 0.13, 0.05], 'dom', 2.2), d, R + r * 0.86, cao + r * 0.5, -0.5));
  for (const d of [235, 55]) manh.push(datO(hop([0.62, 0.36, 0.09], 'vo', 5), d, R + r * 0.8, cao + r * 0.62, -0.72)); // vỏ vá
  for (const d of SO.cang) {
    const o = (them, xa, h, day) => [Math.cos((d + them) * RAD) * xa, h, Math.sin((d + them) * RAD) * xa, day];
    manh.push(ong([o(0, 1.6, 0.55, 0.3), o(8, 2.05, 0.74, 0.27), o(22, 2.32, 0.6, 0.24), o(36, 2.36, 0.4, 0.22)], 8, 7, 'da'));
    const [a, b] = [o(36, 2.36, 0.4), o(43, 2.34, 0.32)].map((q) => V(q[0], q[1], q[2]));
    const huong = new T.Matrix4().lookAt(b, a, new T.Vector3(-b.x, -1.2, -b.z)); // +z của mảnh chỉ từ cổ tay ra móng, cong vào thân và xuống sàn
    manh.push(hop([0.27, 0.27, 0.14], 'vo', 3).applyMatrix4(huong).translate(b.x, b.y, b.z), nanh(0.21, 0.95, 0.42, 'rang').applyMatrix4(huong).translate(b.x, b.y, b.z));
  }
  luoi(goc, manh);
  luoi(goc, nho, false);

  // Đầu: mặt tròn xoay từ gáy ra môi rồi lõm vào họng.
  const [Rd, daiD] = [SO.dau.r + 0.02, SO.dau.dai];
  const mat = [[0.02, -0.78, 'da'], [0.58, -0.58, 'da'], [0.81, -0.2, 'da'], [0.83, 0.2, 'da'], [0.84, 0.6, 'da'], [Rd - 0.02, daiD - 0.12, 'da'], [Rd, daiD - 0.1, 'loi'], [Rd + 0.05, daiD + 0.04, 'loi'], [Rd - 0.03, daiD + 0.17, 'loi'], [Rd - 0.18, daiD + 0.18, 'loi'], [Rd - 0.27, daiD + 0.08, 'loi'], [Rd - 0.28, daiD + 0.06, 'hong'], [0.5, daiD - 0.3, 'hong'], [0.36, daiD - 0.42, 'hong'], [0.35, daiD - 0.43, 'hongSau'], [0.02, daiD - 0.6, 'hongSau']];
  const doc = 20;
  const voDau = new T.LatheGeometry(mat.map(([x, y]) => new T.Vector2(x, y)), doc).rotateX(Math.PI / 2);
  const manhDau = [thuocTinh(voDau, (i) => mat[i % mat.length][2])];
  const vanh = (so, ban, sau, rong, dai, lech) => Array.from({ length: so }, (_, i) => { // răng mọc từ vành, chụm vào giữa miệng
    const a = ((i + lech) / so) * Math.PI * 2;
    return nanh(rong, dai, 0.16 * dai, 'rang').rotateX(Math.PI / 2 - 0.5).translate(0, ban, sau).rotateZ(a);
  });
  luoi(dau, [...manhDau,
    hop([0.62, 0.09, 0.46], 'vo', 5).rotateX(0.16).rotateZ(0.42).translate(-0.36, 0.76, 0.3), // vỏ vá trên gáy
    hop([0.34, 0.08, 0.34], 'vo', 5).rotateX(0.1).rotateZ(-0.62).translate(0.54, 0.6, 0.25),
    hop([0.27, 0.17, 0.2], 'kim', 6).translate(0.08, 0.95, 0.3), // hộp máy
    hop([0.05, 0.13, 0.13], 'dom', 2.2).translate(0.83, 0.02, 0.4), hop([0.05, 0.13, 0.13], 'dom', 2.2).translate(-0.83, 0.02, 0.4)]);
  const ongDan = new T.Group(); // hai ống dẫn từ hộp máy ra sau gáy
  luoi(ongDan, [[[0.0, 0.96, -0.2], [-0.3, 1.16, -0.12], [-0.7, 0.96, 0.02], [-0.95, 0.5, 0.05], [-0.8, 0.1, -0.1]], [[0.2, 0.96, -0.2], [0.5, 1.04, -0.1], [0.74, 0.72, 0.02], [0.66, 0.36, 0.12]]].map((ds) => ong(ds.map((q) => [...q, 0.06]), 12, 5, 'ong')));
  dau.add(ongDan);
  const rang = [vanh(12, Rd - 0.16, daiD + 0.1, 0.115, 0.44, 0.5), vanh(9, 0.5, daiD - 0.22, 0.07, 0.26, 0)].map((ds, i) => { const g = new T.Group(); luoi(g, ds, !i); dau.add(g); return g; }); // hai vành riêng để co bóp

  const co = ong(duongCo(0), 24, 12, 'da');
  haiLop(goc, co);

  // Xúc tu và tấm neo của từng neo. Tranh neo 2D vẽ dính cả khúc xúc tu nên tấm neo cũng dựng khối.
  const neo = [];
  const themNeo = (n) => {
    const nhom = new T.Group();
    goc.add(nhom);
    const o = ong(duongXucTu(n), 18, 9, 'da');
    haiLop(nhom, o);
    const { canh, day } = SO.tam;
    const xa = Math.hypot(n.x, n.z);
    const d = Math.atan2(n.z, n.x) / RAD + 180; // mặt tấm quay về trụ
    const tam = (g, ra = 0) => datO(g, d, 0, 0).translate((n.x / xa) * (xa - ra), n.h, -(n.z / xa) * (xa - ra));
    const giac = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return tam(hop([0.11, 0.11, 0.05], 'giac', 2.2).translate(Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0), 0.17); });
    const dinh = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => tam(cau(0.08, 'kim').translate(a * canh * 0.78, b * canh * 0.78, 0), 0.1));
    luoi(nhom, [tam(hop([canh, canh, day], 'vo', 9)), tam(hop([0.6, 0.6, 0.07], 'loi', 5), 0.12)]);
    luoi(nhom, [...giac, ...dinh], false);
    neo.push({ id: n.id, nhom, ong: o });
  };

  // Trụ lõi: tranh CORE_phong cao 4,2 u, chọc qua đầu con vật, nên pha 1 dựng khối theo số đo của Art.
  const { tru } = SO;
  const mep = [[tru.deR, 0, 'kim'], [tru.deR, tru.deCao, 'kim'], [tru.r, tru.deCao + 0.02, 'kim'], ...[0.62, 1.24, 1.86].flatMap((y) => [[tru.r, y - 0.05, 'ho'], [tru.r + 0.04, y - 0.04, 'kim'], [tru.r + 0.04, y + 0.05, 'kim'], [tru.r, y + 0.06, 'ho']]).slice(1), [tru.r, tru.cao - 0.14, 'ho'], [tru.r + 0.06, tru.cao - 0.13, 'kim'], [tru.r + 0.06, tru.cao, 'kim'], [0.02, tru.cao, 'kim']];
  luoi(goc, [thuocTinh(new T.LatheGeometry(mep.map(([x, y]) => new T.Vector2(x, y)), 16), (i) => mep[i % mep.length][2])]);
  const sau = new T.MeshBasicMaterial({ colorWrite: false }); // chỉ ghi chiều sâu, cho tấm chắn ở scrapmaw.mjs

  return {
    goc, neo, rang, sau,
    /** huong: đầu nhìn về đâu, radian trong hệ game. ngua: ngửa lên, radian. */
    datDau(huong, ngua = SO.dau.ngua) {
      co.dat(duongCo(huong));
      const { truoc, cao: h, dai } = SO.dau;
      const [x, y, z] = theoHuong(huong)([truoc - dai * Math.cos(ngua), h - dai * Math.sin(ngua), 0, 0]);
      dau.position.copy(V(x, y, z));
      dau.rotation.set(-ngua, huong + Math.PI / 2, 0, 'YXZ');
    },
    datNeo(ds) {
      for (const n of ds) {
        if (!neo.some((o) => o.id === n.id)) themNeo(n);
        neo.find((o) => o.id === n.id).nhom.visible = !n.broken;
      }
    },
    tamGiac() { let n = 0; goc.traverseVisible((m) => { if (m.isMesh) n += m.geometry.index.count / 3; }); return n; },
  };
}
