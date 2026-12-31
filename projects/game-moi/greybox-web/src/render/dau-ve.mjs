// GD-208, HUD-23: dấu chỉ đường về cạnh người khi Oxy còn một nửa (ux-ui.md "Dấu chỉ về", Lead 2026-12-30).
// LOCKED: không hiện Oxy cần để về, không vẽ đường đi. Chỉ một mũi theo đường thẳng tới cửa hay Beacon gần hơn.
import { anhMan } from '../ui/hinh-vat.mjs';
import { giamChuyenDong, mayManCham } from '../data/cai-dat.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { pxMay, oHud, vungAn } from './nhan.mjs';
import { choCua } from '../player/cua-tron.mjs';

/** Phần thuần: có hiện không, chỉ tới đâu, mức nào. Không xét khung hình, đó là việc của chỗ vẽ. */
export function dauVe(ctx) {
  const p = ctx.player, map = ctx.map;
  if (ctx.game?.where !== 'trip' || ctx.trip?.state !== 'flying' || map.scene === 'cinder') return null;
  const ti = p.oxygen / p.oxygenMax;
  if (!(ti <= 0.5 && ti > 0) || p.mode === 'suffocating') return null;
  if (['holding', 'slipping'].includes(ctx.gear?.beam.state)) return null; // đang giữ bám (HUD-20)
  const xa = (q) => Math.hypot(q.x - p.x, q.z - p.z);
  const cua = choCua(ctx);
  let dich = cua ?? map.spawn, moc = false;
  for (const b of map.beacons ?? []) if (b.active !== false && ctx.trip.beaconsFound.includes(b.id) && xa(b) < xa(dich)) { dich = b; moc = true; }
  if (cua && !moc && xa(cua) <= ctx.params['ExtractionProfile.DoorMarkHideRange']) return null; // cửa đã ngay đây
  const bac = ti <= 0.1 ? 2 : ti <= 0.25 ? 1 : 0;
  return { x: dich.x, z: dich.z, moc, bac, muc: ['cam', 'vang', 'do'][bac] };
}

/** Chỗ đặt: cách tâm người dau px, mặc định 70 (750x260), đè HUD hay ra ngoài màn thì trượt vào, không gần hơn 44 px.
 * Câu chỉ dẫn rộng ngay dưới người thì trượt vào vẫn đè: dời thẻ sang bên, tối đa 120 độ, mũi vẫn chỉ đúng hướng. */
export function choDau(tam, goc, s, canh, vung, hud, dau = 70) {
  const o = (g, r) => ({ x: tam.x + Math.cos(g) * r * s, y: tam.y + Math.sin(g) * r * s });
  // Gần người trước. Trạm ở thẳng phía dưới thì hai bên gần đều vướng câu chỉ dẫn, lúc đó mới dời xa tới 130 px.
  for (const [xa, gan] of [[dau, Math.min(dau, 44)], [130, 72]]) for (const lech of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8, -8]) {
    for (let r = xa; r >= gan; r -= 2) {
      const c = o(goc + lech * Math.PI / 12, gan === 72 ? xa + gan - r : r), l = c.x - canh / 2, t = c.y - canh / 2;
      const mx = c.x + Math.cos(goc) * canh, my = c.y + Math.sin(goc) * canh; // đầu mũi thò ra khỏi thẻ, cũng không được chui xuống dưới lời nhắc
      if (l >= vung.l && t >= vung.t && l + canh <= vung.r && t + canh <= vung.b && !hud.some((h) => (l < h.r && l + canh > h.l && t < h.b && t + canh > h.t) || (mx > h.l && mx < h.r && my > h.t && my < h.b))) return c;
    }
  }
  return o(goc, 44); // không còn chỗ trống: lời nhắc nằm trên
}

let oDau = null;
/** Ô dấu về trạm chiếm ở khung này, px khung. Không hiện thì null. Kim chỉ đích vẽ sau nên tránh ô này. */
export const oDauVe = () => oDau;

/** Lớp vẽ thêm (ctx.render.addOverlay). */
export function veDauVe(g, ctx, view) {
  oDau = null;
  const d = ctx && dauVe(ctx);
  if (!d) return;
  const cam = view.camera, pl = ctx.player;
  const dich = cam.toScreen(d.x, d.z, 0);
  if (dich.x >= 0 && dich.x <= SCREEN_W && dich.y >= 0 && dich.y <= SCREEN_H) return; // đích đã thấy thì thôi
  const mui = anhMan(`dau-ve-mui-${d.muc}`), the = anhMan(`dau-ve-${d.moc ? 'moc-' : ''}${d.muc}`);
  if (!mui || !the) return;
  const giam = giamChuyenDong();
  const s = (mayManCham() ? pxMay() : 1.6) * (giam ? 1 + 0.15 * d.bac : 1); // px khung cho 1 px ở 750x260, giảm chuyển động thì to dần thay nháy
  const chan = cam.toScreen(pl.x, pl.z, 0), tam = cam.toScreen(pl.x, pl.z, 0.6);
  const goc = Math.atan2(dich.y - chan.y, dich.x - chan.x);
  const c = choDau(tam, goc, mayManCham() ? pxMay() : 1.6, 44 * s, vungAn(), oHud(g.canvas));
  g.globalAlpha = giam ? 1 : 0.8 + 0.2 * Math.cos(view.time * Math.PI * 2 * (d.bac + 1)); // đáy 0,6 để dấu không chìm vào cảnh (HUD-23)
  oDau = { l: c.x - 47 * s, t: c.y - 47 * s, r: c.x + 47 * s, b: c.y + 47 * s };
  g.translate(c.x, c.y);
  g.save();
  g.rotate(goc);
  g.drawImage(mui, -47 * s, -47 * s, 94 * s, 94 * s);
  g.restore();
  g.drawImage(the, -28.5 * s, -28.5 * s, 57 * s, 57 * s);
}
