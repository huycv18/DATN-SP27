// Sinh vật cắt bộ phận có khớp (GD-149). Dữ liệu của Art ở anh/sinh-vat/, cách ghép ở ban-giao/art/khop-sinh-vat.md.
// Mỗi khung cử động ghép một lần thành canvas riêng rồi đưa qua đường vẽ sprite cũ, nên viền, chớp trắng, tối đêm, lật vẫn như hình tĩnh.
import { MAU_CANVAS } from '../ui/mau.mjs';

export const LE = 24; // px ở mật độ tấm nghỉ, chừa cho phần xoay ra ngoài khung
export const SO_KHUNG = 12; // khung một vòng cử động
export const TRAN_BYTE = 12 * 1024 * 1024; // trần bộ nhớ khung đã ghép, quá thì bỏ khung lâu không dùng nhất
const TRUNG_GIAY = 0.45; // giật ngược ở 0,11 giây, về dáng nghỉ ở 0,34 giây

// Mỗi bộ phận: góc (độ, dương theo chiều kim đồng hồ), hoặc [góc, co ngang, dời x, dời y]. Số khởi đầu lấy từ DANG của Art.
// Driftmoth: GDM cho tăng biên độ, cánh nhấc hết cỡ thì khép còn nửa bề ngang vì ở 50 px mắt đọc độ rộng chứ không đọc góc.
const LEN = { canhTruocT: [28, 0.5], canhTruocP: [-22, 0.52], canhSauT: 11, canhSauP: -11, rauT: -8, rauP: -8 };
const CANH = { canhTruocT: [24, 0.55], canhTruocP: [-19, 0.55], canhSauT: 10, canhSauP: -10, rauT: -7, rauP: -7 };
const NGANG = { canhTruocT: [-7, 0.55], canhTruocP: [10, 0.55], rauT: 5, rauP: 5 };
const XUONG = { canhTruocT: [-42, 0.85], canhTruocP: [42, 0.85], canhSauT: -20, canhSauP: 20, rauT: 14, rauP: 14 };
const HOANG = { than: -17, canhTruocT: [-31, 0.5], canhTruocP: [-7, 0.7], canhSauT: -24, canhSauP: 24, rauT: 30, rauP: 30 };
const GIAT = { than: 24, canhTruocT: 28, canhTruocP: -30, canhSauT: 22, canhSauP: -16, rauT: -34, rauP: -30 };
const TE = { canhTruocT: [-34, 0.42], canhTruocP: [34, 0.42], canhSauT: [10, 0.6], canhSauP: [-10, 0.6], rauT: 30, rauP: -30 };

const CONG = { dot2: 14, dot3: 18, duoi: 24, quat: 26, chan1: 14, chan2: 16, chan3: 18, canhTruoc: -20, canhSau: -14 };
const DUOI = { dot2: -10, dot3: -12, duoi: -16, quat: -20, chan1: -14, chan2: -14, chan3: -14, canhTruoc: 10, canhSau: 8 };
const GIUONG = { than: -16, dau: -6, cangXa: 20, cangGan: 26, dot2: 16, dot3: 20, duoi: 26, quat: 24, canhTruoc: -30, canhSau: -32, rauT: -14, rauP: -14 };
const LAO = { cangXa: -8, cangGan: -10, canhTruoc: 16, canhSau: 14, rauT: 12, rauP: 10, dot2: -4, dot3: -5 };
const BUNG = { than: 14, dau: 12, dot2: -14, dot3: -16, duoi: -20, rauT: -16, rauP: -12, cangGan: -18 };
const CUNG = { dot2: 8, dot3: 12, duoi: 16, quat: 14, canhTruoc: 16, canhSau: 18, chan1: -20, chan2: -18, chan3: -16, cangXa: -16, cangGan: -14, rauT: 14, rauP: 14 };
// Tấm đánh cũ của Sting Krill đổi càng và râu sang vàng cam, giữ dấu đó để đọc được đòn.
const CAM = { mau: MAU_CANVAS.canhDon, bo: ['cangGan', 'cangXa', 'rauT', 'rauP'] };

const nua = (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v / 2]));
const motLan = (moc) => ({ giay: TRUNG_GIAY, motLan: true, moc: [{}, moc, {}, {}] });

/** Dáng của từng con: giay là một vòng, moc là các dáng mốc cách đều, đi vòng. motLan: chạy một lần từ lúc trúng. */
export const DANG = {
  'DL-G01': {
    troi: { giay: 0.55, moc: [LEN, {}, XUONG, {}] },
    canhGiac: { giay: 0.4, moc: [CANH, NGANG] }, // cánh dựng, đập nhanh và hẹp
    hoang: { giay: 0.28, moc: [HOANG, { ...HOANG, canhTruocT: [10, 0.65], canhTruocP: [-29, 0.88] }] }, // bị Tether giữ cũng dùng
    trung: motLan(GIAT),
    te: { giay: 1, moc: [TE] },
  },
  'DL-G04': {
    troi: { giay: 0.7, moc: [CONG, {}, DUOI, {}] },
    canhGiac: { giay: 0.5, moc: [nua(GIUONG), { than: -8, canhTruoc: -10, canhSau: -10 }] },
    bao: { giay: 0.2, moc: [GIUONG, { ...GIUONG, cangGan: 16, cangXa: 12 }], to: CAM },
    danh: { giay: 1, moc: [LAO], to: CAM },
    hoang: { giay: 0.25, moc: [CONG, DUOI] },
    trung: motLan(BUNG),
    te: { giay: 1, moc: [CUNG] },
  },
};

/** Dáng theo trạng thái của một loài. pha là pha đòn (telegraph, active) khi đang đánh. */
export const dangKhop = (ma, state, trung, pha) => {
  if (state === 'stasis') return 'te';
  if (trung) return 'trung';
  if (state === 'flee' || state === 'held') return 'hoang';
  const don = state === 'attack' && { telegraph: 'bao', active: 'danh' }[pha];
  if (don && DANG[ma][don]) return don;
  return state === 'alert' || state === 'attack' ? 'canhGiac' : 'troi';
};

// ---- Scrapmaw (BS-1). Dáng và số lấy từ DANG["BS-1-p1"], ["BS-1-p2"] ở art/C/30-khop-sinh-vat/to_kiem.py. ----
export const LE_TRUM = 96; // càng và đuôi vươn xa hơn Driftlife nhiều
// Pha 1. Đầu nhìn trái là lật ngang (co âm): mọi mốc của một dáng phải cùng dấu, đổi mặt chỉ bằng cách đổi dáng, không thì đầu bẹp giữa chừng.
const THO = { khucGiua: [-3, 1.05, -5, -3], khucPhai: [3, 1.05, 5, -2], khucSau: [0, 1.04, 0, -7], rangTrong: [0, 1.06] };
const NHIN_TRAI = { dau: [-6, -0.94, 16, 4], khucGiua: [-3, 1.03] };
const RUT = { rangNgoai: [8, 0.84], rangTrong: [-10, 0.7], khucDuoi: [3, 1.03], khucGiua: [5, 0.96], khucPhai: [-5, 0.96], cut: 24 };
const GAM = { rangNgoai: [0, 1.1], rangTrong: [0, 1.12], khucGiua: [-5, 1.05], khucPhai: [5, 1.05], cut: -22 };
const NGOANH = { dau: [-14, -0.9, -6, -12], cut: [-28, 1.1], khucPhai: [6, 1.04, 6, 0], rangNgoai: [0, 1.08] };
const P1 = {
  troi: { giay: 2.4, moc: [{}, { ...THO, dau: [-3, 1, 0, -8] }, {}, { dau: [6, 1, 8, 4], cut: 8 }] },
  troiT: { giay: 2.4, moc: [NHIN_TRAI, { ...THO, dau: [-3, -0.94, 14, -6] }, NHIN_TRAI, { dau: [-8, -0.94, 16, 8], cut: 8 }] },
  bao: { giay: 0.24, moc: [{ ...RUT, dau: [20, 0.96, -14, 34] }, { ...RUT, dau: [18, 0.96, -12, 30] }] },
  baoT: { giay: 0.24, moc: [{ ...RUT, dau: [-20, -0.96, 22, 34] }, { ...RUT, dau: [-18, -0.96, 21, 30] }] },
  danh: { giay: 0.3, moc: [{ ...GAM, dau: [-24, 1, -8, -30] }, { ...GAM, dau: [-20, 1, -6, -24], rangTrong: [0, 1.04] }] },
  danhT: { giay: 0.3, moc: [{ ...GAM, dau: [20, -1, 20, -30] }, { ...GAM, dau: [16, -1, 19, -24], rangTrong: [0, 1.04] }] },
  trung: { ...motLan([NGOANH]), moc: [NGOANH, { ...NGOANH, dau: [-20, -0.9, -10, -18] }, NGOANH, NGOANH] },
  // Đổi bên đi qua dáng giữa (GDM): đầu thu bẹp và hạ thấp, mặt cũ rồi mặt mới.
  quay: { giay: 0.09, moc: [{ ...RUT, dau: [0, 0.5, 5, 26] }] },
  quayT: { giay: 0.09, moc: [{ ...RUT, dau: [0, -0.5, 11, 26] }] },
};
// Pha 2. Vỏ bật quanh bản lề (co âm), lõi và vết nứt chỉ hiện khi vỏ mở.
const LEN_P2 = { dot1: 10, duoi1: 14, duoi2: 16, duoi3: 18, c1Goc: -14, c2Goc: 16, c3Goc: -12, c1Khuyu: -14, c2Khuyu: 18 };
const XUONG_P2 = { dot1: -12, duoi1: -18, duoi2: -22, duoi3: -24, c1Goc: 20, c2Goc: -14, c3Goc: 18, c3Khuyu: -16 };
const LAY_DA = { than: 14, dau: -10, dot1: 18, duoi1: 24, duoi2: 26, duoi3: 30, c1Goc: 38, c1Khuyu: 44, c2Goc: 30, c2Khuyu: 34, c3Goc: 34, c3Khuyu: 30 };
const LAO_P2 = { than: 22, dau: -6, dot1: -16, duoi1: -26, duoi2: -28, duoi3: -20, c1Goc: 42, c1Khuyu: 30, c2Goc: 38, c2Khuyu: 26, c3Goc: 36, c3Khuyu: 34 };
const MO_VO = { voT: [-6, -0.75], voP: [6, -0.8], dau: -8, c1Goc: -28, c2Goc: 18, c3Goc: 30 };
const KHUNG = { than: -10, voT: [-10, -0.85], voP: [10, -0.9], dau: 14, dot1: 16, c1Goc: 30, c1Khuyu: 20, c2Khuyu: -14, c3Khuyu: -10, duoi1: 20, duoi2: 24, duoi3: 26 };
const LOI = ['khoang', 'loi', 'nut1'];
const P2 = {
  troi: { giay: 1.2, moc: [LEN_P2, XUONG_P2] },
  bao: { giay: 0.24, moc: [LAY_DA, { ...LAY_DA, than: 11, duoi3: 34 }] },
  lao: { giay: 0.3, moc: [LAO_P2, { ...LAO_P2, duoi2: -20, duoi3: -10 }] },
  mo: { giay: 0.8, moc: [MO_VO, { ...MO_VO, c1Goc: -20, c2Goc: 10, c3Goc: 22, dau: -4 }], hien: LOI },
  khung: { giay: 1.6, moc: [KHUNG, { ...KHUNG, duoi2: 30, duoi3: 32, dau: 16 }], hien: [...LOI, 'nut2', 'nut3'] },
};
DANG['BS-1-p1'] = P1;
DANG['BS-1-p2'] = P2;

/** Tấm khớp và dáng của Scrapmaw. trai: đang quay sang trái màn hình. trung: neo vừa bị bắn. */
export function dangTrum({ state, staggered, exposed }, don, { trai = false, trung = false, quay = Infinity } = {}) {
  const phase = don?.phase;
  if (state === 'p2') return ['BS-1-p2', staggered ? 'khung' : exposed ? 'mo' : phase === 'telegraph' ? 'bao' : phase === 'active' ? 'lao' : 'troi'];
  if (trung) return ['BS-1-p1', 'trung'];
  if (quay < 0.18) return ['BS-1-p1', (quay < 0.09 ? !trai : trai) ? 'quayT' : 'quay'];
  const d = phase === 'telegraph' ? 'bao' : phase === 'active' ? 'danh' : 'troi';
  return ['BS-1-p1', trai ? `${d}T` : d];
}

const doc = (v = 0) => { const [goc, co = 1, x = 0, y = 0] = [v].flat(); return [goc, co, x, y]; };
/** Góc, độ co và độ dời của mọi bộ phận ở khung i, nối các dáng mốc bằng đường cong cho khỏi giật. */
export function gocKhung({ moc }, i) {
  const t = (i / SO_KHUNG) * moc.length;
  const a = moc[Math.floor(t) % moc.length];
  const b = moc[(Math.floor(t) + 1) % moc.length];
  const k = (1 - Math.cos((t % 1) * Math.PI)) / 2;
  return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((ten) => {
    const y = doc(b[ten]);
    return [ten, doc(a[ten]).map((x, n) => x + (y[n] - x) * k)];
  }));
}

/**
 * Vẽ các bộ phận vào c, gốc tọa độ là góc trên trái của khung (mật độ của rig). Cùng phép ghép với rap() trong cat.py.
 * Có ảnh viền thì vẽ hết viền trước rồi mới vẽ ảnh thường. nhuom(b) trả hình thay thế cho bộ phận bị đổi màu, hoặc null.
 */
export function ghepKhop(c, rig, anh, goc, { vien = null, nhuom = null, hien = [], sang = 0 } = {}) { // sang: độ sáng cộng thêm của lõi
  const ten = new Map(rig.boPhan.map((b) => [b.ten, b]));
  const bien = (b) => {
    if (b.cha) bien(ten.get(b.cha));
    const [do_, co, dx, dy] = goc[b.ten] ?? [0, 1, 0, 0];
    const truc = ((b.truc ?? 0) * Math.PI) / 180; // trục co của cánh nằm nghiêng
    c.translate(b.xoay[0] + dx, b.xoay[1] + dy);
    c.rotate(((do_ + (b.nghi ?? 0)) * Math.PI) / 180);
    c.rotate(truc);
    c.scale(co, 1);
    c.rotate(-truc);
    c.translate(-b.xoay[0], -b.xoay[1]);
  };
  const thuTu = rig.boPhan.filter((b) => !b.an || hien.includes(b.ten)).sort((p, q) => p.z - q.z);
  for (const lop of vien ? [vien, anh] : [anh]) {
    for (const b of thuTu) {
      const [x, y, w, h] = b.o;
      const thay = lop === anh && nhuom?.(b);
      c.save();
      bien(b);
      if (thay) c.drawImage(thay, b.dat[0], b.dat[1]);
      else c.drawImage(lop, x, y, w, h, b.dat[0], b.dat[1], w, h);
      if (sang && lop === anh && b.ten === 'loi') {
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = sang;
        c.drawImage(lop, x, y, w, h, b.dat[0], b.dat[1], w, h);
      }
      c.restore();
    }
  }
}

export function createKhop(makeCanvas, tran = TRAN_BYTE) { // tran: số byte, hoặc hàm vì mức hình đổi được trong Cài đặt
  const kho = new Map(); // khóa -> canvas, thứ tự chèn là thứ tự dùng gần nhất
  const ma_ = new WeakMap(); // mục hình -> số, để hai mục cùng loài không đè nhau
  let soMuc = 0;
  let byte = 0;
  const toMau = (anh, { mau, bo }) => (b) => {
    if (!bo.includes(b.ten)) return null;
    const [x, y, w, h] = b.o;
    const cv = makeCanvas(w, h);
    const c = cv.getContext('2d');
    c.drawImage(anh, x, y, w, h, 0, 0, w, h);
    c.globalCompositeOperation = 'source-atop';
    c.globalAlpha = 0.75;
    c.fillStyle = mau;
    c.fillRect(0, 0, w, h);
    return cv;
  };
  const songCu = new WeakMap(); // mục hình -> canvas ghép lại mỗi khung
  const noi = (box, rong, le) => {
    const x = ((box.x1 - box.x0) / rong) * le;
    return { x0: box.x0 - x, x1: box.x1 + x, y0: box.y0 - x, y1: box.y1 + x };
  };
  return {
    /** Scrapmaw chỉ có một con và hình lớn: ghép thẳng mỗi khung, mượt liên tục, không tốn bộ nhớ cho khung sẵn. */
    song(entry, ma, dang, pha, box, sang) {
      const d = DANG[ma][dang];
      const rig = entry.khop;
      const tiLe = entry.pxPerU / rig.pxPerU;
      const w = rig.khung.w * tiLe;
      let canvas = songCu.get(entry);
      if (!canvas) {
        canvas = makeCanvas(Math.round(w) + LE_TRUM * 2, Math.round(rig.khung.h * tiLe) + LE_TRUM * 2);
        canvas.song = true; // dan.mjs: hình đổi từng khung, đừng lấy viền hay bản tối đã nhớ
        songCu.set(entry, canvas);
      }
      const c = canvas.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.imageSmoothingQuality = 'high';
      c.translate(LE_TRUM, LE_TRUM);
      c.scale(tiLe, tiLe);
      const vong = d.motLan ? Math.min(0.999, Math.max(0, pha)) : ((pha % 1) + 1) % 1;
      ghepKhop(c, rig, entry.khopAnh, gocKhung(d, vong * SO_KHUNG), { hien: d.hien, sang });
      return { img: canvas, box: noi(box, w, LE_TRUM) };
    },
    /** Khung đang tới của một con và khung vẽ đã nới đều bốn phía theo LE. pha đếm theo số vòng. */
    khung(entry, ma, dang, pha, box) {
      const d = DANG[ma][dang];
      const vong = d.motLan ? Math.min(0.999, Math.max(0, pha)) : ((pha % 1) + 1) % 1;
      const i = d.moc.length > 1 ? Math.floor(vong * SO_KHUNG) : 0;
      if (!ma_.has(entry)) ma_.set(entry, soMuc += 1);
      const khoa = `${ma_.get(entry)}|${dang}|${i}`;
      let canvas = kho.get(khoa);
      const rig = entry.khop;
      const tiLe = entry.pxPerU / rig.pxPerU;
      const w = rig.khung.w * tiLe;
      if (canvas) kho.delete(khoa);
      else {
        canvas = makeCanvas(Math.round(w) + LE * 2, Math.round(rig.khung.h * tiLe) + LE * 2);
        const c = canvas.getContext('2d');
        c.imageSmoothingQuality = 'high';
        c.translate(LE, LE);
        c.scale(tiLe, tiLe);
        ghepKhop(c, rig, entry.khopAnh, gocKhung(d, i), { vien: entry.khopVien, nhuom: d.to && toMau(entry.khopAnh, d.to) });
        byte += canvas.width * canvas.height * 4;
      }
      kho.set(khoa, canvas);
      for (const [k, cu] of kho) {
        if (byte <= (typeof tran === 'function' ? tran() : tran) || cu === canvas) break;
        kho.delete(k);
        byte -= cu.width * cu.height * 4;
      }
      const le = ((box.x1 - box.x0) / w) * LE;
      return { img: canvas, box: { x0: box.x0 - le, x1: box.x1 + le, y0: box.y0 - le, y1: box.y1 + le } };
    },
  };
}
