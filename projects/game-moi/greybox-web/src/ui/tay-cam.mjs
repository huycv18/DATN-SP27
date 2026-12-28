// Tay cầm cho các màn giao diện: đổi nút thành đúng phím mà lớp màn đang nghe (ux-tung-man.md U2.17).
// Cần và nút lúc bay, đi trạm đọc ở core/input.mjs. Ở đây chỉ còn Start, Back (túi đồ), LB (bản đồ) khi không có màn.
import { datNhap } from '../data/nhan-phim.mjs';

const NUT = { 0: 'Enter', 1: 'Escape', 2: 'KeyR', 4: 'KeyQ', 5: 'KeyE', 6: 'Minus', 7: 'Equal', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' };
const START = 9;
const LAP_LAI = /^(Arrow|Minus|Equal)/; // giữ thì lặp: đi giữa các nút, phóng bản đồ
const CAN = 0.6; // cần gạt quá mức này mới tính
const CHO = 0.4; // giây giữ hướng trước khi lặp
const LAP = 0.12;

/** Phím vừa phát trong khung này. nho: { mã phím: giờ được phát tiếp }, hàm tự cập nhật. coMan: đang có màn mở. */
export function docTayCam(pad, nho, giay, coMan) {
  const dang = new Set();
  if (coMan) for (const [i, ma] of Object.entries(NUT)) if (pad.buttons[i]?.pressed) dang.add(ma);
  if (pad.buttons[START]?.pressed) dang.add('Escape');
  if (pad.buttons[8]?.pressed) dang.add('Tab');
  if (!coMan && pad.buttons[4]?.pressed) dang.add('KeyM');
  const [x = 0, y = 0] = pad.axes;
  if (coMan && Math.abs(x) > CAN) dang.add(x > 0 ? 'ArrowRight' : 'ArrowLeft');
  if (coMan && Math.abs(y) > CAN) dang.add(y > 0 ? 'ArrowDown' : 'ArrowUp');
  const ra = [];
  for (const ma of dang) {
    if (nho[ma] === undefined) { ra.push(ma); nho[ma] = giay + CHO; }
    else if (LAP_LAI.test(ma) && giay >= nho[ma]) { ra.push(ma); nho[ma] = giay + LAP; }
  }
  for (const ma of Object.keys(nho)) if (!dang.has(ma)) delete nho[ma];
  return ra;
}

/** Bắt đầu đọc khi cắm tay cầm. coMan(): đang có màn mở. */
export function noiTayCam(cua, coMan) {
  const nho = {};
  let chay = false;
  const phat = (ma) => {
    const o = cua.document.activeElement ?? cua.document.body;
    if (ma === 'Enter' && o.tagName === 'BUTTON') { o.click(); return; } // phím giả không tự bấm nút
    for (const loai of ['keydown', 'keyup']) o.dispatchEvent(new cua.KeyboardEvent(loai, { code: ma, key: ma, bubbles: true, cancelable: true }));
  };
  const khung = (t) => {
    const pad = [...cua.navigator.getGamepads()].find(Boolean);
    if (!pad) { chay = false; return; }
    if (pad.buttons.some((b) => b?.pressed) || pad.axes.some((v) => Math.abs(v) > CAN)) datNhap('tay'); // trên màn mở đầu chưa ai đọc input của lúc chơi
    for (const ma of docTayCam(pad, nho, t / 1000, coMan())) phat(ma);
    cua.requestAnimationFrame(khung);
  };
  cua.addEventListener('gamepadconnected', () => { if (!chay) { chay = true; cua.requestAnimationFrame(khung); } });
}
