// Đọc bảng hình và bóng: số trong ctx.params (chỉnh bằng F8) đè lên greybox-map.json. Đọc mỗi khung.
import { param } from '../core/params.mjs';
import { footprint } from './hinh.mjs';

export function shadowProfile(ctx) {
  const row = ctx.data?.ShadowVisualProfile?.[0];
  if (!row) return null;
  const out = {};
  for (const [field, value] of Object.entries(row)) out[field] = param(ctx, `ShadowVisualProfile.${field}`, value);
  // Dev 4 có lúc đổi tên khóa này thành Shadow.OffsetPerHeight, nhận cả hai.
  out.OffsetPerHeight = param(ctx, 'ShadowVisualProfile.OffsetPerHeight', param(ctx, 'Shadow.OffsetPerHeight', row.OffsetPerHeight));
  out.OffsetDirection = row.OffsetDirection;
  out.ReceiverTransition ??= 0;
  return out;
}

export function shapeOf(ctx, id) {
  const row = ctx.data?.GreyboxShape?.find((r) => r.GreyboxShapeID === id);
  if (!row) return null;
  return {
    ...row,
    Radius: param(ctx, `GreyboxShape.${id}.Radius`, row.Radius),
    Height: param(ctx, `GreyboxShape.${id}.Height`, row.Height),
  };
}

export function scatterRadius(ctx, contentId) {
  const row = ctx.data?.CreatureToken?.find((r) => r.CreatureTokenID === contentId);
  return param(ctx, `CreatureToken.${contentId}.ScatterRadius`, row?.ScatterRadius ?? 0);
}

// Đa giác đáy trên XZ. Diamond là hình vuông theo trục XZ, lên màn thành hình thoi.
export function shapePoly(shape, x, z) {
  if (shape.Shape === 'Circle') return footprint({ shape: 'circle', x, z, r: shape.Radius }, 8);
  const [w, d] = shape.Size;
  return footprint({ shape: 'box', x, z, w, d });
}
