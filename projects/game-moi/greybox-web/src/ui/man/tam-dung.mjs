// UI-50 menu tạm dừng, UI-54 xác nhận khi về màn mở đầu giữa chuyến hay giữa phiên.
import { el, nut, xacNhan } from '../bo.mjs';
import { laFocus } from './chung.mjs';

import { moCaiDat } from './cai-dat.mjs';

export const id = 'tam-dung';
let vuaCaiDat = false; // đóng Cài đặt thì focus về đúng mục đó

export function dung(mo, lam = {}) {
  if (mo.hoi) {
    return xacNhan({ ten: mo.hoi.ten, heQua: mo.hoi.heQua, dongY: { chu: mo.hoi.dongY, lam: lam.boVeMoDau }, quayLai: { lam: lam.thoiBo } });
  }
  const tiep = nut({ chu: 'Tiếp tục', phim: 'Enter', chinh: true, lui: true, lam: lam.tiepTuc });
  const caiDat = nut({ chu: 'Cài đặt', lam: () => { vuaCaiDat = true; moCaiDat(false); lam.caiDat?.(); } });
  laFocus(vuaCaiDat ? caiDat : tiep);
  vuaCaiDat = false;
  return el('div', 'ui-tam-dung', el('section', 'ui-panel', [
    el('h2', null, 'Tạm dừng'),
    el('div', 'ui-phu', mo.nhiemVu),
    el('div', 'cot', [
      tiep,
      nut({ chu: 'Sổ tay', lam: lam.soTay }),
      caiDat,
      nut({ chu: 'Về màn mở đầu', lam: lam.veMoDau }),
    ]),
  ]));
}

export const mau = {
  'Ở trạm': { nhiemVu: 'Sửa Xưởng', hoi: null },
  'Hỏi bỏ chuyến': { nhiemVu: '', hoi: { ten: 'Thoát chuyến?', heQua: ['Cargo 12,5 kg sẽ mất', 'Vẫn mất một pha'], dongY: 'Thoát chuyến' } },
};
