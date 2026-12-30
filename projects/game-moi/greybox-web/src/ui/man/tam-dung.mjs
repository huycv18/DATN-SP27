// UI-50 menu tạm dừng ở giữa màn (ux-tung-man.md U2.17), UI-54 xác nhận khi về màn mở đầu giữa chuyến hay giữa phiên.
import { el, xacNhan, thanhDay, phimDay, nutX } from '../bo.mjs';
import { laFocus } from './chung.mjs';
import { moCaiDat } from './cai-dat.mjs';
import { nutGoc, chonNut } from './mo-dau.mjs';
import { laDtMay, dungTamDung } from '../man-dt.mjs';

export const id = 'tam-dung';
let vuaCaiDat = false; // đóng Cài đặt thì focus về đúng mục đó

export function dung(mo, lam = {}) {
  if (laDtMay()) return dungTamDung(mo, { ...lam, caiDat: () => { moCaiDat(false); lam.caiDat?.(); } }); // màn chạm (GD-154)
  if (mo.hoi) {
    return xacNhan({ ten: mo.hoi.ten, heQua: mo.hoi.heQua, dongY: { chu: mo.hoi.dongY, lam: lam.boVeMoDau }, quayLai: { lam: lam.thoiBo } });
  }
  const tiep = nutGoc('the-tiep trong', el('b', null, 'Tiếp tục'), 'tiep', lam.tiepTuc);
  const caiDat = nutGoc('nut-home', 'Cài đặt', 'caidat', () => { vuaCaiDat = true; moCaiDat(false); lam.caiDat?.(); });
  chonNut(laFocus(vuaCaiDat ? caiDat : tiep));
  vuaCaiDat = false;
  return el('div', 'ui-k4 ui-tam-dung', [
    el('h1', null, 'Tạm dừng'),
    nutX(lam.tiepTuc),
    el('div', 'cot-giua', [tiep, nutGoc('nut-home', 'Sổ tay', 'sotay', lam.soTay), caiDat, nutGoc('nut-home', 'Về màn mở đầu', 'vemodau', lam.veMoDau)]),
    thanhDay([phimDay({ phim: '↑ ↓', chu: 'Chọn' }), phimDay({ phim: 'Enter', chu: 'Vào' }), phimDay({ phim: 'Esc', chu: 'Tiếp tục' })]),
  ]);
}

export const mau = {
  'Ở trạm': { hoi: null },
  'Hỏi bỏ chuyến': { hoi: { ten: 'Thoát chuyến?', heQua: ['Cargo 12,5 kg sẽ mất', 'Vẫn mất một pha'], dongY: 'Thoát chuyến' } },
};
