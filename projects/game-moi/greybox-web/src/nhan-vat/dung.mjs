// Ráp Việt và Niamh từ số đo và nét vẽ của Art (so-do.mjs, anh/nhan-vat/), thêm mũ kính, khăn vai, ống thở.
import DO from './so-do.mjs';

// cao: u, chiều cao đo trên màn lúc đứng thẳng (ho-so-nhan-vat.md, ti-le-do-vat.md). bu: camera chúc 45 độ làm người ngắn đi,
// Việt còn 0,905 và Niamh 0,684, nên dựng model cao hơn bấy nhiêu.
export const NGUOI = { viet: { cao: 1, bu: 1 / 0.905 }, niamh: { cao: 0.94, bu: 0.8 / 0.684 } };
export const coModelCua = (id) => NGUOI[id].cao * NGUOI[id].bu;
export const HINH = (id, bo) => `${id}-${bo}`;

// Khuôn khăn vai và mũ theo tranh góc trước và góc nghiêng.
const RIENG = {
  viet: {
    nhan: 'cam', dau: { tiLe: 1, doi: [0.002, -0.043, 0.01] },
    khan: { co: [0.066, 0.056, 0.846, 0.012], vai: [0.183, 0.812], mui: [0.156, 0.698], gay: [-0.112, 0.756] },
    ongTho: [[-0.042, 0.65, 0.134], [-0.058, 0.63, 0.128], [-0.088, 0.622, 0.112], [-0.114, 0.64, 0.086], [-0.122, 0.67, 0.05]], rOng: 0.0105,
    angTen: [[0.118, 0.8, -0.103], [0.118, 0.862, -0.103], [0.135, 0.882, -0.103], [0.135, 0.945, -0.103]],
    quai: [[-0.232, 0.868, -0.2], [-0.226, 0.893, -0.2], [-0.178, 0.895, -0.2], [-0.17, 0.87, -0.2]],
    tai: 0.038, mieng: [-0.018, 0.884, 0.076],
  },
  niamh: {
    nhan: 'hong', dau: { tiLe: 0.87, doi: [0, 0.111, 0.008] },
    khan: { co: [0.046, 0.04, 0.862, 0.01], vai: [0.095, 0.806], mui: [0.083, 0.757], gay: [-0.055, 0.79] },
    ongTho: [[-0.034, 0.716, 0.076], [-0.046, 0.7, 0.066], [-0.064, 0.7, 0.036], [-0.074, 0.718, 0.004]], rOng: 0.0082,
    angTen: [[0.063, 0.82, -0.08], [0.063, 0.88, -0.08], [0.08, 0.9, -0.08], [0.08, 0.955, -0.08]],
    quai: [[-0.142, 0.832, -0.11], [-0.139, 0.848, -0.11], [-0.115, 0.849, -0.11], [-0.11, 0.832, -0.11]],
    tai: 0.04, mieng: [-0.014, 0.893, 0.054],
  },
};

// Cây khớp: xoay (hướng mặt) > nga (nghiêng theo đường bay, trục ở giữa người) > thân, đầu, tay, chân, lưng.
function khungKhop(k, so) {
  const goc = k.nhom(null, [0, 0, 0], 'goc');
  const xoay = k.nhom(goc, [0, 0, 0], 'xoay');
  const nga = k.nhom(xoay, [0, 0.5, 0], 'nga');
  const than = k.nhom(nga, [0, -0.5, 0], 'than');
  const cho = { than: [0, 0, 0], dau: so.dau, lung: [0, 0.7, -0.15] };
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
// Đốt đầu dính đầu kèm hai lọn trước vai, hai đốt sau có khớp để trễ theo người.
// Hàng: [cao, giữa ngang, nửa ngang, giữa dày, nửa dày], đơn vị là chiều cao cả người. Mặt trước của tóc đi sát sau lưng và hông.
const lonVai = (s) => [[0.935, s * 0.044, 0.012, 0.01, 0.02], [0.88, s * 0.05, 0.014, 0.018, 0.017], [0.84, s * 0.058, 0.012, 0.036, 0.012], [0.8, s * 0.061, 0.01, 0.058, 0.01], [0.76, s * 0.06, 0.007, 0.071, 0.008], [0.72, s * 0.057, 0.002, 0.076, 0.003]];
const TOC = [
  [[[0.998, 0, 0.03, -0.008, 0.03], [0.975, 0, 0.047, -0.014, 0.044], [0.93, 0, 0.053, -0.02, 0.042], [0.885, 0, 0.054, -0.032, 0.034], [0.845, 0, 0.055, -0.05, 0.024], [0.81, 0, 0.055, -0.062, 0.02]], lonVai(1), lonVai(-1)],
  [[[0.84, 0, 0.054, -0.052, 0.022], [0.78, 0, 0.056, -0.068, 0.02], [0.7, 0, 0.056, -0.07, 0.02], [0.62, 0, 0.056, -0.08, 0.02], [0.56, 0, 0.056, -0.102, 0.019], [0.5, 0, 0.052, -0.108, 0.018]]],
  [[[0.53, 0, 0.054, -0.106, 0.018], [0.46, 0, 0.048, -0.106, 0.017], [0.41, 0, 0.034, -0.104, 0.013], [0.385, 0, 0.016, -0.102, 0.008]],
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
      khop[ten] = k.nhom(cha, cho[ten].map((v, j) => v - goc[j]), ten);
      [cha, goc] = [khop[ten], cho[ten]];
    }
    lon.forEach((hang, n) => {
      const m = k.ongDo({ hang, mu: 2.1, uv: {}, mau: 'toc', bo: 0.5 });
      m.toi = (q) => MANG_TOC[(q + n * 5) % MANG_TOC.length];
      them(ten, m);
    });
  });
}

export function dungModel(k, id, bo, chat = () => k.chatVe(null)) {
  const so = DO[HINH(id, bo)];
  const r = RIENG[id];
  const { khop, cho } = khungKhop(k, so.khop);
  const theoKhop = {};
  const them = (ten, ...m) => (theoKhop[ten] ??= []).push(...m);
  for (const b of so.boPhan) them(b.khop, b.cau ? k.voCau(b) : k.ongDo(b));

  if (bo === 'ngoai') {
    const mu = so.boPhan.find((b) => b.cau);
    const [x, y, z, R] = mu.cau;
    them('dau', k.vanhMu(R * 0.985, mu.ho, R * 0.075, [x, y, z], r.nhan), k.longMu(R * 0.95, mu.ho, [x, y, z]));
    k.kinhMu(khop.dau, R * 0.985, mu.ho, [x - cho.dau[0], y - cho.dau[1], z - cho.dau[2]]);
    them('than', k.khanVai(so.khan, r.khan), k.ong(r.ongTho, r.rOng, 'ongTho', 13));
    them('lung', k.ong(r.angTen, 0.0068, 'navy'), k.ong(r.quai, 0.005, 'navy'));
    // Đầu trong mũ lấy từ bộ đồ trạm, thêm tai nghe và cần mic.
    const dau = k.ongDo(DO[HINH(id, 'tram')].boPhan.find((b) => b.ten === 'dau'));
    dau.g.scale(r.dau.tiLe, r.dau.tiLe, r.dau.tiLe).translate(...r.dau.doi);
    k.gan(khop.dau, [dau], cho.dau, chat(HINH(id, 'tram')));
    const [mx, my, mz] = r.mieng;
    for (const s of [1, -1]) them('dau', k.cau([0.008, 0.013, 0.012], [s * r.tai, my + 0.026, 0.012], 'navy'));
    them('dau', k.ong([[-r.tai, my + 0.02, 0.018], [-r.tai * 0.94, my + 0.004, mz * 0.6], [mx, my, mz]], 0.0022, 'navy'));
  }
  if (id === 'niamh' && bo === 'tram') tocDai(k, khop, cho, them);
  for (const [ten, manh] of Object.entries(theoKhop)) k.gan(khop[ten], manh, cho[ten], chat(HINH(id, bo)));
  khop.goc.scale.setScalar(coModelCua(id));
  return { khop, cao: coModelCua(id) };
}
