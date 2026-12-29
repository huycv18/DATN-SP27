// Sinh vật cắt bộ phận có khớp (GD-149). Dữ liệu của Art ở anh/sinh-vat/, cách ghép ở ban-giao/art/khop-sinh-vat.md.
// Mỗi khung cử động ghép một lần thành canvas riêng rồi đưa qua đường vẽ sprite cũ, nên viền, chớp trắng, tối đêm, lật vẫn như hình tĩnh.
import { MAU_CANVAS } from '../ui/mau.mjs';
import { veUon } from './uon.mjs';
import { MAU } from './mau.mjs';

export const LE = 24; // px ở mật độ tấm nghỉ, chừa cho phần xoay ra ngoài khung
export const SO_KHUNG = 12; // đơn vị chia một vòng cử động của gocKhung
export const SO_CANVAS = 24; // số canvas ghép giữ lại, quá thì bỏ con lâu không vẽ nhất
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
const RUT_NUA = { rangNgoai: [4, 0.92], rangTrong: [-5, 0.85], khucDuoi: [1.5, 1.015], khucGiua: [2.5, 0.98], khucPhai: [-2.5, 0.98], cut: 12 };
const VOT = { rangNgoai: [0, 1.14], rangTrong: [0, 1.15], khucGiua: [-7, 1.07], khucPhai: [7, 1.07], cut: -30 };
const P1 = {
  troi: { giay: 2.4, moc: [{}, { ...THO, dau: [-3, 1, 0, -8] }, {}, { dau: [6, 1, 8, 4], cut: 8 }] },
  troiT: { giay: 2.4, moc: [NHIN_TRAI, { ...THO, dau: [-3, -0.94, 14, -6] }, NHIN_TRAI, { dau: [-8, -0.94, 16, 8], cut: 8 }] },
  // Lấy đà và đánh chạy một lần theo tiến độ của đòn (tienDo): cúi sâu dần, đánh vượt đà rồi mới về.
  bao: { giay: 1, tienDo: true, moc: [{ ...RUT_NUA, dau: [10, 0.98, -7, 17] }, { ...RUT, dau: [20, 0.96, -14, 34] }] },
  baoT: { giay: 1, tienDo: true, moc: [{ ...RUT_NUA, dau: [-10, -0.98, 19, 17] }, { ...RUT, dau: [-20, -0.96, 22, 34] }] },
  danh: { giay: 0.22, tienDo: true, moc: [{ ...VOT, dau: [-28, 1.04, -10, -42] }, { ...GAM, dau: [-20, 1, -6, -24] }] },
  danhT: { giay: 0.22, tienDo: true, moc: [{ ...VOT, dau: [26, -1.04, 22, -42] }, { ...GAM, dau: [16, -1, 19, -24] }] },
  trung: { ...motLan([NGOANH]), moc: [NGOANH, { ...NGOANH, dau: [-20, -0.9, -10, -18] }, NGOANH, NGOANH] },
  // Đổi bên đi qua dáng giữa (GDM): đầu thu bẹp và hạ thấp, mặt cũ rồi mặt mới.
  quay: { giay: 0.09, moc: [{ ...RUT, dau: [0, 0.5, 5, 26] }] },
  quayT: { giay: 0.09, moc: [{ ...RUT, dau: [0, -0.5, 11, 26] }] },
};
// Pha 2. Vỏ bật quanh bản lề (co âm), lõi và vết nứt chỉ hiện khi vỏ mở.
// Rình lúc rảnh (GD-167): thân hạ thấp, đuôi dựng, hai càng trước sau thay nhau cào sàn. Càng bù ngược độ hạ để mũi vẫn ở sàn.
const rinh = (a, b, song) => ({
  than: [8, 1, 0, 14], dau: [4, 1, -4, 8], dot1: 16 + song, duoi1: 22 + song, duoi2: 25 + song, duoi3: 30 + song,
  c1Goc: [a[0], 1, 0, -12], c1Khuyu: a[1], c2Goc: [12, 1, 0, -10], c2Khuyu: 14, c3Goc: [b[0], 1, 0, -12], c3Khuyu: b[1],
});
const [VUON, AN, KEO, NHAC] = [[-26, -22], [-6, -4], [16, 20], [-10, -30]];
const RINH = [rinh(VUON, KEO, -3), rinh(AN, NHAC, 0), rinh(KEO, VUON, 3), rinh(NHAC, AN, 0)];
const LAY_DA = { than: 14, dau: -10, dot1: 18, duoi1: 24, duoi2: 26, duoi3: 30, c1Goc: 38, c1Khuyu: 44, c2Goc: 30, c2Khuyu: 34, c3Goc: 34, c3Khuyu: 30 };
const LAO_P2 = { than: 22, dau: -6, dot1: -16, duoi1: -26, duoi2: -28, duoi3: -20, c1Goc: 42, c1Khuyu: 30, c2Goc: 38, c2Khuyu: 26, c3Goc: 36, c3Khuyu: 34 };
const MO_VO = { voT: [-6, -0.75], voP: [6, -0.8], dau: -8, c1Goc: -28, c2Goc: 18, c3Goc: 30 };
const KHUNG = { than: -10, voT: [-10, -0.85], voP: [10, -0.9], dau: 14, dot1: 16, c1Goc: 30, c1Khuyu: 20, c2Khuyu: -14, c3Khuyu: -10, duoi1: 20, duoi2: 24, duoi3: 26 };
const LOI = ['khoang', 'loi', 'nut1'];
// Gấp rưỡi LAY_DA, chặn ở tầm khớp của tấm pha 2.
const SAU = { than: 20, dau: -14, dot1: 22, duoi1: 28, duoi2: 30, duoi3: 35, c1Goc: 45, c1Khuyu: 50, c2Goc: 40, c2Khuyu: 49, c3Goc: 40, c3Khuyu: 44 };
const HAM = { than: -8, dau: 10, c1Goc: -35, c1Khuyu: -30, c2Goc: 34, c2Khuyu: 20, c3Goc: -36, c3Khuyu: -24, duoi1: -20, duoi2: -24, duoi3: -26 };
const LOI_TRUNG = [...LOI, 'nut2', 'nut3']; // bộ phận chớp trắng khi lõi mất máu
const LAO_VOT = { ...LAO_P2, than: 28, duoi1: -32, duoi2: -34, duoi3: -26, c1Goc: 50, c2Goc: 46, c3Goc: 44 };
// Vỡ tổ và chết (Art soi bản 132, GDM chốt): dựng bằng bộ phận hai pha, không thay cả con bằng một tranh đứng im.
const GAM_P2 = { than: -16, dau: -14, dot1: -14, duoi1: -22, duoi2: -26, duoi3: -30, c1Goc: -40, c1Khuyu: -24, c2Goc: 34, c2Khuyu: 20, c3Goc: -36, c3Khuyu: -24 };
const GAM_VOT = { than: -18, dau: -16, dot1: -16, duoi1: -25, duoi2: -30, duoi3: -34, c1Goc: -42, c1Khuyu: -28, c2Goc: 39, c2Khuyu: 23, c3Goc: -41, c3Khuyu: -28 };
const CHET = [...LOI, 'nut1', 'nut2', 'nut3'];
export const GIAY_CHET = 1.5; // khựng, vỏ bung, lõi vỡ, rũ từ đầu tới đuôi rồi mới thành xác
export const GIAY_LOI_VO = 0.6;
// Tổ: đầu ngửa gầm rồi ba khúc thân nới ra từng khúc.
const NGUA = { dau: [-20, 1.06, -8, -55], rangNgoai: [-8, 1.14], rangTrong: [12, 1.15], cut: -30 };
const NGUA_T = { ...NGUA, dau: [20, -1.06, 22, -55] };
const NOI1 = { khucGiua: [-14, 1.05, -22, -16], loi: [0, 0.01], napLoi: [0, 0.01] }; // lõi trong tấm co mất, trụ lõi thật đã ở sau. Đế (de) giữ: ẩn thì lòi mảng chưa vẽ
const NOI2 = { ...NOI1, khucPhai: [14, 1.05, 24, -10] };
const NOI3 = { ...NOI2, khucDuoi: [-10, 1.04, 0, 22], khucSau: [8, 1.03, 8, -16] };
const toTu = (ngua) => ({
  vo: { giay: 0.25, tienDo: true, moc: [{ ...ngua, rangNgoai: [-10, 1.15] }, ngua] },
  noi: { giay: 0.7, tienDo: true, moc: [ngua, { ...ngua, ...NOI1 }, { ...ngua, ...NOI2 }, { ...ngua, ...NOI3 }] },
});
const [TO, TO_T] = [toTu(NGUA), toTu(NGUA_T)];
Object.assign(P1, { vo: TO.vo, noi: TO.noi, voT: TO_T.vo, noiT: TO_T.noi });
// Chết: khựng, bung hết vỏ, rồi rũ dần từ đầu tới đuôi.
const VO_BUNG = { ...KHUNG, than: -14, dau: -18, voT: [-27, 1.12], voP: [27, 1.12], c1Goc: -40, c2Goc: 30, c3Goc: -34, duoi1: -20, duoi2: -26, duoi3: -30 };
const RU1 = { ...VO_BUNG, dau: 34, than: 8 };
const RU2 = { ...RU1, than: 30, c1Goc: 50, c1Khuyu: 40, c2Goc: 30, c3Goc: 44 };
const RU3 = { ...RU2, dot1: -10, duoi1: 24 };
const RU4 = { ...RU3, duoi2: 30, duoi3: 30 };
const P2 = {
  gam: { giay: 0.18, tienDo: true, moc: [GAM_VOT, GAM_P2] },
  sung: { giay: 1, moc: [KHUNG], hien: CHET },
  bung: { giay: 1, moc: [VO_BUNG], hien: CHET },
  ru: { giay: 0.9, tienDo: true, moc: [VO_BUNG, RU1, RU2, RU3, RU4], hien: CHET },
  troi: { giay: 2.2, moc: RINH },
  bao: { giay: 1, tienDo: true, moc: [nua(LAY_DA), { ...LAY_DA, duoi3: 34 }] },
  lao: { giay: 0.25, tienDo: true, moc: [LAO_VOT, LAO_P2] },
  // Cú đâm vách: thu người sâu hơn hẳn cú hãm, ghìm yên ở mốc cuối (GD-164).
  baoVach: { giay: 1, tienDo: true, moc: [LAY_DA, SAU, SAU] },
  // Cú hãm sắp tới vách: ba càng phóng ra chống.
  ham: { giay: 1, tienDo: true, moc: [LAO_P2, HAM] },
  // Mở vỏ và khựng: đuôi và đầu đung đưa rõ để không đứng im.
  mo: { giay: 0.9, moc: [{ ...MO_VO, duoi1: 10, duoi2: 12, duoi3: 14, dau: -14 }, { ...MO_VO, c1Goc: -20, c2Goc: 10, c3Goc: 22, duoi1: -6, duoi2: -8, duoi3: -8, dau: 0 }], hien: LOI },
  khung: { giay: 1.2, moc: [KHUNG, { ...KHUNG, than: -4, duoi1: 12, duoi2: 14, duoi3: 16, dau: 4 }], hien: [...LOI, 'nut2', 'nut3'] },
};
DANG['BS-1-p1'] = P1;
DANG['BS-1-p2'] = P2;

// ---- Skitter Ray và Arc Eel: dải uốn (bộ phận tên đuôi Dai), góc từng khúc cộng dồn. Số lấy từ DANG của Art. ----
const lat2 = (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.map((g) => -g)]));
const song = (n, bien, pha) => Array.from({ length: n }, (_, i) => +(bien * Math.sin(2 * Math.PI * (pha - i / n))).toFixed(1));
const boi = (bien) => [0, 0.25, 0.5, 0.75].map((pha) => ({ thanDai: song(10, bien, pha) }));
const VAY = { vayTDai: [6, 10, 14, 12, 8], vayPDai: [-4, -8, -12, -14, -10, -6], duoiDai: [-4, -6, -6, -4, 0, 4, 6, 6] };
const CANH_G02 = { duoiDai: [-6, 0, 10, 22, 26, 26, 26, 20], vayTDai: [10, 12, 14, 12, 8], vayPDai: [-4, -8, -12, -14, -12, -8] }; // lệch nghỉ của DL-G02-alert
const RE_TRE = { than: -18, duoiDai: [2, 4, 6, 8, 8, 6, 4, 2], vayTDai: [4, 6, 6, 4, 2] };
DANG['DL-G02'] = {
  troi: { giay: 1.6, moc: [{}, VAY, {}, lat2(VAY)] },
  canhGiac: { giay: 0.9, moc: [CANH_G02, { ...CANH_G02, vayTDai: [4, 6, 8, 8, 4], vayPDai: [0, -2, -4, -6, -6, -4] }] },
  hoang: { giay: 0.35, moc: [{ ...RE_TRE, ...VAY, duoiDai: RE_TRE.duoiDai }, { ...RE_TRE, ...lat2(VAY), duoiDai: RE_TRE.duoiDai.map((g) => -g) }] },
  trung: motLan({ than: 14, vayTDai: [-8, -14, -18, -16, -10], vayPDai: [6, 10, 16, 18, 14, 10], duoiDai: [-8, -14, -18, -20, -18, -12, -6, 0] }),
  te: { giay: 1, moc: [{ duoiDai: [4, 7, 10, 12, 13, 12, 10, 6], vayTDai: [-4, -8, -10, -10, -8], vayPDai: [3, 6, 9, 10, 8, 6] }] },
};
// Arc Eel: nghi là 1 lúc cuộn chữ S như tranh, 0 lúc duỗi thẳng để bơi và phóng.
const CAM_DIEN = { mau: MAU_CANVAS.canhDon, bo: ['dau', 'ham'] };
// Lúc trôi: sóng 12 độ trừ bớt một phần dáng nghỉ, con lệch nhịp thì đang duỗi hay đang cuộn khác nhau (Art soi trong game).
const NGHI_LUON = [8, 24, 46, 54, 48, 18, -40, -72, -66, -30];
const TROI_LUON = [[0.15, 0], [0.45, 0.25], [0.75, 0.5], [0.45, 0.75]].map(([bot, pha]) => ({ thanDai: song(10, 12, pha).map((g, i) => +(g - bot * NGHI_LUON[i]).toFixed(1)) }));
DANG['DL-G05'] = {
  troi: { giay: 3.2, moc: TROI_LUON },
  canhGiac: { giay: 1.2, moc: boi(6) },
  hoang: { giay: 0.6, nghi: 0, moc: [{ thanDai: [-14, -8, 10, 24, 20, -4, -26, -26, -4, 22] }, { thanDai: [14, 10, -8, -24, -22, 2, 24, 28, 8, -20] }] },
  bao: { giay: 0.3, nghi: 0, moc: [{ thanDai: [4, 24, 40, 42, 44, 46, 48, 52, 56, 56], ham: -20, dau: -6 }], to: CAM_DIEN },
  danh: { giay: 0.3, nghi: 0, moc: [{ ham: -26, vayNguc: 20, thanDai: [2, 2, -2, -3, 2, 3, 2, -3, -3, 3] }], to: CAM_DIEN },
  trung: { ...motLan({ thanDai: [30, 28, -10, -34, -30, 10, 30, 30, -10, -20] }), nghi: 0 },
  te: { giay: 1, nghi: 0, moc: [{ thanDai: [10, 14, 8, -8, -16, -12, 4, 14, 16, 10] }] },
};
/** Con nào ghép thẳng mỗi khung (hình quá dài để giữ khung sẵn) và phần nới quanh khung, px theo mật độ của rig. */
export const LE_RIENG = { 'DL-G05': [440, 130] };


/** Tấm khớp và dáng của Scrapmaw. trai: đang quay sang trái màn hình. trung: neo vừa bị bắn. doi: giây từ lúc đổi trạng thái. tam: ép tấm lúc mờ chéo. */
export function dangTrum({ state, staggered, exposed }, don, { trai = false, trung = false, quay = Infinity, doi = 0, tam, vuaDam = false, ham = 0 } = {}) {
  const phase = don?.phase;
  if (state === 'transition') {
    if ((tam ?? (doi < 1.2 ? 'p1' : 'p2')) === 'p2') return ['BS-1-p2', doi < 1.85 ? 'gam' : 'troi'];
    return ['BS-1-p1', `${doi < 0.5 ? 'vo' : 'noi'}${trai ? 'T' : ''}`];
  }
  if (state === 'dead') return ['BS-1-p2', doi < 0.3 ? 'sung' : doi < GIAY_LOI_VO ? 'bung' : 'ru'];
  if (state === 'p2') {
    if (staggered || exposed) return ['BS-1-p2', vuaDam ? 'khung' : 'mo']; // dồn người vào vách rồi mới ngửa lên mở vỏ
    return ['BS-1-p2', phase === 'telegraph' ? (don.name === 'scrapmaw_charge_wall' ? 'baoVach' : 'bao') : ham > 0 ? 'ham' : phase === 'active' ? 'lao' : 'troi'];
  }
  if (trung) return ['BS-1-p1', 'trung'];
  if (quay < 0.18) return ['BS-1-p1', (quay < 0.09 ? !trai : trai) ? 'quayT' : 'quay'];
  const d = phase === 'telegraph' ? 'bao' : phase === 'active' ? 'danh' : 'troi';
  return ['BS-1-p1', trai ? `${d}T` : d];
}

const doc = (v = 0) => { const [goc, co = 1, x = 0, y = 0] = [v].flat(); return [goc, co, x, y]; };
/**
 * Góc, độ co và độ dời của mọi bộ phận ở khung i (lẻ được), nối các dáng mốc.
 * Dáng lặp nối bằng Catmull-Rom: liền vận tốc qua mốc giữa, chỉ chậm ở hai đầu hành trình.
 * Đòn, lấy đà, trúng đòn (motLan, tienDo) giữ nhịp dừng ở từng mốc.
 */
export function gocKhung({ moc, motLan: lan, tienDo }, i) {
  const n = moc.length;
  const t = (i / SO_KHUNG) * n;
  const u = t % 1;
  const bon = [-1, 0, 1, 2].map((d) => moc[(Math.floor(t) + d + n) % n]);
  const k = (1 - Math.cos(u * Math.PI)) / 2;
  const noi = lan || tienDo ? (p, q, r) => q + (r - q) * k
    : (p, q, r, v) => q + 0.5 * u * (r - p + u * (2 * p - 5 * q + 4 * r - v + u * (3 * (q - r) + v - p)));
  return Object.fromEntries([...new Set(bon.flatMap(Object.keys))].map((ten) => {
    if (ten.endsWith('Dai')) { // dải uốn: danh sách góc từng khúc
      const ds = bon.map((m) => m[ten] ?? []);
      return [ten, Array.from({ length: Math.max(...ds.map((d) => d.length)) }, (_, j) => noi(...ds.map((d) => d[j] ?? 0)))];
    }
    const ds = bon.map((m) => doc(m[ten]));
    return [ten, ds[0].map((_, j) => noi(...ds.map((d) => d[j])))];
  }));
}

/** Góc mọi bộ phận của một dáng ở pha (số vòng, hoặc tiến độ 0 tới 1 với dáng tienDo). nghiDai: phần dáng nghỉ của dải uốn. */
export function gocCua(ma, dang, pha) {
  const d = DANG[ma][dang];
  const vong = d.tienDo ? Math.min(1, Math.max(0, pha)) * (1 - 1 / d.moc.length) : d.motLan ? Math.min(0.999, Math.max(0, pha)) : ((pha % 1) + 1) % 1;
  return { ...gocKhung(d, vong * SO_KHUNG), nghiDai: [d.nghi ?? 1] };
}

// ---- Nối dáng (Art, GDM): đổi dáng thì trộn từ góc đang vẽ sang dáng mới, không nhảy trong một khung. ----
export function giayNoi(tu, toi) {
  if (toi === 'trung') return 0.04;
  if (toi === 'gam') return 0.08;
  if (toi.startsWith('vo') || toi === 'sung') return 0.1;
  if (toi === 'bung') return 0.08;
  if (toi.startsWith('bao')) return 0.12;
  if (toi.startsWith('danh') || toi === 'lao') return 0.05;
  if (toi === 'mo') return 0.18;
  if (tu === 'mo') return 0.12;
  if (toi === 'khung') return 0.2;
  if (toi.startsWith('quay')) return 0.08;
  if (tu.startsWith('danh') || tu === 'lao') return 0.25;
  return 0.15;
}

/** Trộn hai bộ góc. Độ co đổi dấu (đầu quay mặt) thì nhảy thẳng cho khỏi bẹp, riêng vỏ đi qua 0 vì lật quanh bản lề. */
export function tron(a, b, k) {
  return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((ten) => {
    if (ten.endsWith('Dai')) {
      const [p, q] = [a[ten] ?? [], b[ten] ?? []];
      return [ten, Array.from({ length: Math.max(p.length, q.length) }, (_, n) => (p[n] ?? 0) + ((q[n] ?? 0) - (p[n] ?? 0)) * k)];
    }
    const [p, q] = [a[ten] ?? [0, 1, 0, 0], b[ten] ?? [0, 1, 0, 0]];
    return [ten, p.map((x, n) => (n === 1 && x * q[n] < 0 && !ten.startsWith('vo') ? q[n] : x + (q[n] - x) * k))];
  }));
}

/**
 * Gọi mỗi khung cho một con, nho là trạng thái riêng của nó. Trả bộ góc đã trộn khi đang đổi dáng, null khi đã vào dáng.
 * nho.hien: bộ phận ẩn cần hiện, trong lúc trộn thì gồm cả của dáng cũ (lõi chỉ ẩn khi vỏ khép xong).
 */
export function noiDang(nho, ma, dang, pha, time) {
  if (nho.dang !== undefined && (nho.dang !== dang || nho.ma !== ma)) {
    nho.tu = nho.ma === ma ? (nho.ve ?? gocCua(nho.ma, nho.dang, nho.pha)) : null; // đổi tấm khớp thì không trộn được
    nho.hienTu = nho.tu ? (nho.hien ?? []) : [];
    nho.luc = time;
    nho.giay = giayNoi(nho.dang, dang);
  }
  Object.assign(nho, { ma, dang, pha, hien: DANG[ma][dang].hien });
  const k = nho.tu ? Math.max(0, Math.min(1, (time - nho.luc) / nho.giay)) : 1;
  if (k >= 1) { nho.tu = null; nho.ve = null; return null; }
  nho.hien = [...new Set([...nho.hienTu, ...(nho.hien ?? [])])];
  nho.ve = tron(nho.tu, gocCua(ma, dang, pha), k * k * (3 - 2 * k));
  return nho.ve;
}

/** Cộng chồng lên dáng của Scrapmaw: thở không bao giờ dừng, run ở cuối lúc lấy đà, đuôi vẫy lúc lao. tho, vay: -1 tới 1, rung: độ. */
export function themGoc(goc, ma, { tho = 0, rung = 0, vay = 0 }) {
  const cong = (ten, n, x) => { const v = goc[ten] ?? [0, 1, 0, 0]; goc[ten] = v.map((g, i) => (i !== n ? g : n === 1 ? g * (1 + x) : g + x)); };
  if (ma === 'BS-1-p1') {
    cong('khucGiua', 1, 0.022 * tho); cong('khucPhai', 1, 0.016 * tho); cong('dau', 3, -4 * tho); cong('dau', 0, rung);
  } else {
    for (const [ten, t, v] of [['duoi1', 2, 4], ['duoi2', 3, 5], ['duoi3', 4, 6]]) cong(ten, 0, t * tho + v * vay);
    cong('dau', 0, rung);
    cong('than', 1, 0.012 * tho);
  }
  return goc;
}

/**
 * Vẽ các bộ phận vào c, gốc tọa độ là góc trên trái của khung (mật độ của rig). Cùng phép ghép với rap() trong cat.py.
 * Có ảnh viền thì vẽ hết viền trước rồi mới vẽ ảnh thường. nhuom(b) trả hình thay thế cho bộ phận bị đổi màu, hoặc null.
 */
export function ghepKhop(c, rig, anh, goc, { vien = null, nhuom = null, chop = null, hien = [], sang = 0, nghi = 1 } = {}) { // chop: { bo, muc, hinh } phủ trắng bộ phận trúng đòn // sang: độ sáng cộng thêm của lõi. nghi: phần dáng nghỉ của dải uốn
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
      if (lop === vien && b.doan) continue; // viền của dải uốn: viền ngoài của dan.mjs đã lo, vẽ thêm lượt cắt lát thì nặng (GD-162)
      // co gần hết thì bỏ, vẽ ra chỉ còn một vạch (Art). Dải uốn không có độ co: phần tử [1] là góc khúc hai, đem so là cả cánh đuôi biến mất (GD-162).
      if (!b.doan && Math.abs(goc[b.ten]?.[1] ?? 1) < 0.05) continue;
      const thay = lop === anh && nhuom?.(b);
      c.save();
      if (b.doan) { // dải uốn: chỉ theo bộ phận cha, góc từng khúc do veUon tính
        if (b.cha) bien(ten.get(b.cha));
        veUon(c, b, lop, goc[b.ten], nghi);
        c.restore();
        continue;
      }
      bien(b);
      if (thay) c.drawImage(thay, b.dat[0], b.dat[1]);
      else c.drawImage(lop, x, y, w, h, b.dat[0], b.dat[1], w, h);
      if (lop === anh && chop?.bo.includes(b.ten)) { // ngay sau bộ phận đó, phần che nó vẫn che được
        c.globalAlpha = chop.muc;
        c.drawImage(chop.hinh(b), b.dat[0], b.dat[1]);
        c.globalAlpha = 1;
      }
      if (sang && lop === anh && b.ten === 'loi') {
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = sang;
        c.drawImage(lop, x, y, w, h, b.dat[0], b.dat[1], w, h);
      }
      c.restore();
    }
  }
}

export function createKhop(makeCanvas) {
  const kho = new Map(); // khóa -> canvas ghép của một con, thứ tự chèn là thứ tự dùng gần nhất
  const soCua = new WeakMap(); // mục hình -> số, để hai mục cùng loài không đè nhau
  let soMuc = 0;
  const toMau = (anh, { mau, bo, dam = 0.75 }) => (b) => {
    if (!bo.includes(b.ten)) return null;
    const [x, y, w, h] = b.o;
    const cv = makeCanvas(w, h);
    const c = cv.getContext('2d');
    c.drawImage(anh, x, y, w, h, 0, 0, w, h);
    c.globalCompositeOperation = 'source-atop';
    c.globalAlpha = dam;
    c.fillStyle = mau;
    c.fillRect(0, 0, w, h);
    return cv;
  };
  const mauCu = new WeakMap(); // mục hình -> bộ phận đã phủ màu báo đòn, ghép mỗi khung thì không tô lại
  const nhuomCu = (entry, dang, to) => {
    const nho = mauCu.get(entry) ?? mauCu.set(entry, new Map()).get(entry);
    const tao = toMau(entry.khopAnh, to);
    return (b) => { const khoa = `${dang}|${b.ten}`; if (!nho.has(khoa)) nho.set(khoa, tao(b)); return nho.get(khoa); };
  };
  return {
    /** Ghép thẳng mỗi khung màn: cánh, thân, đuôi mượt cùng nhịp với thân trôi (GD-162). khoa: mỗi con một canvas. */
    song(entry, ma, dang, pha, box, { sang, khoa = '', goc, hien, sam, chop = 0, bo = [] } = {}) { // bo: bộ phận chớp cùng lõi
      const d = DANG[ma][dang];
      const rig = entry.khop;
      const tiLe = entry.pxPerU / rig.pxPerU;
      const w = rig.khung.w * tiLe;
      const [lx, ly] = LE_RIENG[ma]?.map((v) => Math.round(v * tiLe)) ?? (ma === 'BS-1-p2' ? Array(2).fill(Math.round(1.62 * entry.pxPerU)) : ma.startsWith('BS-1') ? [LE_TRUM, LE_TRUM] : [LE, LE]); // phase 2 to gấp 1,67: càng và đuôi vươn xa hơn (GD-167)
      if (!soCua.has(entry)) soCua.set(entry, soMuc += 1);
      const khoaKho = `${soCua.get(entry)}|${khoa}`;
      let canvas = kho.get(khoaKho);
      if (canvas) kho.delete(khoaKho);
      else {
        canvas = makeCanvas(Math.round(w) + lx * 2, Math.round(rig.khung.h * tiLe) + ly * 2);
        canvas.song = true; // dan.mjs: hình đổi từng khung, đừng lấy viền hay bản tối đã nhớ
      }
      kho.set(khoaKho, canvas);
      // shortcut: giữ theo số canvas, màn có hơn SO_CANVAS con khớp cùng lúc thì tạo lại mỗi khung, khi đó nâng số.
      if (kho.size > SO_CANVAS) kho.delete(kho.keys().next().value);
      const c = canvas.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.imageSmoothingQuality = 'high';
      c.translate(lx, ly);
      c.scale(tiLe, tiLe);
      const g = goc ?? gocCua(ma, dang, pha);
      const chopBo = [...LOI_TRUNG, ...bo];
      const trang = chop ? { bo: chopBo, muc: chop, hinh: nhuomCu(entry, 'chop', { mau: MAU.player, bo: chopBo, dam: 1 }) } : null;
      ghepKhop(c, rig, entry.khopAnh, g, { chop: trang, hien: hien ?? d.hien, sang, nghi: g.nghiDai?.[0], vien: entry.khopVien, nhuom: d.to && nhuomCu(entry, dang, d.to) });
      if (sam) { // mỗi con một độ tối, tô thẳng vào canvas cho đỡ một bản sao mỗi khung
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.globalCompositeOperation = 'source-atop';
        c.globalAlpha = sam;
        c.fillStyle = MAU.sky;
        c.fillRect(0, 0, canvas.width, canvas.height);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
      }
      const k = (box.x1 - box.x0) / w;
      return { img: canvas, box: { x0: box.x0 - lx * k, x1: box.x1 + lx * k, y0: box.y0 - ly * k, y1: box.y1 + ly * k } };
    },
  };
}
