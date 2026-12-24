// UI-44 Ngủ và lưu.
import { el, nut } from '../bo.mjs';
import { hop, laFocus, nutDong } from './chung.mjs';

export const id = 'ngu';

export function dung(mo, lam = {}) {
  const ngu = nut({ chu: 'Ngủ', chinh: true, tat: !mo.ok, lyDo: mo.lyDo, lam: lam.ngu, khoa: 'ngu' });
  return hop({
    ten: 'Đi ngủ',
    than: [el('div', 'ui-so-chinh', `Ngày ${mo.ngay} → ${mo.ngay + 1}`), el('div', 'ui-phu', `Đang là pha ${mo.pha}`), mo.nhac && el('div', null, mo.nhac)],
    chan: [
      nutDong(lam.dong, 'Quay lại'),
      mo.boQua && nut({ chu: 'Bỏ qua pha', lam: lam.boQua }),
      mo.ok ? laFocus(ngu) : ngu,
    ],
  });
}

export const mau = {
  'Buổi tối': { ngay: 3, pha: 'Tối', nhac: 'Tối nay chưa mở phiên bán', ok: true, lyDo: null, boQua: false },
  'Buổi chiều': { ngay: 2, pha: 'Chiều', nhac: null, ok: false, lyDo: 'Chưa tới tối', boQua: true },
  'Chưa tới tối': { ngay: 1, pha: 'Sáng', nhac: null, ok: false, lyDo: 'Chưa tới tối', boQua: false },
};
