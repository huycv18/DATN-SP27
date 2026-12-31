// Phim mở đầu, bản tách lớp (GD-207). Dev chép nguyên hoặc nhập thẳng. Khung thiết kế 1774 x 887, phóng cho phủ kín màn.
// ve(g, rong, cao, soCanh, t, anh, yen): t tính bằng giây từ đầu cảnh. anh(tên) trả về hình trong xuat/ (tên không đuôi). yen: giảm chuyển động.
export const W = 1774, H = 887;
export const CANH = { 4: { giay: 7, anh: ['c4-nen', 'c4-lua', 'c4-vong', 'c4-tau', 'c4-canh-tren', 'c4-canh-duoi', ...[1, 2, 3, 4, 5, 6, 7].map((i) => `c4-manh-${i}`)] }, 6: { giay: 6, anh: ['c6-sao', 'c6-than', 'c6-voi', 'c4-manh-2', 'c4-manh-4', 'c6-khoi', ...['phut', 'khac', 'tia'].flatMap((n) => [1, 2, 3].map((i) => `c6-${n}-${i}`))] } };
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
const MANH = [['canh-tren', [716, 372], [668, 306], -5], ['canh-duoi', [886, 464], [946, 536], 4], ['manh-1', [886, 420], [868, 424], -7], ['manh-2', [860, 420], [820, 470], 38], ['manh-3', [800, 440], [676, 520], -46], ['manh-4', [900, 400], [936, 300], 52], ['manh-5', [790, 450], [716, 610], -70], ['manh-6', [930, 410], [1060, 380], 34], ['manh-7', [960, 400], [1130, 296], -60]];
function canh4(g, t, A, yen) {
  const no = t - NO, v = ra(kep(no / 5.6));
  dat(g, A('c4-nen'), W / 2, H / 2, { s: 1.12 });
  const day = no < 0 ? 0 : giua(0.12, 1, ra(kep(no / 1.3))) * (1 + 0.09 * kep(no / 6)); // lửa bung nhanh rồi nở chậm
  // hai vụ nổ nhỏ dọc sống lưng báo trước, vụ lớn sau cùng
  for (const [luc, x, y, s] of [[0.35, 700, 520, 0.16], [0.72, 1000, 372, 0.2]]) { const k = t - luc; if (k > 0 && k < 1.2) dat(g, A('c4-lua'), x, y, { s: s * ra(kep(k / 0.35)), a: 1 - doan(k, 0.5, 1.2), r: k * 14, sang: true, goc: [0.49, 0.473] }); }
  dat(g, A('c4-lua'), ...C4, { s: day, a: no < 0 ? 0 : 1 - 0.2 * doan(no, 2.6, 5.8), r: no * 1.2, sang: true, goc: [0.49, 0.473] });
  if (no > 2) { const v = g.createRadialGradient(...C4, 40, ...C4, 560), k = doan(no, 2, 5.6); v.addColorStop(0, `rgba(255,${200 - 80 * k | 0},${120 - 85 * k | 0},${k})`); v.addColorStop(0.7, `rgba(190,60,50,${k})`); v.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = v; g.fillRect(C4[0] - 560, C4[1] - 560, 1120, 1120); g.restore(); } // lửa tàn dần sang cam, không ngả xám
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
  if (no < 0.12) { dat(g, A('c4-tau'), 884, 432, { s: 0.52, r: yen ? 0 : Math.sin(t * 60) * 0.25 * doan(t, 0.3, NO) }); dat(g, A('c4-lua'), 884, 430, { s: [0.5 * doan(t, 0.1, NO), 0.05], r: -32, a: 0.9, sang: true, goc: [0.49, 0.473] }); } else for (const [n, p, q, r] of MANH) dat(g, A(`c4-${n}`), giua(p[0], q[0], v), giua(p[1], q[1], v), { s: 0.46, r: r * v });
  dat(g, A('c4-manh-4'), 90 + 22 * v, 806 - 16 * v, { s: 0.62, r: 24 + 20 * v }); // mảnh gần ống kính, góc trái dưới
}
canh4.may = (t, yen) => { // máy quay: lùi giật lúc nổ, đứng im, cuối cảnh phóng theo vệt sáng chạy thoát
  const k = ra(doan(t, NO, NO + 0.55)), c = em(doan(t, 6, 7)), rung = yen ? 0 : 9 * Math.max(0, 1 - (t - NO) / 0.8) * (t > NO);
  return { z: giua(giua(1.42, 1.05, k), 2.1, c), x: giua(giua(880, W / 2, k), 1500, c) + rung * Math.sin(t * 71), y: giua(giua(430, H / 2, k), 390, c) + rung * Math.cos(t * 83) };
};
canh4.sau = (g, t) => { phu(g, '#FFF4DC', 1 - doan(t, 0, 0.3)); phu(g, '#FFF4DC', 0.95 * doan(t, NO - 0.06, NO) * (1 - doan(t, NO + 0.08, NO + 0.6))); phu(g, '#0B0418', doan(t, 6.55, 7)); };

// ---- Cảnh 6: vòi hãm lần lượt hỏng ----
// miệng vòi, cỡ tia, lúc bắt đầu khạc, lúc tắt hẳn
const VOI = [[[157, 337], [153, 364], 0.2, 1.3, 2.0], [[408, 320], [402, 372], 0.42, 2.2, 3.0], [[765, 323], [762, 388], 0.56, 3.0, 3.8]], TAM = [560, 1330];
function tia(g, A, x, y, s, r, t, khac, tat, i) {
  if (t < 0.25 + i * 0.12 || t > tat + 0.9) return;
  const o = { s: s * ra(kep((t - 0.25 - i * 0.12) / 0.2)), r, sang: true, goc: [0.02, 0.5] }, f = 1 + (Math.floor(t * 14 + i) % 3);
  if (t < khac) return dat(g, A(`c6-phut-${f}`), x, y, { ...o, s: [o.s * (0.92 + 0.1 * Math.sin(t * 43 + i)), o.s] });
  const k = (t - khac) / (tat - khac), bat = ngau(Math.floor(t * 11), i) > k * 0.75; // khạc: lúc có lúc không, yếu dần
  if (t < tat) { if (bat) dat(g, A(`c6-khac-${1 + Math.min(2, Math.floor(k * 3))}`), x, y, { ...o, s: o.s * 1.25 }); } else dat(g, A('c6-khoi'), x + 40 * (t - tat), y - 60 * (t - tat), { s: s * 0.9, a: 0.8 * (1 - (t - tat) / 0.9), sang: true, goc: [0, 1] });
}
function canh6(g, t, A, yen) {
  const quay = yen ? 0 : 20 * t - 0.9 * t * t; // trạm chậm lại chút rồi thôi hãm: sao vẫn chạy tới hết cảnh
  dat(g, A('c6-sao'), ...TAM, { s: 1.6, r: quay });
  for (const [n, goc, xa, s] of [['c4-manh-2', -128, 1010, 0.5], ['c4-manh-4', -104, 1120, 0.4], ['c4-manh-2', -176, 1060, 0.34]]) { const q = ((goc + quay * 2.1) * Math.PI) / 180; dat(g, A(n), TAM[0] + Math.cos(q) * xa, TAM[1] + Math.sin(q) * xa, { s, r: quay * 5 + goc, a: 0.75 }); }
  dat(g, A('c6-than'), W / 2, H / 2, { s: 1.002 });
  VOI.forEach(([p, q, s, khac, tat], i) => { tia(g, A, ...p, s, -26, t, khac, tat, i); tia(g, A, ...q, s, -20, t, khac, tat, i + 0.5); });
  // vòi lớn: neo ở chân đế, phụt mạnh nhất, nứt lúc 4,3 giây, tóe lửa rồi im
  const G = [960, 622], S = 0.56, R = 12, NUT = 4.3, song = t > 0.35 && t < NUT, rung = yen || !song ? 0 : Math.sin(t * 90) * 0.35;
  const diem = (x, y) => { const c = Math.cos(((R + rung) * Math.PI) / 180), d = Math.sin(((R + rung) * Math.PI) / 180), u = (x - 390) * S, w = (y - 1130) * S; return [G[0] + u * c - w * d, G[1] + u * d + w * c]; };
  for (const [x, y, r] of [[1105, 300, -16], [1095, 790, -8]]) if (song) dat(g, A(`c6-phut-${1 + (Math.floor(t * 15 + x) % 3)}`), ...diem(x, y), { s: [1.5 * ra(kep((t - 0.35) / 0.25)), 1.9], r, sang: true, goc: [0.03, 0.5], a: t > 3.9 ? 0.4 + 0.6 * ngau(Math.floor(t * 16)) : 1 });
  dat(g, A('c6-voi'), ...G, { s: S, r: R + rung, goc: [390 / 1254, 1130 / 1254] });
  const k = t - NUT; if (k > 0) {
    const nhip = k < 1.25 && ngau(Math.floor(k * 9), 7) > 0.22 + k * 0.35, [x, y] = diem(660, 985);
    if (nhip) { const v = g.createRadialGradient(x, y, 0, x, y, 330); v.addColorStop(0, 'rgba(255,140,40,.5)'); v.addColorStop(1, 'rgba(255,110,20,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = v; g.fillRect(x - 330, y - 330, 660, 660); g.restore(); dat(g, A(`c6-tia-${1 + Math.min(2, Math.floor(k * 2.2))}`), x, y, { s: 1.15, r: 6 + 20 * ngau(Math.floor(k * 9)), sang: true, goc: [0.05, 0.22] }); }
    dat(g, A('c6-khoi'), ...diem(1120 + k * 60, 330 - k * 80), { s: 1.5, a: 0.75 * (1 - doan(k, 0.6, 1.7)), sang: true, goc: [0, 1] });
  }
}
canh6.may = (t, yen) => { const day = yen ? 0 : [0.35, 0.47, 0.6].reduce((s, a) => s + (t > a ? Math.exp(-(t - a) * 6) : 0), 0) + (t > 4.3 ? 1.6 * Math.exp(-(t - 4.3) * 5) : 0); return { z: giua(1.12, 1.04, em(doan(t, 4.6, 6))), x: W / 2 + 6 * day * Math.sin(t * 77), y: H / 2 + 14 * (1 - doan(t, 4.6, 6)) + 6 * day * Math.cos(t * 69), r: yen ? 0 : 0.8 * Math.sin(t * 0.9) }; };
canh6.sau = (g, t) => { phu(g, '#0B0418', 1 - doan(t, 0, 0.25)); phu(g, '#0B0418', 0.35 * doan(t, 4.9, 5.5) + 0.65 * doan(t, 5.6, 6)); };

const HAM = { 4: canh4, 6: canh6 };
export function ve(g, rong, cao, so, t, anh, yen = false) {
  const c = HAM[so], m = c.may(t, yen), k = Math.max(rong / W, cao / H) * m.z;
  // không để hở mép: giữ tâm máy quay trong khung thiết kế
  const nx = rong / 2 / k, ny = cao / 2 / k, x = Math.max(nx, Math.min(W - nx, m.x)), y = Math.max(ny, Math.min(H - ny, m.y));
  g.save(); g.fillStyle = '#0B0418'; g.fillRect(0, 0, rong, cao); g.translate(rong / 2, cao / 2); g.rotate(((m.r ?? 0) * Math.PI) / 180); g.scale(k, k); g.translate(-x, -y); c(g, t, anh, yen); g.restore(); c.sau?.(g, t);
}
