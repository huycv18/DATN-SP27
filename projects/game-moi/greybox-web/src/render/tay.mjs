// Tay vươn của Scrapmaw (GD-149): Đâm càng và Quật xúc tu dài tới 12 u, ghép từ đốt ống lặp nên không kéo giãn hình.
// Ống và đầu đứt cắt từ tranh neo BS-1:NEO-N, móng là c1Mong của tấm khớp pha 2.
export const DON_TAY = { scrapmaw_stab: 'tay-mong', scrapmaw_whip: 'tay-dut' };
const RUT = 2.6; // u, độ dài lúc thò ra lấy đà

/** Độ dài tay (u) theo pha của đòn: thò ra lấy đà, phóng hết vệt trong 0,08 giây rồi ghim, thu về trong 0,35 giây. */
export function daiTay({ name, phase, t, range }) {
  if (!DON_TAY[name]) return 0;
  if (phase === 'telegraph') return RUT * Math.min(1, t / 0.3);
  if (phase === 'active') return RUT + (range - RUT) * Math.min(1, t / 0.08);
  return range * Math.max(0, 1 - t / 0.35);
}

/** Cắt độ dài cho ngọn không xuyên vách: z là khung phòng, (x, z) gốc, goc radian. */
export function daiTrongPhong(dai, phong, x, z, goc) {
  if (!phong) return dai;
  const [ux, uz] = [Math.cos(goc), Math.sin(goc)];
  if (Math.abs(ux) > 1e-6) dai = Math.min(dai, ((ux > 0 ? phong.maxX : phong.minX) - x) / ux);
  if (Math.abs(uz) > 1e-6) dai = Math.min(dai, ((uz > 0 ? phong.maxZ : phong.minZ) - z) / uz);
  return dai;
}

/** Vẽ tay từ điểm a tới b (px màn). rong: bề ngang ống, px. ong lặp dọc đường, dau đặt ở ngọn. */
export function veTay(g, a, b, rong, ong, dau) {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const dai = Math.hypot(dx, dy);
  if (dai < 1) return;
  const k = rong / ong.height;
  const cuoi = Math.min(dai, dau.width * k);
  g.save();
  g.translate(a.x, a.y);
  g.rotate(Math.atan2(dy, dx));
  if (dx < 0) g.scale(1, -1); // giữ mặt sáng ở trên
  for (let x = 0; x < dai - cuoi; x += ong.width * k) {
    const w = Math.min(ong.width * k, dai - cuoi - x);
    g.drawImage(ong, 0, 0, w / k, ong.height, x, -rong / 2, w + 0.6, rong);
  }
  g.drawImage(dau, dai - cuoi, (-dau.height * k) / 2, dau.width * k, dau.height * k);
  g.restore();
}
