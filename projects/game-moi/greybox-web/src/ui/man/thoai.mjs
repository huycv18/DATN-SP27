// UI-53 Hộp thoại truyện: đọc từng câu, "Bỏ qua" bỏ cả cảnh. Đang mở thì game đứng.
import { el, nut } from '../bo.mjs';
import { chanDung } from '../hinh-vat.mjs';
import { hop, laFocus } from './chung.mjs';

export const id = 'thoai';

export function dung(mo, lam = {}) {
  return hop({
    ten: mo.ten,
    than: el('div', 'ui-loi-noi', [chanDung(mo.ten, mo.mat), el('p', null, mo.cau)]),
    chan: [
      nut({ chu: 'Bỏ qua', phim: 'Esc', lui: true, lam: lam.boThoai, khoa: 'bo' }),
      laFocus(nut({ chu: 'Tiếp', chinh: true, lam: lam.tiepCanh, khoa: 'tiep' })),
    ],
  });
}

export const mau = {
  'Một câu': { ten: 'Ingrid', cau: 'Đừng cảm ơn. Đưa tôi cái cờ lê.' },
  'Câu dài nhất': { ten: 'Tikko', cau: 'Cái lõi đó, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, Tikko chỉ.' },
};
