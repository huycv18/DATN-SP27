// Đọc số đang chỉnh trong ctx.params (Dev 4 giữ), chưa có thì lấy số trong JSON.
// Khóa phẳng 'Bảng.Trường', bảng nhiều hàng là 'Bảng.RowID.Trường'.
const MULTI_ROW = new Set(['HazardProfile', 'HazardMotion']);

export function readParam(ctx, table, field, rowId, fallback) {
  const value = ctx.params?.[MULTI_ROW.has(table) ? `${table}.${rowId}.${field}` : `${table}.${field}`];
  return value === undefined || value === null ? fallback : value;
}
