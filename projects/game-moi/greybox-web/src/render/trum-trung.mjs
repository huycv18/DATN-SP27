// Hình Scrapmaw: chớp trắng lúc trúng đòn (GD-165), rời tổ (GD-167), và dáng của ảnh dự phòng khi máy không dựng được mẫu 3D (GD-169).
import { MAU } from './mau.mjs';

const CACH_CHOP = 0.34; // không quá ba chớp mỗi giây trên một bộ phận
/** Độ trắng của bộ phận vừa mất máu: 85% trong 0,06 giây rồi tắt trong 0,1 giây. */
export const mucChop = (t) => (t >= 0 && t < 0.16 ? 0.85 * Math.min(1, (0.16 - t) / 0.1) : 0);

export const GIAY_CHET = 1.5; // trùm gục trong chừng này giây, viên lõi dưới sàn hiện sau đó
export const GIAY_LOI_VO = 0.6; // lõi vỡ, mảnh bung
const kep = (v) => Math.max(0, Math.min(1, v));

// Rời tổ (GD-167). doi: giây từ lúc vỡ tổ. Tấm pha 2 hiện ở giây 1,2: rơi từ trên xuống trong 0,3 giây và bung quá cỡ 1,15, gầm, rồi về cỡ thật trước giây 2.
const muot = (k) => kep(k) * kep(k) * (3 - 2 * kep(k));
export const bung = (doi) => ({ to: doi < 1.5 ? 0.8 + 0.35 * muot((doi - 1.2) / 0.3) : 1.15 - 0.15 * muot((doi - 1.85) / 0.15), cao: 1.3 * (1 - kep((doi - 1.2) / 0.3) ** 2) });

/** Bóng loang ra ở chỗ sắp đáp, trước khi thân chạm sàn. */
export function veBongBung(g, cam, x, z, doi) {
  const to = muot((doi - 0.5) / 0.9);
  const dam = 0.55 * to * (1 - muot((doi - 1.6) / 0.4));
  if (dam <= 0) return;
  const r = 0.4 + 2.4 * to;
  g.beginPath();
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const k = r * (1 + 0.12 * Math.sin(a * 5 + 1)); // mép loang, không tròn đều
    const p = cam.toScreen(x + Math.cos(a) * k, z + Math.sin(a) * k, 0);
    g[i ? 'lineTo' : 'moveTo'](p.x, p.y);
  }
  g.closePath();
  g.globalAlpha = dam;
  g.fillStyle = MAU.ink;
  g.fill();
  g.globalAlpha = 1;
}

/**
 * Dáng của ảnh dự phòng: { dx, dy, xoay, sx, sy } thay cho nhịp của hình, dx dy theo u, dy dương là lên.
 * ben: 1 là quay sang phải màn, -1 là trái. doi: giây từ lúc trùm đổi trạng thái. Ảnh phase 1 có cả trụ nên không nghiêng.
 */
export function dangAnh({ state }, don, { pha, ben, doi, time, giam }) {
  const ra = { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1 };
  if (state === 'dead') { const k = kep(doi / 0.6) ** 2; return { ...ra, xoay: 1.35 * ben * k, dy: -0.9 * k }; }
  if (state === 'transition') { if (pha === 'p2' && !giam) { const b = bung(doi); Object.assign(ra, { dy: b.cao, sx: b.to, sy: b.to }); } return ra; }
  const nghieng = pha === 'p2' ? ben : 0;
  if (don?.phase === 'telegraph') {
    const k = kep(don.t / (don.telegraph || 1));
    return { ...ra, xoay: -0.16 * nghieng * k, sx: 1 + 0.07 * k, sy: 1 - 0.09 * k, dx: giam || k < 2 / 3 ? 0 : 0.05 * Math.sin(time * 45) };
  }
  if (don?.phase === 'active') return { ...ra, xoay: 0.2 * nghieng, dx: 0.3 * nghieng, sx: 1.05, sy: 1.05 };
  return ra;
}

export function createTrumTrung() {
  const mau = new Map(); // id -> { hp, luc: lúc bắt đầu chớp }

  return {
    /** Gọi mỗi khung cho thân và từng xúc tu. Chỉ mất máu mới trắng: muc là độ trắng, mat: khung này vừa mất máu. */
    trung(id, hp, time, giam) {
      const cu = mau.get(id) ?? { hp, luc: -9 };
      const mat = hp < cu.hp;
      mau.set(id, { hp, luc: mat && time - cu.luc >= CACH_CHOP ? time : cu.luc });
      return { muc: mucChop(time - mau.get(id).luc) * (giam ? 0.5 : 1), mat };
    },
  };
}
