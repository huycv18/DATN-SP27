// Phần ghép chung của các màn do Dev 4 giữ. Chỉ dùng phần tử của bộ khung, không đặt màu.
import { el, nut, phim } from '../bo.mjs';
import { MO_DAU } from '../../data/chi-dan.mjs';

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

export const nutDong = (lam, chu = 'Đóng') => nut({ chu, phim: 'Esc', lui: true, lam });

/** Bảng phím của Cách chơi (UI-55). Chỉ xem. */
export const bangPhim = () => el('div', 'ui-ds-phim', MO_DAU.phim.map(([p, viec]) => el('div', 'ui-bang-phim', [el('span', null, p.split(', ').map((k) => phim(k))), el('span', null, viec)])));

/** Bảng phím tách từng phím, hai cột (Cài đặt, trang Điều khiển). Cùng nguồn với bảng trên. */
export const phimTach = () => [...MO_DAU.phim, ...MO_DAU.phimThem].flatMap(([p, viec]) => {
  const [ds, v] = [p.split(', '), viec.split(', ')];
  return ds.length === 1 ? [[p, viec]] : ds.map((k, i) => [k, v[i][0].toUpperCase() + v[i].slice(1)]);
});

/** Màn tự vẽ lại (đổi thứ không nằm trong mô hình). Focus về khoa, không có thì về data-focus. */
export function veLai(cu, moi, khoa) {
  cu.replaceWith(moi);
  ((khoa && moi.querySelector(`[data-khoa="${khoa}"]`)) || moi.querySelector('[data-focus]'))?.focus({ preventScroll: true });
}
