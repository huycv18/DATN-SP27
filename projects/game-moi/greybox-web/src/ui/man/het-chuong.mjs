// Hết chương 1 (greybox dừng ở đây).
import { el, nut, soLon } from '../bo.mjs';
import { hinhMan } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';
import { KET } from '../../data/chi-dan.mjs';

export const id = 'het-chuong';

export function dung(mo, lam = {}) {
  return el('div', 'ui-ket-chuong', [
    hinhMan('tram:da-sua', 'ui-tranh-tram'), el('div', 'toi'), hinhMan('dong-co-sang', 'dong-co'),
    el('section', null, [
      el('h1', null, 'Hết chương 1'),
      el('p', null, mo.mo),
      el('div', 'ba-so', mo.so.map(([so, nhan]) => soLon(so, nhan))),
      mo.dong.map((d) => el('p', 'ui-phu', d)),
      el('div', 'nut-hop', [nut({ chu: 'Về màn mở đầu', lam: lam.veMoDau }), laFocus(nut({ chu: 'Chơi tiếp', chinh: true, lam: lam.choiTiep }))]),
    ]),
  ]);
}

const GOC = { mo: 'Đầu đẩy sáng lại một phần. Sóng của Station Lantern vang lên trong khoang liên lạc', dong: KET };
export const mau = {
  'Lần đầu': { ...GOC, so: [['14', 'ngày'], ['22', 'chuyến ra ngoài'], ['6', 'phiên giao thương'], ['1', 'hạng cảng cao nhất']] },
  'Số lớn': { ...GOC, so: [['140', 'ngày'], ['290', 'chuyến ra ngoài, 112 lần thất bại'], ['130', 'phiên giao thương'], ['5', 'hạng cảng cao nhất']] },
};
