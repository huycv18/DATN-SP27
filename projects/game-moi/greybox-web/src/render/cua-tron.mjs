// GD-208: cửa tròn dưới sàn bến và đèn dẫn (ban-giao/art/cong-va-chuyen-canh.md). Hình khai ở anh/khai-bao-cua.json, cánh, cáp và cột sáng vẽ bằng code.
import { PX_U, PX_H } from '../core/camera.mjs';
import { glow } from './dem.mjs';
import { veHinh } from './ngam.mjs';

/** Lớp của tranh BEN-EMBER nhường chỗ cho cửa: vòng đáp xanh cùng đèn của nó, và trụ đèn mép dưới đè lên vành. Cảnh xuất lại không còn các lớp này thì khỏi khớp gì. */
export const LOP_BO = ['|Vòng đáp', '|Đèn vòng đáp', '|Trụ cửa khí nam'];

const LONG = 1.75; // bán kính lòng giếng, u, khớp hình cua-long
const SAN_BEN = { z0: 31.6, z1: 41 }; // đoạn mép trong của hành lang nằm trên sàn bến, theo tranh BEN-EMBER

/** Chỗ đặt đèn dẫn: hai mép Recovery Corridor. san: chìm trong sàn bến, còn lại kẹp trên cáp. */
export function denDan(map, cach, cua) {
  const c = map.corridor, ra = [];
  if (!c || !(cach > 0)) return ra;
  for (let z = c.minZ + 3; z < c.maxZ; z += cach) {
    for (const x of [c.minX + 0.4, c.maxX - 0.4]) {
      if (cua && Math.hypot(x - cua.x, z - cua.z) < 2.6) continue; // không đè lên vành cửa
      ra.push({ id: `den:${x}:${z}`, x, z, san: x > c.maxX - 1 && z > SAN_BEN.z0 && z < SAN_BEN.z1 });
    }
  }
  return ra;
}

/** Sóng sáng chạy về phía cửa. Giảm chuyển động thì sáng đều. */
export const denSang = (z, zCua, time, tocDo, dot, giam) => giam || (Math.abs(z - zCua) + tocDo * time) % dot < dot / 2;

export function veDenDan(g, cam, ds, { time, zCua, tocDo, dot, giam, tim, trongKhung }) {
  const thay = ds.filter((d) => trongKhung(d.x, d.z));
  // Cáp: nối các đèn ngoài sàn liền nhau trên cùng một mép.
  const net = [];
  for (const x of new Set(thay.map((d) => d.x))) {
    let truoc = null;
    for (const d of ds) {
      if (d.x !== x) continue;
      if (truoc && !truoc.san && !d.san && d.z - truoc.z < 7 && (trongKhung(d.x, d.z) || trongKhung(truoc.x, truoc.z))) net.push([truoc, d]);
      truoc = d;
    }
  }
  const k = PX_U * cam.scale();
  g.save();
  g.lineCap = 'round';
  for (const [mau, rong] of [['#141531', 0.13], ['#5B5E7C', 0.085], ['#8E91AE', 0.035]]) {
    g.strokeStyle = mau;
    g.lineWidth = rong * k;
    g.beginPath();
    for (const [a, b] of net) { const p = cam.toScreen(a.x, a.z), q = cam.toScreen(b.x, b.z); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); }
    g.stroke();
  }
  g.restore();
  for (const d of thay) {
    const sang = denSang(d.z, zCua, time, tocDo, dot, giam);
    veHinh(g, cam, tim([`den:${d.san ? 'chim' : 'cap'}-${sang ? 'sang' : 'tat'}`]), d.x, d.z, 0, 0);
    if (sang) glow(g, cam, d.x, d.z, 0.65, '#FFB43C');
  }
}

// Mười cánh màn trập trên mặt sàn tròn rồi ép dẹt. phan 0 khép kín, 1 xòe hết.
function canhCua(g, q, r, dep, phan) {
  if (phan >= 1) return;
  const n = 10, a = r * 1.02 * phan + 0.5, xoay = phan * 1.05, xa = 4 * r;
  const t = (i) => (2 * Math.PI * i) / n + xoay;
  const dinh = (i) => { const goc = t(i) - Math.PI / n, d = a / Math.cos(Math.PI / n); return [d * Math.cos(goc), d * Math.sin(goc)]; };
  const keo = ([x, y], i) => [x - Math.sin(t(i)) * xa, y + Math.cos(t(i)) * xa];
  g.save();
  g.translate(q.x, q.y);
  g.scale(1, dep);
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  g.lineWidth = r * 0.022;
  for (let i = 0; i < n; i++) {
    const v = dinh(i), w = dinh(i + 1), den = 0.5 + 0.5 * Math.cos(t(i) - (215 * Math.PI) / 180);
    g.fillStyle = `rgb(${92 + 66 * den}, ${84 + 64 * den}, ${122 + 56 * den})`;
    g.strokeStyle = '#1B1838';
    g.beginPath();
    for (const [x, y] of [v, w, keo(w, i), keo(v, i - 1)]) g.lineTo(x, y);
    g.closePath(); g.fill(); g.stroke();
    // Vạch cam dọc mép cánh.
    const [ux, uy] = [-Math.sin(t(i)), Math.cos(t(i))];
    g.strokeStyle = '#F26B1D';
    g.beginPath(); g.moveTo(w[0] + ux * r * 0.3 + uy * r * 0.1, w[1] + uy * r * 0.3 - ux * r * 0.1); g.lineTo(w[0] + ux * r * 0.55 + uy * r * 0.1, w[1] + uy * r * 0.55 - ux * r * 0.1); g.stroke();
  }
  g.strokeStyle = '#1B1838';
  g.lineWidth = r * 0.05;
  g.beginPath(); g.arc(0, 0, r - g.lineWidth / 2, 0, Math.PI * 2); g.stroke();
  g.restore();
}

/** Lớp đèn của tranh bến cộng sau cùng, vạch sáng lối đi sẽ vắt qua miệng giếng: vẽ nó với vành cửa (2,2 u) khoét ra. */
export function ngoaiCua(g, cam, cua, ve) {
  if (!cua) return ve();
  const q = cam.toScreen(cua.x, cua.z), r = 2.2 * PX_U * cam.scale();
  g.save();
  g.beginPath();
  g.rect(0, 0, g.canvas.width * 8, g.canvas.height * 8); // thừa ra cho mọi cỡ khung
  g.ellipse(q.x, q.y, r, r * cam.proj().squash, 0, 0, Math.PI * 2);
  g.clip('evenodd');
  ve();
  g.restore();
}

/** Từ dưới lên: quầng, lòng và thành giếng, người đang chìm, cánh, vành, đèn vành, cột sáng. Người đứng hay bay ngang vẽ sau, ở lớp vật.
 *  cua: tâm; c: { phan, chim }; veNguoi: vẽ người ở chỗ đứng bình thường, hàm này dìm xuống và cắt theo mép gần của miệng giếng. */
export function veCua(g, cam, cua, c, { time, giam, tim, veNguoi }) {
  const q = cam.toScreen(cua.x, cua.z), k = PX_U * cam.scale(), dep = cam.proj().squash, r = LONG * k, cao = 6.5 * PX_H * cam.scale();
  const W = g.canvas.width, H = g.canvas.height;
  if (q.x < -4 * k || q.x > W + 4 * k || q.y < -3 * k || q.y > H + cao) return;
  g.save();
  g.globalAlpha = 0.45 + 0.55 * c.phan;
  glow(g, cam, cua.x, cua.z, 2.6, '#FFAA3C');
  g.restore();
  veHinh(g, cam, tim(['cua:long']), cua.x, cua.z, 0, 0);
  if (c.chim > 0 && veNguoi) {
    g.save();
    g.beginPath(); g.moveTo(q.x - r, q.y - 10 * k); g.lineTo(q.x + r, q.y - 10 * k); g.lineTo(q.x + r, q.y); g.ellipse(q.x, q.y, r, r * dep, 0, 0, Math.PI); g.closePath(); g.clip();
    g.translate(0, c.chim * 2 * PX_H * cam.scale());
    veNguoi();
    g.restore();
  }
  canhCua(g, q, r, dep, c.phan);
  veHinh(g, cam, tim(['cua:vanh']), cua.x, cua.z, 0, 0);
  // Đèn vành: hai quãng sáng chạy vòng, một vòng 1,7 giây.
  const den = tim(['cua:den']);
  g.save();
  if (!giam) {
    g.globalAlpha = 0.35;
    veHinh(g, cam, den, cua.x, cua.z, 0, 0);
    g.globalAlpha = 1;
    g.beginPath();
    for (const lech of [0, Math.PI]) {
      const goc = (time / 1.7) * Math.PI * 2 + lech;
      g.moveTo(q.x, q.y);
      for (let i = -3; i <= 3; i++) g.lineTo(q.x + 3 * k * Math.cos(goc + (i * Math.PI) / 12), q.y + 3 * k * dep * Math.sin(goc + (i * Math.PI) / 12));
      g.closePath();
    }
    g.clip();
  }
  veHinh(g, cam, den, cua.x, cua.z, 0, 0);
  g.restore();
  g.save();
  // Hơi xì ở mép lúc cánh đang chạy.
  if (!giam && c.phan > 0 && c.phan < 1) {
    g.fillStyle = '#F3EFE6';
    g.globalAlpha = 0.45 * Math.sin(Math.PI * c.phan);
    for (let i = 0; i < 8; i++) {
      const goc = (i * Math.PI) / 4 + 0.4, xa = r * (1 + 0.25 * c.phan);
      g.beginPath(); g.arc(q.x + xa * Math.cos(goc), q.y + xa * dep * Math.sin(goc), k * (0.12 + 0.2 * c.phan), 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
  }
  // Cột sáng cộng sáng, hai lớp cho mép mềm.
  g.globalCompositeOperation = 'screen';
  const dam = c.phan > 0.02 ? 0.1 * Math.max(0.35, c.phan) + 0.06 : 0.16;
  const sang = g.createLinearGradient(q.x, q.y, q.x, q.y - cao);
  sang.addColorStop(0, `rgba(255, 190, 90, ${dam})`);
  sang.addColorStop(1, 'rgba(255, 190, 90, 0)');
  g.fillStyle = sang;
  for (const w of [r, r * 0.6]) {
    g.beginPath(); g.moveTo(q.x - w, q.y - cao); g.lineTo(q.x + w, q.y - cao); g.lineTo(q.x + w, q.y); g.ellipse(q.x, q.y, w, w * dep, 0, 0, Math.PI); g.closePath(); g.fill();
  }
  g.restore();
}
