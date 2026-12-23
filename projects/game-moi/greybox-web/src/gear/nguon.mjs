// Những gì phím E và dụng cụ chạm tới trong chế độ Chơi: node, hòm, đồ rơi, bắt tay.
import { captureProfile, stasisProfile, miningStats, num, yes } from './c1.mjs';
import { TOOL_NAMES } from './so-tam.mjs';
import { addStack, addSpecimen, fitQty, fitsSpecimen } from './cargo.mjs';

// Lý do không khai thác được node bằng trang bị id, hoặc null nếu được.
export function toolReason(ctx, node, id) {
  if (!node.toolTag) return null;
  const stats = TOOL_NAMES[id] ? miningStats(ctx, id) : null;
  const tier = node.toolTier ?? 1;
  const fits = (s) => String(s?.CompatibleResourceTags ?? '').split(/[;|, ]+/).includes(node.toolTag);
  const right = Object.keys(TOOL_NAMES).find((tool) => fits(miningStats(ctx, tool, 1)));
  if (!fits(stats)) return `cần ${TOOL_NAMES[right] ?? node.toolTag}${tier > 1 ? ' bậc ' + tier : ''}`;
  if (Number(stats.MiningTier) < tier) return `cần ${TOOL_NAMES[id]} bậc ${tier}`;
  return null;
}

// Hòm gia cố: chỉ cần mang đúng dụng cụ đủ bậc trong Toolbelt. TẠM: không bắt cầm trên tay.
export function containerReason(ctx, node) {
  if (!node.toolTag) return null;
  const slots = (ctx.gear?.slots || []).filter(Boolean);
  if (slots.some((id) => !toolReason(ctx, node, id))) return null;
  const right = Object.keys(TOOL_NAMES).find((id) => String(miningStats(ctx, id, 1)?.CompatibleResourceTags ?? '').includes(node.toolTag));
  return `cần ${TOOL_NAMES[right] ?? node.toolTag}${(node.toolTier ?? 1) > 1 ? ' bậc ' + node.toolTier : ''}`;
}

export const looseFits = (ctx, node) => !(node.loot?.length) || node.loot.some((l) => fitQty(ctx, l.itemId, l.qty) > 0);
export const dropFits = (ctx, drop) => (drop.stack ? fitQty(ctx, drop.stack.itemId, drop.stack.qty) > 0 : fitsSpecimen(ctx, drop.specimen));
export const sceneDrops = (ctx) => (ctx.drops || []).filter((d) => d.scene === (ctx.map.scene ?? 'wake'));

// Nhặt một món rơi. Vừa bao nhiêu lấy bấy nhiêu, phần còn lại nằm yên.
export function pickDrop(ctx, id) {
  const drop = ctx.drops.find((d) => d.id === id);
  if (!drop) return false;
  if (drop.specimen) {
    if (!addSpecimen(ctx, drop.specimen)) return false;
  } else {
    const n = addStack(ctx, drop.stack.itemId, drop.stack.qty);
    if (!n) return false;
    drop.stack = { ...drop.stack, qty: drop.stack.qty - n };
    if (drop.stack.qty) return true;
  }
  ctx.drops.splice(ctx.drops.indexOf(drop), 1);
  return true;
}

// Bắt tay: loài nhỏ đang tê liệt và cho phép. Trả { creature, seconds, range } hoặc null.
export function handRule(ctx, creature) {
  if (creature?.state !== 'stasis' || !(creature.stasisTime > 0)) return null; // đang tỉnh lại thì hết bắt được
  const cap = captureProfile(ctx, creature.speciesId);
  const seconds = num(cap?.HandCaptureDuration);
  const range = num(cap?.HandCaptureRange);
  if (seconds === null || range === null || !yes(stasisProfile(ctx, creature.speciesId)?.CanCaptureDuringStasis)) return null;
  return { creature, seconds, range };
}

export function handTarget(ctx, from) {
  let best = null;
  let bestD = Infinity;
  for (const c of ctx.creatures || []) {
    const rule = handRule(ctx, c);
    const d = Math.hypot(c.x - from.x, c.z - from.z);
    if (rule && d <= rule.range && d < bestD) { best = c; bestD = d; }
  }
  return best;
}
