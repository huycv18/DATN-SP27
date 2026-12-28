// Chữ trong mọi ô phím theo thứ đang cầm. Canvas (lời nhắc, Cảng) và ô kbd trên DOM cùng đọc ở đây.
import { PHIM, PHIM_TAY } from './chi-dan.mjs';
import { mayManCham } from './cai-dat.mjs';

let nhap = null; // 'phim' | 'tay' | 'cham', null khi chưa dùng gì. core/input.mjs và ui/tay-cam.mjs đặt.
export const datNhap = (k) => { nhap = k; };
export const nhapDang = () => nhap;

// Tra theo chữ trên bàn phím như mã đang viết. Lúc chơi và đi trạm, nút theo core/input.mjs.
const TAY_CHOI = {
  ...Object.fromEntries(Object.entries(PHIM).map(([viec, p]) => [p, PHIM_TAY[viec]])),
  Esc: 'Start', R: 'X', G: 'D-pad ↓', 1: '◀', 4: '▶', '1 đến 4': 'D-pad',
};
// Trên một màn thì ui/tay-cam.mjs đổi nút khác.
const TAY_MAN = { Enter: 'A', Esc: 'B', R: 'X', Q: 'LB', E: 'RB', Tab: 'Back', '+': 'RT', '-': 'LT', '←': '←', '→': '→', '↑': '↑', '↓': '↓' };

/** man: ô nằm trên một màn. null: không hiện ô (màn chạm, hoặc tay cầm không có nút đó). */
export function nhanPhim(chu, man = false, cham = mayManCham()) {
  const dung = nhap ?? (cham ? 'cham' : 'phim');
  if (dung === 'cham') return null;
  return dung === 'tay' ? (man ? TAY_MAN : TAY_CHOI)[chu] ?? null : String(chu);
}
