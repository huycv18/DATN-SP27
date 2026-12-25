// Hiệu ứng chạy bằng dữ liệu (GD-121). Mỗi dòng VfxProfile.csv là một lớp của một hiệu ứng, thêm hiệu ứng thì thêm dòng.
// Chỉ là hình: không đổi mô phỏng, không đụng ctx.rng. Hạt tính thẳng theo tuổi nên khung nhanh hay chậm vẫn ra cùng hình.
import { mix } from './mau.mjs';
import { createRng } from '../core/rng.mjs';
import { mucDen } from '../data/cai-dat.mjs';

export const TRAN = 300; // hạt cùng lúc, kho dùng lại
const NAC = 8; // số nấc của dải màu
const LOE = 0.034; // giây, lõi trắng chỉ có trong hai khung đầu
const MUC = '#1A1440'; // vật cảnh, nét mực tím than như tranh (Art, ART-74)
const TAU = Math.PI * 2;

const daiMau = (chu) => {
  const m = String(chu).split('|');
  return Array.from({ length: NAC }, (_, i) => {
    const t = (i / (NAC - 1)) * (m.length - 1);
    const j = Math.min(m.length - 1, Math.floor(t));
    return mix(m[j], m[Math.min(m.length - 1, j + 1)], t - j);
  });
};

// ---- Dáng của hạt. o: { x, y } px, goc hướng bay trên màn, p tuổi 0 tới 1, t tuổi giây, c cỡ px, xa px đã bay, mau, k px mỗi u, hat số riêng 0 tới 1. ----
// Mỗi dáng có lõi sáng, viền màu và nét mực ở mép ngoài.
function vach(g, x0, y0, x1, y1, day, mau, loi = true, net = Math.max(2, day * 0.5)) {
  for (let i = 0; i < (loi ? 3 : 2); i++) {
    g.strokeStyle = i === 0 ? MUC : i === 1 ? mau : '#FFFFFF'; // vật cảnh
    g.lineWidth = i === 0 ? day + net : i === 1 ? day : day * 0.4;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  }
}

// Nét vuốt nhọn: đầu (x0, y0) dày day, đuôi (x1, y1) bằng duoi (mặc định 0).
function vuot(g, x0, y0, x1, y1, day, mau, loi = true, duoi = 0, muc = Math.min(4.5, 1.5 + day * 0.45)) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1;
  const [nx, ny] = [-(y1 - y0) / L / 2, (x1 - x0) / L / 2];
  for (let i = 0; i < (loi ? 3 : 2); i++) {
    const k = i === 2 ? 0.42 : 1;
    const [w, d] = [day * k, duoi * k];
    g.beginPath();
    g.moveTo(x0 + nx * w, y0 + ny * w);
    g.lineTo(x1 + nx * d, y1 + ny * d);
    g.lineTo(x1 - nx * d, y1 - ny * d);
    g.lineTo(x0 - nx * w, y0 - ny * w);
    g.quadraticCurveTo(x0 - ((x1 - x0) / L) * w, y0 - ((y1 - y0) / L) * w, x0 + nx * w, y0 + ny * w);
    if (i === 0) { g.strokeStyle = MUC; g.lineWidth = muc; g.stroke(); } else { g.fillStyle = i === 1 ? mau : '#FFFFFF'; g.fill(); } // vật cảnh
  }
}

function da(g, o, n, xa) {
  g.beginPath();
  for (let i = 0; i < n; i++) { const a = o.goc + (i / n) * TAU; const r = o.c * xa(i); g.lineTo(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r); }
  g.closePath();
}

const giat = (n) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v) - 0.5; }; // số gãy khúc cố định theo n, từ -0,5 tới 0,5

const HAT = {
  Spark(g, o) { // tia lửa: đầu dày đuôi nhọn theo hướng bay, ngắn dần
    const d = Math.min(o.c * (1.2 - o.p), o.xa + o.c * 0.25); // vừa sinh thì đuôi chưa có, để không đâm xuyên mục tiêu
    vuot(g, o.x, o.y, o.x - Math.cos(o.goc) * d, o.y - Math.sin(o.goc) * d, Math.max(3, o.c * 0.2 * (1 - o.p * 0.5)), o.mau, o.p < 0.4, 0, 2.2);
  },
  Shard(g, o) { // vụn: mảnh năm cạnh, xoay
    o.goc += (o.hat - 0.5) * 6 * o.p + o.hat * TAU;
    da(g, o, 5, (i) => 0.6 + 0.4 * Math.abs(Math.sin(i * 2.3 + o.hat * 9)));
    g.fillStyle = o.mau; g.fill();
    g.strokeStyle = MUC; g.lineWidth = Math.max(1.5, Math.min(4, o.c * 0.22)); g.stroke();
  },
  Glint(g, o) { // ánh lấp lánh: sao bốn cánh nhọn, bừng lên rồi tắt
    const c = o.c * Math.sin(o.p * Math.PI);
    if (c < 1) return;
    const cung = (k) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + o.p * 0.5; const r = c * k * (i % 2 ? 0.16 : i % 4 ? 0.65 : 1); g.lineTo(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r); } g.closePath(); };
    cung(1.12); g.fillStyle = MUC; g.fill();
    cung(1); g.fillStyle = o.mau; g.fill();
    cung(0.55); g.fillStyle = '#FFFFFF'; g.fill(); // vật cảnh
  },
  Crystal(g, o) { // mảnh tinh thể: thoi dài hai mặt sáng tối, xoay
    const a = o.hat * TAU + (o.hat - 0.5) * 7 * o.p;
    const [c, s] = [Math.cos(a) * o.c, Math.sin(a) * o.c];
    const d = [[c, s], [-s * 0.42, c * 0.42], [-c, -s], [s * 0.42, -c * 0.42]];
    const ve = (ds) => { g.beginPath(); for (const [x, y] of ds) g.lineTo(o.x + x, o.y + y); g.closePath(); };
    ve(d); g.fillStyle = o.mau; g.fill();
    g.strokeStyle = MUC; g.lineWidth = Math.max(1.5, Math.min(4, o.c * 0.2)); g.stroke();
    ve(d.slice(0, 3)); g.fillStyle = o.vien; g.fill();
  },
  Puff(g, o) { // cụm bụi hay khí: ba thùy, mảng phẳng, viền là màu cuối dải thay nét mực để ra khí chứ không ra sỏi
    g.globalAlpha *= 0.82;
    da(g, o, 18, (i) => 0.82 + 0.18 * Math.abs(Math.cos((i / 18) * Math.PI * 3)));
    g.fillStyle = o.mau; g.fill();
    g.strokeStyle = o.vien; g.lineWidth = Math.max(1.5, o.c * 0.1); g.stroke();
  },
  Ring(g, o) { // vòng dội, vuông góc với hướng bay: năm cung đứt đoạn, dài ngắn dày mỏng không đều
    const day = Math.max(2, 0.05 * o.k * (1 - o.p * 0.6));
    for (let net = 0; net < 3; net++) {
      if (net === 2 && o.t > LOE) return;
      g.strokeStyle = net === 0 ? MUC : net === 1 ? o.mau : '#FFFFFF'; // vật cảnh
      for (let i = 0; i < 5; i++) {
        const [r1, r2] = [giat(o.hat * 31 + i) + 0.5, giat(o.hat * 47 + i * 3) + 0.5];
        const tu = (i / 5) * TAU + o.hat * TAU + r1 * 0.35;
        const w = day * (0.55 + 1.1 * r2) * (1 - o.p * 0.4);
        g.lineWidth = net === 0 ? w + day * 0.9 : net === 1 ? w : w * 0.4;
        g.beginPath(); g.ellipse(o.x, o.y, o.c * 0.45, o.c, o.goc, tu, tu + (0.5 + 0.45 * r2) * (1 - o.p * 0.45)); g.stroke();
      }
    }
  },
  Ghost(g, o) { // bóng mờ của người lúc Dash, hình truyền vào
    if (!o.img) return;
    g.globalAlpha = 0.8 * (1 - o.p);
    const s = o.canh * o.co;
    g.drawImage(o.img, o.x - s / 2, o.y - s / 2, s, s);
  },
  Drop(g, o) { // giọt hình nước: đầu tròn, đuôi nhọn về chỗ vừa rời, ba cỡ
    const c = o.c * [0.55, 0.78, 1][Math.min(2, Math.floor(o.hat * 3))];
    const d = Math.min(c * 2.6, o.xa + c * 0.6);
    vuot(g, o.x, o.y, o.x - Math.cos(o.goc) * d, o.y - Math.sin(o.goc) * d, c * 1.5, o.mau, false, 0, 2.6);
  },
  Rim(g, o) { // viền sáng một nhịp quanh ba lô
    g.globalAlpha = Math.sin(o.p * Math.PI);
    for (const [mau, w] of [[MUC, 0.075], [o.mau, 0.045]]) {
      g.strokeStyle = mau; g.lineWidth = w * o.k;
      g.beginPath(); g.ellipse(o.x, o.y, o.c * 0.8, o.c, 0, 0, TAU); g.stroke();
    }
  },
  Fog(g, o) { // hơi thở mờ kính mũ: hiện lên rồi tan
    g.globalAlpha = 0.8 * Math.sin(o.p * Math.PI);
    g.fillStyle = o.mau;
    g.beginPath(); g.ellipse(o.x, o.y, o.c, o.c * 0.8, 0, 0, TAU); g.fill();
  },
  Blast(g, o) { // chớp phụt: một lưỡi chính dài theo hướng bắn, hai lưỡi ngắn xòe bên, một luồng nhỏ ngược về sau
    for (let net = 0; net < 3; net++) {
      if (net === 2 && o.t > LOE) return;
      const c = o.c * (net === 2 ? 0.55 : 1);
      g.beginPath();
      for (const [lech, dai, be] of [[0, 3, 0.2], [0.6 + o.hat * 0.2, 1.35, 0.14], [-0.55 - o.hat * 0.2, 1.15, 0.13], [Math.PI, 0.8, 0.12]]) {
        const [cs, sn] = [Math.cos(o.goc + lech) * c, Math.sin(o.goc + lech) * c];
        const [mx, my, nx, ny] = [o.x + cs * dai * 0.12, o.y + sn * dai * 0.12, -sn * be, cs * be];
        g.moveTo(o.x, o.y);
        g.quadraticCurveTo(mx + nx * 2, my + ny * 2, o.x + cs * dai, o.y + sn * dai);
        g.quadraticCurveTo(mx - nx * 2, my - ny * 2, o.x, o.y);
      }
      if (net === 0) { g.strokeStyle = MUC; g.lineWidth = 0.055 * o.k; g.stroke(); continue; }
      g.fillStyle = net === 1 ? o.mau : '#FFFFFF'; // vật cảnh
      g.fill();
    }
  },
  Wave(g, o) { // vòng lan trên mặt sàn, theo đúng phép chiếu: chín cung đứt đoạn, dài ngắn dày mỏng không đều, vòng to thì nét dày hơn
    const day = Math.max(2, (0.05 * o.k + 0.03 * o.c) * (1 - o.p * 0.6));
    for (let net = 0; net < 2; net++) for (let i = 0; i < 9; i++) {
      const [r1, r2, r3] = [giat(o.hat * 31 + i) + 0.5, giat(o.hat * 47 + i * 3) + 0.5, giat(o.hat * 11 + i * 5)];
      const w = day * (0.4 + 1.2 * r2);
      const tu = ((i + r1 * 0.45) / 9) * TAU + o.hat * TAU;
      g.strokeStyle = net ? o.mau : MUC;
      g.lineWidth = net ? w : w + day * 0.7;
      g.beginPath(); g.ellipse(o.x, o.y, o.c * o.sx * (1 + r3 * 0.05), o.c * o.sy * (1 + r3 * 0.05), 0, tu, tu + (0.25 + 0.42 * r2) * (1 - o.p * 0.5)); g.stroke();
    }
  },
  Plate(g, o) { // mảnh vỏ sắt: tứ giác lệch hơi cong, một cạnh rách, có đinh tán, hai cỡ
    const c = o.c * (o.hat > 0.5 ? 1 : 0.68);
    g.save();
    g.translate(o.x, o.y);
    g.rotate(o.hat * TAU + (o.hat - 0.5) * 7 * o.p);
    g.scale(1, 0.55 + 0.4 * Math.abs(Math.cos(o.hat * 9 + o.p * 5))); // lật trong không gian
    g.beginPath();
    g.moveTo(-c, -c * 0.55);
    g.quadraticCurveTo(0, -c * 0.95, c * 0.9, -c * 0.6);
    for (const [x, y] of [[0.62, -0.28], [0.98, -0.02], [0.6, 0.2], [0.8, 0.62]]) g.lineTo(x * c, y * c); // cạnh rách
    g.quadraticCurveTo(0, c * 0.4, -c * 0.8, c * 0.7);
    g.closePath();
    g.fillStyle = o.mau; g.fill();
    g.strokeStyle = MUC; g.lineWidth = Math.max(1.5, Math.min(4, c * 0.16)); g.stroke();
    g.fillStyle = MUC;
    for (const x of o.hat > 0.5 ? [-0.62, 0.1] : [-0.5]) { g.beginPath(); g.arc(x * c, -c * 0.28, Math.max(1, c * 0.1), 0, TAU); g.fill(); }
    g.restore();
  },
  Piece(g, o) { // một khúc cắt từ hình của Art, hình truyền vào, xoay và có khúc lật
    if (!o.img) return;
    g.save();
    g.translate(o.x, o.y);
    g.rotate(o.hat * TAU + (o.hat - 0.5) * 4 * o.p);
    g.scale(o.hat > 0.6 ? -1 : 1, 1);
    const w = (o.c * o.img.width) / o.img.height;
    g.drawImage(o.img, -w / 2, -o.c / 2, w, o.c);
    g.restore();
  },
  Claw(g, o) { // ba ngón ngàm của Plasma Tether lóe sáng, chụm về giữa
    for (let i = -1; i <= 1; i++) {
      const a = o.goc + i * 1.05;
      const [c, n] = [Math.cos(a), Math.sin(a)];
      vuot(g, o.x + c * o.c * 0.35, o.y + n * o.c * 0.35, o.x + c * o.c * 1.2, o.y + n * o.c * 1.2, o.c * 0.34, o.mau, o.t < LOE);
    }
  },
};

// ---- Quầng sáng mềm rất nhẹ, bán kính theo LightRadius. Hình vẽ sẵn một lần cho mỗi màu, rồi phóng. Tắt cùng mục "Đèn và quầng sáng" ở Cài đặt. ----
const QUANG = 32; // px, nửa cạnh hình quầng
const BAC = [[0, 0.3], [0.35, 0.13], [0.7, 0.03], [1, 0]]; // độ đậm từ tâm ra mép
function hinhQuang(makeCanvas, mau) {
  const c = makeCanvas(QUANG * 2, QUANG * 2);
  const v = c.getContext('2d');
  const nen = v.createRadialGradient(QUANG, QUANG, 0, QUANG, QUANG, QUANG);
  for (const [cho, a] of BAC) nen.addColorStop(cho, mau + Math.round(a * 255).toString(16).padStart(2, '0'));
  v.fillStyle = nen;
  v.fillRect(0, 0, QUANG * 2, QUANG * 2);
  return c;
}
// Quầng quanh đoạn (x0, y0) tới (x1, y1): hai nửa tròn ở hai đầu, cột giữa của hình kéo dài ở thân.
function quang(g, hinh, x0, y0, x1, y1, r, dam) {
  const L = Math.hypot(x1 - x0, y1 - y0);
  g.save();
  g.globalAlpha *= dam;
  g.translate(x0, y0);
  if (L > 1) {
    g.rotate(Math.atan2(y1 - y0, x1 - x0));
    g.drawImage(hinh, 0, 0, QUANG, QUANG * 2, -r, -r, r, r * 2);
    g.drawImage(hinh, QUANG - 1, 0, 2, QUANG * 2, 0, -r, L, r * 2);
    g.drawImage(hinh, QUANG, 0, QUANG, QUANG * 2, L, -r, r, r * 2);
  } else g.drawImage(hinh, -r, -r, r * 2, r * 2);
  g.restore();
}
const toiDau = (h, L) => (h.toc ? Math.min(1, (h.toc * (h.t + 1 / 120) * h.k) / L) : 1); // phần đường đạn đã bay

// ---- Dáng nối hai điểm a, b (px). h: { p tuổi, t giây, k, co cỡ đầu px, het cỡ cuối px, mau, toc u/giây, so, cang, long, con phần còn lại hay đã làm xong 0 tới 1, r bán kính thân px, tuoi giây từ lúc bắt đầu } ----
const DAY = {
  // Đạn: thân dài sáng, vệt thẳng ở sau, hết 0,6 đời thì đứt khúc. toc 0 là đạn đã tới nơi, còn lại là đang bay.
  Bullet(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const dau = toiDau(h, L);
    const than = Math.min(1, (3.6 * h.k) / L) * (h.toc ? 1 : Math.max(0, 1 - h.t / 0.06)); // đuôi đuổi kịp đầu trong 0,06 giây
    const diem = (s) => [a.x + dx * s, a.y + dy * s];
    const dut = Math.max(0, (h.p - 0.6) / 0.4);
    const n = dut ? Math.max(1, Math.round((L * dau) / (0.9 * h.k))) : 1;
    const day = h.co * 1.7 * (1 - 0.4 * h.p);
    for (let i = 0; i < n && dut < 1; i++) { // cả vệt vuốt từ nòng bằng 0 tới đầu dày nhất, đứt khúc rồi thì mỗi khúc vẫn vuốt
      const [s, e] = [(i + dut * 0.5) / n, (i + 1 - dut * 0.5) / n];
      vuot(g, ...diem(e * dau), ...diem(s * dau), day * (0.35 + 0.65 * e), h.mau, h.p < 0.4, day * 0.3 * e);
    }
    if (than > 0 && (!h.toc || dau < 1)) vuot(g, ...diem(dau), ...diem(Math.max(0, dau - than)), h.co * 3, h.mau, true, h.co * 1.2);
  },
  // Dây năng lượng: hai sợi xoắn, nút sáng chạy về a. cang 0 tới 1 thì thẳng dần và rung, long 0 tới 1 thì đứt đoạn dần.
  Helix(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const toi = h.toi ?? 1;
    const U = (L * toi) / h.k; // u, dài thật của dây lúc này
    const [nx, ny] = [-dy / L, dx / L];
    const bien = h.co + (h.het - h.co) * h.cang + h.long * 0.5 * h.co;
    const n = Math.max(12, Math.min(72, Math.round((L * toi) / (0.12 * h.k))));
    const pha = h.t * 9;
    const rung = h.yen ? 0 : h.cang * 0.02 * h.k;
    const lech = (s, soi) => (Math.sin(s * U * 5.5 - pha + soi * Math.PI) * bien + Math.sin(s * 31 + h.t * 140) * rung) * Math.min(1, Math.sin(s * Math.PI) * 3);
    const day = 0.075 * h.k;
    // Lượt 0 là nửa sợi nằm sau, tối hơn. Lượt 1 là nửa nằm trước.
    for (let luot = 0; luot < 2; luot++) {
      for (let net = 0; net < 2; net++) {
        g.strokeStyle = net ? (luot ? h.mau : h.mauSau) : MUC;
        g.lineWidth = net ? day : day * 1.8;
        g.beginPath();
        for (let soi = 0; soi < 2; soi++) for (let i = 0; i < n; i++) {
          const [s, e] = [i / n, (i + 1) / n];
          if ((Math.cos(s * U * 5.5 - pha + soi * Math.PI) > 0) !== !!luot) continue;
          if (h.long && ((s * U * 1.6 + h.t * 1.5) % 1) < h.long * 0.7) continue;
          const [p, q] = [lech(s, soi), lech(e, soi)];
          g.moveTo(a.x + dx * s * toi + nx * p, a.y + dy * s * toi + ny * p);
          g.lineTo(a.x + dx * e * toi + nx * q, a.y + dy * e * toi + ny * q);
        }
        g.stroke();
      }
    }
    for (let i = 0; i < h.so; i++) {
      const s = 1 - ((h.t * (h.toc / U) + i / h.so) % 1);
      if (h.long && ((s * U * 1.6 + h.t * 1.5) % 1) < h.long * 0.7) continue;
      for (const [mau, r] of [[MUC, 0.12], [h.mau, 0.09], ['#FFFFFF', 0.055]]) { // vật cảnh
        g.fillStyle = mau;
        g.beginPath(); g.arc(a.x + dx * s * toi, a.y + dy * s * toi, r * h.k, 0, TAU); g.fill();
      }
    }
  },
  // Kim: vệt mảnh thu dần về phía đích, thân kim hai ngạnh chỉ hiện lúc còn bay.
  Dart(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const dau = toiDau(h, L);
    const duoi = Math.min(dau, Math.max(0, h.p * 1.3 - 0.3));
    if (duoi < dau) vuot(g, a.x + dx * dau, a.y + dy * dau, a.x + dx * duoi, a.y + dy * duoi, h.co * 1.6 * (1 - h.p * 0.5), h.mau, false, 0, 2);
    if (h.toc ? dau >= 1 : h.t > 0.05) return;
    const [x, y, c, s, u] = [a.x + dx * dau, a.y + dy * dau, dx / L, dy / L, 0.42 * h.k];
    g.beginPath();
    for (const [p, q] of [[0, 0], [-0.35, 0.09], [-0.8, 0.07], [-1.05, 0.26], [-0.92, 0], [-1.05, -0.26], [-0.8, -0.07], [-0.35, -0.09]]) g.lineTo(x + (c * p - s * q) * u, y + (s * p + c * q) * u);
    g.closePath();
    g.strokeStyle = MUC; g.lineWidth = 0.05 * h.k; g.stroke();
    g.fillStyle = h.mau; g.fill();
  },
  // Vạch nối dụng cụ với chỗ đang làm, có đốt sáng chạy tới.
  Beam(g, a, b, h) {
    vach(g, a.x, a.y, b.x, b.y, h.co, h.mau, false);
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    for (let i = 0; i < h.so; i++) {
      const s = (h.t * ((h.toc * h.k) / L) + i / h.so) % 1;
      const e = Math.min(1, s + (0.12 * h.k) / L);
      vach(g, a.x + (b.x - a.x) * s, a.y + (b.y - a.y) * s, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e, h.co * 1.6, h.mau);
    }
  },
  // Vết cắt trên mặt vật: chạy từ mép vào tới lưỡi ở b, dài r px. Màu nguội dần từ lưỡi về mép. cong: độ võng.
  Cut(g, a, b, h, cong = 0) {
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const [cx, cy] = [(b.x - a.x) / L, (b.y - a.y) / L];
    const diem = (s) => { const v = (s - 1) * h.r; const q = cong * h.k * Math.sin(s * Math.PI) * Math.min(1, h.r / h.k); return [b.x + cx * v - cy * q, b.y + cy * v + cx * q]; };
    for (let net = 0; net < 2; net++) for (let i = 0; i < NAC; i++) {
      const [s, e] = [i / NAC, (i + 1) / NAC];
      g.strokeStyle = net ? h.dai[NAC - 1 - i] : MUC;
      g.lineWidth = h.co * (0.35 + (0.65 * i) / NAC) + (net ? 0 : 3);
      g.beginPath(); g.moveTo(...diem(s)); g.lineTo(...diem(e)); g.stroke();
    }
  },
  CutArc: (g, a, b, h) => DAY.Cut(g, a, b, h, 0.16),
  // Vòng lục giác: khép vào thân trong 0,15 giây, rồi mất từng cạnh theo thời gian còn lại.
  Hex(g, a, b, h) {
    const R = (h.r + h.co) * (h.yen ? 1 : 1 + 0.15 * Math.max(0, 1 - h.tuoi / 0.15));
    const xoay = h.yen ? 0 : h.tuoi * 0.4;
    const canh = h.con * 6;
    for (let net = 0; net < 3; net++) {
      g.strokeStyle = net === 0 ? MUC : net === 1 ? h.mau : '#FFFFFF'; // vật cảnh
      g.lineWidth = (net === 0 ? 0.14 : net === 1 ? 0.09 : 0.03) * h.k;
      g.beginPath();
      for (let i = 0; i < canh; i++) {
        const [p, q] = [xoay + (i * TAU) / 6, xoay + ((i + 1) * TAU) / 6];
        const phan = Math.min(1, canh - i) * 0.88;
        const [x0, y0, x1, y1] = [Math.cos(p) * R, Math.sin(p) * R, Math.cos(q) * R, Math.sin(q) * R];
        g.moveTo(b.x + x0, b.y + y0);
        g.lineTo(b.x + x0 + (x1 - x0) * phan, b.y + y0 + (y1 - y0) * phan);
      }
      g.stroke();
    }
    for (let i = 0; i < canh; i++) { // chấm sáng ở góc
      const q = xoay + (i * TAU) / 6;
      for (const [mau, r] of [[MUC, 0.085], [h.mau, 0.062], ['#FFFFFF', 0.036]]) { // vật cảnh
        g.fillStyle = mau;
        g.beginPath(); g.arc(b.x + Math.cos(q) * R, b.y + Math.sin(q) * R, r * h.k, 0, TAU); g.fill();
      }
    }
  },
  // Luồng khí đẩy như tranh Thơ: hai lưỡi nhọn sáng ở ống xả, rồi các cụm chồng nhau thành một khối liền, xa dần thì to, méo, nhạt và tản ra.
  // a là ống xả, b cách a 1 u theo chiều phụt. h: chay số vòng đã trôi, xa lần chiều dài gốc (toc x LifeSeconds), dam độ đậm, cu chiều phụt trễ lại một nhịp để đuôi luồng uốn theo.
  Jet(g, a, b, h) {
    const [ux, uy] = [b.x - a.x, b.y - a.y];
    const L = h.xa * h.toc * h.song; // tính theo u trên màn
    const manh = Math.max(0, Math.min(1, h.xa - 1)); // 0 là bay đều, 1 là đang phụt mạnh
    const to = h.k * (0.8 + 0.2 * h.xa) * (0.6 + 0.4 * manh); // bay đều thì nhỏ và trong hơn, để còn thấy chân người
    const cum = [];
    for (let i = 0; i < h.so; i++) {
      const vong = i / h.so + h.chay;
      const ma = i * 7.3 + Math.floor(vong) * 3.1; // mỗi lần cụm quay lại ống xả là một cụm khác
      const [r1, r2, r3] = [giat(ma), giat(ma + 1.7), giat(ma + 4.9)];
      const s = Math.min(1, Math.max(0, vong - Math.floor(vong) + (r1 * 1.4) / h.so));
      const [dx, dy] = [ux + (h.cu.x - ux) * s, uy + (h.cu.y - uy) * s];
      const D = Math.hypot(ux, uy) || 1;
      const r = (h.co + (h.het - h.co) * s) * (to / h.k) * (0.9 + 0.8 * r2);
      const ngang = r3 * r * 1.9 * s;
      cum.push({ s, r, x: a.x + dx * s * L - (uy / D) * ngang, y: a.y + dy * s * L + (ux / D) * ngang, mo: Math.min(1, (1 - s) / 0.4) });
    }
    cum.sort((p, q) => q.s - p.s);
    const nen = g.globalAlpha ?? 1;
    for (const [mau, them, toi, co] of [[h.dai[6], 0.02, 1, 1], [h.dai[2], 0, 1, 1], [h.dai[1], 0, 0.8, 0.62], [h.dai[0], 0, 0.55, 0.5]]) {
      g.fillStyle = mau;
      for (const o of cum) {
        if (o.s > toi) continue;
        g.globalAlpha = nen * h.dam * o.mo * (0.3 + 0.7 * manh);
        g.beginPath(); g.arc(o.x, o.y, o.r * co * (toi < 1 ? 1 - (o.s / toi) * 0.6 : 1) + them * h.k, 0, TAU); g.fill();
      }
    }
    const D = Math.hypot(ux, uy) || 1;
    const [nx, ny] = [-uy / D, ux / D];
    for (const [mau, w, dai] of [[h.dai[6], 0.05, 0.42], [h.dai[2], 0.036, 0.39], [h.dai[0], 0.022, 0.34]]) {
      g.globalAlpha = nen * h.dam;
      g.fillStyle = mau;
      for (const phia of [-1, 1]) {
        const [x, y] = [a.x + nx * phia * 0.042 * to, a.y + ny * phia * 0.042 * to];
        const [cx, cy] = [x + ux * L * dai + nx * phia * 0.05 * to, y + uy * L * dai + ny * phia * 0.05 * to];
        g.beginPath();
        g.moveTo(x + nx * w * to * 0.7, y + ny * w * to * 0.7);
        g.quadraticCurveTo(x + ux * L * 0.2 + nx * w * to * 1.3, y + uy * L * 0.2 + ny * w * to * 1.3, cx, cy);
        g.quadraticCurveTo(x + ux * L * 0.2 - nx * w * to * 1.3, y + uy * L * 0.2 - ny * w * to * 1.3, x - nx * w * to * 0.7, y - ny * w * to * 0.7);
        g.closePath(); g.fill();
      }
    }
  },
  // Vạch trên sàn qua các điểm h.net (px): vạch báo đòn. h.nhon: vuốt nhọn dần về điểm đầu, là vệt quét.
  Mark(g, a, b, h) {
    const n = h.net.length - 1;
    for (let net = 0; net < 2; net++) {
      g.strokeStyle = net ? h.mau : MUC;
      for (let i = 0; i < (h.nhon ? n : 1); i++) {
        const day = h.co * (h.nhon ? (i + 1) / n : 1);
        g.lineWidth = net ? day : day + 0.04 * h.k;
        g.beginPath();
        for (const [x, y] of h.nhon ? h.net.slice(i, i + 2) : h.net) g.lineTo(x, y);
        g.stroke();
      }
    }
  },
  // Tia điện: đường gãy khúc, đổi dáng 8 lần mỗi giây.
  Bolt(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const nhip = h.yen ? 0 : Math.floor(h.t * 8);
    for (let i = 0; i < h.so; i++) for (let net = 0; net < 3; net++) {
      g.strokeStyle = net === 0 ? MUC : net === 1 ? h.mau : '#FFFFFF'; // vật cảnh
      g.lineWidth = (net === 0 ? 0.17 : net === 1 ? 0.11 : 0.045) * h.k * (i ? 0.6 : 1);
      g.beginPath();
      for (let j = 0; j <= 7; j++) {
        const q = j % 7 ? giat(nhip * 13 + i * 5 + j) * 2 * h.co : 0;
        g.lineTo(a.x + (dx * j) / 7 - (dy / L) * q, a.y + (dy * j) / 7 + (dx / L) * q);
      }
      g.stroke();
    }
  },
  // Tia phóng điện: gốc dày, ngọn nhọn, một nhánh con, đổi dáng mỗi 60 ms. ma: số riêng của tia để các tia không giống nhau.
  Fork(g, a, b, h) {
    const nhip = (h.yen ? 0 : Math.floor(h.t / 0.06)) * 13 + (h.ma ?? 0) * 37;
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const tia = (x0, y0, ux, uy, n, day, ma) => {
      const L = Math.hypot(ux, uy) || 1;
      const p = Array.from({ length: n + 1 }, (_, j) => { const q = j && j < n ? giat(ma + j * 1.9) * 0.24 * L : 0; return [x0 + (ux * j) / n - (uy / L) * q, y0 + (uy * j) / n + (ux / L) * q]; });
      return p.slice(1).map((q, j) => [p[j], q, day * (1 - (j + 0.5) / n) + day * 0.12]);
    };
    const than = tia(a.x, a.y, dx, dy, 6, h.co, nhip);
    const [rx, ry] = than[2][1];
    const lech = (giat(nhip + 5) > 0 ? 1 : -1) * 0.6;
    const nhanh = tia(rx, ry, (dx * Math.cos(lech) - dy * Math.sin(lech)) * 0.3, (dx * Math.sin(lech) + dy * Math.cos(lech)) * 0.3, 3, h.co * 0.5, nhip + 9);
    for (let net = 0; net < 3; net++) {
      g.strokeStyle = net === 0 ? MUC : net === 1 ? h.mau : '#FFFFFF'; // vật cảnh
      for (const [p, q, w] of [...than, ...nhanh]) {
        g.lineWidth = net === 0 ? w + 0.035 * h.k : net === 1 ? w : w * 0.45;
        g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke();
      }
    }
  },
  // Hồ quang: tia điện nối đúng hai kẹp đang bám.
  Arc(g, a, b, h) {
    DAY.Bolt(g, a, b, h);
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    for (const [o, d] of [[a, -1], [b, 1]]) { // kẹp: thân thép và hai ngàm chĩa vào nhau
      const [ux, uy] = [(dx / L) * d, (dy / L) * d];
      for (const [mau, w] of [[MUC, 0.17], ['#C9D0E0', 0.11]]) { // vật cảnh
        g.strokeStyle = mau;
        g.lineWidth = w * h.k;
        g.beginPath();
        g.moveTo(o.x + ux * 0.3 * h.k, o.y + uy * 0.3 * h.k); g.lineTo(o.x + ux * 0.13 * h.k, o.y + uy * 0.13 * h.k);
        for (const t of [-1, 1]) { g.moveTo(o.x + ux * 0.13 * h.k, o.y + uy * 0.13 * h.k); g.lineTo(o.x - uy * t * 0.12 * h.k, o.y + ux * t * 0.12 * h.k); }
        g.stroke();
      }
    }
  },
  // Sóng sáng chạy dọc dây từ a tới b.
  Pulse(g, a, b, h) {
    const [s, e] = [Math.max(0, h.p * 1.25 - 0.25), Math.min(1, h.p * 1.25)];
    vach(g, a.x, a.y, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e, h.co * 0.5, h.mauSau, false);
    vach(g, a.x + (b.x - a.x) * s, a.y + (b.y - a.y) * s, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e, h.co * 1.6, h.mau);
  },
  // Món vừa nhặt: hình của món bay vòng lên rồi nhanh dần vào ba lô, nhỏ dần. Chưa có hình thì là một giọt sáng.
  Item(g, a, b, h) {
    const s = h.p * h.p;
    const cho = (q) => [a.x + (b.x - a.x) * q, a.y + (b.y - a.y) * q - Math.sin(q * Math.PI) * 0.45 * h.k];
    const [x, y] = cho(s);
    const [x0, y0] = cho(Math.max(0, s - 0.22));
    vuot(g, x, y, x0, y0, 0.12 * h.k, h.mau, false);
    const c = h.co + (h.het - h.co) * s;
    if (h.img) g.drawImage(h.img, x - c / 2, y - c / 2, c, c);
    else { g.fillStyle = h.mau; g.beginPath(); g.arc(x, y, c * 0.3, 0, TAU); g.fill(); }
  },
  // Con vật vừa bắt được: co thành khối sáng rồi bị hút theo dây về a. so 0 là bắt tay, không có dây.
  Orb(g, a, b, h) {
    const hut = Math.max(0, (h.p - 0.25) / 0.75) ** 2;
    const [x, y] = [b.x + (a.x - b.x) * hut, b.y + (a.y - b.y) * hut];
    if (h.so) DAY.Helix(g, a, { x, y }, { ...h, so: 0, co: h.het * 0.5, het: h.het * 0.5, long: 0 });
    const r = h.co + (h.het - h.co) * Math.min(1, h.p / 0.25);
    const goc = Math.atan2(a.y - b.y, a.x - b.x);
    for (const [mau, w] of [[MUC, r + 0.045 * h.k], [h.mau, r], ['#FFFFFF', r * 0.5]]) { // vật cảnh
      const [rx, ry] = [w * (1 + 1.4 * Math.sqrt(hut) * (1 - hut)), w * (1 - 0.3 * hut)];
      g.fillStyle = mau;
      g.beginPath();
      for (let i = 0; i < 28; i++) { // mép gợn như giọt năng lượng
        const q = (i / 28) * TAU;
        const m = 1 + 0.06 * Math.sin(q * 3 + h.t * 45) + 0.04 * Math.sin(q * 2 - h.t * 30);
        const [u, v] = [Math.cos(q) * rx * m, Math.sin(q) * ry * m];
        g.lineTo(x + u * Math.cos(goc) - v * Math.sin(goc), y + u * Math.sin(goc) + v * Math.cos(goc));
      }
      g.closePath(); g.fill();
    }
  },
  Lash: (g, a, b, h) => DAY.Helix(g, a, b, { ...h, long: 0, toi: Math.sin(h.p * Math.PI) }), // dây phóng ra rồi thu về
};

const MAN = ['Hold', 'Shake']; // việc của cả màn hình, không phải hạt
const YEN = {};
export function createVfx(ctx, { calm, makeCanvas = null }) {
  const kho = Array.from({ length: TRAN }, () => ({ d: null, luc: 0, song: 1, x: 0, z: 0, h: 0, vx: 0, vz: 0, vh: 0, hat: 0, a: { x: 0, z: 0, h: 0 }, b: { x: 0, z: 0, h: 0 } }));
  const ngau = createRng(121);
  let dong = null; // các dòng VfxProfile đã đổi ra số, theo Event
  let [ke, gio, map] = [0, 0, null];
  let sang = []; // đèn của các hiệu ứng kéo dài ở khung trước
  // Phép chiếu của khung này: điểm = goc + x ex + z ez + h eh, tính một lần để không cấp phát theo từng hạt.
  const C = { gx: 0, gy: 0, xx: 0, xy: 0, zx: 0, zy: 0, hx: 0, hy: 0, k: 108 };
  const mx = (x, z, h) => C.gx + x * C.xx + z * C.zx + h * C.hx;
  const my = (x, z, h) => C.gy + x * C.xy + z * C.zy + h * C.hy;
  const [A, B, O] = [{ x: 0, y: 0 }, { x: 0, y: 0 }, {}];
  const tan = { long: 0, img: null }; // dây không còn ai giữ thì đứt đoạn dần tới hết đời

  const bang = () => {
    if (dong || !ctx.c1?.VfxProfile) return dong ?? {};
    dong = {};
    for (const r of ctx.c1.VfxProfile) {
      (dong[r.Event] ??= []).push({
        ...r, so: r.Count ?? 1, cho: r.DelaySeconds ?? 0, toc: r.Speed ?? 0, can: r.Drag ?? 0, co: r.Size ?? 0, het: r.SizeEnd ?? r.Size ?? 0,
        huong: ((r.DirectionDeg ?? 0) * Math.PI) / 180, toe: ((r.SpreadDeg ?? 0) * Math.PI) / 180,
        ket: r.Result === null ? null : String(r.Result).split('|'), mau: daiMau(r.ColorRamp), don: 0,
      });
    }
    return dong;
  };
  // Khựng hình và rung màn cũng là dòng của bảng (Shape Hold, Shake). Giảm chuyển động thì tắt cả hai.
  const man = { khung: 0, giu: -1, rung: null };
  const lenMan = (d) => { if (calm()) return; if (d.Shape === 'Hold') man.khung = Math.max(man.khung, d.LifeSeconds); else man.rung = { luc: gio, song: d.LifeSeconds, co: d.co }; };
  const hop = (d, nguon, ket) => (d.SourceID === null || d.SourceID === nguon) && (!d.ket || d.ket.includes(ket));

  // den: hạt này mang quầng sáng và đèn của cả dòng, để một chùm tia không cộng dồn thành mảng trắng.
  function sinh(d, a, b, xoay = 0, den = false, them = YEN) {
    const o = kho[ke];
    ke = (ke + 1) % TRAN; // đầy thì hạt cũ nhất nhường chỗ
    Object.assign(o.a, a);
    Object.assign(o.b, b);
    const day = d.Anchor === 'Path';
    const neo = d.Anchor === 'Muzzle' ? a : b;
    const goc = Math.atan2(b.z - a.z, b.x - a.x) + d.huong + xoay + (ngau() - 0.5) * d.toe;
    const v = d.toc * (d.so > 1 ? 0.55 + 0.45 * ngau() : 1);
    o.img = them.img ?? null; o.canh = them.canh ?? 0; o.theo = them.theo ?? null; o.theoA = them.theoA ?? null; o.lon = them.lon ?? 1; o.ma = them.ma ?? 0; o.dam = them.dam ?? 1;
    o.den = den && d.LightRadius > 0;
    o.d = d; o.luc = gio + d.cho + (them.tre ?? 0); o.hat = ngau();
    o.song = d.LifeSeconds * (d.so > 1 ? 0.7 + 0.3 * ngau() : 1);
    o.x = neo.x; o.z = neo.z; o.h = neo.h;
    o.vx = day ? 0 : Math.cos(goc) * v; o.vz = day ? 0 : Math.sin(goc) * v;
    o.vh = day ? 0 : (ngau() - 0.5) * v * Math.min(1, d.toe / 2) + (them.vh ?? 0);
    o.gx = Math.cos(goc); o.gz = Math.sin(goc);
  }

  const hinh = new Map(); // màu -> hình quầng
  function toa(g, d, x0, y0, x1, y1, r, dam) { // quầng của một dòng, màu giữ một nấc để ít hình
    if (!makeCanvas || !mucDen()) return;
    const mau = d.mau[2];
    if (!hinh.has(mau)) hinh.set(mau, hinhQuang(makeCanvas, mau));
    quang(g, hinh.get(mau), x0, y0, x1, y1, r * C.k, dam);
  }
  function noi(g, d, a, b, p, t, them = YEN) {
    A.x = mx(a.x, a.z, a.h); A.y = my(a.x, a.z, a.h);
    B.x = mx(b.x, b.z, b.h); B.y = my(b.x, b.z, b.h);
    const i = Math.min(NAC - 1, Math.floor(p * NAC));
    const h = { p, t, k: C.k, co: d.co * C.k, het: d.het * C.k, mau: d.mau[i], mauSau: d.mau[NAC - 1], toc: d.toc, so: d.so, dai: d.mau, song: d.LifeSeconds, cang: 0, long: 0, con: 1, r: 0, tuoi: t, yen: calm(), ...them };
    if (d.LightRadius > 0) {
      const e = d.Shape === 'Bullet' || d.Shape === 'Dart' ? toiDau(h, Math.hypot(B.x - A.x, B.y - A.y) || 1) : 1;
      if (d.Anchor === 'Path') toa(g, d, A.x, A.y, A.x + (B.x - A.x) * e, A.y + (B.y - A.y) * e, d.LightRadius * 0.32, 1 - p); else toa(g, d, B.x, B.y, B.x, B.y, d.LightRadius * 0.5, 1 - p);
    }
    DAY[d.Shape](g, A, B, h);
  }

  return {
    /** Khung này có giữ nguyên hình cũ không. Khung có cú trúng vẫn vẽ, rồi mới giữ. Mô phỏng không dừng. */
    giuHinh(time) {
      if (time < man.giu && time > man.giu - 0.2) return true;
      if (man.khung) { man.giu = time + man.khung; man.khung = 0; }
      return false;
    },
    /** Rung màn lúc này, u. */
    rung() { const r = man.rung; const p = r ? (gio - r.luc) / r.song : 1; return p >= 0 && p < 1 ? r.co * (1 - p) : 0; },
    /** Đầu mỗi khung vẽ: nhớ giờ và phép chiếu. canh: cảnh đang vẽ, đổi thì dọn hết hạt vì tọa độ khác hệ. */
    khung(cam, time, canh = ctx.map) {
      if (map !== canh || time < gio) for (const o of kho) o.d = null; // đổi cảnh hay chuyến mới
      map = canh;
      gio = time;
      const [p, x, z, h] = [cam.toScreen(0, 0, 0), cam.toScreen(1, 0, 0), cam.toScreen(0, 1, 0), cam.toScreen(0, 0, 1)];
      Object.assign(C, { gx: p.x, gy: p.y, xx: x.x - p.x, xy: x.y - p.y, zx: z.x - p.x, zy: z.y - p.y, hx: h.x - p.x, hy: h.y - p.y, k: 108 * cam.scale() });
    },
    /** Điểm trong cảnh ở độ cao h ứng với một điểm trên màn. */
    tuMan(p, h) {
      const [px, py, D] = [p.x - C.gx - h * C.hx, p.y - C.gy - h * C.hy, C.xx * C.zy - C.zx * C.xy];
      return { x: (px * C.zy - py * C.zx) / D, z: (py * C.xx - px * C.xy) / D, h };
    },
    /** Một lần: sinh hạt cho mọi dòng khớp. a là nơi phát ra, b là nơi tới, { x, z, h }.
     *  vh: vận tốc thêm theo chiều cao (u/s), âm là rơi. img, canh: hình cho dáng Item, Ghost và cạnh của nó (px). theo(), theoA(): nơi tới, nơi phát ra đang di chuyển, đọc lại mỗi khung. ma: số riêng của tia Fork. tre: giây chờ thêm trước khi hiện. dam: độ đậm 0 tới 1. lon: phóng cỡ dáng Wave, để Size là phần của bán kính đòn. */
    phat(event, nguon, ket, a, b = a, them = YEN) {
      for (const d of bang()[event] ?? []) {
        if (!hop(d, nguon, ket)) continue;
        if (MAN.includes(d.Shape)) { lenMan(d); continue; }
        for (let i = 0, n = DAY[d.Shape] ? 1 : calm() ? Math.ceil(d.so / 2) : d.so; i < n; i++) sinh(d, a, b, 0, i === 0, them);
      }
    },
    /** Kéo dài: gọi mỗi khung lúc còn diễn ra. Dáng nối vẽ ngay, dáng hạt thì Count là số hạt mỗi giây. them.dam: độ đậm của quầng và đèn, 0 tới 1. */
    giu(g, event, nguon, ket, a, b, dt, them) {
      for (const d of bang()[event] ?? []) {
        if (!hop(d, nguon, ket)) continue;
        if (d.LightRadius > 0) sang.push({ x: b.x, z: b.z, h: b.h, tam: d.LightRadius, mau: d.mau[0], manh: them?.dam ?? 1 });
        if (DAY[d.Shape]) { g.save(); g.lineCap = g.lineJoin = 'round'; noi(g, d, a, b, 0, gio, them); g.restore(); continue; }
        if (d.LightRadius > 0) { const [x, y] = [mx(b.x, b.z, b.h), my(b.x, b.z, b.h)]; toa(g, d, x, y, x, y, d.LightRadius * 0.5, 0.8 * (them?.dam ?? 1)); }
        d.don += d.so * Math.min(dt, 0.1) * (calm() ? 0.5 : 1);
        for (; d.don >= 1; d.don -= 1) sinh(d, a, b, calm() ? 0 : ((d.SpinDegPerSec ?? 0) * Math.PI * gio) / 180);
      }
    },
    /** Vẽ các hạt của một lớp: Under nằm dưới người và con vật, Over nằm trên. */
    ve(g, lop) {
      g.save();
      g.lineCap = 'round';
      g.lineJoin = 'round';
      for (const o of kho) {
        const d = o.d;
        if (!d || d.Layer !== lop || gio < o.luc) continue;
        const t = gio - o.luc;
        const p = t / o.song;
        if (p >= 1) { o.d = null; continue; }
        g.globalCompositeOperation = d.Blend === 'Add' ? 'lighter' : 'source-over';
        g.globalAlpha = d.Shape === 'Orb' || d.Shape === 'Item' ? 1 : Math.min(1, (1 - p) / 0.3);
        g.globalAlpha *= o.dam;
        // Súng 3D nâng nòng mất vài khung: chớp nòng bám nòng lúc đầu, dây và vệt thì bám suốt.
        if (o.theoA && (d.Anchor === 'Path' || (d.Anchor === 'Muzzle' && t < 0.15))) {
          const moi = o.theoA();
          if (d.Anchor === 'Muzzle') { o.x += moi.x - o.a.x; o.z += moi.z - o.a.z; }
          Object.assign(o.a, moi);
        }
        if (o.theo) {
          const moi = o.theo();
          if (d.Anchor === 'Target') { o.x += moi.x - o.b.x; o.z += moi.z - o.b.z; }
          Object.assign(o.b, moi);
        }
        if (DAY[d.Shape]) { tan.long = p; tan.img = o.img; tan.ma = o.ma; noi(g, d, o.a, o.b, p, t, tan); continue; }
        const s = d.can ? (1 - Math.exp(-d.can * t)) / d.can : t;
        const [x, z, h] = [o.x + o.vx * s, o.z + o.vz * s, o.h + o.vh * s];
        O.x = mx(x, z, h); O.y = my(x, z, h);
        const roi = o.vx || o.vz ? o.vh : 0; // đang rơi thì đầu tia chúi xuống
        const [hx, hz] = o.vx || o.vz ? [o.vx, o.vz] : [o.gx, o.gz];
        O.goc = Math.atan2(hx * C.xy + hz * C.zy + roi * C.hy, hx * C.xx + hz * C.zx + roi * C.hx);
        O.xa = Math.hypot(O.x - mx(o.x, o.z, o.h), O.y - my(o.x, o.z, o.h));
        O.vien = d.mau[NAC - 1]; O.img = o.img; O.canh = o.canh; O.co = d.co;
        O.p = p; O.t = t; O.k = C.k; O.hat = o.hat; O.mau = d.mau[Math.min(NAC - 1, Math.floor(p * NAC))];
        O.c = (d.co + (d.het - d.co) * p) * C.k * (d.so > 1 ? 0.7 + 0.3 * o.hat : 1);
        if (d.Shape === 'Wave') { O.c *= o.lon; O.sx = Math.hypot(C.xx, C.zx) / C.k; O.sy = Math.hypot(C.xy, C.zy) / C.k; }
        if (o.den) { const [x0, y0] = [mx(o.x, o.z, o.h), my(o.x, o.z, o.h)]; toa(g, d, x0, y0, x0, y0, d.LightRadius * 0.5, 1 - p); }
        if (O.c > 0) HAT[d.Shape](g, O);
      }
      g.restore();
    },
    /** Đèn tạm cho ctx.render.denTam (GD-120), anh-sang.mjs tự lấy 8 cái mạnh nhất. Gọi một lần mỗi khung, hiệu ứng vừa sinh thì sáng từ khung sau. */
    den() {
      const ds = sang;
      sang = [];
      for (const o of kho) {
        const d = o.d;
        const p = d ? (gio - o.luc) / o.song : 1;
        if (!o.den || !d || p < 0 || p >= 1) continue;
        const cho = d.Anchor === 'Muzzle' ? o.a : o.b;
        ds.push({ x: cho.x, z: cho.z, h: cho.h, tam: d.LightRadius, mau: d.mau[Math.floor(p * NAC)], manh: 1.6 * (1 - p) });
      }
      return ds;
    },
    /** Số hạt đang sống. */
    dem: () => kho.reduce((n, o) => n + (o.d && gio < o.luc + o.song ? 1 : 0), 0),
  };
}
/** Dáng có sẵn, để kiểm bảng. */
export const DANG = [...Object.keys(HAT), ...Object.keys(DAY), ...MAN];
