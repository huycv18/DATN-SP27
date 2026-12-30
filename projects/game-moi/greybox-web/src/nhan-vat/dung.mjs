// Ráp Việt, Niamh, Jonas và Mei từ số đo và nét vẽ của Art (so-do.mjs, anh/nhan-vat/), thêm mũ kính, khăn vai, ống thở, quai.
import DO from './so-do.mjs';

// cao: u, chiều cao đo trên màn lúc đứng thẳng (ho-so-nhan-vat.md, ti-le-do-vat.md). bu: camera chúc 45 độ làm người ngắn đi,
// Việt còn 0,905 và Niamh 0,684, nên dựng model cao hơn bấy nhiêu.
export const NGUOI = { viet: { cao: 1, bu: 1 / 0.905 }, niamh: { cao: 0.94, bu: 0.8 / 0.684 }, jonas: { cao: 0.94, bu: 1.04 }, mei: { cao: 0.82, bu: 1.09 } }; // Jonas và Mei: jonas-mei.md của Art
// NPC trên trạm (GD-182): chỉ có đồ trạm, không nằm trong bốn người chơi.
export const NPC_3D = { ingrid: { cao: 0.95, bu: 1.1 }, linh: { cao: 1.05, bu: 1.22 } }; // bu: đo trên màn cạnh Việt ra đúng cao
export const coModelCua = (id) => (NGUOI[id] ?? NPC_3D[id]).cao * (NGUOI[id] ?? NPC_3D[id]).bu;
export const HINH = (id, bo) => (id in NPC_3D ? `${id}-3d` : `${id}-${bo}`); // ingrid-tram.webp, linh-tram.webp là hình 2D

// Món dựng riêng cho đồ ngoài không gian. Điểm ghi bằng px của tranh xoay mới (chinh/gen/): [x góc trước, y, x góc nghiêng].
// goc: trục người ở góc trước, đỉnh đầu, trục người ở góc nghiêng, chiều cao, đúng bằng KHUNG trong tools/nhan-vat-3d/so_do.py.
// Ống, quai ghi bên phải nhân vật, bên trái lấy đối xứng.
const RIENG = {
  ingrid: { goc: [332, 182, 1092, 556] }, // NPC, không có món dựng riêng (GD-182)
  linh: { goc: [425, 172, 1176, 647] },
  viet: {
    mauDay: 'navy', nhan: 'cam', long: 'longMu', goc: [223, 56, 1075, 766], tam: [223, 300, 1100],
    khan: { co: [0.064, 0.066, 0.848, 0.018], vai: [0.118, 0.832], mui: [0.166, 0.731], gay: [-0.09, 0.783] },
    ongTho: { mau: 'ongKem', r: 8.5, gan: 15, diem: [[204, 298, 1196], [188, 302, 1193], [173, 293, 1185], [165, 276, 1176], [163, 254, 1171], [165, 232, 1166], [170, 212, 1156], [174, 194, 1140]] },
    quai: { mau: 'navy', rong: 13, day: 6, tam: [180, 255, 1082], diem: [[152, 196, 1040], [151, 184, 1082], [150, 196, 1130], [149, 225, 1156], [149, 262, 1160], [149, 300, 1142], [150, 326, 1105]] },
    dayTui: { mau: 'navy', rong: 17, day: 6, diem: [[209, 396, 1159], [192, 412, 1158], [172, 434, 1148]] },
    can: { r: 4.5, diem: [[269, 122, 993], [269, 140, 993], [269, 168, 993]] },
    den: { tam: [153, 188, 990], r: 22, vanh: 'cam' },
    xach: { r: 3.5, diem: [[155, 174, 979], [155, 162, 981], [155, 159, 990], [155, 162, 999], [155, 174, 1001]] },
    san: { tam: [223, 156, 1090], co: [41, 2, 46] },
    bui: [[223, 112, 1057], [15, 15, 11], 'tocViet'],
  },
  niamh: {
    mauDay: 'thanChi', nhan: 'hong', long: 'longMuTim', goc: [186, 65, 930, 912], tam: [186, 280, 936],
    ongTho: { mau: 'ongXam', r: 7, gan: 13, diem: [[177, 297, 990], [174, 312, 990], [163, 323, 985], [149, 326, 976], [138, 317, 966], [132, 301, 958], [131, 284, 952]] },
    quai: { mau: 'thanChi', rong: 15, day: 6, tam: [165, 262, 930], diem: [[143, 212, 893], [144, 199, 908], [144, 196, 930], [141, 206, 953], [137, 226, 969], [131, 252, 968], [128, 276, 958], [127, 300, 938], [130, 320, 914], [140, 328, 896], [150, 326, 880]] },
    dayTui: { mau: 'thanChi', rong: 16, day: 6, diem: [[172, 384, 989], [155, 410, 993], [132, 440, 987]] },
    can: { r: 4.2, diem: [[241, 142, 840], [241, 170, 840], [241, 206, 840]] },
    den: { tam: [122, 235, 856], r: 19, vanh: 'xamNhat' },
    san: { tam: [184, 183, 932], co: [24, 2, 27] },
    canDay: { r: 6, diem: [[241, 186, 840], [241, 210, 840], [241, 236, 840]] },
    bui: [[160, 150, 921], [13, 14, 13], 'bui'],
    ngua: 18, // độ, ngửa đầu trong mũ để tóc mái không che mặt ở góc camera game
  },
  jonas: { // hai bình, dây chéo và nút bấm nằm sẵn trong nét vẽ
    mauDay: 'navyJonas', nhan: 'xamTim', long: 'longMuJonas', goc: [392.5, 201, 1195, 537], tam: [392.5, 400, 1196],
    den: { tam: [252, 305, 1137], r: 24, vanh: 'lamJonas' },
    xach: { r: 5, diem: [[253, 280, 1137], [253, 262, 1135], [258, 255, 1131], [270, 254, 1123], [280, 258, 1115], [283, 270, 1112], [284, 288, 1112]] },
    san: { tam: [393, 280, 1210], co: [44, 5, 46] },
    ngua: 14,
    quaiTram: { goc: [392, 182, 1185, 556], mau: 'kemJonas', rong: 21, day: 6, tam: [392, 330, 1180], diem: [[343, 326, 1246], [338, 305, 1236], [335, 284, 1218], [333, 267, 1190], [334, 263, 1165], [336, 270, 1135], [346, 292, 1108], [364, 322, 1090], [392, 362, 1080], [424, 403, 1085], [450, 434, 1093]] },
  },
  mei: { // hai bình, tai gấu và váy nằm trong số đo
    mauDay: 'navyMei', nhan: 'limeMei', long: 'longMuMei', goc: [390, 182, 1218, 556], tam: [390, 320, 1228],
    ongTho: { mau: 'kemMei', r: 5, gan: 10, diem: [[381, 334, 1262], [379, 346, 1262], [372, 357, 1256], [364, 360, 1249], [357, 355, 1240], [354, 344, 1232]] },
    den: { tam: [284, 338, 1186], r: 29, vanh: 'limeMei' },
    xach: { r: 3.2, diem: [[276, 312, 1180], [276, 292, 1180], [280, 286, 1183], [292, 286, 1194], [296, 292, 1197], [296, 312, 1197]] },
    san: { tam: [390.5, 254, 1223], co: [34, 4, 36] },
    ngua: 16, nguaTram: 14,
  },
};

// Cây khớp: xoay (hướng mặt) > nga (nghiêng theo đường bay, trục ở giữa người) > thân, đầu, tay, chân, lưng.
function khungKhop(k, so) {
  const goc = k.nhom(null, [0, 0, 0], 'goc');
  const xoay = k.nhom(goc, [0, 0, 0], 'xoay');
  const nga = k.nhom(xoay, [0, 0.5, 0], 'nga');
  const than = k.nhom(nga, [0, -0.5, 0], 'than');
  const cho = { than: [0, 0, 0], dau: so.dau, lung: CHO_LUNG };
  const khop = { goc, xoay, nga, than, dau: k.nhom(than, cho.dau, 'dau'), lung: k.nhom(than, cho.lung, 'lung') };
  for (const [ten, s] of [['P', 1], ['T', -1]]) {
    for (const [con, cha] of [['vai', null], ['khuyu', 'vai'], ['hong', null], ['goi', 'hong']]) {
      const c = [so[con][0] * s, so[con][1], so[con][2]];
      const g = cha ? cho[cha + ten] : [0, 0, 0];
      cho[con + ten] = c;
      khop[con + ten] = k.nhom(cha ? khop[cha + ten] : than, c.map((v, i) => v - g[i]), con + ten);
    }
  }
  return { khop, cho };
}

// Tóc thả của Niamh lúc ở trong trạm (chinh/turnaround-niamh-v2.png). Rộng bằng đầu thêm khoảng 20%, ôm lưng, vuốt nhọn từ hông xuống ba lọn.
// Đốt đầu dính sau đầu, chừa trán và mặt. Bốn đốt sau có khớp để trễ theo người.
// Hàng: [cao, giữa ngang, nửa ngang, giữa dày, nửa dày], đơn vị là chiều cao cả người. Mặt trước của tóc đi sát sau lưng và hông.
export const TOC = [
  [[[0.998, 0, 0.028, -0.018, 0.022], [0.975, 0, 0.046, -0.028, 0.03], [0.93, 0, 0.052, -0.036, 0.028], [0.885, 0, 0.054, -0.042, 0.024], [0.845, 0, 0.055, -0.052, 0.022], [0.81, 0, 0.055, -0.062, 0.02]]],
  [[[0.84, 0, 0.054, -0.052, 0.022], [0.78, 0, 0.056, -0.068, 0.02], [0.73, 0, 0.056, -0.07, 0.02], [0.695, 0, 0.056, -0.071, 0.02]]],
  [[[0.715, 0, 0.056, -0.07, 0.02], [0.67, 0, 0.056, -0.074, 0.02], [0.61, 0, 0.056, -0.084, 0.02], [0.565, 0, 0.056, -0.1, 0.019]]],
  [[[0.585, 0, 0.056, -0.094, 0.019], [0.54, 0, 0.054, -0.105, 0.018], [0.49, 0, 0.051, -0.107, 0.018], [0.45, 0, 0.046, -0.106, 0.017]]],
  [[[0.47, 0, 0.049, -0.106, 0.017], [0.44, 0, 0.044, -0.106, 0.016], [0.41, 0, 0.034, -0.104, 0.013], [0.385, 0, 0.016, -0.102, 0.008]],
    [[0.47, -0.028, 0.02, -0.106, 0.013], [0.4, -0.032, 0.017, -0.104, 0.012], [0.34, -0.03, 0.011, -0.1, 0.009], [0.29, -0.026, 0.002, -0.098, 0.003]],
    [[0.45, 0.002, 0.02, -0.11, 0.012], [0.36, 0, 0.016, -0.108, 0.011], [0.29, -0.002, 0.01, -0.104, 0.008], [0.235, 0.002, 0.002, -0.1, 0.003]],
    [[0.47, 0.028, 0.02, -0.104, 0.013], [0.4, 0.033, 0.016, -0.102, 0.011], [0.35, 0.032, 0.009, -0.1, 0.008], [0.31, 0.028, 0.002, -0.098, 0.003]]],
];
// Mảng sáng tối chạy dọc lọn, theo vòng 28 đỉnh, rộng hẹp khác nhau.
const MANG_TOC = [1, 1, 1.05, 1.12, 1.12, 1.05, 0.95, 0.8, 0.78, 0.9, 1.04, 1.12, 1.14, 1.12, 1.02, 0.8, 0.76, 0.78, 0.92, 1.06, 1.1, 1, 0.84, 0.8, 0.88, 1, 1.05, 1];

function tocDai(k, khop, cho, them) {
  let [cha, goc] = [khop.dau, cho.dau];
  TOC.forEach((lon, i) => {
    const ten = i ? `toc${i}` : 'dau';
    if (i) {
      cho[ten] = [0, lon[0][0][0] - 0.015, lon[0][0][3]];
      khop[ten] ??= k.nhom(cha, cho[ten].map((v, j) => v - goc[j]), ten); // bản có xương đã dựng sẵn đốt tóc
      [cha, goc] = [khop[ten], cho[ten]];
    }
    lon.forEach((hang, n) => {
      const m = k.ongDo({ hang, mu: 2.1, uv: {}, mau: 'toc', bo: 0.5 });
      m.toi = (q) => MANG_TOC[(q + n * 5) % MANG_TOC.length];
      them(ten, m);
    });
  });
}

// Bàn tay nắm hờ: rút ngắn từ cổ tay xuống và dày lên, thay cho bàn tay xòe trong tranh (GD-124, Việt đồ trạm).
const namTay = (b) => {
  const [co, giua] = [b.hang[0][0], b.hang[0]];
  return { ...b, mu: 2.8, hang: b.hang.map(([y, x, rx, z, rz], i, ds) => { const day = Math.sin((Math.PI * (i + 1.5)) / (ds.length + 1.5)); return [co + (y - co) * 0.62, giua[1] + (x - giua[1]) * 0.5, Math.max(rx, giua[2]) * (0.95 + 0.3 * day), giua[3] + (z - giua[3]) * 0.4, Math.max(rz, giua[4]) * (0.95 + 0.45 * day)]; }) };
};

// Đường lưng của Việt nhìn ngang (GD-124): từ bả vai xuống hông đi thẳng, không võng ở eo, không phồng ở mông. [cao, z của lưng], giữ nguyên mặt trước.
const LUNG = {
  tram: [[0.72, -0.114], [0.57, -0.088], [0.46, -0.074], [0.38, -0.067], [0.27, -0.052]],
  ngoai: [[0.73, -0.081], [0.57, -0.058], [0.45, -0.052], [0.4, -0.053]],
};
const lungThang = (b, moc) => ({ ...b, hang: b.hang.map((h) => {
  const [y, x, rx, z, rz] = h;
  const i = moc.findIndex(([cao], j) => j && y <= moc[j - 1][0] && y >= cao);
  if (i < 0) return h;
  const [[y0, z0], [y1, z1]] = [moc[i - 1], moc[i]];
  const [sau, truoc] = [z0 + ((z1 - z0) * (y - y0)) / (y1 - y0), z + rz];
  return [y, x, rx, (truoc + sau) / 2, (truoc - sau) / 2];
}) });

/** Số đo của một người trong một bộ đồ, sau khi nắn (Việt: đường lưng, bàn tay nắm hờ). */
export function soCua(id, bo) {
  const goc = DO[`${id}-${bo}`];
  const nan = (b) => (bo === 'tram' && /^ban-tay/.test(b.ten) ? namTay(b) : /^(than|hong|dui-?[PT])$/.test(b.ten) ? lungThang(b, LUNG[bo]) : b);
  return id === 'viet' ? { ...goc, boPhan: goc.boPhan.map(nan) } : goc;
}

/** Lòng bàn tay tính từ khớp khuỷu, chỗ khóa vào tay cầm của vũ khí. */
export const longCua = (T, so, khuyu) => Object.fromEntries(['P', 'T'].map((s) => { const { hang } = so.boPhan.find((b) => b.ten === `ban-tay${s}` || b.ten === `ban-tay-${s}`); const h = hang[hang.length >> 1]; return [s, new T.Vector3(h[1], h[0], h[3]).sub(new T.Vector3(...khuyu(s)))]; }));
/** Đáy các vòi xả trong khớp lưng: hàng cuối của khối là chỗ khí đẩy ra. Jonas và Mei có hai vòi. */
export const voiCua = (so, lung) => so.boPhan.filter((b) => /^voi[PT]?$/.test(b.ten)).map((b) => b.hang.at(-1)).map((h) => [h[1] - lung[0], h[0] - lung[1], h[3] - lung[2]]);
export const CHO_LUNG = [0, 0.7, -0.15];

/** Mọi mảnh của một người trong một bộ đồ: khối đo từ tranh và món dựng riêng. nhan(khớp, mảnh, tên bộ phận). khop: chỗ gắn kính mũ và đèn, cho: chỗ các khớp lúc đứng thẳng. */
export function gomManh(k, id, bo, so, khop, cho, nhan) {
  const r = RIENG[id];
  const them = (ten, ...m) => m.forEach((x) => nhan(ten, x));
  const doNgua = bo === 'ngoai' ? r.ngua : r.nguaTram;
  const tamDau = doNgua && (bo === 'ngoai' ? so.boPhan.find((b) => b.cau).cau : cho.dau);
  const ngua = (m) => { // nét vẽ đã gắn theo tư thế thẳng nên xoay sau không lem
    if (tamDau) m.g.translate(0, -tamDau[1], -tamDau[2]).rotateX(-doNgua * Math.PI / 180).translate(0, tamDau[1], tamDau[2]);
    return m;
  };
  for (const b of so.boPhan) { const m = b.cau ? k.voCau(b) : b.dia ? k.diaGoi(b) : k.ongDo(b); nhan(b.khop, /^(dau|chom-toc|ngon-toc|duoi-toc)/.test(b.ten) ? ngua(m) : m, b.ten); }

  const [gx, gy, gz, cao] = (bo === 'tram' && r.quaiTram?.goc) || r.goc;
  const diem = ([x, y, z]) => [(x - gx) / cao, 1 - (y - gy) / cao, (z - gz) / cao];
  const quai = (q, s = 1) => k.quai(q.diem.map(diem).map(([x, y, z]) => [x * s, y, z]), q.rong / cao, q.day / cao, diem(q.tam ?? r.tam).map((v, i) => (i ? v : v * s)), q.mau);
  if (bo === 'tram' && r.quaiTram) them('than', quai(r.quaiTram), quai(r.quaiTram, -1));
  if (bo === 'ngoai') {
    const mu = so.boPhan.find((b) => b.cau);
    const [x, y, z, R] = mu.cau;
    them('dau', k.vanhMu(R * 0.985, mu.ho, R * 0.06, [x, y, z], r.nhan, mu.sau), k.longMu(R * 0.95, mu.ho, [x, y, z], r.long, mu.sau));
    k.kinhMu(khop.dau, R * 0.985, mu.ho, [x - cho.dau[0], y - cho.dau[1], z - cho.dau[2]], mu.sau, r.long);
    them('dau', k.cau(r.san.co.map((v) => v / cao), diem(r.san.tam), r.long)); // đáy lòng mũ, che miệng vòng cổ
    k.den(khop.lung, r.den.r / cao, diem(r.den.tam).map((v, i) => v - cho.lung[i]), r.den.vanh);
    if (r.bui) { const [buiTam, buiCo, buiMau] = r.bui; them('dau', ngua(k.cau(buiCo.map((v) => v / cao), diem(buiTam), buiMau))); } // búi tóc sau gáy, nằm trọn trong mũ
    for (const s of [1, -1]) {
      if (r.ongTho) them('than', k.ong(r.ongTho.diem.map(diem).map((d) => [d[0] * s, d[1], d[2]]), r.ongTho.r / cao, r.ongTho.mau, r.ongTho.gan));
      if (r.quai) them('than', quai(r.quai, s));
    }
    if (so.khan) them('than', k.khanVai(so.khan, r.khan));
    if (r.dayTui) them('than', quai(r.dayTui));
    for (const o of [r.can, r.canDay, r.xach]) if (o) them('lung', k.ong(o.diem.map(diem), o.r / cao, r.mauDay));
  }
  if (id === 'niamh' && bo === 'tram') tocDai(k, khop, cho, them);
}

export function dungModel(k, id, bo, chat = () => k.chatVe(null)) {
  const so = soCua(id, bo);
  const { khop, cho } = khungKhop(k, so.khop);
  const theoKhop = {};
  gomManh(k, id, bo, so, khop, cho, (ten, m) => (theoKhop[ten] ??= []).push(m));
  for (const [ten, manh] of Object.entries(theoKhop)) k.gan(khop[ten], manh, cho[ten], chat(HINH(id, bo)));
  khop.goc.scale.setScalar(coModelCua(id));
  return { khop, long: longCua(k.T, so, (s) => cho[`khuyu${s}`]), chan: { hong: so.khop.hong, goi: so.khop.goi }, cao: coModelCua(id), voi: voiCua(so, cho.lung) };
}
