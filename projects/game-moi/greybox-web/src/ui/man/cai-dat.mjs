// UI-51 Cài đặt. Bản web chưa có âm và chưa đổi phím, nên chỉ có cỡ giao diện, giảm chuyển động và chọn nhân vật để xem (N đổi nhanh).
import { el, doiGiaTri } from '../bo.mjs';
import { bienCss } from '../mau.mjs';
import { CO_GIAO_DIEN, NHAN_VAT } from '../../data/cai-dat.mjs';
import { hop, laFocus, nutDong } from './chung.mjs';

export const id = 'cai-dat';

// Cỡ giao diện phóng chữ và nút. Lề, vị trí và canvas giữ nguyên, nên không màn nào lệch chỗ.
const PHONG_TO = /^--ui-co-(ten|panel|chu|phu|nho-nhat|nut)$/;
export function cssCoGiaoDien(he) {
  if (he === 1) return '';
  const ds = bienCss().split(';').map((s) => s.split(':')).filter(([k]) => PHONG_TO.test(k));
  return `.ui-goc{${ds.map(([k, v]) => `${k}:${Math.round(parseFloat(v) * he)}px !important`).join(';')}}`;
}
export function apCoGiaoDien(he, doc = globalThis.document) {
  if (!doc) return;
  let s = doc.getElementById('ui-co-giao-dien');
  if (!s) {
    s = doc.createElement('style');
    s.id = 'ui-co-giao-dien';
    doc.head.append(s);
  }
  s.textContent = cssCoGiaoDien(he);
}

export function dung(mo, lam = {}) {
  const hang = (nhan, ds, dang, doi, khoa) => doiGiaTri({ nhan, ds, i: ds.findIndex(([v]) => v === dang), doi, khoa });
  const TAT_BAT = [[false, 'Tắt'], [true, 'Bật']];
  return hop({
    ten: 'Cài đặt',
    than: el('div', 'ui-ds-doi', [
      laFocus(hang('Cỡ giao diện', CO_GIAO_DIEN.map((he) => [he, `${Math.round(he * 100)}%`]), mo.coGiaoDien, lam.chonCo, 'co')),
      hang('Giảm chuyển động', TAT_BAT, mo.giamChuyenDong, lam.chonGiam, 'giam'),
      hang('Gợi ý cho người mới', TAT_BAT, mo.goiY, lam.chonGoiY, 'goi-y'),
      hang('Nhân vật (phím N)', NHAN_VAT, mo.nhanVat, lam.chonNguoi, 'nguoi'),
    ]),
    chan: [nutDong(lam.dongCaiDat, 'Quay lại')],
  });
}

export const mau = {
  'Mặc định': { coGiaoDien: 1, giamChuyenDong: false, nhanVat: 'viet', goiY: true },
  'Chữ to, giảm chuyển động': { coGiaoDien: 1.25, giamChuyenDong: true, nhanVat: 'niamh', goiY: false },
};
