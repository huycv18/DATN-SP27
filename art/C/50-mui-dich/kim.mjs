// Kim chỉ đích bằng ánh sáng (GD-213). Không dùng hình. Dài 30 px ở màn 750x260.
// veKim(g, X, Y, ux, uy, s, time, yen, bep): tâm (X, Y), hướng ra đích (ux, uy) dài 1, s: px khung cho 1 px ở 750x260 (như dấu về trạm: pxMay()), bep: cam.proj().squash.
const kho = new Map();
// hình mũi kim: mũi ở +x, bầu dồn về trước, đuôi vuốt dài. n: nở ra
function dang(g, n, mui = 14, duoi = -17) {
  g.beginPath(); g.moveTo(mui + n * 0.8, 0);
  g.quadraticCurveTo(9, 0.7 + n * 0.9, 4, 3.1 + n); g.quadraticCurveTo(0.5, 1.5 + n * 0.8, duoi - n * 0.3, 0);
  g.quadraticCurveTo(0.5, -1.5 - n * 0.8, 4, -3.1 - n); g.quadraticCurveTo(9, -0.7 - n * 0.9, mui + n * 0.8, 0); g.fill();
}
/** Hai vệt cánh mảnh vuốt về sau, để liếc qua là biết đầu nào là mũi. */
function canh(g, w, mau) {
  const v = g.createLinearGradient(-6, 0, 10, 0); v.addColorStop(0, mau.replace('A)', '0)')); v.addColorStop(1, mau.replace('A)', '1)')); g.strokeStyle = v; g.lineWidth = w; g.lineCap = 'round';
  for (const d of [1, -1]) { g.beginPath(); g.moveTo(9.5, 0.6 * d); g.quadraticCurveTo(3, 4.4 * d, -5, 7.4 * d); g.stroke(); }
}
const doc = (g, ...m) => { const v = g.createLinearGradient(-18, 0, 10, 0); m.forEach(([o, c]) => v.addColorStop(o, c)); return v; };
/** Phần đứng yên: quầng tối mềm, quầng cam, lõi. Vẽ một lần rồi giữ lại, mỗi khung chỉ dán. */
function than(s) {
  const k = Math.round(s * 20) / 20; if (kho.has(k)) return kho.get(k);
  const c = document.createElement('canvas'), n = Math.ceil(56 * k); c.width = c.height = n; const g = c.getContext('2d'); g.translate(n / 2, n / 2); g.scale(k, k);
  g.fillStyle = 'rgba(10,5,32,.085)'; for (let i = 12; i > 0; i--) dang(g, i * 0.85 + 1.5); // tối, tan ra ngoài, không có viền
  g.globalAlpha = 0.09; for (let i = 7; i > 0; i--) canh(g, i * 1.3, 'rgba(255,120,24,A)'); g.globalAlpha = 1; canh(g, 1.5, 'rgba(255,176,72,A)'); canh(g, 0.6, 'rgba(255,240,205,A)');
  for (let i = 10; i > 0; i--) { g.fillStyle = doc(g, [0, 'rgba(255,96,10,0)'], [0.4, `rgba(255,112,16,${0.05 + (10 - i) * 0.017})`], [1, `rgba(255,150,40,${0.07 + (10 - i) * 0.02})`]); dang(g, i * 0.52); }
  g.fillStyle = doc(g, [0, 'rgba(255,120,20,0)'], [0.45, 'rgba(255,150,40,.95)'], [1, 'rgba(255,196,96,1)']); dang(g, 0.5);
  g.fillStyle = doc(g, [0.12, 'rgba(255,220,150,0)'], [0.5, 'rgba(255,240,205,.95)'], [1, '#FFFDF2']); dang(g, -1, 13.2, -12);
  if (kho.size > 6) kho.clear(); kho.set(k, c); return c;
}
export function veKim(g, X, Y, ux, uy, s, time, yen = false, bep = 0.72) {
  const f = yen ? 0.5 : (time / 1.2) % 1, c = than(s), nhip = yen ? 0 : Math.max(0, 1 - Math.abs(f - 0.72) / 0.16); // sáng chạy tới mũi thì nhấp một cái
  g.save(); g.translate(X, Y); g.scale(1, bep); g.rotate(Math.atan2(uy / bep, ux)); g.scale(s, s); g.translate(yen ? 0 : 2.2 * nhip, 0);
  g.drawImage(c, -28, -28, 56, 56);
  if (!yen) {
    g.globalCompositeOperation = 'lighter';
    const x = -15 + 28 * Math.min(1, f / 0.72), a = f < 0.72 ? Math.min(1, f * 5) : 1 - (f - 0.72) / 0.28; // đốm sáng chạy từ đuôi ra mũi
    const v = g.createRadialGradient(x, 0, 0, x, 0, 6 + 5 * nhip); v.addColorStop(0, `rgba(255,244,214,${0.95 * a})`); v.addColorStop(0.35, `rgba(255,170,64,${0.5 * a})`); v.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = v; g.fillRect(x - 12, -12, 24, 24);
    for (let i = 0; i < 4; i++) { const t = (time * 0.8 + i * 0.27) % 1, y = Math.sin(i * 2.4 + Math.floor(time * 0.8 + i * 0.27) * 1.7) * (1 + 3.5 * t); g.globalAlpha = (1 - t) * 0.8; g.fillStyle = '#FFC470'; g.beginPath(); g.arc(-7 - 16 * t, y, 0.8 * (1 - 0.5 * t), 0, 7); g.fill(); } // hạt sáng rơi lại
  }
  g.restore();
}
