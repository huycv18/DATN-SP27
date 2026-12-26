// Tấm đệm cuộn cho lớp cảnh đứng yên khi trình duyệt vẽ bằng CPU (GD-130). Vẽ lại cả lớp mỗi khung tốn hơn 10 ms.
// Ở đây giữ lớp đã ghép trong một canvas cỡ màn, camera đi thì dịch tấm đó và chỉ vẽ dải mép mới lộ.
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { dan } from './ghep-hinh.mjs';

/** Các dải phải vẽ khi tấm W x H dịch (dx, dy) px: [x, y, w, h]. Dịch quá nửa tấm thì vẽ lại cả tấm. */
export function daiMoi(dx, dy, W, H) {
  if (Math.abs(dx) > W / 2 || Math.abs(dy) > H / 2) return [[0, 0, W, H]];
  const ra = [];
  if (dx) ra.push([dx > 0 ? W - dx : 0, 0, Math.abs(dx), H]);
  if (dy) ra.push([0, dy > 0 ? H - dy : 0, W, Math.abs(dy)]);
  return ra;
}

export function createCuon({ makeCanvas }) {
  let o = null; // { c, px, py, khoa, thieu }
  return {
    /** manh: [{ img, box }] theo thứ tự vẽ, box theo px 108 cho 1 u như khungHinh. x, y: chỗ camera nhìn, cùng hệ. khoa: đổi thì vẽ lại cả tấm.
     *  trong(img): hình chưa giải nén xong, tấm sẽ được vẽ lại ở khung sau cho tới khi đủ. */
    ve(g, manh, x, y, k, khoa, trong = () => false) {
      const [W, H] = [g.canvas.width, g.canvas.height];
      const s = (k * W) / SCREEN_W; // px thật cho 1 px 108
      const [px, py] = [Math.round(x * s), Math.round(y * s)];
      const ma = `${khoa}|${s}|${W}`;
      let dai;
      if (!o || o.khoa !== ma || o.thieu) {
        if (!o || o.c.canvas.width !== W || o.c.canvas.height !== H) o = { c: makeCanvas(W, H).getContext('2d') };
        dai = [[0, 0, W, H]];
      } else {
        dai = daiMoi(px - o.px, py - o.py, W, H);
        if (dai.length && dai[0][2] * dai[0][3] < W * H) {
          o.c.globalCompositeOperation = 'copy';
          o.c.drawImage(o.c.canvas, o.px - px, o.py - py);
          o.c.globalCompositeOperation = 'source-over';
        }
      }
      Object.assign(o, { px, py, khoa: ma, thieu: false });
      for (const [a, b, w, h] of dai) {
        o.c.save();
        o.c.beginPath();
        o.c.rect(a, b, w, h);
        o.c.clip();
        o.c.clearRect(a, b, w, h);
        for (const { img, box } of manh) {
          const [x0, y0, x1, y1] = [box.x0 * s - px + W / 2, box.y0 * s - py + H / 2, box.x1 * s - px + W / 2, box.y1 * s - py + H / 2];
          if (x1 <= a || y1 <= b || x0 >= a + w || y0 >= b + h) continue;
          if (trong(img)) { o.thieu = true; continue; }
          dan(o.c, img, x0, y0, x1 - x0, y1 - y0);
        }
        o.c.restore();
      }
      g.drawImage(o.c.canvas, 0, 0, SCREEN_W, SCREEN_H);
    },
  };
}
