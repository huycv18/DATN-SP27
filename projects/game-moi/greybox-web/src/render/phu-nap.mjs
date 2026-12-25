// Vừa sang map mới mà hình quanh chỗ đứng chưa giải nén xong thì phủ tối, không để lộ khối của map bên dưới (GD-129).
export const CHO = 3000; // ms, hình hỏng hay mạng quá chậm thì thôi chờ, không kẹt màn tối

/** Trả hàm (map, nay, thieu) => có phải phủ không. thieu(): còn hình trong màn chưa có. Đủ hình một lần là thôi tới map sau. */
export function createPhuNap() {
  let map = null;
  let luc = null;
  return (m, nay, thieu) => {
    if (m !== map) { map = m; luc = nay; }
    if (luc === null) return false;
    if (nay - luc < CHO && thieu()) return true;
    luc = null;
    return false;
  };
}
