// GD-208: cửa tròn dưới sàn bến và đèn dẫn (ban-giao/art/cong-va-chuyen-canh.md). Hình khai ở anh/khai-bao-cua.json, cáp, hơi xì và cột sáng vẽ bằng code.
import { PX_U, PX_H } from '../core/camera.mjs';
import { glow } from './dem.mjs';
import { veHinh } from './ngam.mjs';

const LONG = 1.75; // bán kính lòng giếng, u, khớp hình cua-long
const SAN_BEN = { z0: 31.6, z1: 41 }; // đoạn mép trong của hành lang nằm trên sàn bến, theo tranh BEN-EMBER

/** Chỗ đặt đèn dẫn: hai mép Recovery Corridor. san: chìm trong sàn bến, còn lại kẹp trên cáp. */
export function denDan(map, cach, cua) {
  const c = map.corridor, ra = [];
  if (!c || !(cach > 0)) return ra;
  for (let z = c.minZ + 3; z < c.maxZ; z += cach) {
    for (const x of [c.minX + 0.4, c.maxX - 0.4]) {
      const san = x > c.maxX - 1 && z > SAN_BEN.z0 && z < SAN_BEN.z1;
      const zd = san && z > 37 ? z - 2 : z; // sàn bến: lùi ra lối đi, chỗ lưới là hai bình Oxy (GD-208, Art)
      if (cua && Math.hypot(x - cua.x, zd - cua.z) < 2.6) continue; // không đè lên vành cửa
      ra.push({ id: `den:${x}:${zd}`, x, z: zd, san });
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
    if (d.san) { // bóng tiếp đất của đèn chìm
      const p = cam.toScreen(d.x, d.z);
      g.fillStyle = 'rgba(18, 16, 40, 0.45)';
      g.beginPath(); g.ellipse(p.x, p.y + 0.07 * k, 0.42 * k, 0.42 * k * cam.proj().squash, 0, 0, Math.PI * 2); g.fill();
    }
    veHinh(g, cam, tim([`den:${d.san ? 'chim' : 'kep'}-${sang ? 'sang' : 'tat'}`]), d.x, d.z, 0, 0);
    if (sang) glow(g, cam, d.x, d.z, 0.65, '#FFB43C');
  }
}

/** Vẽ một mảnh của Art tại điểm màn q theo anchor px gốc của nó. khung: khung thứ mấy trong dải. */
function manh(g, cam, q, e, khung = 0) {
  if (!e) return;
  const img = e.img;
  if (!(img.width > 1)) return; // còn đang giải nén
  const [cot, so] = e.dai ?? [1, 1], hang = Math.ceil(so / cot);
  const k = (PX_U * cam.scale()) / e.pxPerU, [ax, ay] = e.room.anchor, [sw, sh] = [img.width / cot, img.height / hang];
  g.drawImage(img, (khung % cot) * sw, Math.floor(khung / cot) * sh, sw, sh, q.x - ax * k, q.y - ay * k, (e.px[0] / cot) * k, (e.px[1] / hang) * k);
}

/** Từ dưới lên: miếng vá sàn, lòng giếng, cánh, vành, đèn vành, quầng, cột sáng, người đang chìm. Người đứng hay bay ngang vẽ sau, ở lớp vật.
 *  cua: tâm; c: { phan, chim }; veNguoi: vẽ người ở chỗ đứng bình thường, hàm này dìm xuống và cắt theo mép gần của miệng giếng. */
export function veCua(g, cam, cua, c, { time, giam, tim, veNguoi }) {
  const q = cam.toScreen(cua.x, cua.z), k = PX_U * cam.scale(), dep = cam.proj().squash, r = LONG * k, cao = 6.5 * PX_H * cam.scale();
  const W = g.canvas.width, H = g.canvas.height;
  if (q.x < -4 * k || q.x > W + 4 * k || q.y < -3 * k || q.y > H + cao) return;
  const hinh = (ten) => tim([`cua:${ten}`], ['room']);
  manh(g, cam, q, hinh('va'));
  manh(g, cam, q, hinh('gieng'));
  const canh = hinh('canh');
  if (canh && c.phan < 1) manh(g, cam, q, canh, Math.round(c.phan * (canh.dai[1] - 1)));
  manh(g, cam, q, hinh('vanh'));
  g.save();
  g.globalCompositeOperation = 'lighter';
  // Bảy quãng đèn bật lệch nhau cho sáng chạy vòng, một vòng 1,7 giây. Giảm chuyển động thì sáng đều.
  for (let i = 0; i < 7; i++) {
    g.globalAlpha = giam ? 1 : 0.2 + 0.8 * Math.max(0, Math.cos(2 * Math.PI * (time / 1.7 - i / 7)));
    manh(g, cam, q, hinh(`den-${i + 1}`));
  }
  g.globalAlpha = 0.3 + 0.7 * c.phan;
  manh(g, cam, q, hinh('quang'));
  g.globalAlpha = 1; // canvas giả của test không trả alpha theo restore
  g.restore();
  g.save();
  // Hơi xì ở mép lúc cánh đang chạy.
  if (!giam && c.phan > 0 && c.phan < 1) {
    g.globalAlpha = Math.sin(Math.PI * c.phan);
    const xa = LONG * (1 + 0.25 * c.phan);
    for (let i = 0; i < 8; i++) {
      const goc = (i * Math.PI) / 4 + 0.4;
      glow(g, cam, cua.x + xa * Math.cos(goc), cua.z + xa * Math.sin(goc), 0.35 + 0.35 * c.phan, '#F3EFE6');
    }
    g.globalAlpha = 1;
  }
  // Cột sáng một lớp: mềm từ giữa ra, về 0 trước mép giếng, bắt đầu từ 0 ở mặt cửa, sáng nhất ở cao 1 u.
  g.globalCompositeOperation = 'screen';
  const u = PX_H * cam.scale(), dam = 0.2 + 0.08 * c.phan;
  for (const [dai, tu, den] of [[5.5 * u, Math.PI, 2 * Math.PI], [u, 0, Math.PI]]) {
    g.save();
    g.translate(q.x, q.y - u);
    g.scale(r * 0.9, dai);
    const sang = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    sang.addColorStop(0, `rgba(255, 190, 90, ${dam})`);
    sang.addColorStop(1, 'rgba(255, 190, 90, 0)');
    g.fillStyle = sang;
    g.beginPath(); g.arc(0, 0, 1, tu, den); g.fill();
    g.restore();
  }
  g.restore();
  if (c.chim > 0 && veNguoi) {
    g.save();
    g.beginPath(); g.moveTo(q.x - r, q.y - 10 * k); g.lineTo(q.x + r, q.y - 10 * k); g.lineTo(q.x + r, q.y); g.ellipse(q.x, q.y, r, r * dep, 0, 0, Math.PI); g.closePath(); g.clip();
    g.translate(0, c.chim * 2 * PX_H * cam.scale());
    g.filter = `sepia(${(0.7 * c.chim).toFixed(2)}) saturate(${(1 + c.chim).toFixed(2)})`; // ngả vàng theo độ sâu, máy không có ctx.filter thì người vẫn đặc
    veNguoi();
    g.restore();
  }
}
