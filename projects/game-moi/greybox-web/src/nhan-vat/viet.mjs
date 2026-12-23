// Việt. Số đo theo turnaround-viet.png: 455 px là 1 đơn vị.
import { khungKhop, HAI_BEN, matNguoi, muKinh, canhTay, canhChan, doLung, bangNguc, thatLung, tuiHong } from './than.mjs';

export const cao = 1.0; // u, ho-so-nhan-vat.md
const NHAN = 'cam';
const SO = {
  dau: { y: 0.917 }, lung: [0, 0.715, -0.175],
  tay: { x: 0.168, y: 0.768, tren: 0.183 },
  chan: { x: 0.05, y: 0.45, dui: 0.197 },
};
const HONG = [[0.575, 0.072], [0.54, 0.084], [0.49, 0.103], [0.45, 0.103], [0.41, 0.075], [0.4, 0.02]];
const DUI = [[0.03, 0.046], [0, 0.055], [-0.06, 0.055], [-0.12, 0.047], [-0.17, 0.038], [-0.205, 0.036]];
const ONG = [[0.01, 0.036], [-0.045, 0.036], [-0.1, 0.029], [-0.17, 0.022], [-0.185, 0.022]];
const GIAY = { y: -0.253, r: 0.034, dai: 0.12 };

export function dung(k, bo) {
  const tram = bo === 'tram'; // không mũ thì đầu cao tới đỉnh
  const khop = khungKhop(k, tram ? { ...SO, dau: { y: 0.932 } } : SO);
  matNguoi(k, khop.dau, { da: 'daViet', toc: 'tocViet', mayDay: 0.0055, ...(tram && { r: 0.045, cao: 0.053 }) });
  (tram ? doTram : doNgoai)(k, khop);
  return { khop, cao, tayNghi: 0.05 };
}

function doNgoai(k, khop) {
  const { than, dau, lung } = khop;
  muKinh(k, dau, { r: 0.082, nhan: NHAN });
  k.dat(than, k.tien([[0.565, 0.073], [0.61, 0.083], [0.67, 0.118], [0.735, 0.132], [0.79, 0.112], [0.84, 0.055]], { sz: 0.78 }), 'vai');
  k.dat(than, k.tien(HONG, { sz: 0.82 }), 'vai');
  thatLung(k, than, HONG, 0.527, 0.562, 0.82, 0.077);
  tuiHong(k, than, [-0.088, 0.422, 0.066], 0.062, 0.084, 0.53);
  k.dat(than, k.khanVai({ cao: 0.852, r0: 0.058, ngang: 0.182, truoc: 0.128, sau: 0.09, vai: 0.79, mui: 0.095 }), NHAN);
  k.dat(than, k.kyHieu('tam-giac', 0.04, 0.0075), 'vai', [0, 0.775, 0.133], { xoay: [-0.42, 0, 0], phang: true });
  bangNguc(k, than, { cho: [0.016, 0.66, 0.104], w: 0.112, h: 0.074, nhan: NHAN });
  for (const [ten, s] of HAI_BEN) {
    k.dat(than, k.hop(0.032, 0.15, 0.17, 0.5), 'navy', [s * 0.112, 0.725, 0]);
    canhTay(k, khop, ten, {
      tren: [[0.03, 0.02], [0.015, 0.045], [-0.04, 0.068], [-0.09, 0.07], [-0.14, 0.052], [-0.19, 0.038]],
      duoi: [[0.01, 0.037], [-0.045, 0.038], [-0.095, 0.026], [-0.13, 0.021]],
      dai: [['vai', -0.092, -0.068, NHAN], ['vai', -0.187, -0.155, 'navy'], ['khuyu', -0.012, 0.002, 'xam'], ['khuyu', -0.118, -0.104, 'xam', 0.005]],
      banTay: [-0.163, 0.024, 0.042],
    });
    k.dat(khop[`vai${ten}`], k.hop(0.075, 0.022, 0.07, 0.5), 'xam', [s * 0.012, 0.022, 0.006], { xoay: [0, 0, -s * 0.5] });
    canhChan(k, khop, ten, {
      dui: DUI, ong: ONG, goi: [0.056, 0.062, 0.034], giay: GIAY,
      dai: [['hong', -0.128, -0.108, NHAN], ['goi', -0.012, 0.01, 'navy'], ['goi', -0.183, -0.16, NHAN, 0.006]],
    });
  }
  doLung(k, lung, { w: 0.308, h: 0.31, d: 0.18, nhan: NHAN, den: [-0.205, 0.128, -0.02], r: 0.042, dayX: 0.075, ang: { cho: [0.108, 0.157, 0.08], lech: 0.03, cao: 0.1 } });
}

function doTram(k, khop) {
  const { than, dau } = khop;
  k.dat(than, k.tien([[0.82, 0.062], [0.85, 0.05], [0.88, 0.036], [0.92, 0.034]]), 'daViet');
  k.dat(dau, k.cau(0.026), 'tocViet', [0, 0.012, -0.06]);
  k.dat(than, k.tien([[0.56, 0.072], [0.62, 0.082], [0.7, 0.105], [0.78, 0.1], [0.83, 0.06]], { sz: 0.78 }), 'aoLot');
  // Áo khoác phồng, hở giữa ngực.
  const ho = 0.5;
  const mo = { tu: ho, dai: Math.PI * 2 - ho * 2 };
  k.dat(than, k.tien([[0.575, 0.08], [0.63, 0.105], [0.7, 0.15], [0.77, 0.17], [0.83, 0.15], [0.875, 0.085]], { sz: 0.78, ...mo }), 'vai');
  k.dat(than, k.khanVai({ cao: 0.918, r0: 0.062, ngang: 0.178, truoc: 0.13, sau: 0.13, vai: 0.835, mui: 0, ho: 0.42 }), NHAN);
  for (const s of [1, -1]) {
    k.dat(than, k.ong([[s * 0.045, 0.9, 0.055], [s * 0.064, 0.85, 0.1], [s * 0.078, 0.77, 0.115], [s * 0.066, 0.68, 0.106], [s * 0.04, 0.585, 0.07]], 0.009), NHAN);
  }
  k.dat(than, k.hop(0.05, 0.044, 0.01, 0.3), NHAN, [0.108, 0.785, 0.106], { xoay: [-0.1, 0.55, 0] });
  k.dat(than, k.ong([[-0.05, 0.845, 0.075], [-0.02, 0.76, 0.1], [0.02, 0.69, 0.1]], 0.008), 'navy');
  k.dat(than, k.tru(0.027, 0.025), 'xam', [0.02, 0.665, 0.11], { xoay: [Math.PI / 2, 0, 0] });
  k.dat(than, k.cau(0.02, 0.02, 0.008), 'den', [0.02, 0.665, 0.124], { phang: true });
  // Áo buộc ngang hông.
  k.dat(than, k.tien(HONG, { sz: 0.82 }), 'vai');
  k.dat(than, k.vong(0.076, 0.018, 0.8), 'vai', [0, 0.55, 0], { xoay: [Math.PI / 2, 0, 0] });
  k.dat(than, k.cau(0.026, 0.022, 0.02), 'vai', [0.004, 0.548, 0.085]);
  for (const s of [1, -1]) {
    k.dat(than, k.hop(0.036, 0.13, 0.02, 0.5), 'vai', [s * 0.03 + 0.004, 0.48, 0.09], { xoay: [0, 0, s * 0.22] });
    k.dat(than, k.hop(0.04, 0.026, 0.026, 0.5), NHAN, [s * 0.044 + 0.004, 0.418, 0.092], { xoay: [0, 0, s * 0.22] });
  }
  k.dat(than, k.hop(0.15, 0.13, 0.03, 0.6), 'vai', [0, 0.49, -0.068]);
  const tren = [[0.075, 0.02], [0.03, 0.068], [-0.05, 0.088], [-0.11, 0.084], [-0.16, 0.062], [-0.185, 0.045]];
  canhTay(k, khop, 'P', {
    tren, duoi: [[0.02, 0.043], [-0.04, 0.044], [-0.1, 0.03], [-0.15, 0.021]], mauDuoi: 'daViet', mauTay: 'daViet',
    dai: [['vai', -0.183, -0.14, 'vai', 0.012], ['khuyu', -0.14, -0.115, NHAN]], banTay: [-0.185, 0.023, 0.042],
  });
  canhTay(k, khop, 'T', {
    tren, duoi: [[0.02, 0.052], [-0.05, 0.05], [-0.11, 0.04], [-0.135, 0.026]], mauTay: 'daViet',
    dai: [['khuyu', -0.142, -0.112, 'navy']], banTay: [-0.18, 0.023, 0.042],
  });
  k.dat(khop.hongP, k.hop(0.03, 0.12, 0.07, 0.3), 'vai', [-0.05, -0.04, 0.012]);
  k.dat(khop.hongP, k.hop(0.034, 0.03, 0.076, 0.3), 'xam', [-0.05, 0.012, 0.012]);
  k.dat(khop.hongP, k.cau(0.014, 0.032, 0.024), 'navy', [-0.062, -0.03, 0.03]);
  for (const [ten] of HAI_BEN) canhChan(k, khop, ten, { dui: DUI, ong: ONG, giay: GIAY, de: NHAN });
}
