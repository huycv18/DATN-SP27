// UI-53 Hộp thoại truyện (ban-giao/ui-concept/ux-tung-man.md U1.4): chân dung đứng trên cảnh, lời ở đáy màn.
// Cảnh là phòng đang đứng (canvas của src/tram/ve.mjs), ở đây chỉ làm tối rồi đè chân dung và khung chữ.
// Enter, E, Space hay bấm bất kỳ đâu để sang câu, Esc bỏ cả cảnh. Đang mở thì game đứng.
import { el, nut } from '../bo.mjs';
import { CANH } from '../../data/thoai.mjs';
import { chanDung } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'thoai';
const MA = new Map(Object.values(CANH).flat().map((d) => [d.cau, d.ma]));

export function dung(mo, lam = {}) {
  const tiep = laFocus(nut({ chu: mo.cuoi ? 'Xong' : 'Tiếp', phim: 'E', phimTat: true, chinh: true, lam: lam.tiepCanh, khoa: 'tiep' }));
  tiep.dataset.space = '1';
  // Trạm Ember là máy phát thanh, không vẽ bóng người thay chân dung.
  const mat = mo.ten === 'Trạm Ember' ? null : chanDung(mo.ten, mo.mat) ?? el('div', 'ui-chan-dung thieu');
  // Việt và Niamh đứng bên phải, người khác bên trái.
  const loi = el('section', 'loi', [
    el('h2', null, mo.ten),
    el('p', null, mo.cau),
    el('div', 'nut-hop', [nut({ chu: 'Bỏ qua', phim: 'Esc', lui: true, lam: lam.boThoai, khoa: 'bo' }), tiep]),
  ]);
  const e = el('div', `ui-thoai${/^(Việt|Niamh)$/.test(mo.ten) ? ' phai' : ''}`, [el('div', 'toi'), mat, loi]);
  e.addEventListener('click', (v) => { if (!tiep.disabled && !v.target.closest('button')) lam.tiepCanh?.(); });
  const hien = () => {
    loi.style.visibility = '';
    tiep.disabled = false;
    if (MA.has(mo.cau)) e.dataset.giong = MA.get(mo.cau); // am-thanh đọc câu đang hiện (GD-128)
  };
  // Khoảng im giữa cảnh (GD-175): khung lời và giọng chờ, bấm chưa sang câu.
  if (mo.im) { loi.style.visibility = 'hidden'; tiep.disabled = true; setTimeout(hien, mo.im * 1000); } else hien();
  return e;
}

export const mau = {
  'Một câu': { ten: 'Ingrid', cau: 'Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã.', cuoi: true },
  'Câu dài nhất': { ten: 'Tikko', cau: 'Cái lõi đó, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, Tikko chỉ.' },
  'Chưa có chân dung': { ten: 'Trạm', cau: 'Khoang neo đã sửa xong.' },
};
