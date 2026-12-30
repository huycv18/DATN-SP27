// GD-195 phần hình: cảnh khách VIP ở cảng (thiết kế hàng bán 8.3). Hàm thuần, không vẽ.
import { batVip, canhVip } from '../game/fizzo.mjs';

export const GIAY_VONG = 4;
const TAU = { fizzo: 'PORT-VIP1', dobu: 'PORT-VIP2' };
export const CHO_DAU = { u: 7, v: -5 }; // ngoài mép sàn phía dock 3; thấp hơn thì khung thoại điện thoại che nửa tàu
const VONG = { u: 8.5, v: 6 }; // sàn 13 x 8 u, cách mép khoảng 2 u

/** Khách đang có cảnh vẽ ở cảng, null là vẽ trạm như thường. Cảnh qua loa chỉ có thoại. */
export function canhCangVip(ctx) {
  const g = ctx.game;
  if (g?.where !== 'station' || !ctx.render?.thoaiTen || g.flags.canh?.length) return null; // cảnh truyện chính đi trước
  const v = canhVip(ctx);
  return v && !g.flags[v.id].canh.endsWith('-loa') ? v : null;
}

// Bảng TRUMBO trên vách sau của bến, chỗ Art đặt (art/C/41-khach-vip/README.md). Thấy khi ra khỏi Cửa khí.
export const CHO_BANG = { x: -0.2, z: 41.2 };
export const treoBang = (ctx) => !!batVip(ctx) && !!ctx.game?.flags.dobu?.daTreoBang;
// Đèn ấm tại bảng, số Art ước: chữ vàng sáng cỡ dải đèn cam trên bình Oxy.
export const DEN_BANG = { id: 'bang-trumbo', ...CHO_BANG, h: 1, tam: 2.6, mau: [255, 208, 138], manh: 0.9, bong: 0, k: 1, phan: 1 };

// Elip lệch 0,3 u xuống dưới: khung 6,5 đứng yên, vòng cao hơn thế này thì mui tàu bị cắt ở mép trên. Đường chéo lướt trên góc sàn.
const tren = (th) => {
  const [c, s] = [Math.cos(th), Math.sin(th)];
  const r = 1 / Math.hypot(c / VONG.u, s / VONG.v);
  return { u: r * c - 0.3, v: r * s - 0.3 };
};
const TH0 = Math.atan2(CHO_DAU.v, CHO_DAU.u);

/** Chỗ tàu ở phần p (0 tới 1) của cả chuyến bay, vong vòng. Đầu và cuối đúng chỗ đậu. */
export function viTriBay(p, vong = 1) {
  if (p <= 0 || p >= 1) return { ...CHO_DAU };
  const q = tren(TH0 + p * vong * 2 * Math.PI), q0 = tren(TH0);
  const lech = Math.max(0, 1 - 8 * Math.min(p, 1 - p)); // một phần tám đầu và cuối trượt giữa chỗ đậu và vòng
  return { u: q.u + (CHO_DAU.u - q0.u) * lech, v: q.v + (CHO_DAU.v - q0.v) * lech };
}

/** Tàu cần vẽ lúc này: khóa hình, chỗ u v, độ rung khung. */
export function tauVip(ctx, v, now, giam) {
  const bay = ctx.trade?.gheVip === v ? null : ctx.render?.bayVip;
  const t = bay ? (now - bay.tu) / 1000 : 0;
  const p = bay ? t / (GIAY_VONG * bay.vong) : 0;
  const o = viTriBay(p, bay?.vong);
  const sau = viTriBay(p + 0.01, bay?.vong);
  // Chọn hình theo hướng đang bay, không lật bằng mã: doc là bay theo z, _sau là bay ra xa (+x hoặc +z) nên thấy đuôi. Đậu thì hình thường.
  const [du, dv] = p > 0 && p < 1 ? [sau.u - o.u, sau.v - o.v] : [0, 0];
  const doc = Math.abs(dv) > Math.abs(du);
  const duoi = (doc ? dv : du) > 0;
  const rung = bay && !giam && t < 0.8 ? Math.sin(t * 60) * 0.06 * (1 - t / 0.8) : 0;
  return { key: TAU[v.id] + (duoi ? '_sau' : ''), state: doc ? 'doc' : null, ...o, rung };
}
