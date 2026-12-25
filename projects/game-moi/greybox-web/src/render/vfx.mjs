// Hiệu ứng chạy bằng dữ liệu (GD-121). Mỗi dòng VfxProfile.csv là một lớp của một hiệu ứng, thêm hiệu ứng thì thêm dòng.
// Chỉ là hình: không đổi mô phỏng, không đụng ctx.rng. Hạt tính thẳng theo tuổi nên khung nhanh hay chậm vẫn ra cùng hình.
import { MAU, mix } from './mau.mjs';
import { createRng } from '../core/rng.mjs';

export const TRAN = 300; // hạt cùng lúc, kho dùng lại
const NAC = 8; // số nấc của dải màu
const MUC = MAU.ink;
const TAU = Math.PI * 2;

const daiMau = (chu) => {
  const m = String(chu).split('|');
  return Array.from({ length: NAC }, (_, i) => {
    const t = (i / (NAC - 1)) * (m.length - 1);
    const j = Math.min(m.length - 1, Math.floor(t));
    return mix(m[j], m[Math.min(m.length - 1, j + 1)], t - j);
  });
};

// ---- Dáng của hạt. o: { x, y } px, goc hướng bay trên màn, p tuổi 0 tới 1, c cỡ px, mau, k px mỗi u, hat số riêng 0 tới 1. ----
// Mỗi dáng có lõi sáng, viền màu và nét mực ở mép ngoài.
function vach(g, x0, y0, x1, y1, day, mau, loi = true, net = Math.max(2, day * 0.5)) {
  for (let i = 0; i < (loi ? 3 : 2); i++) {
    g.strokeStyle = i === 0 ? MUC : i === 1 ? mau : '#FFFFFF'; // vật cảnh
    g.lineWidth = i === 0 ? day + net : i === 1 ? day : day * 0.4;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  }
}

function da(g, o, n, xa) {
  g.beginPath();
  for (let i = 0; i < n; i++) { const a = o.goc + (i / n) * TAU; const r = o.c * xa(i); g.lineTo(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r); }
  g.closePath();
}

const giat = (n) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v) - 0.5; }; // số gãy khúc cố định theo n, từ -0,5 tới 0,5

const HAT = {
  Spark(g, o) { // tia lửa: vạch theo hướng bay, ngắn dần
    const d = o.c * (1.2 - o.p);
    vach(g, o.x, o.y, o.x - Math.cos(o.goc) * d, o.y - Math.sin(o.goc) * d, Math.max(1.5, o.c * 0.14 * (1 - o.p * 0.5)), o.mau, o.p < 0.3);
  },
  Shard(g, o) { // vụn: mảnh năm cạnh, xoay
    o.goc += (o.hat - 0.5) * 6 * o.p + o.hat * TAU;
    da(g, o, 5, (i) => 0.6 + 0.4 * Math.abs(Math.sin(i * 2.3 + o.hat * 9)));
    g.fillStyle = o.mau; g.fill();
    g.strokeStyle = MUC; g.lineWidth = Math.max(1.5, o.c * 0.22); g.stroke();
  },
  Puff(g, o) { // cụm bụi hay khí: ba thùy, mảng phẳng
    da(g, o, 18, (i) => 0.82 + 0.18 * Math.abs(Math.cos((i / 18) * Math.PI * 3)));
    g.fillStyle = o.mau; g.fill();
    g.strokeStyle = MUC; g.lineWidth = Math.max(1.5, o.c * 0.1); g.stroke();
  },
  Ring(g, o) { // vòng dội, vuông góc với hướng bay
    const day = Math.max(2, 0.05 * o.k * (1 - o.p * 0.7));
    for (let i = 0; i < 2; i++) {
      g.strokeStyle = i ? o.mau : MUC; g.lineWidth = i ? day : day * 2;
      g.beginPath(); g.ellipse(o.x, o.y, o.c * 0.45, o.c, o.goc, 0, TAU); g.stroke();
    }
  },
  Drop(g, o) { // giọt nóng chảy: tròn, có đốm sáng
    da(g, o, 12, (i) => (i === 0 ? 1.25 : 0.9));
    g.fillStyle = o.mau; g.fill();
    g.strokeStyle = MUC; g.lineWidth = Math.max(1.5, o.c * 0.3); g.stroke();
    if (o.p > 0.5) return;
    g.fillStyle = '#FFFFFF'; // vật cảnh
    g.beginPath(); g.arc(o.x - o.c * 0.25, o.y - o.c * 0.3, o.c * 0.3, 0, TAU); g.fill();
  },
  Star(g, o) { // chớp nòng: gai trước dài gấp đôi
    da(g, o, 12, (i) => (i % 2 ? 0.36 : i === 0 ? 1.7 : i === 6 ? 0.6 : 0.95));
    g.strokeStyle = MUC; g.lineWidth = 0.05 * o.k; g.stroke();
    g.fillStyle = o.mau; g.fill();
    o.c *= 0.5;
    da(g, o, 12, (i) => (i % 2 ? 0.45 : i === 0 ? 1.7 : 0.9));
    g.fillStyle = '#FFFFFF'; g.fill(); // vật cảnh
  },
};

// ---- Dáng nối hai điểm a, b (px). h: { p tuổi, t giây, k, co cỡ đầu px, het cỡ cuối px, mau, toc u/giây, so, cang, long, con phần còn lại hay đã làm xong 0 tới 1, r bán kính thân px, tuoi giây từ lúc bắt đầu } ----
const DAY = {
  // Đạn: thân dài sáng, vệt thẳng ở sau, hết 0,6 đời thì đứt khúc. toc 0 là đạn đã tới nơi, còn lại là đang bay.
  Bullet(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const dau = h.toc ? Math.min(1, (h.toc * (h.t + 1 / 120) * h.k) / L) : 1;
    const than = Math.min(1, (3.6 * h.k) / L) * (h.toc ? 1 : Math.max(0, 1 - h.t / 0.06)); // đuôi đuổi kịp đầu trong 0,06 giây
    const diem = (s) => [a.x + dx * s, a.y + dy * s];
    const dut = Math.max(0, (h.p - 0.6) / 0.4);
    const n = Math.max(1, Math.round((L * dau) / (0.9 * h.k)));
    const day = h.co * (1 - 0.5 * h.p);
    g.lineCap = 'butt';
    if (dut < 1) for (let i = 0; i < n; i++) {
      const [s, e] = [(i + dut * 0.5) / n, (i + 1 - dut * 0.5) / n];
      vach(g, ...diem(s * dau), ...diem(e * dau + (dut ? 0 : 0.001)), day, h.mau, h.p < 0.4, day);
    }
    g.lineCap = 'round';
    if (than > 0 && (!h.toc || dau < 1)) vach(g, ...diem(Math.max(0, dau - than)), ...diem(dau), h.co * 2.2, h.mau, true, h.co);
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
    const day = 0.05 * h.k;
    // Lượt 0 là nửa sợi nằm sau, tối hơn. Lượt 1 là nửa nằm trước.
    for (let luot = 0; luot < 2; luot++) {
      for (let net = 0; net < 2; net++) {
        g.strokeStyle = net ? (luot ? h.mau : h.mauSau) : MUC;
        g.lineWidth = net ? day : day * 2;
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
      for (const [mau, r] of [[MUC, 0.095], [h.mau, 0.07], ['#FFFFFF', 0.045]]) { // vật cảnh
        g.fillStyle = mau;
        g.beginPath(); g.arc(a.x + dx * s * toi, a.y + dy * s * toi, r * h.k, 0, TAU); g.fill();
      }
    }
  },
  // Kim: vệt mảnh thu dần về phía đích, thân kim hai ngạnh chỉ hiện lúc còn bay.
  Dart(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const dau = h.toc ? Math.min(1, (h.toc * (h.t + 1 / 120) * h.k) / L) : 1;
    const duoi = Math.min(dau, Math.max(0, h.p * 1.3 - 0.3));
    if (duoi < dau) vach(g, a.x + dx * duoi, a.y + dy * duoi, a.x + dx * dau, a.y + dy * dau, h.co * (1 - h.p * 0.6), h.mau, false);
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
  // Vết cắt ngang hướng cưa, dài dần theo phần đã cắt. Màu nguội dần từ lưỡi về đầu cũ. cong: độ võng.
  Cut(g, a, b, h, cong = 0) {
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const [cx, cy] = [(b.x - a.x) / L, (b.y - a.y) / L];
    const dai = h.het * Math.max(0.12, h.con);
    const diem = (s) => { const v = (s - 1) * dai; const q = (cong * v * v) / h.het; return [b.x - cy * v + cx * q, b.y + cx * v + cy * q]; }; // s = 1 là lưỡi, đúng chỗ chạm
    for (let net = 0; net < 2; net++) for (let i = 0; i < NAC; i++) {
      const [s, e] = [i / NAC, (i + 1) / NAC];
      g.strokeStyle = net ? h.dai[NAC - 1 - i] : MUC;
      g.lineWidth = net ? h.co * (0.6 + (0.4 * i) / NAC) : h.co * 2.2;
      g.beginPath(); g.moveTo(...diem(s)); g.lineTo(...diem(e)); g.stroke();
    }
  },
  CutArc: (g, a, b, h) => DAY.Cut(g, a, b, h, 0.7),
  // Vòng lục giác: khép vào thân trong 0,15 giây, rồi mất từng cạnh theo thời gian còn lại.
  Hex(g, a, b, h) {
    const R = (h.r + h.co) * (h.yen ? 1 : 1 + 0.9 * Math.max(0, 1 - h.tuoi / 0.15));
    const xoay = h.yen ? 0 : h.tuoi * 0.4;
    const canh = h.con * 6;
    for (let net = 0; net < 3; net++) {
      g.strokeStyle = net === 0 ? MUC : net === 1 ? h.mau : '#FFFFFF'; // vật cảnh
      g.lineWidth = (net === 0 ? 0.11 : net === 1 ? 0.06 : 0.02) * h.k;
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
  },
  // Hồ quang: đường gãy khúc giữa hai kẹp, đổi dáng 8 lần mỗi giây.
  Arc(g, a, b, h) {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const L = Math.hypot(dx, dy) || 1;
    const nhip = h.yen ? 0 : Math.floor(h.t * 8);
    for (let i = 0; i < h.so; i++) for (let net = 0; net < 3; net++) {
      g.strokeStyle = net === 0 ? MUC : net === 1 ? h.mau : '#FFFFFF'; // vật cảnh
      g.lineWidth = (net === 0 ? 0.12 : net === 1 ? 0.07 : 0.025) * h.k * (i ? 0.6 : 1);
      g.beginPath();
      for (let j = 0; j <= 7; j++) {
        const q = j % 7 ? giat(nhip * 13 + i * 5 + j) * 2 * h.co : 0;
        g.lineTo(a.x + (dx * j) / 7 - (dy / L) * q, a.y + (dy * j) / 7 + (dx / L) * q);
      }
      g.stroke();
    }
  },
  // Sóng sáng chạy dọc dây từ a tới b.
  Pulse(g, a, b, h) {
    const [s, e] = [Math.max(0, h.p * 1.25 - 0.25), Math.min(1, h.p * 1.25)];
    vach(g, a.x, a.y, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e, h.co * 0.5, h.mauSau, false);
    vach(g, a.x + (b.x - a.x) * s, a.y + (b.y - a.y) * s, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e, h.co * 1.6, h.mau);
  },
  Lash: (g, a, b, h) => DAY.Helix(g, a, b, { ...h, long: 0, toi: Math.sin(h.p * Math.PI) }), // dây phóng ra rồi thu về
};

export function createVfx(ctx, { calm }) {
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
  const tan = { long: 0 }; // dây không còn ai giữ thì đứt đoạn dần tới hết đời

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
  const hop = (d, nguon, ket) => (d.SourceID === null || d.SourceID === nguon) && (!d.ket || d.ket.includes(ket));

  function sinh(d, a, b, xoay = 0) {
    const o = kho[ke];
    ke = (ke + 1) % TRAN; // đầy thì hạt cũ nhất nhường chỗ
    Object.assign(o.a, a);
    Object.assign(o.b, b);
    const day = d.Anchor === 'Path';
    const neo = d.Anchor === 'Muzzle' ? a : b;
    const goc = Math.atan2(b.z - a.z, b.x - a.x) + d.huong + xoay + (ngau() - 0.5) * d.toe;
    const v = d.toc * (d.so > 1 ? 0.55 + 0.45 * ngau() : 1);
    o.d = d; o.luc = gio + d.cho; o.hat = ngau();
    o.song = d.LifeSeconds * (d.so > 1 ? 0.7 + 0.3 * ngau() : 1);
    o.x = neo.x; o.z = neo.z; o.h = neo.h;
    o.vx = day ? 0 : Math.cos(goc) * v; o.vz = day ? 0 : Math.sin(goc) * v;
    o.vh = day ? 0 : (ngau() - 0.5) * v * Math.min(1, d.toe / 2);
    o.gx = Math.cos(goc); o.gz = Math.sin(goc);
  }

  const YEN = {};
  function noi(g, d, a, b, p, t, them = YEN) {
    A.x = mx(a.x, a.z, a.h); A.y = my(a.x, a.z, a.h);
    B.x = mx(b.x, b.z, b.h); B.y = my(b.x, b.z, b.h);
    const i = Math.min(NAC - 1, Math.floor(p * NAC));
    DAY[d.Shape](g, A, B, { p, t, k: C.k, co: d.co * C.k, het: d.het * C.k, mau: d.mau[i], mauSau: d.mau[NAC - 1], toc: d.toc, so: d.so, dai: d.mau, cang: 0, long: 0, con: 1, r: 0, tuoi: t, yen: calm(), ...them });
  }

  return {
    /** Đầu mỗi khung vẽ: nhớ giờ và phép chiếu. */
    khung(cam, time) {
      if (map !== ctx.map || time < gio) for (const o of kho) o.d = null; // đổi cảnh hay chuyến mới
      map = ctx.map;
      gio = time;
      const [p, x, z, h] = [cam.toScreen(0, 0, 0), cam.toScreen(1, 0, 0), cam.toScreen(0, 1, 0), cam.toScreen(0, 0, 1)];
      Object.assign(C, { gx: p.x, gy: p.y, xx: x.x - p.x, xy: x.y - p.y, zx: z.x - p.x, zy: z.y - p.y, hx: h.x - p.x, hy: h.y - p.y, k: 108 * cam.scale() });
    },
    /** Điểm trong cảnh ở độ cao h ứng với một điểm trên màn. */
    tuMan(p, h) {
      const [px, py, D] = [p.x - C.gx - h * C.hx, p.y - C.gy - h * C.hy, C.xx * C.zy - C.zx * C.xy];
      return { x: (px * C.zy - py * C.zx) / D, z: (py * C.xx - px * C.xy) / D, h };
    },
    /** Một lần: sinh hạt cho mọi dòng khớp. a là nơi phát ra, b là nơi tới, { x, z, h }. */
    phat(event, nguon, ket, a, b = a) {
      for (const d of bang()[event] ?? []) {
        if (!hop(d, nguon, ket)) continue;
        for (let n = DAY[d.Shape] ? 1 : calm() ? Math.ceil(d.so / 2) : d.so; n > 0; n--) sinh(d, a, b);
      }
    },
    /** Kéo dài: gọi mỗi khung lúc còn diễn ra. Dáng nối vẽ ngay, dáng hạt thì Count là số hạt mỗi giây. */
    giu(g, event, nguon, ket, a, b, dt, them) {
      for (const d of bang()[event] ?? []) {
        if (!hop(d, nguon, ket)) continue;
        if (d.LightRadius > 0) sang.push({ x: b.x, z: b.z, h: b.h, tam: d.LightRadius, mau: d.mau[0], manh: 1 });
        if (DAY[d.Shape]) { g.save(); g.lineCap = g.lineJoin = 'round'; noi(g, d, a, b, 0, gio, them); g.restore(); continue; }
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
        g.globalAlpha = Math.min(1, (1 - p) / 0.3);
        if (DAY[d.Shape]) { tan.long = p; noi(g, d, o.a, o.b, p, t, tan); continue; }
        const s = d.can ? (1 - Math.exp(-d.can * t)) / d.can : t;
        const [x, z, h] = [o.x + o.vx * s, o.z + o.vz * s, o.h + o.vh * s];
        O.x = mx(x, z, h); O.y = my(x, z, h);
        O.goc = Math.atan2(o.gx * C.xy + o.gz * C.zy, o.gx * C.xx + o.gz * C.zx);
        O.p = p; O.k = C.k; O.hat = o.hat; O.mau = d.mau[Math.min(NAC - 1, Math.floor(p * NAC))];
        O.c = (d.co + (d.het - d.co) * p) * C.k * (d.so > 1 ? 0.7 + 0.3 * o.hat : 1);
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
        if (!d || !(d.LightRadius > 0) || p < 0 || p >= 1) continue;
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
export const DANG = [...Object.keys(HAT), ...Object.keys(DAY)];
