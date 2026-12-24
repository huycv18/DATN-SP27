// UI-51 Cài đặt. Bản web chưa có âm và chưa đổi phím, nên chỉ có cỡ giao diện, giảm chuyển động và chọn nhân vật để xem (N đổi nhanh).
import { el, nut } from '../bo.mjs';
import { bienCss } from '../mau.mjs';
import { CO_GIAO_DIEN, NHAN_VAT } from '../../data/cai-dat.mjs';
import { hop, hangSo, laFocus, nutDong } from './chung.mjs';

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
  const chon = (chu, dang, lamGi, khoa) => nut({ chu, chon: dang, lam: lamGi, khoa });
  const nhom = (con) => {
    const e = el('div', null, con);
    Object.assign(e.style, { display: 'flex', gap: '16px' });
    return e;
  };
  const cacCo = CO_GIAO_DIEN.map((he) => chon(`${Math.round(he * 100)}%`, mo.coGiaoDien === he, () => lam.chonCo?.(he), `co-${he}`));
  laFocus(cacCo[Math.max(0, CO_GIAO_DIEN.indexOf(mo.coGiaoDien))]);
  return hop({
    ten: 'Cài đặt',
    than: [
      hangSo('Cỡ giao diện', nhom(cacCo)),
      hangSo('Giảm chuyển động', nhom([
        chon('Tắt', !mo.giamChuyenDong, () => lam.chonGiam?.(false), 'giam-tat'),
        chon('Bật', mo.giamChuyenDong, () => lam.chonGiam?.(true), 'giam-bat'),
      ])),
      hangSo('Gợi ý cho người mới', nhom([
        chon('Tắt', !mo.goiY, () => lam.chonGoiY?.(false), 'goi-y-tat'),
        chon('Bật', mo.goiY, () => lam.chonGoiY?.(true), 'goi-y-bat'),
      ])),
      hangSo('Nhân vật (phím N)', nhom(NHAN_VAT.map(([ma, ten]) => chon(ten, mo.nhanVat === ma, () => lam.chonNguoi?.(ma), `nguoi-${ma}`)))),
    ],
    chan: [nutDong(lam.dongCaiDat, 'Quay lại', true)],
  });
}

export const mau = {
  'Mặc định': { coGiaoDien: 1, giamChuyenDong: false, nhanVat: 'viet', goiY: true },
  'Chữ to, giảm chuyển động': { coGiaoDien: 1.25, giamChuyenDong: true, nhanVat: 'niamh', goiY: false },
};
