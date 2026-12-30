// Độ hút ngắm cho cần: màn chạm (ux/dien-thoai.md mục 2) và tay cầm (nguoi-choi.md 2.7). Một cách tính, khác số.
// Chuột không hút. Đầu vào đã hút mới được ghi vào bản phát lại.
import { toolReason } from './nguon.mjs';
import { mucTieu } from './phao.mjs';
import { miningStats, weaponStats } from './c1.mjs';
import { TOOL_NAMES, TETHER, BOSS_SPECIES, SO_TAM } from './so-tam.mjs';

// PROPOSED TBD-12: 6 độ mỗi bên, lực 0,5 (GDM, GD-151). Trong cửa sổ thì góc lệch còn một nửa.
export const HUT_TAY = { cuaSo: 6, luc: 0.5 };

// Hướng bắn lệch mục tiêu còn e x (1 - lực). Mục tiêu có góc lệch nhỏ nhất trong cửa sổ.
export function hutHuong(h, dich, cuaSo, luc) {
  const goc = Math.atan2(h.z, h.x);
  let tot = null;
  for (const d of dich) {
    const a = Math.atan2(d.z, d.x);
    const e = Math.atan2(Math.sin(goc - a), Math.cos(goc - a));
    if (Math.abs(e) <= (cuaSo * Math.PI) / 180 + 1e-9 && (!tot || Math.abs(e) < Math.abs(tot.e))) tot = { a, e };
  }
  if (!tot) return h;
  const a = tot.a + tot.e * (1 - luc);
  return { x: Math.cos(a), z: Math.sin(a) };
}

const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const dangCam = (ctx) => ctx.gear?.slots?.[ctx.gear.active];
// Tầm mỏ đo tâm tới tâm: tia của dụng cụ chạm mép node trong MiningRange.
export const tamMo = (ctx, ids = Object.keys(TOOL_NAMES)) => Math.max(...ids.map((id) => Number(miningStats(ctx, id)?.MiningRange ?? 0))) + SO_TAM.nodeRadius;
export function nodeGan(ctx, tam) {
  let tot = null;
  for (const n of ctx.map?.nodes ?? []) {
    if (n.done || n.kind !== 'Node' || ctx.trip.nodesDone.some((d) => d.markerId === n.id)) continue;
    const d = xa(n, ctx.player);
    if (d <= tam && (!tot || d < tot.d)) tot = { n, d };
  }
  return tot?.n ?? null;
}

/** Mục tiêu và độ hút theo món đang cầm, hoặc null. */
export function chonDich(ctx) {
  const me = ctx.player;
  const id = dangCam(ctx);
  if (!me || !id) return null;
  const huong = (v) => ({ x: v.x - me.x, z: v.z - me.z });
  if (TOOL_NAMES[id]) {
    const n = nodeGan(ctx, tamMo(ctx, [id]));
    return n && { dich: [huong(n)], cuaSo: 35, luc: 1 };
  }
  const tia = ctx.gear.beam;
  if (id === TETHER && tia && tia.state !== 'idle') { // đang giữ luồng thì khóa con đang bám
    const c = ctx.creatures?.find((o) => o.id === tia.targetId);
    return c ? { dich: [huong(c)], cuaSo: 50, luc: 0.6 } : null;
  }
  const tam = Number(weaponStats(ctx, id)?.EffectiveRange ?? 0);
  let gan = mucTieu(ctx).filter((c) => c.hp > 0 && xa(c, me) <= tam);
  const boss = gan.filter((c) => c.speciesId === BOSS_SPECIES);
  if (boss.length) { // điểm neo trước, rồi lõi khi hở, không hút vào giáp
    const neo = boss.filter((c) => c.part === 'anchor');
    gan = neo.length ? neo : ctx.boss?.exposed ? boss : [];
    return { dich: gan.map(huong), cuaSo: 35, luc: 0.6 };
  }
  return { dich: gan.map(huong), cuaSo: 25, luc: 0.5 };
}

/** Hàm hut cho nguồn ảo của core/input.mjs. so: số riêng của thiết bị, bỏ trống thì theo bảng màn chạm. */
export const hutCua = (ctx, so) => (h) => {
  const d = chonDich(ctx);
  return d ? hutHuong(h, d.dich, so?.cuaSo ?? d.cuaSo, so?.luc ?? d.luc) : h;
};
