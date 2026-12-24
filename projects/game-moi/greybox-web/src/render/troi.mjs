// Không gian không đứng im (Lead 2026-12-24): bụi trôi rất chậm, sao gần dời nhẹ, vòi đẩy xì giữ thăng bằng khi đứng yên.
// Chỉ là hình, tính từ giờ vẽ. Bật giảm chuyển động thì bụi đứng yên và không xì.
import { createRng, hashSeed } from '../core/rng.mjs';

const O = 3.5; // u, mỗi ô một hạt bụi
const DAT = 1.8; // u, bụi trong tầm này dạt ra khi người bay qua
export const SAO_TROI = 2.5; // px mỗi giây

/** Lần xì đang diễn ra: { t: 0 đến 1, goc } hoặc null. Cứ 3 giây một lần, xê dịch để cách nhau 2 đến 4 giây, mỗi lần 0,4 giây. */
export function xiCua(time) {
  const k = Math.floor(time / 3);
  const r = createRng(hashSeed(0, `xi:${k}`));
  const dau = k * 3 + r() * 1 + 0.5;
  const t = (time - dau) / 0.4;
  return t >= 0 && t <= 1 ? { t, goc: r() * Math.PI * 2 } : null;
}

export function createTroi({ calm }) {
  const nho = new Map();
  const hat = (i, j) => {
    const key = `${i},${j}`;
    let h = nho.get(key);
    if (!h) {
      const r = createRng(hashSeed(0, `bui-troi:${key}`));
      nho.set(key, h = { x: (i + r()) * O, z: (j + r()) * O, h: r.range(-0.6, 1.2), r: r.range(1.2, 2.4), p: r() * 6.3, v: r.range(0.08, 0.2) });
    }
    return h;
  };
  return {
    /** day: độ dày so với mức gốc. nguoi: bụi quanh người dạt ra khi bay qua. */
    bui(g, cam, time, W, H, color, day = 1, nguoi = null) {
      const goc = [[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => cam.toWorld(x, y));
      const t = calm() ? 0 : time;
      const k = cam.scale();
      g.fillStyle = color;
      for (let i = Math.floor(Math.min(...goc.map((p) => p.x)) / O); i <= Math.max(...goc.map((p) => p.x)) / O; i++) {
        for (let j = Math.floor(Math.min(...goc.map((p) => p.z)) / O); j <= Math.max(...goc.map((p) => p.z)) / O; j++) {
          const h = hat(i, j);
          let [x, z] = [h.x + Math.sin(t * h.v + h.p) * 1.5, h.z + Math.cos(t * h.v * 0.8 + h.p) * 1.5];
          const xa = nguoi ? Math.hypot(x - nguoi.x, z - nguoi.z) : DAT;
          if (xa < DAT) { const day2 = ((1 - xa / DAT) * 0.9) / (xa || 1); x += (x - nguoi.x) * day2; z += (z - nguoi.z) * day2; }
          const p = cam.toScreen(x, z, h.h);
          if (p.x < -4 || p.y < -4 || p.x > W + 4 || p.y > H + 4) continue;
          g.globalAlpha = Math.min(0.8, (0.28 + 0.14 * Math.sin(t * 0.6 + h.p)) * day);
          g.beginPath();
          g.arc(p.x, p.y, Math.max(1, h.r * k), 0, Math.PI * 2);
          g.fill();
        }
      }
      g.globalAlpha = 1;
    },
    // Khí đẩy phụt từ đáy bình sau lưng (Lead 2026-12-24): xanh lam nhạt, lõi trắng, dài theo tốc độ, Dash dài gấp đôi, tắt khi hãm.
    phut(g, cam, pl, time, voi = null) {
      const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
      const dai = pl.dashing ? 1.3 : pl.mode === 'flying' ? Math.min(1, v / 6) * 0.65 : 0;
      if (dai < 0.1) return;
      const [ux, uz] = [pl.vx / v, pl.vz / v];
      // Có model thì khí ra từ đáy vòi sau lưng theo hướng vòi, chưa có thì ngược hướng bay.
      const a = voi ?? cam.toScreen(pl.x - ux * 0.25, pl.z - uz * 0.25, 0.55);
      const vuon = dai * 1.5; // vòi ở ngang hông, khí phải qua khỏi bàn chân mới thấy được
      const b = voi ? { x: voi.x + voi.dx * vuon, y: voi.y + voi.dy * vuon } : cam.toScreen(pl.x - ux * (0.25 + dai), pl.z - uz * (0.25 + dai), 0.55);
      const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const [nx, ny] = [-(b.y - a.y) / L, (b.x - a.x) / L];
      const rung = calm() ? 1 : 0.9 + 0.1 * Math.sin(time * 70);
      const k = cam.scale() * 108;
      for (const [rong, xa, alpha, mau] of [[0.14, 1, 0.35, '#8FD8FF'], [0.09, 0.8, 0.55, '#BFEAFF'], [0.045, 0.55, 0.95, '#FFFFFF']]) { // vật cảnh
        g.fillStyle = mau;
        const w = rong * k * (pl.dashing ? 1.25 : 0.8) * (voi ? 0.6 : 1);
        g.globalAlpha = alpha;
        g.beginPath();
        g.moveTo(a.x + nx * w, a.y + ny * w);
        g.lineTo(a.x + (b.x - a.x) * xa * rung, a.y + (b.y - a.y) * xa * rung);
        g.lineTo(a.x - nx * w, a.y - ny * w);
        g.closePath();
        g.fill();
      }
      g.globalAlpha = 1;
    },
    xi(g, cam, pl, time, color) {
      if (calm() || pl.dashing || pl.hold || Math.hypot(pl.vx ?? 0, pl.vz ?? 0) > 0.6) return;
      const x = xiCua(time);
      if (!x) return;
      const k = cam.scale() * 108;
      const o = cam.toScreen(pl.x, pl.z, 0.55);
      g.fillStyle = color;
      for (let n = 0; n < 4; n++) {
        const xa = (0.22 + x.t * (0.18 + n * 0.09)) * k;
        g.globalAlpha = 0.5 * (1 - x.t) * (1 - n * 0.18);
        g.beginPath();
        g.arc(o.x + Math.cos(x.goc) * xa, o.y + Math.sin(x.goc) * xa * 0.7, (0.025 + x.t * 0.03 * (n + 1)) * k, 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
    },
  };
}
