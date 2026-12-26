// Đêm (map.md 2.13 mục 6 và bảng mục 5): nền và vật rắn tối và lạnh hơn, lớp nền thưa hơn,
// đèn trạm và sinh vật phát sáng nổi lên. Vật nhặt, hazard, báo đòn giữ độ sáng như ban ngày.
// Không phủ lớp tối lên cả khung: nền được phủ trước khi vẽ vật chơi, vật rắn thì pha màu riêng.
import { param } from '../core/params.mjs';
import { hexToRgb, mix, rgbToHex } from './mau.mjs';
import { PX_U, SCREEN_H, SCREEN_W } from '../core/camera.mjs';
import { mucDen } from '../data/cai-dat.mjs';

export const NIGHT_COLOR = '#00122A';
export const NIGHT_KEEP = 0.65; // phần mảnh lớp nền còn lại ban đêm
export const NIGHT_DEFAULT = 0.55; // F8: Night.Darkness
const NIGHT_MAX = 0.9;

// 0 là ban ngày (và Bay thử). Làm tròn 2 số để ảnh pha sẵn không phải làm lại theo từng nấc lẻ.
export function nightLevel(ctx) {
  if (!ctx.game?.flags?.night) return 0;
  const v = Number(param(ctx, 'Night.Darkness', NIGHT_DEFAULT));
  return Number.isFinite(v) ? Math.round(Math.max(0, Math.min(NIGHT_MAX, v)) * 100) / 100 : 0;
}

const rgba = (hex, a) => `rgba(${hexToRgb(hex).join(',')},${a})`;
export const nightFill = (level) => rgba(NIGHT_COLOR, level);
// Vật cản ban đêm (GD-139): tối nhẹ hơn nền chứ không phủ màu lên, để còn sáng tối và nét mực. Ngả xám tím như đá ban ngày, không về xanh.
export const VAT_TOI = '#131116';
const VAT_MUC = 0.45; // còn khoảng 0,55 độ sáng ban ngày, mức trên của khoảng 0,45 đến 0,55
export const vatFill = (level) => rgba(VAT_TOI, Math.min(level, VAT_MUC));
// Thân tàu vẽ bằng than.mjs. Mái sống tàu (keel) phủ kín nửa màn nên lấy mức thấp nhất, khoảng 1,6 đến 1,8 lần nền, để đêm vẫn là đêm.
// Thân khác vốn đã tối (ban ngày chỉ 1,1 đến 1,6 lần nền) nên đêm không tối thêm, còn cộng sáng lên chính nó để bù lớp ánh sáng đêm.
export const thanPhu = (keel, level) => (keel ? Math.min(level, 0.6) : 0);
export const THAN_BU = 0.18;
export const thanXa = (level) => Math.max(0, 1 - (1 - level) / (1 - NIGHT_DEFAULT)); // phần tối do xa trạm, ngày cũng có
export const MEP_SANG = 0.7; // ánh hắt mép trên: điểm ảnh sáng thêm theo tỉ lệ này, nét mực đen vẫn đen
export const MEP_PHAN = 0.025; // bề dày mép, theo chiều cao ảnh
export const nightColor = (hex, level) => (level ? mix(hex, NIGHT_COLOR, level) : hex);

// Bỏ mảnh nào là cố định theo id, camera đi qua đi lại mảnh không chớp.
export function sparseOut(id) {
  let h = 2166136261;
  for (const ch of String(id)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000 >= NIGHT_KEEP;
}

export function glow(g, cam, x, z, r, color, h = 0) {
  if (!mucDen()) return; // Cài đặt, Đèn và quầng sáng
  const p = cam.toScreen(x, z, h);
  const R = r * 1.9 * PX_U * cam.scale();
  if (p.x < -R || p.x > SCREEN_W + R || p.y < -R || p.y > SCREEN_H + R) return; // map có vài trăm con, chỉ vẽ con trong màn
  const nen = g.createRadialGradient(0, 0, 0, 0, 0, R);
  for (const [at, a] of [[0, 0.42], [0.35, 0.18], [0.7, 0.05], [1, 0]]) nen.addColorStop(at, rgba(color, a));
  g.save();
  g.translate(p.x, p.y);
  g.scale(1, cam.proj().squash);
  g.fillStyle = nen;
  g.fillRect(-R, -R, R * 2, R * 2);
  g.restore();
}
