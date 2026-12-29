// Hệ số nhân hao Oxy nền (nguoi-choi.md 2.2): quãng cách trạm sau Suit, môi trường, kéo vật. HUD và mô phỏng dùng chung một số.
import { readParam } from './params.mjs';

export function haoTheoXa(ctx) {
  const bang = ctx.c1?.OxygenDistance;
  const cua = ctx.map?.spawn;
  if (!bang || ctx.map.scene !== 'wake' || !cua) return 1;
  const d = Math.hypot(ctx.player.x - cua.x, ctx.player.z - cua.z);
  const j = bang.findIndex((r) => r.Distance >= d);
  let he = bang.at(j < 0 ? -1 : j).ConsumptionMultiplier;
  if (j > 0) {
    const [a, b] = [bang[j - 1], bang[j]];
    he = a.ConsumptionMultiplier + ((b.ConsumptionMultiplier - a.ConsumptionMultiplier) * (d - a.Distance)) / (b.Distance - a.Distance);
  }
  // CheatHaoXa: bảng cheat thử mức hao cuối map (GD-179).
  return 1 + (he - 1) * (readParam(ctx.params, 'OxygenDistance.CheatHaoXa') ?? 1) * (1 - (readParam(ctx.params, 'SuitStats.DistanceOxyReduction') ?? 0));
}

export const heSoHao = (ctx) => haoTheoXa(ctx) * (readParam(ctx.params, 'EnvironmentProfile.BaseOxyMultiplier') ?? 1)
  * (ctx.tow?.attachedId ? readParam(ctx.params, 'TowProfile.TowOxyMultiplier') ?? 1 : 1);
