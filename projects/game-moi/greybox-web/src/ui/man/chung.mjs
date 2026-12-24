// Phần ghép chung của các màn do Dev 4 giữ. Chỉ dùng phần tử của bộ khung, không đặt màu.
import { el, nut } from '../bo.mjs';

export const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');

/** Đánh dấu phần tử nhận focus khi mở màn. */
export const laFocus = (e) => { e.dataset.focus = '1'; return e; };

/** Hộp nhỏ giữa màn (luật "Khung chung cho màn đầy"). */
export const hop = ({ ten, than, chan }) => el('div', 'ui-hop-nen', el('div', 'ui-hop', [
  el('h2', null, ten), than, chan && el('div', 'nut-hop', chan),
]));


/** Xếp các panel thành một cột trong thân màn. */
export function cot(con, rong) {
  const e = el('div', null, con);
  Object.assign(e.style, { display: 'flex', flexDirection: 'column', gap: '32px', minWidth: '0', minHeight: '0', flex: rong ? `0 0 ${rong}px` : '1' });
  return e;
}

/** Hàng nhãn và bộ - số +. Không cho co lại: dòng lý do dưới nút tắt cần chỗ. */
export function hangSo(nhan, boSo) {
  const e = el('div', 'ui-hang', [el('span', null, nhan), boSo]);
  e.style.flexShrink = '0';
  return e;
}

export const nutDong = (lam, chu = 'Đóng', chinh = false) => nut({ chu, phim: 'Esc', lui: true, chinh, lam });
