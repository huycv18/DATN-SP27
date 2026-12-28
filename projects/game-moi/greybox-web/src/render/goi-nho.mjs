// Bộ hình nhẹ cho điện thoại (GD-151): gói theo vùng { tên hình: data URI }, muc (anh/nho/goi.json) là { gói: [tên hình] }.
export function taoGoiNho(muc, layGoi) {
  const cua = new Map(Object.entries(muc ?? {}).flatMap(([g, ds]) => ds.map((t) => [t, g])));
  return {
    co: cua.size > 0,
    /** Hứa ra data URI của hình, null khi hình không nằm trong gói nào (splash, logo, hoặc không có bộ nhẹ). */
    lay: (ten) => (cua.has(ten) ? layGoi(`nho/${cua.get(ten)}`).then((g) => g[ten]) : null),
  };
}
