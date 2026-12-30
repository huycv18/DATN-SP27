// GD-200: chuyển động trên nền menu. Canvas chỉ phủ vùng có chuyển động (VUNG), mọi tọa độ là px của menu-nen 1920 x 1080.
// GD-203: điểm ảnh của canvas theo cỡ hiện thật trên máy, không phóng một canvas nhỏ lên cả màn.
import { giamChuyenDong, mayCham, mayManCham } from '../data/cai-dat.mjs';
import { hinhMenu } from './hinh-vat.mjs';
import { SANG_MENU as M, pha } from './mau.mjs';

// Chỗ cắt trong menu-dong.webp và chỗ đặt, chép từ art/C/40-menu-chinh/xuat-dong/vi-tri-dong.json: [ô x, y, rộng, cao, đặt x, y, tâm xoay x, y, phóng khi đặt].
export const BUOM = [{ than: [752, 2, 118, 131, 1345.5, 460, 1363, 496, 0.5], trai: [762, 248, 112, 87, 1308.5, 463, 1363, 496, 0.5], phai: [2, 248, 127, 122, 1360.5, 441, 1363, 496, 0.5] }, { than: [601, 2, 149, 134, 1218, 562.5, 1250, 599, 0.5], trai: [415, 248, 131, 112, 1186, 553.5, 1250, 599, 0.5], phai: [256, 248, 157, 116, 1250.5, 549.5, 1250, 599, 0.5] }, { than: [872, 2, 117, 123, 1348, 659.5, 1366, 693, 0.5], trai: [876, 248, 111, 83, 1312.5, 662.5, 1366, 693, 0.5], phai: [131, 248, 123, 118, 1363, 640.5, 1366, 693, 0.5] }];
export const BUOM_XA = { than: [2, 372, 80, 73, 1232.5, 579.2, 1250, 599, 0.5], trai: [342, 372, 72, 62, 1216.5, 574.8, 1250, 599, 0.5], phai: [256, 372, 84, 64, 1248.8, 572.8, 1250, 599, 0.5] };
export const CHO_XA = [[1398, 588, 1, 0], [1234, 474, 0.75, 1]]; // x, y, phóng, lật
export const SANG_BINH = [484, 2, 115, 135, 1082, 328, 0, 0, 4];
// Lớp tắt đèn: [ô..., đặt x, y]. Đầu tiên là đèn đế, lập lòe liên tục. Các đèn sau thỉnh thoảng mới chớp.
export const TAT = [[2, 2, 480, 244, 1210, 790, 0, 0, 0.5], [84, 372, 88, 68, 1038, 568, 0, 0, 0.5], [174, 372, 80, 68, 1856, 736, 0, 0, 0.5], [416, 372, 84, 40, 996, 750, 0, 0, 0.5], [502, 372, 36, 36, 1056, 608, 0, 0, 0.5], [540, 372, 64, 32, 1786, 774, 0, 0, 0.5], [548, 248, 212, 104, 1016, 690, 0, 0, 0.5]];
export const CHO_TIA = [[1122, 397, 215], [1028, 454, 270], [1150, 424, 200], [1478, 418, 340], [1823, 436, 250], [1822, 470, 250], [1094, 520, 180], [1146, 800, 160]]; // x, y, hướng bắn (độ, chiều kim đồng hồ)
const BINH = { x0: 1158, y0: 400, x1: 1466, y1: 776 }; // lòng bình
const KINH = [[1226, 34, 0.24], [1418, 16, 0.18]]; // vệt phản chiếu trên mặt kính: tâm x, nửa rộng, độ sáng
export const VUNG = [940, 240, 980, 700]; // x, y, rộng, cao trên tranh: bình, các đèn và chỗ tóe lửa
const TRAN_DIEM = 4e6; // điểm ảnh tối đa, cho máy yếu
/** Số điểm canvas trên một px tranh. cssW: bề ngang vùng VUNG đang hiện, px CSS. Không bao giờ dưới 1,5 lần cỡ CSS (máy 1x thì 1 lần). */
export const tiLeVe = (cssW, dpr) => Math.max((Math.min(dpr, 1.5) * cssW) / VUNG[2], Math.min((cssW * Math.min(dpr, 3)) / VUNG[2], Math.sqrt(TRAN_DIEM / (VUNG[2] * VUNG[3]))));
/** Chỗ đặt canvas trong lớp của ảnh nền, theo đúng cover và object-position 100% 60% của .ui-nen-menu. */
export function choDat(W, H) {
  const k = Math.max(W / 1920, H / 1080);
  const [x, y, w, h] = VUNG;
  return [W - 1920 * k + x * k, (H - 1080 * k) * 0.6 + y * k, w * k, h * k];
}
export const giayToiTia = (r) => 4 + 5 * r; // 4 đến 9 giây
/** Độ sáng đèn lúc t: ba sóng lệch nhịp nên không đều, đổi êm, không bao giờ tắt hẳn hay chớp. */
export const lapLoe = (i, t) => (Math.sin(t * 2.3 + i * 1.7) + Math.sin(t * 3.9 + i * 4.1) + Math.sin(t * 7.1 + i * 2.9)) / 3;

export function menuDong({ rung = Math.random, gio = globalThis.requestAnimationFrame } = {}) {
  const c = document.createElement('canvas');
  c.className = 'ui-nen-dong dong';
  c.setAttribute?.('aria-hidden', 'true');
  const nho = mayManCham();
  let ti = 1;
  let cu_ = '';
  c.width = VUNG[2]; c.height = VUNG[3];
  const g = c.getContext?.('2d');
  if (!g) return c;
  const tinh = giamChuyenDong() || mayCham();
  const hat = Array.from({ length: tinh ? 0 : nho ? 24 : 60 }, () => ({ x: rung(), y: rung(), v: 14 + 30 * rung(), r: 1.2 + 2.6 * rung(), p: 6.3 * rung() }));
  const atlas = hinhMenu('dong', '');
  let tia = [];
  let hen = tinh ? Infinity : giayToiTia(rung());
  let cu = null;
  const quang = (x, y, r, mau, a) => {
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, pha(mau, a)); q.addColorStop(1, pha(mau, 0));
    g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  const dan = ([ox, oy, w, h, x, y, , , to = 1], a = 1) => { g.globalAlpha = a; g.drawImage(atlas, ox, oy, w, h, x, y, w * to, h * to); g.globalAlpha = 1; };
  // Hai cánh trước, thân sau. Cánh chỉ xoay trong 10 độ, hơn nữa thì hở gốc (Art).
  const buom = (con, dx, dy, goc) => {
    g.save();
    g.translate(dx, dy);
    for (const [manh, chieu] of [[con.trai, 1], [con.phai, -1], [con.than, 0]]) {
      const [ox, oy, w, h, x, y, tx, ty, to] = manh;
      g.save();
      g.translate(tx, ty); g.rotate(chieu * goc); g.translate(-tx, -ty);
      g.drawImage(atlas, ox, oy, w, h, x, y, w * to, h * to);
      g.restore();
    }
    g.restore();
  };
  // Đặt canvas trùng ảnh nền phía trước nó, tính lại khi đổi cỡ cửa sổ, xoay máy hay đổi mật độ. Trả true khi vừa đổi.
  const dat = () => {
    const n = c.previousElementSibling;
    if (!n?.offsetWidth) return false;
    const [x, y, w, h] = choDat(n.offsetWidth, n.offsetHeight);
    const cssW = (w * n.getBoundingClientRect().width) / n.offsetWidth;
    const dpr = globalThis.devicePixelRatio || 1;
    const khoa = [n.offsetLeft, n.offsetTop, n.offsetWidth, n.offsetHeight, cssW, dpr].join();
    if (khoa === cu_) return false;
    cu_ = khoa;
    Object.assign(c.style, { left: `${n.offsetLeft + x}px`, top: `${n.offsetTop + y}px`, width: `${w}px`, height: `${h}px` });
    ti = tiLeVe(cssW, dpr);
    c.width = Math.round(VUNG[2] * ti); c.height = Math.round(VUNG[3] * ti);
    return true;
  };
  const ve = (t, dt) => {
    g.setTransform(ti, 0, 0, ti, -VUNG[0] * ti, -VUNG[1] * ti);
    g.imageSmoothingQuality = 'high';
    g.clearRect(...VUNG);
    const coHinh = !!atlas.complete && !!atlas.naturalWidth;
    if (coHinh) {
      g.globalCompositeOperation = 'lighter';
      dan(SANG_BINH, tinh ? 0.12 : 0.15 + 0.12 * lapLoe(0, t * 0.6));
      g.globalCompositeOperation = 'source-over';
      CHO_XA.forEach(([x, y, to, lat], i) => {
        const [, , , , , , tx, ty] = BUOM_XA.than;
        g.save();
        g.globalAlpha = 0.75;
        g.translate(x + (tinh ? 0 : 14 * Math.sin(t * 0.37 + i * 2)), y + (tinh ? 0 : 10 * Math.sin(t * 0.53 + i)));
        g.scale(lat ? -to : to, to); g.translate(-tx, -ty);
        buom(BUOM_XA, 0, 0, tinh ? 0 : 0.17 * Math.sin(t * (7 + i) + i));
        g.restore();
      });
      BUOM.forEach((con, i) => buom(con, tinh ? 0 : 5 * Math.sin(t * 0.6 + i * 2.1), tinh ? 0 : 8 * Math.sin(t * 0.9 + i * 2.4), tinh ? 0 : 0.15 * Math.sin(t * (3.2 + 0.5 * i) + i * 1.9)));
      // Con vật ở trong bình: nước, khói và ánh kính của chính tranh nền phủ lên trên nó, càng gần đáy càng đục. Bọt và vệt kính vẽ sau nên nằm phía trước.
      const nen = c.previousElementSibling;
      if (nen?.naturalWidth) {
        const [x, y, w, h] = [BINH.x0, BINH.y0, BINH.x1 - BINH.x0, BINH.y1 - BINH.y0];
        g.globalCompositeOperation = 'source-atop';
        g.globalAlpha = 0.36;
        g.drawImage(nen, x, y, w, h, x, y, w, h);
        g.globalAlpha = 1;
      }
    }
    g.globalCompositeOperation = 'lighter';
    for (const [x, w, a] of KINH) { // bầu dục dài, mờ dần cả bốn phía
      g.save();
      g.translate(x, (BINH.y0 + BINH.y1) / 2); g.scale(w, (BINH.y1 - BINH.y0) / 2);
      quang(0, 0, 1, M.hat, a);
      g.restore();
    }
    hat.forEach((h, i) => {
      const vet = i % 3 === 0; // một phần ba là vệt năng lượng bốc lên, còn lại là bụi sáng
      const len = (h.y + (t * h.v * (vet ? 2 : 1)) / (BINH.y1 - BINH.y0)) % 1; // 0 đáy bình, 1 nắp
      const x = BINH.x0 + 14 + h.x * (BINH.x1 - BINH.x0 - 28) + (vet ? 3 : 9) * Math.sin(t * 1.3 + h.p);
      const y = BINH.y1 - len * (BINH.y1 - BINH.y0);
      if (!vet) { quang(x, y, h.r * 1.8, M.hat, 0.75 * Math.sin(Math.PI * len)); return; }
      if (len >= 0.6) return;
      const dai = 30 + 40 * h.p / 6.3;
      const duoi = Math.min(BINH.y1, y + dai);
      const q = g.createLinearGradient(x, y, x, duoi);
      q.addColorStop(0, pha(M.hat, 0)); q.addColorStop(0.67, pha(M.hat, 0.6 * Math.min(1, len * 10, (0.6 - len) * 5))); q.addColorStop(1, pha(M.hat, 0)); // hai đầu mờ, đậm nhất ở một phần ba từ dưới lên
      g.fillStyle = q; g.fillRect(x, y, h.r > 2.5 ? 4 : 3, duoi - y);
    });
    g.globalCompositeOperation = 'source-over';
    if (coHinh) {
      if (!tinh) TAT.forEach((o, i) => dan(o, i ? Math.min(0.8, Math.max(0, lapLoe(i, t * 0.7) - 0.45) * 2.5) : 0.18 + 0.17 * lapLoe(1, t)));
    }
    g.globalCompositeOperation = 'lighter';
    if (t >= hen) {
      hen = t + giayToiTia(rung());
      const [x, y, huong] = CHO_TIA[Math.floor(rung() * CHO_TIA.length) % CHO_TIA.length];
      const goc = (huong * Math.PI) / 180;
      const dai = (25 + 15 * rung()) / 3;
      const khuc = [1, -1, 1].map((b) => [dai * (Math.cos(goc) - 0.6 * b * Math.sin(goc)), -dai * (Math.sin(goc) + 0.6 * b * Math.cos(goc))]);
      tia = Array.from({ length: nho ? 7 : 14 }, () => { const a = ((huong + 70 * (rung() - 0.5)) * Math.PI) / 180; const v = 90 + 260 * rung(); return { x, y, vx: Math.cos(a) * v, vy: -Math.sin(a) * v - 80, con: 0.25 + 0.3 * rung(), tuoi: 0, goc: [x, y], khuc }; });
    }
    tia = tia.filter((p) => (p.tuoi += dt) < p.con);
    if (tia.length) quang(...tia[0].goc, 70, M.tiaQuang, 0.45 * Math.max(0, 1 - tia[0].tuoi / tia[0].con));
    g.lineCap = 'round';
    for (const p of tia) {
      p.vy += 600 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      g.strokeStyle = pha(M.tia, 1 - p.tuoi / p.con); g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); g.stroke();
    }
    if (tia.length && tia[0].tuoi < 0.09) { // tia gấp khúc ở gốc cho ra tia điện
      let [x, y] = tia[0].goc;
      g.strokeStyle = pha(M.tia, 0.9); g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x, y);
      for (const [nx, ny] of tia[0].khuc) { x += nx; y += ny; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalCompositeOperation = 'source-over';
  };
  ve(0, 0);
  if (tinh) {
    // Đứng yên: vẽ lại khi có chỗ đặt, khi hình về và khi đổi cỡ.
    const lai = () => { if (!c.isConnected) return globalThis.removeEventListener?.('resize', lai); dat(); ve(0, 0); };
    const doiCo = () => (c.isConnected ? setTimeout(lai, 150) : globalThis.removeEventListener?.('resize', doiCo)); // lớp giao diện phóng lại xong mới đo
    gio?.(lai);
    atlas.decode?.().then(lai, () => {});
    globalThis.addEventListener?.('resize', doiCo);
    return c;
  }
  if (!gio) return c;
  const vong = (ms) => {
    if (!c.isConnected) return; // rời menu là vòng vẽ dừng hẳn
    cu ??= ms;
    if (dat()) vong.t = -1; // vừa đổi cỡ thì canvas trống, vẽ ngay
    const t = (ms - cu) / 1000;
    const dt = Math.max(0, t - (vong.t ?? 0));
    if (!nho || vong.t === -1 || dt >= 0.03) { ve(t, Math.min(dt, 0.05)); vong.t = t; } // điện thoại 30 khung mỗi giây
    gio(vong);
  };
  gio(vong);
  return c;
}
