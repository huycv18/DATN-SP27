// Phim mở đầu, bản tách lớp (GD-207). Dev chép nguyên hoặc nhập thẳng. Khung thiết kế 1774 x 887, phóng cho phủ kín màn.
// Không có chữ trong phim, trừ tên trạm EMBER. Phụ đề do game vẽ đè, vùng 20% dưới cùng không có gì cần đọc.
// ve(g, rong, cao, soCanh, t, anh, yen): t tính bằng giây từ đầu cảnh. anh(tên) trả về hình trong xuat/ (tên không đuôi). yen: giảm chuyển động.
export const W = 1774, H = 887;
const DA = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `c5-da-${i}`), TIA = [1, 2, 3].map((i) => `c6-tia-${i}`);
export const CANH = { // giây và hình cần tải của từng cảnh
  1: { giay: 5.5, anh: ['c1-nen', 'c1-ken', 'c1-tay', 'c1-suong', 'suong-mu'] }, 2: { giay: 5, anh: ['c2-nen', 'c2-dat', 'c2-mep', 'c4-tau'] }, 3: { giay: 5.5, anh: ['c2-nen', 'c3-canh', 'c5-tram'] },
  4: { giay: 7, anh: ['c4-nen', 'c4-lua', 'c4-vong', 'c4-tau', 'c4-canh-tren', 'c4-canh-duoi', ...[1, 2, 3, 4, 5, 6, 7].map((i) => `c4-manh-${i}`)] },
  5: { giay: 5.5, anh: ['c5-nen', 'c5-tram', 'suong-mu', 'c6-khoi', ...DA, ...TIA] }, 6: { giay: 6, anh: ['c6-sao', 'c6-than', 'c6-voi', 'c4-manh-2', 'c4-manh-4', 'c6-khoi', ...['phut', 'khac'].flatMap((n) => [1, 2, 3].map((i) => `c6-${n}-${i}`)), ...TIA] },
  7: { giay: 4, anh: ['c7-nen', 'c5-tram', 'suong-mu', ...DA] }, 8: { giay: 4.5, anh: ['c8-phong', 'c8-nguoi', 'c6-sao', 'suong-mu', 'c5-da-5', 'c5-da-8'] },
};
const kep = (v) => Math.max(0, Math.min(1, v)), doan = (t, a, b) => kep((t - a) / (b - a)), ra = (v) => 1 - (1 - v) ** 3, em = (v) => v * v * (3 - 2 * v), giua = (a, b, v) => a + (b - a) * v;
const ngau = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Đặt hình: tâm (x, y), cỡ s (hoặc [ngang, dọc]), xoay r độ, đậm a, sang: cộng sáng. goc: điểm neo trong hình, 0 tới 1. */
function dat(g, i, x, y, { s = 1, r = 0, a = 1, sang = false, goc = [0.5, 0.5] } = {}) {
  if (!i || a <= 0) return;
  const [sx, sy] = Array.isArray(s) ? s : [s, s];
  g.save(); g.globalAlpha = kep(a); if (sang) g.globalCompositeOperation = 'lighter';
  g.translate(x, y); g.rotate((r * Math.PI) / 180); g.scale(sx, sy); g.drawImage(i, -i.width * goc[0], -i.height * goc[1]); g.restore();
}
const phu = (g, mau, a) => { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = kep(a); g.fillStyle = mau; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); };

// ---- Cảnh 4: tàu mẹ vỡ, nhìn từ xa ----
const NO = 1.1, C4 = [869, 425]; // lúc nổ lớn, tâm nổ
// tên, tâm lúc còn liền tàu, tâm lúc cuối cảnh, xoay thêm (độ). Khung bản vỡ 1536 x 1024 thu 0,46.
const XA = [1.9, 1.9, 1, 1.7, 1.6, 1.8, 1.7, 1.6, 1.8]; // mảnh nhỏ bay xa hơn
const MANH = [['canh-tren', [716, 372], [668, 306], -5], ['canh-duoi', [886, 464], [946, 536], 4], ['manh-1', [886, 420], [868, 424], -7], ['manh-2', [860, 420], [820, 470], 38], ['manh-3', [800, 440], [676, 520], -46], ['manh-4', [900, 400], [936, 300], 52], ['manh-5', [790, 450], [716, 610], -70], ['manh-6', [930, 410], [1060, 380], 34], ['manh-7', [960, 400], [1130, 296], -60]];
function canh4(g, t, A, yen) {
  const no = t - NO, v = 0.5 * ra(kep(no / 1.8)) + 0.09 * Math.max(0, no) + 0.0; // văng mạnh rồi trôi đều tới hết cảnh, không đứng hình
  dat(g, A('c4-nen'), W / 2, H / 2, { s: 1.12 });
  const day = no < 0 ? 0 : giua(0.12, 1, ra(kep(no / 1.3))) * (1 + 0.09 * kep(no / 6)); // lửa bung nhanh rồi nở chậm
  // hai vụ nổ nhỏ dọc sống lưng báo trước, vụ lớn sau cùng
  for (const [luc, x, y, s] of [[0.35, 700, 520, 0.16], [0.72, 1000, 372, 0.2]]) { const k = t - luc; if (k > 0 && k < 1.2) dat(g, A('c4-lua'), x, y, { s: s * ra(kep(k / 0.35)), a: 1 - doan(k, 0.5, 1.2), r: k * 14, sang: true, goc: [0.49, 0.473] }); }
  dat(g, A('c4-lua'), ...C4, { s: day, a: no < 0 ? 0 : 1 - 0.72 * doan(no, 1.8, 5.4), r: no * 1.2, sang: true, goc: [0.49, 0.473] });
  if (no > 2) { const v = g.createRadialGradient(...C4, 40, ...C4, 560), k = doan(no, 2, 5.6); v.addColorStop(0, `rgba(255,${200 - 80 * k | 0},${120 - 85 * k | 0},${k})`); v.addColorStop(0.7, `rgba(190,60,50,${k})`); v.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = v; g.fillRect(C4[0] - 560, C4[1] - 560, 1120, 1120); g.restore(); } // lửa tàn dần sang cam, không ngả xám
  if (no > 2.4) { const k = doan(no, 2.4, 5.8), v = g.createRadialGradient(...C4, 0, ...C4, 120 + 300 * k); v.addColorStop(0, `rgba(24,8,34,${0.9 * k})`); v.addColorStop(0.6, `rgba(40,12,40,${0.55 * k})`); v.addColorStop(1, 'rgba(40,12,40,0)'); g.fillStyle = v; g.fillRect(C4[0] - 430, C4[1] - 430, 860, 860); } // tan từ giữa ra
  // vòng sóng
  const R = no < 0 ? 0 : ra(kep(no / 3.4));
  for (const [cham, to, a] of [[0, 1, 1], [0.35, 0.52, 0.45]]) { const k = no - cham; if (k > 0) { const q = ra(kep(k / 3.4)) * to; dat(g, A('c4-vong'), ...C4, { s: [1.05 * q, 0.63 * q], r: -13, a: a * (1 - 0.6 * doan(k, 3, 5.8)), sang: true }); } }
  // trạm con: vệt sáng bay ra, sóng tới thì tắt. Năm vệt cuối chạy thoát sang phải
  for (let i = 0; i < 66; i++) {
    const thoat = i >= 61, goc = thoat ? giua(-0.3, 0.02, (i - 61) / 4) : ngau(i) * 6.283, bd = -1.4 + ngau(i, 1) * 1.6, toc = thoat ? 200 : giua(60, 150, ngau(i, 2)), tuoi = t - bd; if (tuoi < 0) continue;
    const song = 700 * R, truoc = 120 + toc * (thoat ? Math.min(tuoi, NO - bd) : tuoi), xa = thoat ? giua(truoc, 800 - (65 - i) * 20, R) + 6 * Math.max(0, no) : truoc, dx = Math.cos(goc), dy = Math.sin(goc) * 0.62, x = C4[0] + dx * xa, y = C4[1] + dy * xa;
    const chet = !thoat && song > xa, q = chet ? kep((song - xa) / 120) : 0; // sóng vừa quét qua
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    const dai = (thoat ? 95 : 60) * (1 - q), mau = g.createLinearGradient(x, y, x - dx * dai, y - dy * dai); mau.addColorStop(0, thoat ? 'rgba(255,214,140,1)' : 'rgba(255,226,190,.9)'); mau.addColorStop(1, 'rgba(255,150,60,0)');
    if (dai > 2) { g.strokeStyle = mau; g.lineWidth = i === 65 ? 3.6 : 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dx * dai, y - dy * dai); g.stroke(); }
    if (chet) { g.globalAlpha = 1 - 0.8 * doan(song - xa, 60, 420); g.fillStyle = q < 0.5 ? '#FFE9B0' : '#F0641E'; g.beginPath(); g.arc(x, y, 7 * Math.sin(Math.PI * kep((song - xa) / 260)) + 1.7 * (1 - doan(song - xa, 80, 520)), 0, 7); g.fill(); }
    g.restore();
  }
  if (no < 0.12) { dat(g, A('c4-tau'), 884, 432, { s: 0.52, r: yen ? 0 : Math.sin(t * 60) * 0.25 * doan(t, 0.3, NO) }); dat(g, A('c4-lua'), 884, 430, { s: [0.5 * doan(t, 0.1, NO), 0.05], r: -32, a: 0.9, sang: true, goc: [0.49, 0.473] }); } else MANH.forEach(([n, p, q, r], i) => dat(g, A(`c4-${n}`), giua(p[0], q[0], v * XA[i]), giua(p[1], q[1], v * XA[i]), { s: 0.46, r: r * (i < 2 ? v * 1.9 : v + 0.16 * Math.max(0, no)) }));
  dat(g, A('c4-manh-4'), 90 + 22 * v, 806 - 16 * v, { s: 0.62, r: 24 + 20 * v }); // mảnh gần ống kính, góc trái dưới
}
canh4.may = (t, yen) => { // máy quay: lùi giật lúc nổ, đứng im, cuối cảnh phóng theo vệt sáng chạy thoát
  const k = ra(doan(t, NO, NO + 0.55)), c = em(doan(t, 6, 7)), rung = yen ? 0 : 9 * Math.max(0, 1 - (t - NO) / 0.8) * (t > NO);
  return { z: giua(giua(1.42, 1.05, k), 2.1, c), x: giua(giua(880, W / 2, k), 1500, c) + rung * Math.sin(t * 71), y: giua(giua(430, H / 2, k), 390, c) + rung * Math.cos(t * 83) };
};
canh4.sau = (g, t) => { phu(g, '#FFF4DC', 1 - doan(t, 0, 0.3)); phu(g, '#FFF4DC', 0.95 * doan(t, NO - 0.06, NO) * (1 - doan(t, NO + 0.08, NO + 0.6))); phu(g, '#0B0418', doan(t, 6.55, 7)); };

// ---- Cảnh 6: vòi hãm lần lượt hỏng ----
// miệng vòi, cỡ tia, lúc bắt đầu khạc, lúc tắt hẳn
const VOI = [[[150, 339], [146, 366], 0.22, 0.95, 1.85], [[396, 325], [390, 377], 0.46, 1.75, 2.75], [[750, 330], [747, 394], 0.62, 2.65, 3.7]], TAM = [560, 1330];
function tia(g, A, x, y, s, r, t, khac, tat, i) {
  if (t < 0.25 + i * 0.12 || t > tat + 0.9) return;
  const o = { s: s * ra(kep((t - 0.25 - i * 0.12) / 0.2)), r, sang: true, goc: [0.02, 0.5] }, f = 1 + (Math.floor(t * 14 + i) % 3);
  if (t < khac) return dat(g, A(`c6-phut-${f}`), x, y, { ...o, s: [o.s * (0.92 + 0.1 * Math.sin(t * 43 + i)), o.s] });
  const k = (t - khac) / (tat - khac), bat = (k * 3) % 1 < 0.42; // khạc ba nhịp rõ, nhịp sau yếu hơn nhịp trước
  if (t < tat) { if (bat) dat(g, A(`c6-khac-${1 + Math.min(2, Math.floor(k * 3))}`), x, y, { ...o, s: o.s * (1.9 - 0.4 * Math.floor(k * 3)) * (1 - 0.5 * ((k * 3) % 1)) }); } else dat(g, A('c6-khoi'), x + 40 * (t - tat), y - 60 * (t - tat), { s: s * 0.9, a: 0.8 * (1 - (t - tat) / 0.9), sang: true, goc: [0, 1] });
}
function canh6(g, t, A, yen) {
  const quay = yen ? 0 : 20 * t - 0.9 * t * t; // trạm chậm lại chút rồi thôi hãm: sao vẫn chạy tới hết cảnh
  dat(g, A('c6-sao'), ...TAM, { s: 1.6, r: quay });
  for (const [n, goc, xa, s] of [['c4-manh-2', -128, 1010, 0.5], ['c4-manh-4', -104, 1120, 0.4], ['c4-manh-2', -176, 1060, 0.34]]) { const q = ((goc + quay * 2.1) * Math.PI) / 180; dat(g, A(n), TAM[0] + Math.cos(q) * xa, TAM[1] + Math.sin(q) * xa, { s, r: quay * 5 + goc, a: 0.75 }); }
  dat(g, A('c6-than'), W / 2, H / 2, { s: 1.002 });
  VOI.forEach(([p, q, s, khac, tat], i) => { tia(g, A, ...p, s, -26, t, khac, tat, i); tia(g, A, ...q, s, -20, t, khac, tat, i + 0.5); });
  // vòi lớn: neo ở chân đế, phụt mạnh nhất, nứt lúc 4,3 giây, tóe lửa rồi im
  const G = [960, 622], S = 0.56, R = 12, NUT = 4.6, song = t > 0.35 && t < NUT, rung = yen || !song ? 0 : Math.sin(t * 90) * 0.35;
  const diem = (x, y) => { const c = Math.cos(((R + rung) * Math.PI) / 180), d = Math.sin(((R + rung) * Math.PI) / 180), u = (x - 390) * S, w = (y - 1130) * S; return [G[0] + u * c - w * d, G[1] + u * d + w * c]; };
  dat(g, A('c6-voi'), ...G, { s: S, r: R + rung, goc: [390 / 1254, 1130 / 1254] }); // khí vẽ sau vòi, bắt đầu từ lòng loa
  for (const [x, y, r] of [[1106, 300, -16], [1078, 785, -8]]) if (song) dat(g, A(`c6-phut-${1 + (Math.floor(t * 15 + x) % 3)}`), ...diem(x, y), { s: [(1.75 - 0.5 * doan(t, 3.8, NUT)) * ra(kep((t - 0.35) / 0.25)), 1.9], r, sang: true, goc: [0.03, 0.5], a: t > 3.8 ? ((t - 3.8) * 5 % 1 < 0.55 ? 1 : 0) : 1 });
  const k = t - NUT; if (k > 0) {
    const nhip = k < 1.25 && ngau(Math.floor(k * 9), 7) > 0.22 + k * 0.35, [x, y] = diem(660, 985);
    if (nhip) { const v = g.createRadialGradient(x, y, 0, x, y, 330); v.addColorStop(0, 'rgba(255,140,40,.5)'); v.addColorStop(1, 'rgba(255,110,20,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = v; g.fillRect(x - 330, y - 330, 660, 660); g.restore(); dat(g, A(`c6-tia-${1 + Math.min(2, Math.floor(k * 2.2))}`), x, y, { s: 1.15, r: 6 + 20 * ngau(Math.floor(k * 9)), sang: true, goc: [0.05, 0.22] }); }
    dat(g, A('c6-khoi'), ...diem(1120 + k * 60, 330 - k * 80), { s: 1.5, a: 0.75 * (1 - doan(k, 0.6, 1.7)), sang: true, goc: [0, 1] });
  }
}
canh6.may = (t, yen) => { const day = yen ? 0 : [0.35, 0.47, 0.6].reduce((s, a) => s + (t > a ? Math.exp(-(t - a) * 6) : 0), 0) + (t > 4.6 ? 1.6 * Math.exp(-(t - 4.6) * 5) : 0); return { z: giua(1.12, 1.04, em(doan(t, 4.6, 6))), x: W / 2 + 6 * day * Math.sin(t * 77), y: H / 2 + 14 * (1 - doan(t, 4.6, 6)) + 6 * day * Math.cos(t * 69), r: yen ? 0 : 0.8 * Math.sin(t * 0.9) }; };
canh6.sau = (g, t) => { phu(g, '#0B0418', 1 - doan(t, 0, 0.25)); phu(g, '#0B0418', 0.35 * doan(t, 4.9, 5.5) + 0.65 * doan(t, 5.6, 6)); };

// ---- Cảnh 1: ngủ trước giờ bay ----
const KINH = [500, 735, 490, 690, 550, 560, 700, 395, 870, 235, 1010, 135, 1120, 70, 1240, 35, 1500, 12, 1650, 12, 1745, 40, 1770, 90, 1770, 250, 1720, 440, 1640, 590, 1560, 680, 1440, 745, 1240, 770, 1190, 725, 1110, 705, 830, 690, 640, 705, 560, 745];
const KEN_XA = [[395, 402, 30], [440, 408, 34], [500, 415, 40], [580, 420, 48], [668, 428, 56], [765, 436, 66], [870, 446, 78]]; // bảy kén ở hành lang, tâm và bán kính
let tam; // tấm phụ để mờ sương theo hình tròn
function suongKinh(A, k) { const i = A('c1-suong'); if (!i) return null; tam ??= document.createElement('canvas'); tam.width = 1200; tam.height = 600; const c = tam.getContext('2d'); c.drawImage(i, 0, 0, 1200, 600); c.globalCompositeOperation = 'destination-in'; c.translate(600, 300); c.scale(1, 0.5); const r = giua(700, 250, k), v = c.createRadialGradient(0, 0, r, 0, 0, r + 150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); c.fillStyle = v; c.fillRect(-600, -600, 1200, 1200); return tam; }
const mu = (g, A, x, y, rong, day, a, r = 0) => { const i = A('suong-mu'); if (i) dat(g, i, x, y, { s: [rong / i.width, day / i.height], a, r }); };
function canh1(g, t, A, yen) {
  const v = yen ? 0 : t / 5.5; dat(g, A('c1-nen'), W / 2 - 26 * v, H / 2, { s: 1.06 });
  KEN_XA.forEach(([x, y, r], i) => { const a = 0.8 * doan(t, 0.9 + i * 0.42, 1.3 + i * 0.42); if (a) { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(14,6,40,${a})`); d.addColorStop(0.6, `rgba(14,6,40,${a * 0.8})`); d.addColorStop(1, 'rgba(14,6,40,0)'); g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }); // kén xa tắt đèn lần lượt
  mu(g, A, 260 + 60 * v, 800, 1000, 300, 0.32); mu(g, A, 560 - 80 * v, 700, 700, 220, 0.24);
  g.save(); g.translate(W * 0.2, 0); g.scale(0.8, 0.8); dat(g, A('c1-ken'), W / 2, H / 2); // thu 0,8 để biển EMBER nằm trên vùng phụ đề
  g.save(); g.beginPath(); for (let i = 0; i < KINH.length; i += 2) g.lineTo(KINH[i], KINH[i + 1]); g.clip();
  const ap = em(doan(t, 0.35, 0.8)), buong = em(doan(t, 3.1, 4.3)); // áp tay rồi buông
  dat(g, A('c1-tay'), 1105 + 20 * buong, 470 + 150 * buong, { s: giua(giua(1.12, 1, ap), 0.86, buong), a: ap * (1 - buong) * 0.96, r: 8 * buong });
  const k = em(doan(t, 0.6, 4.9)); dat(g, suongKinh(A, k), 1130, 390, { s: [1.2, 1.42], r: -8, a: 0.95, sang: true });
  mu(g, A, 1000 + 120 * v, 300, 1500, 900, 0.5 * k, -20); mu(g, A, 1300 - 120 * v, 560, 1500, 800, 0.62 * k, 14); g.fillStyle = `rgba(214,200,240,${0.42 * em(doan(t, 2.6, 5))})`; g.fillRect(0, 0, W, H); g.restore(); g.restore();
  const d = g.createLinearGradient(0, 640, 0, 712); d.addColorStop(0, 'rgba(12,5,32,0)'); d.addColorStop(1, '#0C0520'); g.fillStyle = d; g.fillRect(0, 640, W, H - 640); mu(g, A, 700 + 60 * v, 730, 1500, 190, 0.26); mu(g, A, 1350 - 50 * v, 745, 1300, 170, 0.22); // chân kén chìm vào tối
}
canh1.may = (t, yen) => ({ z: yen ? 1.06 : giua(1.02, 1.12, em(t / 5.5)), x: giua(W / 2, 960, t / 5.5), y: giua(H / 2, 440, t / 5.5) });
canh1.sau = (g, t) => { phu(g, '#0B0418', 1 - doan(t, 0, 0.5)); phu(g, '#E9E0F8', em(doan(t, 4.7, 5.5))); };

// ---- Cảnh 2: tàu mẹ rời Trái Đất ----
const MIENG = [[214, 235, 0.5], [233, 253, 0.6], [255, 273, 0.8], [285, 295, 0.9], [319, 319, 0.95], [356, 341, 1], [404, 363, 1.05], [466, 387, 1.15], [723, 471, 1.3], [764, 499, 1.15], [802, 521, 1.05], [846, 544, 1.05], [903, 567, 1], [961, 594, 1], [1017, 619, 0.95], [1068, 643, 0.85], [1112, 665, 0.75], [1155, 684, 0.6], [1191, 700, 0.45]]; // miệng lửa trên hình tàu 1536 x 1024, và cỡ
function luaTau(g, t, bat, x0, y0, s) { // luồng lửa song song với đuôi, sáng dần từ gốc ra đầu cánh
  g.save(); g.translate(x0, y0); g.scale(s, s); g.translate(-768, -512); g.globalCompositeOperation = 'lighter';
  MIENG.forEach(([x, y, c], i) => { const goc = i < 8 ? 7 - i : i - 8, k = em(kep((bat - goc * 0.13) / 0.7)); if (!k) return; const dai = 430 * c * k * (0.94 + 0.06 * Math.sin(t * 31 + i * 2)), day = 15 * c; g.save(); g.translate(x, y); g.rotate(-0.262);
    const v = g.createLinearGradient(0, 0, dai, 0); v.addColorStop(0, `rgba(255,236,170,${0.95 * k})`); v.addColorStop(0.12, `rgba(255,170,50,${0.85 * k})`); v.addColorStop(0.45, `rgba(240,90,20,${0.4 * k})`); v.addColorStop(1, 'rgba(200,50,20,0)'); g.fillStyle = v; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(dai * 0.08, -day, dai, -1); g.quadraticCurveTo(dai * 0.08, day, -6, 0); g.fill(); g.restore(); }); g.restore();
}
function canh2(g, t, A, yen) {
  const v = yen ? 0.6 : em(kep(t / 5)), s = giua(1.3, 0.92, v), x = giua(720, 830, v), y = giua(500, 455, v);
  dat(g, A('c2-nen'), W / 2 - 20 * v, H / 2, { s: 1.08 });
  dat(g, A('c2-dat'), giua(1640, 1500, v), giua(120, 205, v), { s: giua(0.42, 0.36, v), r: -4 * v });
  luaTau(g, t, t - 1, x, y, s); dat(g, A('c4-tau'), x, y, { s }); luaTau(g, t, (t - 1) * 0.9, x, y, s * 0.999);
  for (let i = 0; i < 7; i++) { const q = t * (14 + 10 * ngau(i)) + 60 * ngau(i, 1), a = 2.2 + 1.3 * ngau(i, 2), bx = x + (-120 + 420 * ngau(i, 3)) * s + Math.cos(a) * q, by = y + (150 + 120 * ngau(i, 4)) * s + Math.sin(a) * q; g.fillStyle = `rgba(255,214,150,${0.5 + 0.5 * Math.sin(t * 5 + i)})`; g.fillRect(bx, by, 3, 3); } // xuồng làm việc, cho thấy cỡ tàu
  if (t < 1.9) dat(g, A('c2-mep'), giua(520, -900, em(t / 1.9)), giua(300, 60, t / 1.9), { s: 3.1, r: 4 }); // mép cánh lướt sát ống kính
}
canh2.may = (t) => ({ z: 1.02, x: W / 2, y: H / 2 });
canh2.sau = (g, t) => { phu(g, '#E9E0F8', 1 - doan(t, 0, 0.5)); phu(g, '#C8102A', 0.34 * doan(t, 4.45, 4.7) * (0.6 + 0.4 * Math.cos(t * 20))); };

// ---- Cảnh 3: báo động, phóng trạm con ----
const mep = (u) => [giua(20, 1600, u), 377 + 480 * u * (1 - u) * 0.98 + 88 * u]; // mép trước của cánh
function canh3(g, t, A, yen) {
  const v = yen ? 0.5 : t / 5.5; dat(g, A('c2-nen'), W / 2 + 60 - 60 * v, H / 2 - 30 * v, { s: 1.18, a: 0.75 });
  const cx = giua(30, -70, v), cy = giua(20, -70, v), nhay = 0.5 + 0.5 * Math.cos(t * 7.5);
  dat(g, A('c3-canh'), W / 2 + cx, H / 2 + cy, { s: 1.04 }); dat(g, A('c3-canh'), W / 2 + cx, H / 2 + cy, { s: 1.04, sang: true, a: 0.45 * nhay });
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (let i = 0; i < 110; i++) { const dot = i % 4, u = 0.02 + 0.92 * ngau(i), luc = 0.3 + dot * 1.1 + 0.7 * ngau(i, 1), k = t - luc; if (k < 0) continue;
    const [mx, my] = mep(u), goc = giua(2.55, 0.32, u) + 0.12 * (ngau(i, 2) - 0.5), gan = ngau(i, 3), xa = (150 + 330 * gan) * k * (1 + 0.28 * k), x = mx + cx + Math.cos(goc) * xa, y = my + cy + Math.sin(goc) * xa, dai = Math.min(xa, 170 + 420 * gan), a = 1 - doan(k, 2.4, 3.6); if (a <= 0) continue;
    const d = g.createLinearGradient(x, y, x - Math.cos(goc) * dai, y - Math.sin(goc) * dai); d.addColorStop(0, `rgba(255,244,220,${a})`); d.addColorStop(0.2, `rgba(255,200,140,${0.6 * a})`); d.addColorStop(1, 'rgba(255,120,80,0)'); g.strokeStyle = d; g.lineWidth = 1.2 + 2.6 * gan; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(goc) * dai, y - Math.sin(goc) * dai); g.stroke();
    if (k < 0.16) { g.fillStyle = `rgba(255,250,240,${1 - k / 0.16})`; g.beginPath(); g.arc(mx + cx, my + cy, 4 + 16 * k, 0, 7); g.fill(); } } // chớp ở mép lúc tách ra
  const k = Math.max(0, t - 1.1), e = 1 - Math.exp(-k * 1.1), ex = giua(960 + cx, 1240, e) + 30 * k, ey = giua(478 + cy, 600, e) + 8 * k; // Ember, máy bám theo
  if (k > 0) { const dx = 0.86, dy = 0.51, dai = 640 * kep(k / 0.8), d = g.createLinearGradient(ex, ey, ex - dx * dai, ey - dy * dai); d.addColorStop(0, 'rgba(255,240,200,.95)'); d.addColorStop(0.15, 'rgba(255,170,70,.75)'); d.addColorStop(1, 'rgba(255,90,40,0)'); g.strokeStyle = d; g.lineWidth = 7 + Math.sin(t * 40); g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - dx * dai, ey - dy * dai); g.stroke(); }
  g.restore(); if (k > 0) dat(g, A('c5-tram'), ex, ey, { s: giua(0.03, 0.1, e), r: yen ? 0 : -8 + 6 * Math.sin(t * 3) });
}
canh3.may = (t, yen) => ({ z: giua(1.04, 1.12, em(t / 5.5)), x: giua(W / 2, 960, t / 5.5) + (yen ? 0 : 2 * Math.sin(t * 61)), y: giua(H / 2, 480, t / 5.5) + (yen ? 0 : 2 * Math.cos(t * 53)) });
canh3.sau = (g, t) => { phu(g, '#C8102A', 0.3 * (1 - doan(t, 0, 0.4))); phu(g, '#C8102A', 0.07 * (0.5 + 0.5 * Math.cos(t * 7.5))); phu(g, '#FFF4DC', em(doan(t, 5.1, 5.5))); };

// ---- Cảnh 5: Ember xoay tít giữa bãi vỡ ----
// mảnh trôi: hình, x y lúc đầu, tốc độ x y, cỡ, xoay độ mỗi giây, gần ống kính
const TROI = [[1, 300, 640, 46, -10, 0.5, 22, 0], [2, 620, 170, 60, 12, 0.42, -30, 0], [3, 1500, 210, 34, 16, 0.62, 18, 0], [7, 210, 330, 40, 14, 0.6, -12, 0], [6, 1380, 690, 52, -14, 0.62, 26, 0], [8, 760, 740, 74, -20, 0.6, -40, 0], [5, 420, 480, 66, 6, 0.75, 30, 0], [4, 1620, 520, 44, -8, 0.5, -24, 0], [3, -260, 900, 190, -26, 2.3, 10, 1], [1, 1900, -60, 120, 22, 2.1, -9, 1]];
const NOI5 = [975, 420], VA = 2.3;
function canh5(g, t, A, yen) {
  const v = yen ? 0.4 : t / 5.5, xoay = yen ? 0 : 74 * t + 10 * Math.max(0, t - VA) ** 1.3, day = t > VA && !yen ? Math.exp(-(t - VA) * 5) : 0; // bị đá va vào thì xoay nhanh hơn
  dat(g, A('c5-nen'), W / 2 - 30 * v, H / 2 + 8 * v, { s: 1.1 }); mu(g, A, 700 + 90 * v, 560, 1900, 700, 0.12);
  const ve1 = (gan) => TROI.forEach(([n, x, y, vx, vy, s, r, w]) => { if (w === gan) dat(g, A(`c5-da-${n}`), x + vx * t, y + vy * t, { s, r: r * t + n * 40, a: 1 }); });
  ve1(0);
  const [x, y] = [NOI5[0] + 26 * t + 34 * day, NOI5[1] - 5 * t - 16 * day], q = (xoay * Math.PI) / 180;
  for (let i = 0; i < 22; i++) { const u = i * 0.085, z = q - u * 3.1, R = 250 + 330 * u, a = 0.34 * (1 - i / 22); mu(g, A, x - 60 * u * 2 + Math.cos(z + 2.4) * R, y + 16 * u + Math.sin(z + 2.4) * R * 0.75, 120 + 130 * u, 60 + 70 * u, a, (z * 180) / Math.PI); } // khí rò xoắn sau trạm
  dat(g, A('c5-tram'), x, y, { s: 0.56, r: xoay });
  const c = t - VA; dat(g, A('c5-da-2'), giua(1900, x + 250, kep(1 + c / 0.9)) + 260 * Math.max(0, c), giua(120, y - 90, kep(1 + c / 0.9)) - 210 * Math.max(0, c), { s: 0.55, r: 160 * t }); // hòn đá lao tới
  if (c > 0 && c < 0.7) { const f = g.createRadialGradient(x + 230, y - 80, 0, x + 230, y - 80, 260); f.addColorStop(0, `rgba(255,190,90,${0.8 * (1 - c / 0.7)})`); f.addColorStop(1, 'rgba(255,120,30,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = f; g.fillRect(x - 40, y - 350, 540, 540); g.restore(); for (const [r, e] of [[-60, 1.2], [20, 1], [-130, 0.9]]) dat(g, A(`c6-tia-${1 + Math.min(2, Math.floor(c * 4))}`), x + 230, y - 80, { s: e * (0.8 + c), r, a: 1 - c / 0.7, sang: true, goc: [0.05, 0.22] }); }
  ve1(1);
}
canh5.may = (t, yen) => { const d = t > VA && !yen ? Math.exp(-(t - VA) * 5) : 0, k = em(doan(t, 4.7, 5.5)); return { z: giua(giua(1.03, 1.1, t / 5.5), 3.2, k ** 2), x: giua(W / 2 + 14 * d * Math.sin(t * 80), 1120, k), y: giua(H / 2 + 14 * d * Math.cos(t * 73), 400, k), r: yen ? 0 : 1.2 * Math.sin(t * 0.8) }; };
canh5.sau = (g, t) => { phu(g, '#0B0418', 1 - doan(t, 0, 0.45)); phu(g, '#0B0418', em(doan(t, 5.1, 5.5))); };

// ---- Cảnh 7: trôi rất lâu ----
const C7 = [896, 436];
function canh7(g, t, A, yen) {
  const v = em(kep(t / 4)); dat(g, A('c7-nen'), W / 2, H / 2, { s: 1.03 });
  for (const [x, y, r, d, a, k] of [[300, 620, 1300, 260, 0.2, 26], [1300, 540, 1500, 240, 0.18, -20], [900, 780, 1900, 300, 0.26, 34]]) mu(g, A, x + k * t, y, r, d, a);
  const q = g.createRadialGradient(...C7, 0, ...C7, 64); q.addColorStop(0, `rgba(255,186,90,${0.7 + 0.1 * Math.sin(t * 2.1)})`); q.addColorStop(0.35, 'rgba(255,150,60,.22)'); q.addColorStop(1, 'rgba(255,120,40,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(C7[0] - 92, C7[1] - 92, 184, 184); g.restore();
  dat(g, A('c5-tram'), ...C7, { s: 0.05, r: yen ? 0 : 40 * t }); dat(g, A('c5-tram'), ...C7, { s: 0.05, r: yen ? 0 : 40 * t, sang: true, a: 0.9 });
  for (const [n, x, y, s, r, xa] of [[5, 120, 850, 1.7, -30, 1], [4, 1690, 830, 1.6, 20, 1], [1, 60, 90, 1.1, 0, 0.8], [3, 1740, 120, 0.9, 40, 0.8], [6, 420, 800, 0.7, 10, 0.5], [7, 1330, 720, 0.6, -14, 0.5]]) { const e = giua(1.9, 1, v) ** xa; dat(g, A(`c5-da-${n}`), C7[0] + (x - C7[0]) * e, C7[1] + (y - C7[1]) * e, { s, r: r + (yen ? 0 : 4 * t) }); } // xác gần, tiến vào khung khi máy lùi
}
canh7.may = (t) => { const v = em(kep(t / 4)); return { z: giua(3.6, 1.03, v ** 0.8), x: giua(C7[0], W / 2, v), y: giua(C7[1], H / 2, v) }; };
canh7.sau = (g, t) => { phu(g, '#0B0418', 1 - doan(t, 0, 0.35)); phu(g, '#000', em(doan(t, 2.5, 3.9))); };

// ---- Cảnh 8: tỉnh dậy ----
function canh8(g, t, A, yen) {
  const q = yen ? 0 : 13 * t; dat(g, A('c6-sao'), 980, 900, { s: 1.15, r: q });
  for (const [n, goc, xa] of [[5, -150, 700], [8, -112, 640]]) { const z = ((goc + q * 2.2) * Math.PI) / 180; dat(g, A(`c5-da-${n}`), 980 + Math.cos(z) * xa, 900 + Math.sin(z) * xa, { s: 0.5, r: goc + q * 4, a: 0.9 }); }
  dat(g, A('c8-phong'), W / 2, H / 2);
  const den = 0.5 + 0.5 * Math.sin(t * 3.4 - 1.2), do_ = g.createRadialGradient(1640, 410, 0, 1640, 410, 620); do_.addColorStop(0, `rgba(255,50,50,${0.42 * den})`); do_.addColorStop(0.4, `rgba(220,30,50,${0.16 * den})`); do_.addColorStop(1, 'rgba(200,20,40,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = do_; g.fillRect(900, -220, 874, 1240); g.restore(); // đèn đỏ quét chậm
  mu(g, A, 380 + 30 * t, 700, 1000, 210, 0.42); // hơi lạnh sau lưng người
  const dung = em(doan(t, 0.7, 2.6)), buoc = yen ? 0 : Math.sin(kep((t - 0.7) / 1.9) * Math.PI * 2) * 6; // cúi thấp rồi đứng dậy
  dat(g, A('c8-nguoi'), giua(780, 838, dung) + buoc, 802, { s: [giua(0.7, 0.6, dung), giua(0.46, 0.6, dung)], r: giua(-13, 0, dung) + 0.6 * Math.sin(t * 1.6), a: doan(t, 0.45, 0.8), goc: [0.5, 1] });
  mu(g, A, 460 + 46 * t, 800, 1100, 240, 0.62 * (1 - 0.5 * doan(t, 2, 4.5)), 2); mu(g, A, 900 - 30 * t, 850, 1300, 200, 0.5); mu(g, A, 420, 560 - 20 * t, 620, 260, 0.4 * (1 - doan(t, 0.6, 3)), -14); // hơi tràn khỏi kén, bò trên sàn
}
canh8.may = (t) => { const k = em(doan(t, 0.2, 3)); return { z: giua(1.75, 1.04, k), x: giua(500, W / 2, k), y: giua(560, H / 2, k), r: giua(-1.4, 0, k) }; };
canh8.sau = (g, t) => { phu(g, '#000', 1 - em(doan(t, 0, 0.7))); phu(g, '#000', doan(t, 4.2, 4.5)); };

const HAM = { 1: canh1, 2: canh2, 3: canh3, 4: canh4, 5: canh5, 6: canh6, 7: canh7, 8: canh8 };
export function ve(g, rong, cao, so, t, anh, yen = false) {
  const c = HAM[so], m = c.may(t, yen), k = Math.max(rong / W, cao / H) * m.z;
  // không để hở mép: giữ tâm máy quay trong khung thiết kế
  const nx = rong / 2 / k, ny = cao / 2 / k, x = Math.max(nx, Math.min(W - nx, m.x)), y = Math.max(ny, Math.min(H - ny, m.y));
  g.save(); g.fillStyle = '#0B0418'; g.fillRect(0, 0, rong, cao); g.translate(rong / 2, cao / 2); g.rotate(((m.r ?? 0) * Math.PI) / 180); g.scale(k, k); g.translate(-x, -y); c(g, t, anh, yen); g.restore(); c.sau?.(g, t);
}
