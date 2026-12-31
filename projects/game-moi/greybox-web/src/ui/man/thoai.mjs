// UI-53 Hộp thoại truyện (ban-giao/ui-concept/ux-tung-man.md U1.4): chân dung đứng trên cảnh, lời ở đáy màn.
// Cảnh là phòng đang đứng (canvas của src/tram/ve.mjs), ở đây chỉ làm tối rồi đè chân dung và khung chữ.
// Enter, E, Space hay bấm bất kỳ đâu để sang câu, Esc bỏ cả cảnh. Đang mở thì game đứng.
// Điện thoại (GD-185, ux-ui.md "Khung thoại trên điện thoại"): chạm là sang câu, Bỏ qua ở góc trên phải, có chống chạm đúp.
import { el, nut } from '../bo.mjs';
import { CANH, CANH_FIZZO } from '../../data/thoai.mjs';
import { chanDung } from '../hinh-vat.mjs';
import { laDtMay } from '../man-dt.mjs';
import { napManhDt } from '../manh-dt.mjs';
import { giamChuyenDong } from '../../data/cai-dat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'thoai';
export const CHO_CHAM = 400; // ms câu mới chưa nhận chạm
/** Dấu sang câu trên điện thoại: CSS giấu đúng CHO_CHAM rồi mới nháy. */
export const dauTiep = () => el('i', `dau-tiep${giamChuyenDong() ? ' tinh' : ''}`);
const MA = new Map(Object.values({ ...CANH, ...CANH_FIZZO }).flat().map((d) => [d.cau, d.ma]));

export function dung(mo, lam = {}) {
  const dt = laDtMay();
  const tiep = laFocus(nut({ chu: mo.cuoi ? 'Xong' : 'Tiếp', phim: 'E', phimTat: true, chinh: true, lam: lam.tiepCanh, khoa: 'tiep' }));
  tiep.dataset.space = '1';
  // Trạm Ember là máy phát thanh, không vẽ bóng người thay chân dung.
  const mat = mo.ten === 'Trạm Ember' ? null : chanDung(mo.ten, mo.mat) ?? el('div', 'ui-chan-dung thieu');
  // Việt và Niamh đứng bên phải, người khác bên trái.
  const bo = nut({ chu: 'Bỏ qua', phim: dt ? null : 'Esc', lui: true, lam: lam.boThoai, khoa: 'bo' });
  const loi = el('section', 'loi', [
    el('h2', null, mo.ten),
    el('p', null, mo.cau),
    el('div', 'nut-hop', [!dt && bo, tiep]),
  ]);
  const khongMat = !mat || mat.className.includes('thieu'); // điện thoại không vẽ bóng người, lời lấy hết bề ngang
  const toi = el('div', 'toi');
  const e = el('div', `ui-thoai${/^(Việt|Niamh)$/.test(mo.ten) ? ' phai' : ''}${khongMat ? ' khong-mat' : ''}`, [toi, mat, loi, dt && bo]);
  if (dt) { e.classList.add('dt-anh'); napManhDt(); } // Bỏ qua cùng khung dt-nut-* với các nút điện thoại
  let hienLuc = 0;
  e.addEventListener('click', (v) => { if (!tiep.disabled && !v.target.closest('button') && !(dt && performance.now() - hienLuc < CHO_CHAM)) lam.tiepCanh?.(); });
  const hien = () => {
    loi.style.visibility = bo.style.visibility = '';
    toi.hidden = false;
    if (mat) mat.style.visibility = '';
    tiep.disabled = false;
    hienLuc = performance.now();
    if (dt) loi.append(dauTiep());
    if (MA.has(mo.cau)) e.dataset.giong = MA.get(mo.cau); // am-thanh đọc câu đang hiện (GD-128)
  };
  // Khoảng im giữa cảnh (GD-175): khung lời và giọng chờ, bấm chưa sang câu.
  if (mo.im) {
    loi.style.visibility = bo.style.visibility = 'hidden';
    tiep.disabled = true;
    const hen = setTimeout(hien, mo.im * 1000);
    if (mo.boQua) { // đang có cảnh bay: bỏ che tối và chân dung, chạm để bỏ qua đoạn bay, vẫn bỏ được cả cảnh
      toi.hidden = true;
      if (mat) mat.style.visibility = 'hidden';
      if (dt) bo.style.visibility = '';
      e.addEventListener('click', (v) => { if (tiep.disabled && !v.target.closest('button')) { v.stopImmediatePropagation(); clearTimeout(hen); mo.boQua(); hien(); } });
    }
  } else hien();
  return e;
}

export const mau = {
  'Một câu': { ten: 'Ingrid', cau: 'Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã.', cuoi: true },
  'Câu dài nhất': { ten: 'Tikko', cau: 'Cái lõi đó, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, Tikko chỉ.' },
  'Chưa có chân dung': { ten: 'Trạm', cau: 'Khoang hãm xoay đã sửa xong.' },
};
