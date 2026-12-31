// Chuyển động trên bộ xương (GD-150): đứng, bắt đầu đi, đi, chạy nhẹ, dừng, quay, ngoặt. Chỉ là hình, không đổi mô phỏng.
// Ba lớp cộng nhau: khung chính theo pha bước (đi, chạy), quán tính là lò xo ăn theo gia tốc thật (lấy đà, vượt, dư âm),
// bàn chân ghim trên sàn rồi mới giải gối và hông. Mọi thứ đi qua lò xo hay pha bước nên ngắt lúc nào cũng liền.
import { sai } from './buoc.mjs';
import { datPhu } from './xuong.mjs';
import { em } from './da.mjs';
import { datTay } from './vu-khi.mjs';

const TAU = Math.PI * 2;
export const DO = Math.PI / 180;
export const kep = (v, a, b) => Math.min(b, Math.max(a, v));
export const tron = (a, b, k) => a + (b - a) * k;
export const gan = (a) => Math.atan2(Math.sin(a), Math.cos(a)); // góc về khoảng nửa vòng
const BEN = [['P', 0, -1], ['T', 0.5, 1]]; // tên, lệch pha, phía bên hông

/** Nét riêng từng người (ho-so-nhan-vat.md 7.2). Đơn vị dài là chiều cao người, góc là độ. */
// thung: chỗ thùng hàng khi bưng, u: tâm thùng cách người, đáy thùng cao, và chỗ đặt mỗi bàn tay [ngang, cao, trước]. Hình hàng rộng 0,45 u trên màn, tức thùng cạnh khoảng 0,32 u, như nhau với mọi người. Tay Mei ngắn thì ôm mép gần.
export const NET = {
  viet: {
    nhip: 0.905, rong: 1.75, rongDung: 2.3, mui: 10, // chân: nhân nhịp, khoảng hai chân, mũi mở
    nhun: 1, lac: 0.006, // thân
    hong: 4, vai: 10.4, xoeTay: 17, vungDi: 17, vungChay: 26, // hông xoay, vai xoay ngược hông, tay
    nhac: 0.036, treThan: 0.05, nang: 1, cam: 3, // nhấc chân, thân trễ sau hông (giây), sức nặng lúc dừng, cằm ngẩng
    treo: { vatP: [2.6, 0.3, 26], vatT: [2.4, 0.3, 26], denNguc: [2.9, 0.25, 8] }, // đồ treo: nhịp lắc mỗi giây, độ tắt, góc lớn nhất
    thung: { truoc: 0.27, cao: 0.42, tay: [0.19, 0.58, 0.24] },
    lacHong: 1.7, dauTruoc: 5.5, // hông đánh (độ), đầu quay nhanh hay chậm
  },
  niamh: { // gọn, để ý chung quanh: đầu đi trước, hông đánh, tay sát thân
    nhip: 1.03, rong: 0.8, rongDung: 0.95, mui: 3,
    nhun: 0.85, lac: 0.012,
    hong: 6, vai: 8, xoeTay: 4, vungDi: 18, vungChay: 29,
    nhac: 0.042, treThan: 0.04, nang: 0.8, cam: 0,
    treo: { hopHong: [3, 0.3, 6] },
    lacHong: 4, dauTruoc: 7.5, liec: 24, don: 0.02,
    thung: { truoc: 0.27, cao: 0.5, tay: [0.176, 0.67, 0.19] },
  },
  jonas: { // nặng, chậm một nhịp: lún sâu khi gót chạm, lạch bạch, đầu và vai quay một khối. Chân ngắn nên bước nhanh hơn một chút để đi lúc nào cũng có một chân chạm đất (GDM), chạy thì mỗi bước chạm đất ngắn hơn (quang: đi, chạy)
    nhip: 1.08, rong: 1.15, rongDung: 1.1, mui: 14,
    nhun: 1.2, lac: 0.016,
    hong: 4, vai: 7, xoeTay: 26, vungDi: 14, vungChay: 22,
    nhac: 0.03, treThan: 0.12, nang: 1.3, cam: 0,
    lacHong: 5, dauTruoc: 3, vangTay: 0.4,
    thung: { truoc: 0.34, cao: 0.41, tay: [0.195, 0.56, 0.28] },
  },
  ingrid: { // NPC (GD-182): bước ngắn, chắc, đặt cả bàn chân. Vai đưa ngang nhiều hơn tay đưa trước sau, xương tay đã xòe sẵn 25 độ theo tranh nên không xòe thêm
    nhip: 1.0, rong: 1.1, rongDung: 1.1, mui: 14,
    nhun: 0.8, lac: 0.012,
    hong: 4, vai: 9, xoeTay: 0, vungDi: 9, vungChay: 18,
    nhac: 0.028, treThan: 0.08, nang: 1.3, cam: 0,
    lacHong: 4, dauTruoc: 6, vangTay: 0.2,
    thung: { truoc: 0.34, cao: 0.41, tay: [0.195, 0.56, 0.28] },
  },
  linh: { // NPC (GD-182): bước nhẹ, gọn, tay sát thân
    nhip: 1.55, rong: 0.8, rongDung: 0.9, mui: 3,
    nhun: 0.75, lac: 0.01,
    hong: 4, vai: 6, xoeTay: 3, vungDi: 14, vungChay: 22, ghimP: 0.2, // tay phải ôm máy bảng sát hông
    nhac: 0.036, treThan: 0.04, nang: 0.7, cam: 1,
    lacHong: 3, dauTruoc: 7.5,
    thung: { truoc: 0.27, cao: 0.5, tay: [0.176, 0.67, 0.19] },
  },
  mei: { // nhún, nhanh: bật lên mỗi bước, đầu quay nhanh và nghiêng
    nhip: 1.18, rong: 0.9, rongDung: 0.95, mui: 0,
    nhun: 1.4, lac: 0.008,
    hong: 6, vai: 9, xoeTay: 9, vungDi: 22, vungChay: 30,
    nhac: 0.055, treThan: 0.02, nang: 0.6, cam: 2,
    lacHong: 3, dauTruoc: 9, nghiengDau: 8, don: 0.014,
    thung: { truoc: 0.23, cao: 0.37, tay: [0.165, 0.53, 0.12] },
  },
};

// GD-168: số của dáng đi (1,4), chạy nhẹ (2,3) và chạy ở Cảng (4,75), dò cho khớp bảng góc khớp ở ho-so-nhan-vat.md 7.4.
// quang: độ dài lúc chạm sàn. truoc: đặt chân trước hông bao nhiêu phần. ha: hạ hay nâng hông. nhun: biên nhún hông. got: gót nhấc lúc đạp. mui: mũi nhấc lúc chạm.
// dap: cuối pha trụ chân với tới mấy phần. dui, goi: đỉnh đùi và gối lúc đưa chân. chui: độ chúi. gap, doi: khuỷu trung bình và biên đổi. tre, tre2: giây khuỷu trễ sau vai, cổ tay trễ sau khuỷu. dau: đầu nhún bằng mấy phần hông.
export const DANG = {
  viet: [
    { nhip: 1.1, quang: 0.903, truoc: 0.46, ha: 0.002, nhun: 0.68, got: 73, mui: -5.643, dui: 32.551, goi: 65.391, chui: 2.262, gap: 37.421, doi: 14.75, tre: 0.005, tre2: 0.038, dau: 0.3, dap: 1.019 },
    { nhip: 1.05, quang: 0.8, truoc: 0.28, ha: 0, nhun: 0.6, got: 48.5, mui: 1, dui: 35.75, goi: 91.75, chui: 6.625, gap: 87, doi: 25, tre: 0.049, tre2: 0.037, dau: 0.41, dap: 1.032 },
    { nhip: 1, quang: 0.953, truoc: 0.18, ha: 0.021, nhun: 2.11, got: 48, mui: 5, dui: 53.25, goi: 106.75, chui: 13.407, gap: 95.171, doi: 25, tre: 0.046, tre2: 0.037, dau: 0.3, dap: 0.935 },
  ],
  niamh: [
    { nhip: 1, quang: 0.992, truoc: 0.456, ha: 0.013, nhun: 1.938, got: 57.587, mui: 22, dui: 27, goi: 61.134, chui: 3.751, gap: 32.218, doi: 13.25, tre: 0.054, tre2: 0.035, dau: 0.513, dap: 1.035 },
    { nhip: 1, quang: 0.777, truoc: 0.38, ha: 0.002, nhun: 0.6, got: 30, mui: 2.878, dui: 31.5, goi: 88.267, chui: 5.377, gap: 83.084, doi: 21.25, tre: 0.011, tre2: 0.035, dau: 0.447, dap: 0.973 },
    { nhip: 1, quang: 0.923, truoc: 0.331, ha: -0.003, nhun: 0.6, got: 47.5, mui: -8, dui: 47.082, goi: 102, chui: 9.5, gap: 90.038, doi: 21.441, tre: 0.018, tre2: 0.035, dau: 0.41, dap: 0.982 },
  ],
  jonas: [
    { nhip: 1.012, quang: 0.84, truoc: 0.4, ha: -0.005, nhun: 0.6, got: 40.849, mui: 16, dui: 20, goi: 62.097, chui: 1.54, gap: 40, doi: 11.75, tre: 0.039, tre2: 0.045, dau: 0.62, dap: 1.029 },
    { nhip: 1.125, quang: 0.6, truoc: 0.32, ha: 0.002, nhun: 0.637, got: 30, mui: -0.384, dui: 16, goi: 81.826, chui: 6.649, gap: 79.071, doi: 18.25, tre: 0.074, tre2: 0.045, dau: 0.642, dap: 0.966 },
    { nhip: 1, quang: 0.934, truoc: 0.307, ha: -0.005, nhun: 0.783, got: 47.813, mui: -8, dui: 41.134, goi: 98.5, chui: 8.97, gap: 84.671, doi: 18.801, tre: 0.05, tre2: 0.062, dau: 0.3, dap: 0.939 },
  ],
  ingrid: [ // chỉ đi ở trạm: số của Jonas, gối gập lúc đạp ít hơn (GD-182)
    { nhip: 1.012, quang: 0.84, truoc: 0.4, ha: -0.005, nhun: 0.6, got: 40.849, mui: 16, dui: 20, goi: 62.097, chui: 1.54, gap: 40, doi: 11.75, tre: 0.039, tre2: 0.045, dau: 0.62, dap: 1.029 },
    { nhip: 1.125, quang: 0.6, truoc: 0.32, ha: 0.002, nhun: 0.637, got: 30, mui: -0.384, dui: 16, goi: 81.826, chui: 6.649, gap: 79.071, doi: 18.25, tre: 0.074, tre2: 0.045, dau: 0.642, dap: 0.966 },
    { nhip: 1, quang: 0.934, truoc: 0.307, ha: -0.005, nhun: 0.783, got: 47.813, mui: -8, dui: 41.134, goi: 98.5, chui: 8.97, gap: 84.671, doi: 18.801, tre: 0.05, tre2: 0.062, dau: 0.3, dap: 0.939 },
  ],
  linh: [ // chỉ đi ở trạm: số đi của Niamh, hàng đầu bước ngắn và khuỷu gần thẳng
    { nhip: 1, quang: 0.72, truoc: 0.456, ha: 0.013, nhun: 1.938, got: 57.587, mui: 22, dui: 18, goi: 61.134, chui: 3.751, gap: 12, doi: 8, tre: 0.054, tre2: 0.035, dau: 0.513, dap: 1.035 },
    { nhip: 1, quang: 0.777, truoc: 0.38, ha: 0.002, nhun: 0.6, got: 30, mui: 2.878, dui: 31.5, goi: 88.267, chui: 5.377, gap: 83.084, doi: 21.25, tre: 0.011, tre2: 0.035, dau: 0.447, dap: 0.973 },
    { nhip: 1, quang: 0.923, truoc: 0.331, ha: -0.003, nhun: 0.6, got: 47.5, mui: -8, dui: 47.082, goi: 102, chui: 9.5, gap: 90.038, doi: 21.441, tre: 0.018, tre2: 0.035, dau: 0.41, dap: 0.982 },
  ],
  mei: [
    { nhip: 1, quang: 0.84, truoc: 0.48, ha: 0.012, nhun: 1.938, got: 58, mui: 19, dui: 31.25, goi: 69.75, chui: 3, gap: 42, doi: 21.5, tre: 0.005, tre2: 0.032, dau: 0.59, dap: 1.035 },
    { nhip: 1, quang: 0.751, truoc: 0.353, ha: 0.002, nhun: 0.6, got: 30, mui: 5, dui: 41.006, goi: 95.218, chui: 9, gap: 97, doi: 30.25, tre: 0.008, tre2: 0.032, dau: 0.514, dap: 0.958 },
    { nhip: 1, quang: 0.94, truoc: 0.35, ha: 0.005, nhun: 0.928, got: 68.835, mui: 12.067, dui: 55, goi: 110.585, chui: 13.314, gap: 103.916, doi: 30.25, tre: 0.015, tre2: 0.032, dau: 0.3, dap: 0.922 },
  ],
};
const TOC_CANG = 4.75;

// Đường cong khép kín qua các khung chính [pha, giá trị], đi trơn qua từng khung.
export function vong(khung) {
  const n = khung.length;
  const o = (i) => { const q = ((i % n) + n) % n; return [khung[q][0] + Math.floor(i / n), khung[q][1]]; };
  const doc = (i) => { const [a, b] = [o(i - 1), o(i + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); };
  return (p) => {
    let i = khung.findIndex(([q]) => q > p) - 1;
    if (i < 0 && p >= khung[n - 1][0]) i = n - 1;
    const [a, b] = [o(i), o(i + 1)];
    const [h, u] = [b[0] - a[0], (p - a[0]) / (b[0] - a[0])];
    const [u2, u3] = [u * u, u * u * u];
    return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * h * doc(i) + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * h * doc(i + 1);
  };
}
// Hông lên xuống trong một bước (0 là gót chạm sàn): đi thì lún ngay sau khi chạm rồi nhổm qua chân trụ, chạy thì lún giữa lúc chạm, bay lên khi rời đất.
const HONG_DI = vong([[0, -0.018], [0.16, -0.0215], [0.5, -0.0065], [0.8, -0.0105]]);
const HONG_CHAY = vong([[0, -0.018], [0.3, -0.041], [0.62, -0.004], [0.8, 0.004]]);
// Góc bàn chân lúc nhấc (độ, dương là gót cao): đi, chạy.
const CHAN_DI = [[0, 58], [0.25, 44], [0.6, 2], [0.85, -19], [1, -19]];
const CHAN_CHAY = [[0, 60], [0.3, 76], [0.6, 30], [0.85, -3], [1, -6]];
const trungBinh = (f) => Array.from({ length: 60 }, (_, i) => f(i / 60)).reduce((a, b) => a + b, 0) / 60;
const [GIUA_DI, GIUA_CHAY] = [trungBinh(HONG_DI), trungBinh(HONG_CHAY)];
const theo = (ds, u) => { let i = 0; while (i < ds.length - 2 && ds[i + 1][0] < u) i++; const [a, b] = [ds[i], ds[i + 1]]; return tron(a[1], b[1], em((u - a[0]) / (b[0] - a[0]))); };

// Lò xo: s là { x, v }, f nhịp mỗi giây, z độ tắt (dưới 1 thì vượt đà rồi mới về).
export function lo(s, dich, f, z, dt) {
  const n = Math.max(1, Math.ceil(dt * 120));
  const w = TAU * f;
  for (let i = 0; i < n; i++) { s.v += (w * w * (dich - s.x) - 2 * z * w * s.v) * (dt / n); s.x += s.v * (dt / n); }
  return s.x;
}

/** Đồ treo là con lắc thật: chỗ treo đổi tốc độ thì đồ bị bỏ lại. dat(tên, xương, góc dọc, góc ngang) đặt lên xương. (fx, fz): hướng mặt. */
export function lacTreo(T, s, m, treo, pl, [fx, fz], dt, nhe, nhay, dat) {
  for (const [ten, [f, z, toiDa]] of Object.entries(treo ?? {})) {
    const b = m.xuong[ten];
    if (!b) continue;
    const [lx, lz] = [s(`${ten}x`), s(`${ten}z`)];
    const p = b.getWorldPosition(new T.Vector3());
    p.x += pl.x;
    p.z -= pl.z;
    if (lx.p && dt > 0 && !nhay) {
      const vt = p.clone().sub(lx.p).divideScalar(dt);
      if (lx.vt) {
        const [ax, az] = [vt.x - lx.vt.x, vt.z - lx.vt.z];
        lx.v += ((ax * fx + az * fz) * 2.6 + (vt.y - lx.vt.y) * 0.9) * nhe;
        lz.v += -(ax * fz - az * fx) * 2.6 * nhe;
      }
      lx.vt = vt;
    }
    lx.p = p;
    const g = toiDa * DO;
    const [x, y] = [lx, lz].map((l) => { lo(l, 0, f, z, dt); if (Math.abs(l.x) > g) { l.x = kep(l.x, -g, g); l.v *= -0.2; } return l.x; });
    dat(ten, b, x, y);
  }
}

/** Phần mềm của Jonas và Mei: bụng nảy trễ sau hông, váy xòe khi xoay và bị đùi đẩy, đuôi tóc nảy. dy: hông vừa đổi độ cao bao nhiêu, dv: đổi vận tốc [dọc, ngang]. */
export function doMem(T, s, m, { dy, dv, quay, dt, nhe }) {
  const x = m.xuong;
  if (x.bung) {
    const [by, bz] = [s('bungY'), s('bungZ')];
    by.v -= (dy / Math.max(dt, 1e-3)) * 0.35 * nhe * Math.min(1, dt * 60);
    bz.v -= dv[0] * 0.05 * nhe;
    lo(by, 0, 2.7, 0.26, dt); lo(bz, 0, 2.7, 0.3, dt);
    x.bung.position.copy(x.bung.userData.cho ??= x.bung.position.clone()).add(new T.Vector3(0, kep(by.x, -0.025, 0.025), kep(bz.x, -0.02, 0.02)));
  }
  if (x.duoiToc) {
    const t = s('duoiToc');
    t.v -= (dy / Math.max(dt, 1e-3)) * 0.8 * nhe * Math.min(1, dt * 60);
    lo(t, 0, 3.4, 0.25, dt);
    x.duoiToc.position.copy(x.duoiToc.userData.cho ??= x.duoiToc.position.clone()).add(new T.Vector3(0, kep(t.x, -0.007, 0.007), 0)); // nảy nhiều hơn thì hở khỏi mái tóc
    x.duoiToc.rotation.set(0, kep(-quay * 0.02, -0.2, 0.2), 0);
  }
  if (x.vayTruoc) {
    s('loe').v += (Math.abs(dv[0]) + Math.abs(dv[1])) * 0.7 * nhe;
    const loe = kep(lo(s('loe'), Math.min(0.24, Math.abs(quay) * 0.03) * nhe, 2.2, 0.35, dt), -0.04, 0.3);
    const huong = (b) => new T.Vector3(0, -1, 0).applyQuaternion(x[`dui${b}`].quaternion);
    const [p, t] = [huong('P'), huong('T')];
    const truoc = Math.max(0, Math.atan2(p.z, -p.y), Math.atan2(t.z, -t.y));
    const sau = Math.max(0, Math.atan2(-p.z, -p.y), Math.atan2(-t.z, -t.y));
    const dat = (ten, dich) => lo(s(ten), dich, 6, 0.6, dt);
    x.vayTruoc.rotation.set(-dat('vTruoc', Math.min(truoc * 0.95, x.vayTruoc.userData.tran ?? 9)) - loe, 0, 0);
    x.vaySau.rotation.set(dat('vSau', sau * 0.8) + loe, 0, 0);
    x.vayP.rotation.set(0, 0, -dat('vP', Math.max(0, Math.atan2(-p.x, -p.y)) * 0.9 + truoc * 0.15) - loe);
    x.vayT.rotation.set(0, 0, dat('vT', Math.max(0, Math.atan2(t.x, -t.y)) * 0.9 + truoc * 0.15) + loe);
  }
}

/** Độ dài một bước đôi (u) của người này ở tốc độ v, cho hình 2D dự phòng. */
export const saiXuong = (id, v, so) => sai(v, so, NET[id].nhip).dai;

// GD-217: hông và chân theo hướng đi, thân trên vặn theo hướng mặt. Lead: đi mà xoay người thì chân vắt chéo.
const VAN_TOI_DA = 80 * DO; // thân trên vặn khỏi hông tối đa
const XOAY_HONG = { di: 12, dung: 8 }; // rad/s, hông quay theo; đứng yên chậm hơn để hai chân kịp bước
const CHAN_HEP = 0.5; // bàn chân không vào gần đường giữa quá phần này của nửa bề rộng đứng

export function createDongTac(T, dien = null) {
  const V3 = () => new T.Vector3();
  const [A, B, C, D] = [V3(), V3(), V3(), V3()];
  const [q1, q2, q3] = [new T.Quaternion(), new T.Quaternion(), new T.Quaternion()];
  const e = new T.Euler();
  const mt = new T.Matrix4();
  const loX = {}; // các lò xo theo tên
  const s = (ten, x = 0) => (loX[ten] ??= { x, v: 0 });
  const chan = {};
  let cu = null;
  let cuY = null;
  let conQuay = 0;
  let [than, vanThan] = [null, 0]; // hướng của hông và chân, thân trên đang vặn khỏi đó
  let [pha, manh, chay, dung, gio, vuaCham] = [0, 0, 0, 0, 0, 0];

  const quat = (x, y, z, q) => q.setFromEuler(e.set(x, y, z, 'YXZ'));
  // Hướng quay để trục -Y của xương chỉ theo d và mặt trước quay về phía truoc.
  const huong = (d, truoc, q) => {
    B.copy(d).negate().normalize();
    C.copy(truoc).addScaledVector(B, -truoc.dot(B)).normalize();
    A.crossVectors(B, C);
    return q.setFromRotationMatrix(mt.makeBasis(A, B, C));
  };
  const nghi = new WeakMap(); // số đo chân lúc đứng thẳng của từng model
  const doChan = (m) => {
    if (nghi.has(m)) return nghi.get(m);
    const ra = {};
    for (const [b] of BEN) {
      const [h, g, c, mu] = ['dui', 'ongChan', 'banChan', 'muiChan'].map((t) => new T.Vector3(...m.cho[t + b]));
      const [K, O] = [g.clone().sub(h), c.clone().sub(g)];
      const z = new T.Vector3(0, 0, 1);
      ra[b] = { l1: K.length(), l2: O.length(), q1: huong(K, z, new T.Quaternion()).clone().invert(), q2: huong(O, z, new T.Quaternion()).clone().invert(), goi: K.clone(), co: O.clone(), /* số lúc đứng thẳng, không đọc từ xương đang giãn */ ha: c.y, mz: mu.z - c.z, my: mu.y, gz: 0.03, hong: h };
    }
    nghi.set(m, ra);
    return ra;
  };
  // Cổ chân khi bàn chân nằm ở nền: mũi (khớp ngón) ở bx, bz, hướng yaw, góc nghiêng g (độ).
  const coChan = (n, bx, bz, yaw, g, ra) => {
    const a = g * DO;
    let doc; let y;
    if (g < 0) { doc = -n.mz - n.gz + n.gz * Math.cos(a) + n.ha * Math.sin(a); y = n.ha * Math.cos(a) - n.gz * Math.sin(a); } // chống trên gót
    else { doc = -n.mz * Math.cos(a) + (n.ha - n.my) * Math.sin(a); y = n.my + (n.ha - n.my) * Math.cos(a) + n.mz * Math.sin(a); } // chống trên khớp ngón
    return ra.set(bx + Math.sin(yaw) * doc, y, bz + Math.cos(yaw) * doc);
  };

  let hang = null;

  return {
    get hang() { return hang; }, // chỗ thùng hàng lúc này { truoc, cao }, u, cho màn cảng vẽ đúng vào tay
    get pha() { return pha; },
    get tru() { return { P: chan.P?.tru ?? true, T: chan.T?.tru ?? true }; },
    get vuaCham() { return vuaCham; },
    /** m: người dựng ở dung-da.mjs, d: dáng gốc của dang.mjs đã làm mượt (hướng mặt, tay lúc bưng và thao tác), pl: người chơi, so: số ở StationMovement. */
    dat(m, d, pl, dt, { id = 'viet', so, tay = 0, yen = false, viec = {}, kenh = {} } = {}) {
      const k = NET[id] ?? NET.viet;
      if (cu && dt <= 0 && cu.m === m) { vuaCham = 0; return null; } // vẽ lại cùng một khung thì giữ nguyên dáng
      const { cao, xuong: x, cho } = m;
      const n = doChan(m);
      const nhe = yen ? 0.3 : 1; // Giảm chuyển động
      gio += dt;
      const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
      const di = v > 0.12;
      const [px, pz, vx, vz] = [pl.x / cao, -pl.z / cao, (pl.vx ?? 0) / cao, -(pl.vz ?? 0) / cao]; // trục Z của game ngược với three.js
      const mat = d.goc; // hướng mặt: thân trên, đầu
      const ds = cu ? Math.hypot(pl.x - cu.x, pl.z - cu.z) : 0;
      const nhay = !cu || ds > 1; // vừa hiện ra hay nhảy chỗ
      const nhin = pl.nhinX === undefined ? mat : Math.atan2(pl.nhinX, -pl.nhinZ);
      const con = kep(gan(nhin - mat), -1.3, 1.3); // còn phải quay chừng này
      conQuay = nhay ? con : conQuay + kep(con - conQuay, -20 * dt, 20 * dt); // đổi hướng nhìn lúc chân sắp chạm thì chỗ đặt không lật sang bên kia trong một khung
      const dichThan = di ? Math.atan2(pl.vx, -pl.vz) : mat + conQuay;
      const buocXoay = XOAY_HONG[di ? 'di' : 'dung'] * dt;
      let thanMoi = nhay || than === null ? dichThan : than + kep(gan(dichThan - than), -buocXoay, buocXoay);
      // Đứng yên: hông chờ chân. Xoay tiếp mà một chân trụ sang bên kia thì nhấc chân đó trước, không lê nó trên sàn.
      if (!di && !nhay && than !== null) for (const [ten, , ben] of BEN) {
        const [c, kia] = [chan[ten], chan[ten === 'P' ? 'T' : 'P']];
        if (!c?.tru) continue;
        const sang = (c.co.x * Math.cos(thanMoi) - c.co.z * Math.sin(thanMoi)) * ben;
        if (sang >= Math.abs(n[ten].hong.x) * k.rongDung * CHAN_HEP) continue;
        thanMoi = than;
        if (kia?.tru && !kia.qua) c.qua = true;
      }
      than = thanMoi;
      const vanDich = kep(gan(mat - than), -VAN_TOI_DA, VAN_TOI_DA); // quay đầu gấp thì đích lật từ +80 sang -80 độ, thân đi qua từng khung
      vanThan = nhay ? vanDich : vanThan + kep(vanDich - vanThan, -buocXoay, buocXoay);
      const [fx, fz] = [Math.sin(than), Math.cos(than)]; // trước mặt của chân
      const nhanh = kep((v - so.toc) / (TOC_CANG - so.toc), 0, 1);
      const G = DANG[id] ?? DANG.viet;
      const P = (t) => tron(tron(G[0][t], G[1][t], chay), G[2][t], nhanh);
      const h = sai(v, so, k.nhip * P('nhip'));

      // Pha bước theo quãng đường, như bản cũ.
      const cham = Math.min(0.6, (so.cham * P('quang')) / h.dai);
      if (di && dung > 0) { pha = (1 + cham) / 2; s('hong').v -= 0.22 * nhe; } // chân phải bước trước từ nửa nhịp, chân trái đang trụ dưới người. Hông hạ lấy đà
      if (!di && dung === 0 && cu && !nhay) s('hong').v -= 0.55 * k.nang * nhe * kep(cu.v / so.di, 0.4, 1.8);
      dung = di ? 0 : dung + dt;
      if (di && !nhay) pha = (pha + ds / h.dai) % 1;
      manh += (Math.min(1, v / so.di) - manh) * (1 - Math.exp(-11 * dt));
      chay += (kep((v - so.di) / (so.toc - so.di), 0, 1) - chay) * (1 - Math.exp(-9 * dt));
      if (nhay) manh = di ? 1 : 0;

      // Quán tính: đổi vận tốc và đổi hướng mặt đẩy thẳng vào lò xo, thân trên bị bỏ lại rồi văng qua.
      const [dvx, dvz] = cu && !nhay ? [vx - cu.vx, vz - cu.vz] : [0, 0];
      const [dvT, dvN] = [dvx * fx + dvz * fz, dvx * fz - dvz * fx]; // dọc hướng mặt, sang bên trái
      const quay = cu && !nhay && dt > 0 ? gan(mat - cu.mat) / dt : 0;
      const dq = cu && !nhay ? quay - cu.quay : 0;
      cu = { m, x: pl.x, z: pl.z, vx, vz, v, mat, quay };
      const day = (ten, xung, f, z) => { const l = s(ten); l.v += xung; return lo(l, 0, f, z, dt); };
      const nguc = nhe * kep(day('nguc', -dvT * (dvT < 0 ? 3.8 * k.nang : 3), 2.3, 0.36), -0.2, 0.24);
      const nguc2 = lo(s('nguc2'), nguc, 1 / (k.treThan * 3), 0.7, dt);
      const dauLac = lo(s('dauLac'), nguc2, 4.2, 0.5, dt);
      const nghieng = nhe * kep(day('nghieng', dvN * 1.15, 2.4, 0.5), -0.15, 0.15); // vào cua thì đổ vào trong
      const nghieng2 = lo(s('nghieng2'), nghieng, 5, 0.6, dt);
      const van = nhe * kep(day('van', -dq * 0.05, 2.6, 0.45), -0.45, 0.45); // quay thì ngực trễ rồi vượt
      const lunHong = kep(lo(s('hong'), 0, 3.1, 0.5, dt), -0.03, 0.02);
      const gia = lo(s('gia'), di ? 1 : 0, 3.2, 0.62, dt); // độ chúi vào ra có vượt đà
      const tha = lo(s('tay'), 0, 2.2, 0.35, dt); // tay văng thêm
      s('tay').v += dvT * 1.6 * nhe; // người vọt đi thì tay bị bỏ lại, dừng thì tay văng tới
      const xoeThem = nhe * lo(s('xoe'), Math.min(0.2, Math.abs(quay) * 0.018) * (k.vangTay ?? 1), 3, 0.5, dt);

      const lac = manh * nhe;
      const lacTay = manh * (1 - tay) * (yen ? 0.6 : 1);
      const song = (tre) => Math.cos(TAU * (pha - tre));
      const buoc = (pha * 2) % 1;
      const tho = Math.sin((TAU * gio) / 2 - 0.6) * (1 - manh) * nhe;
      const tho2 = Math.sin((TAU * (gio - 0.1)) / 2 - 0.6) * (1 - manh) * nhe;

      // Hông: chúi cả người từ cổ chân, nhún theo bước, dồn nhẹ sang chân trụ.
      const { chui: kChui = 0, lung: kLung = 0, van: kVan = 0, dau: kDau = 0, nhin: kNhin = 0, hx: kX = 0, hy: kY = 0, hz: kZ = 0, nam: kNam = 0, siet: kSiet = 0 } = kenh; // động tác phủ thêm (khung-chinh.mjs)
      const chui = P('chui') * kep(gia, 0, 1.6) * Math.min(1, manh * 1.4) * DO + nguc * 0.18 + kChui - tay * 0.05;
      const bobH = tron(HONG_DI(buoc) - GIUA_DI, HONG_CHAY(buoc) - GIUA_CHAY, chay) * P('nhun');
      const nangH = kY + tron(-0.0035, bobH + tron(GIUA_DI, GIUA_CHAY, chay) + P('ha'), manh) + lunHong + tho * 0.0008;
      const sin1 = Math.sin(TAU * pha);
      const lacH = k.lacHong * DO;
      // Đứng lâu thì dồn sang một chân, 5 giây một lần, và liếc quanh mỗi 4 giây (nét của Niamh).
      const donSang = lo(s('don'), k.don && !di && dung > 1.5 && !yen ? Math.sign(Math.sin((dung * Math.PI) / 5)) : 0, 0.9, 0.9, dt) * (k.don ?? 0);
      const liec = lo(s('liec'), k.liec && !di && dung > 2 && !yen ? [0, 1, 0, -1][Math.floor(dung / 2) % 4] : 0, 2.2, 0.8, dt) * (k.liec ?? 0) * DO;
      const lech = -k.lac * lac * sin1 * (1 - chay * 0.5) + kX + donSang;
      const toi = Math.sin(chui - kChui) * cho.hong[1] + kZ;
      const nghiengHong = -lacH * lac * sin1 - nghieng * 0.6 - donSang * 1.6;
      const matHong = than + k.hong * DO * lac * song(0) - van * 0.35;
      // Nằm: ngả cả gốc ra sau quanh gót, dời về giữa. Chân vẫn giải như đang đứng.
      x.goc.quaternion.setFromAxisAngle(A.set(fz, 0, -fx), (-kNam * Math.PI) / 2);
      x.goc.position.set(fx * 0.5 * kNam, 0.1 * kNam, fz * 0.5 * kNam);
      const H = x.hong;
      quat(chui, matHong, nghiengHong, H.quaternion);
      H.position.set(fz * (lech - nghieng * 0.2) + fx * toi, cho.hong[1] + nangH, -fx * (lech - nghieng * 0.2) + fz * toi);

      // Bàn chân.
      vuaCham = 0;
      const dai = (cham * h.dai) / cao;
      const [hx, hz] = v > 0.05 ? [pl.vx / v, -pl.vz / v] : [fx, fz];
      const matChan = than;
      const viTri = {};
      let thieu = 0; // hông phải hạ thêm bao nhiêu để chân trụ còn với tới
      for (const [ten, lechP, ben] of BEN) {
        const [nc, kia] = [n[ten], chan[ten === 'P' ? 'T' : 'P']];
        const rong = Math.abs(nc.hong.x) * (di ? k.rong : k.rongDung);
        const yaw = matChan + ben * k.mui * DO;
        const truoc = di ? dai * P('truoc') + toi : 0;
        const ngang = [Math.cos(matChan) * ben * rong, -Math.sin(matChan) * ben * rong];
        const mui = (a) => [Math.sin(a) * nc.mz, Math.cos(a) * nc.mz];
        const dich = [ngang[0] + hx * truoc + mui(yaw)[0], ngang[1] + hz * truoc + mui(yaw)[1]]; // chỗ đặt khớp ngón, so với người
        const c = (chan[ten] ??= {});
        const p = (pha + lechP) % 1;
        const hetNhip = c.theoGiay === false && p < c.p - 0.5; // nhịp vừa quay vòng: chân đang trên không phải đặt xuống, kể cả khi nó nhấc ngay đầu nhịp
        c.p = p;
        if (nhay) Object.assign(c, { tru: true, bx: px + dich[0], bz: pz + dich[1], yaw, tuoi: 1, got: 0, g: 0, co: coChan(nc, dich[0], dich[1], yaw, 0, V3()) });
        const [rx, rz] = [c.bx - px - mui(c.yaw)[0], c.bz - pz - mui(c.yaw)[1]]; // chỗ dưới cổ chân so với người
        const doc = rx * hx + rz * hz;
        if (c.tru) {
          const saiYaw = Math.abs(gan(yaw - c.yaw));
          const xa = Math.hypot(rx - ngang[0], rz - ngang[1]);
          if (di ? p >= cham || xa > 0.31 || c.qua : ((xa > 0.045 || saiYaw > 0.5) && kia?.tru !== false) || c.qua) {
            Object.assign(c, { tru: false, tu: c.co.clone(), tuYaw: c.yaw, tuG: c.g, dui0: c.dui ?? 0, goi0: Math.PI - (c.goi ?? Math.PI), /* c.goi là góc trong */ nhac: di ? Math.min(p, 0.9) : 0, giay: 0, theoGiay: !di, dai: di ? 1 : tron(0.17, 0.13, kep(saiYaw, 0, 1)) });
          }
        }
        if (!c.tru) {
          c.giay += dt;
          if (c.theoGiay === di) Object.assign(c, { theoGiay: !di, tu: c.co.clone(), tuYaw: c.yaw, tuG: c.g, giay: 0, dai: 0.17, nhac: Math.min(p, 0.9) }); // đang nhấc thì đi tiếp hay dừng lại
          const u = kep(c.theoGiay ? c.giay / c.dai : hetNhip || p < c.nhac - 0.02 ? 1 : (p - c.nhac) / Math.max(0.05, 1 - c.nhac), 0, 1);
          const gCham = c.theoGiay ? 0 : -P('mui');
          c.u = u;
          const cuoi = coChan(nc, dich[0], dich[1], yaw, gCham * Math.min(1, manh * 1.3), D);
          // Rời đất và chạm đất cùng vận tốc với sàn, nên chân không khựng ở hai đầu.
          const giay = c.theoGiay ? c.dai : ((1 - c.nhac) * h.dai) / Math.max(v, 0.2);
          const [mx, mz] = [vx, vz].map((q) => -q * giay * 0.75);
          const [u2, u3] = [u * u, u * u * u];
          const her = (a, b, t) => (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * t + (3 * u2 - 2 * u3) * b + (u3 - u2) * t;
          const cong = c.theoGiay ? k.nhac * 0.9 * Math.sin(Math.PI * u) : (tron(k.nhac * Math.sin(Math.PI * u ** 0.85), k.nhac * 1.5 * Math.sin(Math.PI * u) + 0.075 * Math.sin(Math.PI * u ** 0.62), chay)) * tron(0.6, 1, manh);
          c.co.set(her(c.tu.x, cuoi.x, mx), tron(c.tu.y, cuoi.y, em(u)) + cong, her(c.tu.z, cuoi.z, mz));
          c.yaw = c.tuYaw + gan(yaw - c.tuYaw) * em(u * 1.15);
          // Chân thu dẫn từ hông: hòa vào góc FK ở đầu, trả về đích IK ở phần tư cuối.
          c.fk = c.theoGiay ? 0 : em(u / 0.2) * (1 - em((u - 0.75) / 0.25)) * Math.min(1, manh * 1.3);
          const mau = tron(theo(CHAN_DI, u), theo(CHAN_CHAY, u), chay);
          c.g = c.theoGiay ? tron(c.tuG, 14 * Math.sin(Math.PI * u), em(u * 2)) : tron(c.tuG, mau, em(u / 0.25));
          c.gap = c.g * (1 - em(u * 3));
          if (u >= 1) { Object.assign(c, { tru: true, bx: px + dich[0], bz: pz + dich[1], yaw, tuoi: 0, got: Math.min(0, c.g) }); if (di) vuaCham += 1; }
        } else {
          c.tuoi += dt;
          // Xoay quá thì cả bàn chân xoay trên khớp ngón, chỗ chạm sàn vẫn đứng yên.
          const du = gan(matHong + ben * k.mui * DO - c.yaw);
          const xoayThem = du - kep(du, -0.7, 0.7);
          c.yaw += xoayThem;
          const got = c.got * (1 - em(c.tuoi / 0.09)); // gót chạm rồi lăn xuống
          const nhacGot = di ? P('got') * em((-0.02 - doc) / 0.25) ** 1.15 : kep(Math.abs(xoayThem) * 200, 0, 12);
          c.g = got < -0.5 ? got : nhacGot;
          c.gap = Math.max(0, c.g);
          c.fk = 0;
        }
        // Đang trụ thì tìm góc bàn chân nhỏ nhất mà chân vẫn với tới hông.
        if (c.tru) {
          A.copy(nc.hong).sub(B.set(...cho.hong)).applyQuaternion(H.quaternion).add(H.position);
          const hong = [A.x, A.y, A.z];
          const L = nc.l1 + nc.l2;
          for (let i = 0; ; i++) {
            coChan(nc, c.bx - px, c.bz - pz, c.yaw, c.g, c.co);
            const nganh = Math.hypot(c.co.x - hong[0], c.co.z - hong[2]);
            const voi = (tam) => c.co.y + Math.sqrt(Math.max(0, (L * tam) ** 2 - nganh ** 2));
            // Cuối pha trụ chỉ cho với tới P('dap') phần chân, để gối gập lúc đạp.
            const toiDa = voi(di ? tron(1.035, P('dap'), em(kep(-doc / 0.15, 0, 1))) : 1.035);
            if (hong[1] <= toiDa || i > 14 || c.g < 0 || doc > 0.03) { thieu = Math.max(thieu, hong[1] - toiDa); c.qua = hong[1] - voi(1.035) > 0.03; break; } // qua: với không tới nữa thì khung sau nhấc chân
            c.g += 2.5;
            c.gap = c.g;
          }
        }
        viTri[ten] = c;
      }
      H.position.y -= lo(s('thieu'), kep(thieu, 0, 0.05), 9, 1, dt);

      // Giải hông, gối, cổ chân, mũi chân.
      for (const [ten, , ben] of BEN) {
        const [c, nc] = [viTri[ten], n[ten]];
        const hong = A.copy(nc.hong).sub(B.set(...cho.hong)).applyQuaternion(H.quaternion).add(H.position).clone();
        if (c.fk > 0) {
          const u = c.u;
          const dui = u < 0.72 ? tron(c.dui0, P('dui') * DO, em(u / 0.72)) : tron(P('dui') * DO, P('dui') * DO * 0.8, em((u - 0.72) / 0.28));
          const gap = u < 0.42 ? tron(c.goi0, P('goi') * DO, em(u / 0.42)) : tron(P('goi') * DO, 14 * DO, em((u - 0.42) / 0.58));
          const [tx, tz] = [hx, hz]; // hướng đi
          const toiTruoc = nc.l1 * Math.sin(dui) + nc.l2 * Math.sin(dui - gap);
          const lech = (c.co.x - hong.x) * tx + (c.co.z - hong.z) * tz;
          const them = (toiTruoc - lech) * c.fk;
          c.co.x += tx * them;
          c.co.z += tz * them;
          c.co.y = Math.max(tron(c.co.y, hong.y - nc.l1 * Math.cos(dui) - nc.l2 * Math.cos(dui - gap), c.fk), cho[`banChan${ten}`][1]);
        }
        // Hông đang quay mà chân còn ghim chỗ cũ thì kéo bàn chân về đúng phía của nó.
        const [ux, uz] = [Math.cos(matHong), -Math.sin(matHong)];
        const sang = ((c.co.x - H.position.x) * ux + (c.co.z - H.position.z) * uz) * ben;
        const thieuSang = Math.abs(nc.hong.x) * (di ? k.rong : k.rongDung) * CHAN_HEP - sang;
        if (thieuSang > 0) {
          c.co.x += ux * ben * thieuSang; c.co.z += uz * ben * thieuSang;
          const kia = viTri[ten === 'P' ? 'T' : 'P'];
          // Chân trụ bị kéo thì khung sau nhấc lên bước. Đang đi mà chân kia trên không thì thành cú nhảy xoay người, đứng yên thì chờ để luôn còn một chân trên sàn.
          if (c.tru && (di || (kia.tru && !kia.qua))) c.qua = true;
        }
        const toiCo = c.co.clone().sub(hong);
        const L = toiCo.length();
        const gian = kep(L / ((nc.l1 + nc.l2) * 0.9985), 1, 1.05); // duỗi hết thì giãn tối đa 5%, mắt không thấy
        const [l1, l2] = [nc.l1 * gian, nc.l2 * gian];
        const xa = Math.min(L, (l1 + l2) * 0.9995);
        const matGoi = matHong + kep(gan(c.yaw - matHong), -0.9, 0.9) * 0.6 + ben * 0.02;
        const truoc = V3().set(Math.sin(matGoi), 0.0001, Math.cos(matGoi));
        toiCo.normalize();
        const cosA = kep((l1 * l1 + xa * xa - l2 * l2) / (2 * l1 * xa), -1, 1);
        const vuong = truoc.clone().addScaledVector(toiCo, -truoc.dot(toiCo)).normalize();
        const goi = toiCo.clone().multiplyScalar(cosA * l1).addScaledVector(vuong, Math.sqrt(1 - cosA * cosA) * l1);
        const ong = toiCo.multiplyScalar(xa).sub(goi);
        const qD = huong(goi, truoc, new T.Quaternion()).multiply(nc.q1).clone();
        const qO = huong(ong, truoc, new T.Quaternion()).multiply(nc.q2).clone();
        x[`dui${ten}`].quaternion.copy(q1.copy(H.quaternion).invert()).multiply(qD);
        x[`ongChan${ten}`].quaternion.copy(qD).invert().multiply(qO);
        x[`ongChan${ten}`].position.copy(nc.goi).multiplyScalar(gian);
        x[`banChan${ten}`].position.copy(nc.co).multiplyScalar(gian);
        quat(c.g * DO, c.yaw, 0, q2);
        x[`banChan${ten}`].quaternion.copy(q1.copy(qO).invert()).multiply(q2);
        x[`muiChan${ten}`].rotation.set(-(c.gap ?? 0) * DO, 0, 0);
        c.dui = Math.atan2(goi.x * fx + goi.z * fz, -goi.y); // đùi đưa ra trước bao nhiêu, cho vạt áo
        c.goi = Math.acos(kep((l1 * l1 + l2 * l2 - xa * xa) / (2 * l1 * l2), -1, 1));
      }

      // Cột sống: lực từ hông đi lên, đốt trên trễ hơn đốt dưới. Vai xoay ngược hông.
      const treP = (k.treThan * v) / h.dai; // trễ tính theo pha
      const vai = -k.vai * DO * lac;
      const lun = lac * tron(0.02, 0.035, chay); // chạm đất thì lưng chùng một chút
      const gapLung = lun * Math.cos(TAU * (buoc - 0.2 - treP * 2));
      const thang = -chui * 0.1;
      const cuiM = lo(s('cui'), tay * 0.02, 3.5, 0.8, dt) + kLung;
      const xoayP = (vai * song(0.02) - k.hong * DO * lac * song(0) + vanThan) / 3;
      const roll = (lacH * lac * sin1 + nghieng * 0.35 + donSang * 1.6) / 2;
      quat(nguc * 0.3 + gapLung * 0.4 + thang + cuiM * 0.4, xoayP * 0.7 + van * 0.35, roll, x.song1.quaternion);
      quat(nguc * 0.35 + gapLung * 0.4 + cuiM * 0.35 - tho * 0.006, xoayP + van * 0.5 + kVan * 0.5, roll + (nghieng2 - nghieng) * 0.4, x.song2.quaternion);
      quat(nguc2 * 0.35 + gapLung * 0.3 + cuiM * 0.25 - tho * 0.014, xoayP * 1.3 + van * 0.5 + kVan * 0.5, -(0.012 * lac * Math.sin(TAU * (pha - treP))), x.song3.quaternion);
      x.song3.scale.set(1 + tho * 0.006, 1, 1 + tho * 0.014);

      const bu = (-bobH * (1 - P('dau')) * manh) / 4;
      for (const t of ['song1', 'song2', 'song3', 'co']) x[t].position.y = (x[t].userData.y ??= x[t].position.y) + bu;

      // Đầu: giữ gần đứng yên khi thân lắc, quay tới hướng muốn đi trước thân.
      const nhinDau = lo(s('nhin'), kep(con, -0.95, 0.95) + kep(quay * 0.02, -0.15, 0.15) + liec, k.dauTruoc, 0.72, dt);
      q3.copy(H.quaternion).multiply(x.song1.quaternion).multiply(x.song2.quaternion).multiply(x.song3.quaternion);
      quat(chui * 0.45 - k.cam * DO * (1 - tay * 0.5) + (dauLac - nguc2) * 0.9 + dauLac * 0.45 + gapLung * 0.3 - tho2 * 0.01 + cuiM * 0.5 + kDau + kChui * 0.55 * (1 - kNam), mat + nhinDau - van * 0.25 + kNhin, -nghieng2 * 0.35 + 0.006 * lac * sin1 + kep(nhinDau * 2, -1, 1) * (k.nghiengDau ?? 0) * DO, q2);
      q1.copy(q3).invert().multiply(q2); // góc đầu so với ngực, chia cho cổ và đầu
      x.co.quaternion.identity().slerp(q1, 0.42);
      x.dau.quaternion.copy(q2.copy(x.co.quaternion).invert()).multiply(q1);

      // Tay: đung đưa từ vai, khuỷu rồi cổ tay trễ dần. Bưng hàng hay thao tác thì theo dáng gốc.
      const bam = lo(s('bam'), tay > 0.05 ? 1 : 0, 4, 0.85, dt);
      const vung = tron(k.vungDi, k.vungChay, chay) * DO * lacTay;
      const gapTay = tron(9, P('gap'), manh) * DO;
      const nhipGiay = v / h.dai; // vòng mỗi giây, để đổi giây trễ ra pha
      for (const [ten, lechP, ben] of BEN) {
        const pt = pha + lechP;
        const sg = Math.cos(TAU * (pt - 0.035));
        const lechVai = ben * van * 0.5;
        // Bả vai: đưa theo tay, nhô lên khi hít vào và lúc chân chạm đất.
        quat(0, sg * 0.16 * lacTay * -ben, ben * (0.02 * tho2 + 0.16 * kSiet + 0.03 * lac * Math.cos(TAU * (buoc - 0.3)) - 0.02 * chay * manh), x[`baVai${ten}`].quaternion);
        const om = ten === 'P' ? k.ghimP ?? 1 : 1;
        const vaiX = vung * om * (sg + 0.12 * Math.cos(2 * TAU * (pt - 0.1))) - 0.06 * manh + tron(0, 0.14, chay) * manh + tha * 0.8 + lechVai + tho2 * 0.012;
        const xoe = k.xoeTay * DO * (1 - 0.3 * chay * manh) + xoeThem + 0.02 * tho2 + 0.02 * lacTay * Math.cos(TAU * 2 * (pt - 0.1));
        const khuyu = -tron(9 * DO, gapTay, om) + Math.cos(TAU * (pt - 0.035 - P('tre') * nhipGiay)) * (P('doi') / 2) * DO * lacTay * om + Math.min(0.12, tha * 0.7) - xoeThem * 0.8;
        const w = kep(bam, 0, 1);
        quat(tron(vaiX, d[`vai${ten}`], w), tron(-ben * 0.1, 0, w), tron(ben * xoe, ben * (d.dang + d[`dang${ten}`] + 0.12), w), x[`canhTay${ten}`].quaternion);
        x[`cangTay${ten}`].rotation.set(Math.min(-0.02, tron(khuyu, d[`khuyu${ten}`], w)), 0, 0);
        const coTay = lacTay * 0.2 * Math.cos(TAU * (pt - 0.035 - (P('tre') + P('tre2')) * nhipGiay)) + tha * 0.6;
        x[`banTay${ten}`].rotation.set(tron(coTay - 0.05, 0, w), 0, tron(-ben * 0.1, 0, w));
        x[`ngon${ten}`].rotation.set(0, 0, -ben * (0.12 + 0.1 * chay * manh)); // nắm hờ, chạy thì nắm chặt hơn
      }

      if (x.toc1) { // tóc dài: đốt dưới trễ hơn đốt trên, chỉ hất ra sau, không cắt vào lưng
        const gocDau = e.setFromQuaternion(q1, 'YXZ');
        const [cuiD, quayD] = [gocDau.x, gocDau.y];
        const hat = kep((v - 0.8) / 4, 0, 1) * 0.24;
        let tong = 0;
        [1.25, 0.55, -0.3, -0.65].forEach((phan, i) => {
          const [tx, tz] = [s(`tocx${i}`), s(`tocz${i}`)];
          tx.v += (dvT * 1.8 + Math.abs(dq) * 0.12) * nhe;
          tz.v += (dvN * 1.8 - dq * 0.4) * nhe;
          const lx = lo(tx, (i ? 0 : 0.035) + hat * phan + lac * (0.02 + 0.03 * i) * Math.sin(TAU * 2 * pha - 0.9 * i), 2.9 - 0.42 * i, 0.32, dt);
          const lz = kep(lo(tz, -quay * 0.012 * nhe + lac * (0.03 + 0.03 * i) * Math.sin(TAU * pha - 0.6 - 0.85 * i), 2.4 - 0.32 * i, 0.28, dt), -0.32, 0.32);
          const g = kep(lx, -tong, 0.44 - tong);
          tong += g;
          x[`toc${i + 1}`].rotation.set(g - (i ? 0 : cuiD * 0.8), i ? 0 : -quayD * 0.55, lz);
        });
      }
      doMem(T, s, m, { dy: cuY === null || nhay ? 0 : H.position.y - cuY, dv: [dvT, dvN], quay, dt, nhe });
      cuY = H.position.y;
      // Bưng: hai bàn tay áp hai bên thùng thật. Thùng nhún trễ sau hông.
      const nhunThung = lo(s('thung'), (H.position.y - cho.hong[1]) * cao, 3.2, 0.5, dt);
      hang = k.thung && { truoc: k.thung.truoc, cao: k.thung.cao + nhunThung };
      if (k.thung && bam > 0.01) {
        m.goc.updateMatrixWorld(true);
        const [tx, ty, tz] = k.thung.tay.map((q) => q / cao);
        const w = em(bam);
        for (const [ten, , ben] of BEN) {
          const vaiX = m.khop[`vai${ten}`];
          const [nx, nz] = [Math.sin(than + vanThan), Math.cos(than + vanThan)]; // thùng ở trước ngực, không trước chân
          const dich = V3().set(nx * tz + nz * ben * tx, ty + nhunThung / cao, nz * tz - nx * ben * tx);
          datTay(m, ten, vaiX.parent.worldToLocal(m.goc.localToWorld(dich)), V3().set(ben * 0.8, -0.8, -0.5), w);
        }
      }
      dien?.datTay(m);
      datPhu(m);
      m.goc.updateMatrixWorld(true);
      lacTreo(T, s, m, k.treo, pl, [fx, fz], dt, nhe, nhay, (ten, b, doc, ngang) => {
        const ben = ten.at(-1);
        const dui = ben === 'P' || ben === 'T' ? viTri[ben].dui : 0;
        b.rotation.set(Math.min(doc - chui * 0.7 * (1 - kNam), -Math.max(0, dui - 0.2) * 0.5), 0, ngang); // vạt áo rủ thẳng xuống dù hông nghiêng, đùi đưa lên thì hất theo
      });
      return { pha, nang: H.position.y - cho.hong[1], chui, khop: { P: chan.P, T: chan.T } };
    },
  };
}
