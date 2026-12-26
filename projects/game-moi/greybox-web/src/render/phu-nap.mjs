// Vừa sang map mới mà hình quanh chỗ đứng chưa giải nén xong thì phủ tối, không để lộ khối của map bên dưới (GD-129).
export const CHO = 3000; // ms, hình hỏng hay mạng quá chậm thì thôi chờ, không kẹt màn tối

/** Trả hàm (map, nay, thieu, soan) => có phải phủ không. thieu(): còn hình trong màn chưa có.
 *  soan: các phần của cảnh, đủ hình rồi thì mỗi khung dựng một phần trong lúc còn tối, để khung đầu không gánh hết (GD-130). Phần nào trả false thì khung sau làm lại. Xong một lần là thôi tới map sau. */
export function createPhuNap() {
  let map = null;
  let luc = null;
  let buoc = 0;
  return (m, nay, thieu, soan = []) => {
    if (m !== map) { map = m; luc = nay; buoc = 0; }
    if (luc === null) return false;
    if (!buoc && nay - luc < CHO && thieu()) return true;
    if (buoc < soan.length) { if (soan[buoc]() !== false || nay - luc >= CHO) buoc++; return true; }
    luc = null;
    return false;
  };
}
