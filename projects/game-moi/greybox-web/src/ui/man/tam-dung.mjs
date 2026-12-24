// UI-50 menu tạm dừng, UI-54 xác nhận khi về màn mở đầu giữa chuyến hay giữa phiên.
import { el, nut, xacNhan } from '../bo.mjs';
import { laFocus } from './chung.mjs';

export const id = 'tam-dung';

export function dung(mo, lam = {}) {
  if (mo.hoi) {
    return xacNhan({ ten: mo.hoi.ten, heQua: mo.hoi.heQua, dongY: { chu: mo.hoi.dongY, lam: lam.boVeMoDau }, quayLai: { lam: lam.thoiBo } });
  }
  return el('div', 'ui-tam-dung', el('section', 'ui-panel', [
    el('h2', null, 'Tạm dừng'),
    el('div', 'ui-phu', mo.nhiemVu),
    el('div', 'cot', [
      laFocus(nut({ chu: 'Tiếp tục', phim: 'Enter', chinh: true, lui: true, lam: lam.tiepTuc })),
      nut({ chu: 'Sổ tay', lam: lam.soTay }),
      nut({ chu: 'Cài đặt', lam: lam.caiDat }),
      nut({ chu: 'Về màn mở đầu', lam: lam.veMoDau }),
    ]),
  ]));
}

export const mau = {
  'Ở trạm': { nhiemVu: 'Sửa Xưởng', hoi: null },
  'Hỏi bỏ chuyến': { nhiemVu: '', hoi: { ten: 'Thoát chuyến?', heQua: ['Cargo 12,5 kg sẽ mất', 'Vẫn mất một pha'], dongY: 'Thoát chuyến' } },
};
