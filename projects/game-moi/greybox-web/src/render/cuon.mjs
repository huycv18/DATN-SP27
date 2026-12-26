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

export const SO_DAI = 3; // vẽ lại cả tấm từng phần thì chia chừng này dải, mỗi khung một dải

export function createCuon({ makeCanvas }) {
  let o = null; // { c, px, py, khoa, cho: khung các hình chưa có lúc vẽ, con: các dải chưa vẽ }
  const maKhung = (b) => `${b.x0},${b.y0},${b.x1},${b.y1}`;
  return {
    /** manh: [{ img, box }] theo thứ tự vẽ, box theo px 108 cho 1 u như khungHinh. x, y: chỗ camera nhìn, cùng hệ. khoa: đổi thì vẽ lại cả tấm.
     *  trong(img): hình chưa giải nén xong, lúc nó về thì chỉ vẽ bù đúng khung của nó.
     *  giau: chỉ dựng, chưa chép ra g.
     *  tungDai: phải vẽ cả tấm thì lần gọi này chỉ vẽ một dải, gọi SO_DAI lần mới đủ. Dùng lúc màn còn phủ tối. */
    ve(g, manh, x, y, k, khoa, trong = () => false, tungDai = false, giau = false) {
      const [W, H] = [g.canvas.width, g.canvas.height];
      const s = (k * W) / SCREEN_W; // px thật cho 1 px 108
      let [px, py] = [Math.round(x * s), Math.round(y * s)];
      const ma = `${khoa}|${s}|${W}`;
      let dai;
      const doDang = !!o?.con?.length; // lần trước mới vẽ được vài dải
      if (doDang && tungDai && o.khoa === ma) [px, py] = [o.px, o.py]; // camera trôi trong lúc màn còn tối: vẽ nốt ở chỗ cũ, sáng lên mới cuộn phần lệch
      if (!o || o.khoa !== ma || (doDang && (px !== o.px || py !== o.py))) {
        if (!o || o.c.canvas.width !== W || o.c.canvas.height !== H) o = { c: makeCanvas(W, H).getContext('2d') };
        dai = [[0, 0, W, H]];
      } else if (doDang) {
        dai = [];
      } else {
        dai = daiMoi(px - o.px, py - o.py, W, H);
        if (dai.length && dai[0][2] * dai[0][3] < W * H) {
          o.c.globalCompositeOperation = 'copy';
          o.c.drawImage(o.c.canvas, o.px - px, o.py - py);
          o.c.globalCompositeOperation = 'source-over';
        }
      }
      const caTam = dai[0]?.[2] === W && dai[0][3] === H;
      const cho = caTam ? new Set() : o.cho;
      Object.assign(o, { px, py, khoa: ma, cho });
      if (caTam) {
        const w = Math.ceil(W / SO_DAI);
        o.con = Array.from({ length: SO_DAI }, (_, i) => [i * w, 0, Math.min(w, W - i * w), H]);
        dai = [];
      }
      if (o.con?.length) dai.push(...o.con.splice(0, tungDai ? 1 : SO_DAI));
      if (cho.size) for (const { img, box } of manh) {
        if (trong(img) || !cho.delete(maKhung(box))) continue;
        const [x0, y0] = [Math.max(0, Math.floor(box.x0 * s - px + W / 2)), Math.max(0, Math.floor(box.y0 * s - py + H / 2))];
        const [w, h] = [Math.min(W, Math.ceil(box.x1 * s - px + W / 2)) - x0, Math.min(H, Math.ceil(box.y1 * s - py + H / 2)) - y0];
        if (w > 0 && h > 0) dai.push([x0, y0, w, h]);
      }
      for (const [a, b, w, h] of dai) {
        o.c.save();
        o.c.beginPath();
        o.c.rect(a, b, w, h);
        o.c.clip();
        o.c.clearRect(a, b, w, h);
        for (const { img, box } of manh) {
          const [x0, y0, x1, y1] = [box.x0 * s - px + W / 2, box.y0 * s - py + H / 2, box.x1 * s - px + W / 2, box.y1 * s - py + H / 2];
          if (x1 <= a || y1 <= b || x0 >= a + w || y0 >= b + h) continue;
          if (trong(img)) { cho.add(maKhung(box)); continue; }
          dan(o.c, img, x0, y0, x1 - x0, y1 - y0);
        }
        o.c.restore();
      }
      if (!giau) g.drawImage(o.c.canvas, 0, 0, SCREEN_W, SCREEN_H);
    },
    /** Thôi dùng: thả canvas. */
    tha() { if (o) o.c.canvas.width = o.c.canvas.height = 0; o = null; },
  };
}
