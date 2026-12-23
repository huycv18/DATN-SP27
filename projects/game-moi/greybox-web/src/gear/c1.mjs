// Đọc bảng chương 1 từ ctx.c1.<TênFile> = mảng hàng theo tên cột. Đổi dạng ctx.c1 thì chỉ sửa file này.
const rows = (ctx, table) => ctx.c1?.[table] || [];
export const num = (v, fallback = null) => (v === undefined || v === null || v === '' ? fallback : Number(v));
export const yes = (v) => String(v).toLowerCase() === 'true';

export const levelOf = (ctx, id) => ctx.game?.equipment?.[id] ?? 1;

export function weaponStats(ctx, id) {
  return rows(ctx, 'EquipmentLevelStats').find((r) => r.EquipmentID === id && Number(r.Level) === levelOf(ctx, id)) || null;
}
export function miningStats(ctx, id, level = levelOf(ctx, id)) {
  return rows(ctx, 'MiningToolStats').find((r) => r.EquipmentID === id && Number(r.Level) === level) || null;
}
export const captureProfile = (ctx, species) => rows(ctx, 'CaptureProfile').find((r) => r.CaptureProfileID === species) || null;
export const stasisProfile = (ctx, species) => rows(ctx, 'StasisProfile').find((r) => r.StasisProfileID === species) || null;
export function unitKg(ctx, itemId) {
  if (/^(BPR|TOL)-/.test(itemId)) return 0; // Blueprint và trang bị không tính kg (vat-pham.md 2.1)
  const row = rows(ctx, 'ItemDefinition').find((r) => r.ItemDefinitionID === itemId);
  const kg = num(row?.UnitWeightKg);
  if (kg === null) throw new Error(`gear: ItemDefinition thiếu UnitWeightKg của ${itemId}`);
  return kg;
}
