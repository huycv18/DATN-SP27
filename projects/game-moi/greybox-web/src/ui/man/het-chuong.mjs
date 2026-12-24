// Hết chương 1 (greybox dừng ở đây).
import { el, nut } from '../bo.mjs';
import { nenTranh } from '../hinh-vat.mjs';
import { hop, laFocus } from './chung.mjs';

export const id = 'het-chuong';

export function dung(mo, lam = {}) {
  const e = khung(mo, lam);
  const nen = nenTranh('nen-ket-chuong', '75% 50%');
  if (nen) { e.classList.add('co-tranh', 'ben-phai'); e.prepend(nen); }
  return e;
}

const khung = (mo, lam) => hop({
  ten: 'Hết chương 1',
  than: mo.dong.map((d) => el('div', null, d)),
  chan: [nut({ chu: 'Về màn mở đầu', lam: lam.veMoDau }), laFocus(nut({ chu: 'Chơi tiếp', chinh: true, lam: lam.choiTiep }))],
});

export const mau = {
  'Lần đầu': { dong: ['Đầu đẩy sáng lại một phần', 'Ngày 14, 22 chuyến ra ngoài, 6 phiên giao thương'] },
  'Số lớn': { dong: ['Đầu đẩy sáng lại một phần', 'Ngày 40, 90 chuyến ra ngoài (12 lần thất bại), 30 phiên giao thương', 'Ví còn 125000 Tally. Hạng cảng cao nhất 5'] },
};
