// Cargo theo kg và đồ rơi. Cộng bằng gam nguyên để không lệch số lẻ.
// Bình Oxy mang đi nằm ở player.bottles (game tự trả về kho), Cargo chỉ cộng kg của chúng.
import { slide } from '../creature/geometry.mjs';
import { unitKg } from './c1.mjs';
import { BOTTLE_ITEM } from './so-tam.mjs';

const gam = (kg) => Math.round(kg * 1000);
const usedGam = (ctx) => ctx.cargo.stacks.reduce((t, s) => t + gam(s.unitKg) * s.qty, 0)
  + ctx.cargo.specimens.reduce((t, s) => t + gam(s.kg), 0)
  + (ctx.player?.bottles ? gam(unitKg(ctx, BOTTLE_ITEM)) * ctx.player.bottles : 0);
export const roomGam = (ctx) => Math.max(0, gam(ctx.cargo.capKg) - usedGam(ctx));

export function recount(ctx) {
  ctx.cargo.kg = usedGam(ctx) / 1000;
  ctx.trip.cargoKg = ctx.cargo.kg;
}

export function emptyCargo(ctx, capKg) {
  ctx.cargo = { kg: 0, capKg, stacks: [], specimens: [] };
  recount(ctx);
}

// Số đơn vị còn nhét vừa.
export function fitQty(ctx, itemId, qty) {
  const one = gam(unitKg(ctx, itemId));
  return one > 0 ? Math.min(qty, Math.floor(roomGam(ctx) / one)) : qty;
}

export function addStack(ctx, itemId, qty) {
  const n = fitQty(ctx, itemId, qty);
  if (n <= 0) return 0;
  const stack = ctx.cargo.stacks.find((s) => s.itemId === itemId);
  if (stack) stack.qty += n;
  else ctx.cargo.stacks.push({ itemId, qty: n, unitKg: unitKg(ctx, itemId) });
  recount(ctx);
  return n;
}

export function takeStack(ctx, itemId, qty) {
  const stack = ctx.cargo.stacks.find((s) => s.itemId === itemId);
  if (!stack) return null;
  const n = Math.min(qty, stack.qty);
  stack.qty -= n;
  if (!stack.qty) ctx.cargo.stacks.splice(ctx.cargo.stacks.indexOf(stack), 1);
  recount(ctx);
  return { itemId, qty: n, unitKg: stack.unitKg };
}

export const fitsSpecimen = (ctx, specimen) => gam(specimen.kg) <= roomGam(ctx);

export function addSpecimen(ctx, specimen) {
  if (!fitsSpecimen(ctx, specimen)) return false;
  ctx.cargo.specimens.push(specimen);
  recount(ctx);
  return true;
}

export function takeSpecimen(ctx, uid) {
  const i = ctx.cargo.specimens.findIndex((s) => s.uid === uid);
  if (i < 0) return null;
  const [specimen] = ctx.cargo.specimens.splice(i, 1);
  recount(ctx);
  return specimen;
}

// content: { stack } hoặc { specimen }.
export function addDrop(ctx, state, x, z, content) {
  state.dropSeq += 1;
  const goc = state.dropSeq * 2.4; // mỗi món văng một hướng, không dùng số ngẫu nhiên nên phát lại vẫn y hệt
  ctx.drops.push({ id: 'drop:' + state.dropSeq, scene: ctx.map.scene ?? 'wake', x, z, dirX: Math.cos(goc), dirZ: Math.sin(goc), troi: luatTroi(ctx, 'DropDriftTime'), ...content });
}

const luatTroi = (ctx, id) => ctx.c1?.FloatRule?.find((r) => r.FloatRuleID === id)?.Value ?? 0;

// Đồ vừa rơi văng ra rồi chậm dần tới khi đứng hẳn (đợt 26). Đây là trôi thật, không xuyên vật cản.
export function troiDrops(ctx, dt) {
  const T = luatTroi(ctx, 'DropDriftTime');
  for (const d of ctx.drops) {
    if (!(d.troi > 0) || d.scene !== (ctx.map.scene ?? 'wake')) continue;
    const xa = luatTroi(ctx, 'DropSpeed') * (d.troi / T) * dt;
    Object.assign(d, slide(ctx.map, d.x, d.z, d.dirX * xa, d.dirZ * xa, 0.22, true));
    d.troi = Math.max(0, d.troi - dt);
  }
}
