// Kim chỉ đích bằng ánh sáng (GD-213). Không dùng hình. Dài 33 px ở màn 750x260.
// veKim(g, X, Y, ux, uy, s, time, yen, bep): tâm (X, Y), hướng ra đích (ux, uy) dài 1, s: px khung cho 1 px ở 750x260 (như dấu về trạm: pxMay()), bep: cam.proj().squash.
const kho = new Map();
// hình mũi kim: đầu chữ V ở +x, rộng nhất ở một phần ba trước, sau đó thắt lại thành đuôi dài mảnh. n: nở ra
function dang(g, n, mui = 13, rong = 5.2, duoi = -20) {
  g.beginPath(); g.moveTo(mui + n, 0);
  for (const d of [1, -1]) { const q = [[mui - 4, 1.9 * d], [3.2 - n * 0.4, (rong + n) * d], [3.4, (1.5 + n * 0.8) * d], [-3, (0.9 + n * 0.6) * d], [duoi - n * 0.2, 0]]; if (d < 0) q.reverse(); d > 0 ? (g.quadraticCurveTo(...q[0], ...q[1]), g.quadraticCurveTo(...q[2], ...q[3]), g.lineTo(...q[4])) : (g.lineTo(...q[1]), g.quadraticCurveTo(...q[2], ...q[3]), g.quadraticCurveTo(...q[4], mui + n, 0)); }
  g.fill();
}
const doc = (g, ...m) => { const v = g.createLinearGradient(-20, 0, 9, 0); m.forEach(([o, c]) => v.addColorStop(o, c)); return v; };
/** Phần đứng yên: quầng tối mềm, quầng cam, lõi. Vẽ một lần rồi giữ lại, mỗi khung chỉ dán. */
function than(s) {
  const k = Math.round(s * 20) / 20; if (kho.has(k)) return kho.get(k);
  const c = document.createElement('canvas'), n = Math.ceil(56 * k); c.width = c.height = n; const g = c.getContext('2d'); g.translate(n / 2, n / 2); g.scale(k, k);
  g.fillStyle = 'rgba(10,5,32,.115)'; for (let i = 12; i > 0; i--) dang(g, i * 0.72 + 1.2); // tối, tan ra ngoài, không có viền // vật cảnh
  for (let i = 10; i > 0; i--) { g.fillStyle = doc(g, [0, 'rgba(255,90,10,0)'], [0.55, `rgba(255,112,16,${0.03 + (10 - i) * 0.012})`], [1, `rgba(255,140,32,${0.08 + (10 - i) * 0.022})`]); dang(g, i * 0.46); } // vật cảnh
  g.fillStyle = doc(g, [0, 'rgba(255,100,14,0)'], [0.5, 'rgba(255,128,28,.75)'], [0.75, 'rgba(255,164,52,1)'], [1, 'rgba(255,206,112,1)']); dang(g, 0.3); // vật cảnh
  g.fillStyle = doc(g, [0.62, 'rgba(255,232,180,0)'], [0.8, 'rgba(255,246,220,1)'], [1, '#FFFFFF']); dang(g, -0.9, 12.6, 4.6, 0); // lõi trắng chỉ ở đầu mũi // vật cảnh
  if (kho.size > 6) kho.clear(); kho.set(k, c); return c;
}
export function veKim(g, X, Y, ux, uy, s, time, yen = false, bep = 0.72) {
  if (typeof document === 'undefined') return; // test chạy không có trang
  const f = yen ? 0.5 : (time / 1.2) % 1, c = than(s), nhip = yen ? 0 : Math.max(0, 1 - Math.abs(f - 0.72) / 0.16); // sáng chạy tới mũi thì nhấp một cái
  g.save(); g.translate(X, Y); g.scale(1, bep); g.rotate(Math.atan2(uy / bep, ux)); g.scale(s, s); g.translate(yen ? 0 : 2.2 * nhip, 0);
  g.drawImage(c, -28, -28, 56, 56);
  if (!yen) {
    g.globalCompositeOperation = 'lighter';
    const x = -17 + 28 * Math.min(1, f / 0.72), a = f < 0.72 ? Math.min(1, f * 5) : 1 - (f - 0.72) / 0.28; // đốm sáng chạy từ đuôi ra mũi
    const v = g.createRadialGradient(x, 0, 0, x, 0, 6 + 5 * nhip); v.addColorStop(0, `rgba(255,244,214,${0.95 * a})`); v.addColorStop(0.35, `rgba(255,170,64,${0.5 * a})`); v.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = v; g.fillRect(x - 12, -12, 24, 24); // vật cảnh
    for (let i = 0; i < 4; i++) { const t = (time * 0.8 + i * 0.27) % 1, y = Math.sin(i * 2.4 + Math.floor(time * 0.8 + i * 0.27) * 1.7) * (1 + 3.5 * t); g.globalAlpha = (1 - t) * 0.8; g.fillStyle = '#FFC470'; g.beginPath(); g.arc(-9 - 15 * t, y, 0.8 * (1 - 0.5 * t), 0, 7); g.fill(); } // hạt sáng rơi lại // vật cảnh
  }
  g.restore();
}
