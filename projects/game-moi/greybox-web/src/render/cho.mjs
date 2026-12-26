// Màn tối lúc đổi nơi mà hình chưa về đủ. Chờ quá nửa giây thì hiện logo nhỏ và thanh chạy, để khỏi tưởng game treo (GD-134).
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { MAU } from '../ui/mau.mjs';

export const LAU = 500; // ms, chờ ngắn hơn thì chỉ tối như bước qua cửa khí
const [RONG, CAO] = [320, 6];

/** Trả hàm (g, nay, tinh): vẽ một khung tối. Hai lần gọi cách nhau quá một giây là lần chờ khác. */
export function createCho({ logo = typeof Image === 'undefined' ? null : Object.assign(new Image(), { src: 'anh/the-novent-logo.png' }) } = {}) {
  let dau = -Infinity;
  let cuoi = -Infinity;
  return (g, nay, tinh = false) => {
    if (nay - cuoi > 1000) dau = nay;
    cuoi = nay;
    g.fillStyle = '#05050F'; // vật cảnh: tối như lúc bước qua cửa khí
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const ms = nay - dau - LAU;
    if (ms < 0) return;
    const [x, y] = [(SCREEN_W - RONG) / 2, SCREEN_H / 2 + 40];
    if (logo?.complete && logo.naturalWidth) g.drawImage(logo, SCREEN_W / 2 - 210, y - 78, 420, (420 * logo.naturalHeight) / logo.naturalWidth);
    g.fillStyle = MAU.vien;
    g.fillRect(x, y, RONG, CAO);
    g.fillStyle = MAU.amber;
    const w = RONG / 4;
    g.fillRect(tinh ? x : x + ((1 - Math.cos(ms / 500)) / 2) * (RONG - w), y, tinh ? RONG : w, CAO); // Giảm chuyển động: thanh đứng yên
  };
}
