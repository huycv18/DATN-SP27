// Vẽ vật đang di chuyển ở giữa hai bước mô phỏng (GD-130). Mô phỏng 50 bước mỗi giây, màn 60 tới 165 Hz: không nội suy thì vật đi giật cục.
const XA = 4; // u, nhảy xa hơn thế là dịch chuyển, không phải bay

/** ds(): các vật có x, z đang sống. Đối tượng giữ nguyên qua các bước. */
export function createNoiSuy(ds) {
  let cu = new Map();
  return {
    /** Gọi ngay trước mỗi bước mô phỏng. */
    nho() { cu = new Map(); for (const v of ds()) cu.set(v, [v.x, v.z]); },
    /** Đặt tạm mọi vật vào chỗ giữa hai bước, vẽ, rồi trả lại đúng chỗ thật kể cả khi vẽ lỗi. */
    ve(k, ham) {
      const that = [];
      for (const v of ds()) {
        const c = cu.get(v);
        if (!c || Math.hypot(v.x - c[0], v.z - c[1]) > XA) continue;
        that.push([v, v.x, v.z]);
        v.x = c[0] + (v.x - c[0]) * k;
        v.z = c[1] + (v.z - c[1]) * k;
      }
      try { return ham(); } finally { for (const [v, x, z] of that) { v.x = x; v.z = z; } }
    },
  };
}
