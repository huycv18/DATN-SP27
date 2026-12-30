// GD-200: chuyển động trên nền menu. Canvas 1920 x 1080 mang cùng class với ảnh nền nên trùng khít theo object-fit, mọi tọa độ là px của menu-nen.
import { giamChuyenDong, mayCham, mayManCham } from '../data/cai-dat.mjs';
import { SANG_MENU as M, pha } from './mau.mjs';

const BINH = { x0: 1160, x1: 1464, y0: 400, y1: 776 }; // lòng bình năng lượng
// [x, y, bán kính, màu rgb, độ sáng nền, biên lập lòe]
export const DEN = [[1312, 590, 300, M.binh, 0.07, 0.035], [1325, 832, 110, M.cam, 0.2, 0.12], [1061, 586, 46, M.cam, 0.3, 0.2], [1878, 752, 46, M.cam, 0.3, 0.2], [1065, 715, 80, M.xanh, 0.1, 0.07], [1018, 760, 34, M.xanh, 0.18, 0.14], [1803, 781, 34, M.xanh, 0.18, 0.14]];
export const CHO_TIA = [[1085, 398], [1040, 306], [1522, 668], [1824, 432], [992, 726], [1612, 320]];
export const giayToiTia = (r) => 4 + 5 * r; // 4 đến 9 giây
/** Độ sáng đèn lúc t: ba sóng lệch nhịp nên không đều, đổi êm, không bao giờ tắt hẳn hay chớp. */
export const lapLoe = (i, t) => (Math.sin(t * 2.3 + i * 1.7) + Math.sin(t * 3.9 + i * 4.1) + Math.sin(t * 7.1 + i * 2.9)) / 3;

export function menuDong({ rung = Math.random, gio = globalThis.requestAnimationFrame } = {}) {
  const c = document.createElement('canvas');
  c.className = 'ui-nen-menu dong';
  c.setAttribute?.('aria-hidden', 'true');
  const nho = mayManCham();
  const ti = nho ? 0.5 : 1;
  c.width = 1920 * ti; c.height = 1080 * ti;
  const g = c.getContext?.('2d');
  if (!g) return c;
  const tinh = giamChuyenDong() || mayCham();
  const hat = Array.from({ length: tinh ? 0 : nho ? 24 : 60 }, () => ({ x: rung(), y: rung(), v: 14 + 30 * rung(), r: 1.2 + 2.6 * rung(), p: 6.3 * rung() }));
  const xa = tinh ? [] : [[1215, 470, 0.9], [1405, 560, 0.7], [1262, 700, 0.55]].slice(0, nho ? 2 : 3); // con nhỏ mờ ở xa trong bình
  let tia = [];
  let hen = tinh ? Infinity : giayToiTia(rung());
  let cu = null;
  const quang = (x, y, r, mau, a) => {
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, pha(mau, a)); q.addColorStop(1, pha(mau, 0));
    g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  const ve = (t, dt) => {
    g.setTransform(ti, 0, 0, ti, 0, 0);
    g.clearRect(0, 0, 1920, 1080);
    g.globalCompositeOperation = 'lighter';
    DEN.forEach(([x, y, r, mau, a, bien], i) => quang(x, y, r, mau, Math.max(0, a + (tinh ? 0 : bien * lapLoe(i, t)))));
    for (const h of hat) {
      const len = (h.y + (t * h.v) / (BINH.y1 - BINH.y0)) % 1; // 0 đáy bình, 1 nắp
      const x = BINH.x0 + 14 + h.x * (BINH.x1 - BINH.x0 - 28) + 9 * Math.sin(t * 1.3 + h.p);
      quang(x, BINH.y1 - len * (BINH.y1 - BINH.y0), h.r * 4, M.hat, 0.75 * Math.sin(Math.PI * len));
    }
    xa.forEach(([x0, y0, to], i) => {
      const x = x0 + 26 * Math.sin(t * 0.37 + i * 2); const y = y0 + 18 * Math.sin(t * 0.53 + i);
      const canh = 0.45 + 0.55 * Math.abs(Math.sin(t * (4 + i) + i));
      g.fillStyle = pha(M.buom, 0.2);
      for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * 11 * to * canh, y - 3 * to, 12 * to * canh, 7 * to, s * -0.5, 0, 7); g.fill(); }
      quang(x, y, 10 * to, M.buomGiua, 0.35);
    });
    if (t >= hen) {
      hen = t + giayToiTia(rung());
      const [x, y] = CHO_TIA[Math.floor(rung() * CHO_TIA.length) % CHO_TIA.length];
      tia = Array.from({ length: nho ? 7 : 14 }, () => { const a = 6.3 * rung(); const v = 90 + 260 * rung(); return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, con: 0.25 + 0.3 * rung(), tuoi: 0, goc: [x, y] }; });
    }
    tia = tia.filter((p) => (p.tuoi += dt) < p.con);
    if (tia.length) quang(...tia[0].goc, 70, M.tiaQuang, 0.45 * Math.max(0, 1 - tia[0].tuoi / tia[0].con));
    g.lineCap = 'round';
    for (const p of tia) {
      p.vy += 600 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      g.strokeStyle = pha(M.tia, 1 - p.tuoi / p.con); g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); g.stroke();
    }
    g.globalCompositeOperation = 'source-over';
  };
  ve(0, 0);
  if (tinh || !gio) return c;
  const vong = (ms) => {
    if (!c.isConnected) return; // rời menu là vòng vẽ dừng hẳn
    cu ??= ms;
    const t = (ms - cu) / 1000;
    const dt = t - (vong.t ?? 0);
    if (!nho || dt >= 0.03) { ve(t, Math.min(dt, 0.05)); vong.t = t; } // điện thoại 30 khung mỗi giây
    gio(vong);
  };
  gio(vong);
  return c;
}
