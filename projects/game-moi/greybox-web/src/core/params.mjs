// Đọc một số từ ctx.params (Dev 4 giữ). Khóa dạng Bảng.Trường. Chưa có thì dùng mặc định.
export function param(ctx, key, fallback) {
  const p = ctx.params;
  if (!p) return fallback;
  const v = typeof p.get === 'function' ? p.get(key) : p[key];
  return v === undefined || v === null ? fallback : v;
}
