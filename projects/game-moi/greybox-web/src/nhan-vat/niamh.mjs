// Niamh. Số đo theo turnaround-niamh.png: tờ này vẽ cao bằng Việt, ở đây 1 đơn vị là cả người, cao thật ở biến cao.
import { khungKhop, HAI_BEN, matNguoi, muKinh, canhTay, canhChan, doLung, bangNguc, thatLung, tuiHong } from './than.mjs';

export const cao = 0.8; // u, ho-so-nhan-vat.md
const NHAN = 'hong';
const SO = {
  dau: { y: 0.927 }, lung: [0, 0.757, -0.112],
  tay: { x: 0.077, y: 0.79, tren: 0.13 },
  chan: { x: 0.05, y: 0.52, dui: 0.215 },
};
const HONG = [[0.655, 0.047], [0.62, 0.071], [0.57, 0.104], [0.53, 0.104], [0.49, 0.082], [0.475, 0.02]];
const DUI = [[0.03, 0.045], [0, 0.056], [-0.05, 0.052], [-0.1, 0.041], [-0.16, 0.029], [-0.22, 0.023]];
const ONG = [[0.01, 0.023], [-0.05, 0.025], [-0.12, 0.019], [-0.205, 0.014], [-0.225, 0.014]];
const TAY = {
  tren: [[0.012, 0.012], [0, 0.021], [-0.05, 0.021], [-0.1, 0.017], [-0.135, 0.016]],
  duoi: [[0.01, 0.016], [-0.04, 0.0165], [-0.1, 0.012], [-0.115, 0.0115]],
};
const GIAY = { y: -0.305, r: 0.0235, dai: 0.096 };

export function dung(k, bo) {
  const tram = bo === 'tram';
  const khop = khungKhop(k, tram ? { ...SO, dau: { y: 0.933 } } : SO);
  matNguoi(k, khop.dau, { da: 'daNiamh', toc: 'tocNiamh', r: 0.039, cao: tram ? 0.052 : 0.047, mayDay: 0.003 });
  (tram ? doTram : doNgoai)(k, khop);
  return { khop, cao, tayNghi: 0.22 };
}

function doNgoai(k, khop) {
  const { than, dau, lung } = khop;
  muKinh(k, dau, { r: 0.073, nhan: NHAN });
  k.dat(than, k.tien([[0.64, 0.046], [0.69, 0.057], [0.735, 0.073], [0.775, 0.07], [0.81, 0.055], [0.85, 0.03]], { sz: 0.9 }), 'vai');
  k.dat(than, k.tien(HONG, { sz: 0.9 }), 'vai');
  thatLung(k, than, HONG, 0.617, 0.648, 0.9, 0.064);
  tuiHong(k, than, [-0.078, 0.525, 0.07], 0.07, 0.092, 0.62);
  k.dat(than, k.khanVai({ cao: 0.865, r0: 0.045, ngang: 0.098, truoc: 0.083, sau: 0.06, vai: 0.81, mui: 0.055 }), NHAN);
  k.dat(than, k.kyHieu('thoi', 0.02, 0.0055), 'vai', [0, 0.812, 0.089], { xoay: [-0.45, 0, 0], phang: true });
  bangNguc(k, than, { cho: [0.004, 0.728, 0.077], w: 0.074, h: 0.054, nhan: NHAN });
  for (const [ten, s] of HAI_BEN) {
    k.dat(than, k.hop(0.018, 0.1, 0.12, 0.5), 'navy', [s * 0.062, 0.765, 0]);
    canhTay(k, khop, ten, {
      ...TAY, banTay: [-0.143, 0.0155, 0.034],
      dai: [['vai', -0.06, -0.042, NHAN], ['vai', -0.135, -0.095, 'navy'], ['khuyu', -0.018, 0.002, 'navy'], ['khuyu', -0.105, -0.092, 'xam', 0.005]],
    });
    canhChan(k, khop, ten, {
      dui: DUI, ong: ONG, goi: [0.036, 0.048, 0.022], giay: GIAY,
      dai: [['hong', -0.092, -0.076, NHAN], ['goi', -0.01, 0.008, 'navy'], ['goi', -0.228, -0.206, NHAN, 0.006]],
    });
  }
  doLung(k, lung, { w: 0.208, h: 0.22, d: 0.115, nhan: NHAN, den: [-0.122, 0.045, 0.0], r: 0.034, dayX: 0.036, ang: { cho: [0.07, 0.07, 0.035], lech: 0.016, cao: 0.125 } });
}

function doTram(k, khop) {
  const { than, dau } = khop;
  k.dat(than, k.tien([[0.84, 0.022], [0.87, 0.019], [0.915, 0.02]]), 'daNiamh');
  // Tóc buộc sau, dài tới eo.
  k.dat(dau, k.vong(0.016, 0.007), NHAN, [0, 0.008, -0.048], { xoay: [0.2, 0, 0] });
  k.dat(dau, k.ong([[0, 0.008, -0.044], [-0.006, 0.0, -0.075], [-0.022, -0.08, -0.088], [-0.03, -0.18, -0.08], [-0.02, -0.26, -0.086]], 0.024), 'tocNiamh');
  k.dat(dau, k.cau(0.019, 0.05, 0.019), 'tocNiamh', [-0.019, -0.285, -0.086]);
  k.dat(than, k.tien([[0.64, 0.046], [0.66, 0.05], [0.7, 0.056]], { sz: 0.9 }), 'vai');
  const VEST = [[0.678, 0.056], [0.71, 0.064], [0.74, 0.076], [0.78, 0.074], [0.815, 0.062], [0.845, 0.032]];
  k.dat(than, k.tien(VEST, { sz: 0.9 }), 'aoLot');
  k.dat(than, k.dai(VEST, 0.678, 0.686, { sz: 0.9 }), NHAN);
  k.dat(than, k.tien([[0.835, 0.034], [0.86, 0.029], [0.885, 0.028]]), NHAN);
  k.dat(than, k.ong([[0, 0.845, 0.034], [0, 0.79, 0.069], [0, 0.74, 0.072], [0, 0.685, 0.054]], 0.0045), NHAN);
  for (const y of [0.768, 0.71]) k.dat(than, k.hop(0.022, 0.018, 0.01, 0.3), 'xam', [0, y, y > 0.74 ? 0.073 : 0.064]);
  k.dat(than, k.hop(0.032, 0.036, 0.008, 0.3), 'navy', [0.038, 0.782, 0.06], { xoay: [0, 0.5, 0] });
  k.dat(than, k.hop(0.028, 0.009, 0.006, 0.3), 'xam', [-0.036, 0.795, 0.06], { xoay: [0, -0.5, 0] });
  k.dat(than, k.tien(HONG, { sz: 0.9 }), 'vai');
  thatLung(k, than, HONG, 0.617, 0.648, 0.9, 0.064);
  k.dat(than, k.hop(0.04, 0.09, 0.03, 0.3), 'navy', [0.085, 0.55, 0.062], { xoay: [0, 0.5, 0] });
  k.dat(than, k.hop(0.026, 0.018, 0.034, 0.3), NHAN, [0.086, 0.535, 0.066], { xoay: [0, 0.5, 0] });
  for (const [ten, s] of HAI_BEN) {
    k.dat(than, k.hop(0.05, 0.014, 0.05, 0.5), 'navy', [s * 0.062, 0.822, 0], { xoay: [0, 0, -s * 0.55] });
    canhTay(k, khop, ten, { ...TAY, mauTay: 'daNiamh', dai: [['vai', -0.06, -0.042, NHAN]], banTay: [-0.143, 0.0145, 0.034] });
    canhChan(k, khop, ten, {
      dui: DUI, ong: ONG, goi: [0.036, 0.048, 0.022], giay: GIAY,
      dai: [['hong', -0.092, -0.076, NHAN], ['goi', -0.01, 0.008, 'navy'], ['goi', -0.228, -0.206, NHAN, 0.006]],
    });
  }
}
