// GD-209 (ban-giao/playtest-160/day-ban.md): tay ma diễn "kéo, giữ, thả" trên cần phải khi đứng gần phao tập,
// và mũi tên trên núm khi chạm cần phải mà chưa kéo. Chỉ màn chạm, cham.mjs móc vào.
import { el } from './bo.mjs';
import { weaponStats } from '../gear/c1.mjs';
import { mucTieu } from '../gear/phao.mjs';

const GAN = 6; // u: vào tầm này thì tay ma diễn
const KEO = 40; // px, qua ngưỡng bắn 24
const CHU_KY = 2.5;
const CHO = 3; // giây sau khi ngón thật nhả mà chưa trúng

const CSS = `
.dt .tay-ma,.dt .tay-ten{position:absolute;left:0;top:0;pointer-events:none;z-index:2}
.dt .tay-ma{width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:color-mix(in srgb,var(--ui-chu) 60%,transparent);border:3px solid var(--ui-muc);box-shadow:0 0 0 3px var(--ui-amber)}
.dt .tay-ma i{position:absolute;left:12px;top:22px;width:20px;height:46px;border-radius:10px;background:var(--ui-chu);border:3px solid var(--ui-muc);transform:rotate(-20deg);transform-origin:50% 0}
.dt .tay-ten{width:0;height:0}
.dt .tay-ten i{position:absolute;left:34px;top:-16px;border-left:24px solid var(--ui-amber);border-top:16px solid transparent;border-bottom:16px solid transparent;filter:drop-shadow(0 0 2px var(--ui-muc)) drop-shadow(0 0 1px var(--ui-muc))}`;

const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export function taoTayMa(doc, ctx, lop) {
  doc.head.append(el('style', null, CSS));
  const ma = el('div', 'tay-ma', el('i'));
  const ten = el('div', 'tay-ten', el('i'));
  ma.hidden = ten.hidden = true;
  lop.append(ma, ten);
  let nghi = 0;
  let bd = null;

  const huong = (v) => {
    const a = ctx.camera.toScreen(ctx.player.x, ctx.player.z);
    const b = ctx.camera.toScreen(v.x, v.z);
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
  };
  const dat = (e, x, y, them = '') => { e.style.transform = `translate(${x}px, ${y}px) ${them}`; };

  /** can: chỗ cần phải nghỉ, o1: nút ô 1, ngon: ngón thật đang ở cần phải, keo: đã kéo quá ngưỡng ngắm. */
  return function capNhat(giay, { can, o1, ngon, keo }) {
    const bay = ctx.game?.where === 'trip' && ctx.trip?.state === 'flying' && !!ctx.player && !!ctx.gear;
    const id = bay ? ctx.gear.slots[ctx.gear.active] : null;
    const tam = id ? Number(weaponStats(ctx, id)?.EffectiveRange ?? 0) : 0;

    // Chạm không kéo: vòng tầm (render/ngam.mjs đọc ctx.chamPhai) và mũi tên về mục tiêu gần nhất.
    ctx.chamPhai = bay && ngon && !keo && tam ? { tam } : null;
    const gan = ctx.chamPhai && mucTieu(ctx).filter((c) => c.hp > 0).sort((a, b) => xa(a, ctx.player) - xa(b, ctx.player))[0];
    ten.hidden = !gan;
    if (gan) { const u = huong(gan); dat(ten, ngon.x, ngon.y, `rotate(${Math.atan2(u.y, u.x)}rad)`); }

    if (ngon) nghi = giay + CHO;
    const phao = bay ? ctx.gear.phao : null;
    const hien = !!phao && !ngon && giay >= nghi && xa(phao, ctx.player) < GAN;
    ma.hidden = !hien;
    if (!hien) { bd = null; return; }
    bd ??= giay;
    const t = (giay - bd) % CHU_KY;
    if (ctx.gear.active !== 0) { // đang cầm đồ khác: chạm ô 1 trước
      const r = o1.getBoundingClientRect();
      ma.style.opacity = 1;
      dat(ma, r.left + r.width / 2, r.top + r.height / 2, `scale(${1 - 0.25 * Math.max(0, Math.sin((t / CHU_KY) * Math.PI * 4))})`);
      return;
    }
    const u = huong(phao);
    const k = Math.max(0, Math.min(1, (t - 0.3) / 0.6)); // 0,3 đặt, 0,6 kéo, 1 giữ, 0,6 thả
    ma.style.opacity = t < 0.3 ? t / 0.3 : t > 1.9 ? Math.max(0, 1 - (t - 1.9) / 0.4) : 1;
    dat(ma, can.x + u.x * KEO * k, can.y + u.y * KEO * k);
  };
}
