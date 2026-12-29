// GD-184: máy chạy cảnh quay kiểu phim (kich-ban-camera.md). Thuần tính toán: chỉ tính khung hình theo thời gian.
// Đang chạy cảnh thì world.mjs đứng mô phỏng. P3 và P4 dùng chung, P1, P2, P5 sẽ dùng lại.
import { SCREEN_W, TRAN_CO, BASE_SIZE } from './camera.mjs';

export const TRAN_LIA = 0.35; // bề ngang màn mỗi giây, tính ở chỗ nhanh nhất
const VE_BO_QUA = 0.3; // s, bỏ qua thì về khung thường
const em = (k) => k * k * (3 - 2 * k); // nhanh nhất bằng 1,5 lần trung bình
const tron = (a, b, k) => a + (b - a) * k;

/** Giây ít nhất để đi từ khung a tới khung b mà không vượt trần đổi cỡ và trần lia. P: camera.proj(). */
export function giayToiThieu(a, b, P, cham) {
  const [dx, dz] = [b.x - a.x, b.z - a.z];
  const man = (Math.hypot(P.X(dx, dz), P.Y(dx, dz)) * BASE_SIZE) / Math.min(a.size, b.size) / SCREEN_W; // phần bề ngang màn
  return Math.max((1.5 * Math.abs(b.size - a.size)) / TRAN_CO[cham ? 'cham' : 'may'], (1.5 * man) / TRAN_LIA);
}

export function createCanhPhim() {
  let s = null;
  let tre = 0; // s, giờ vẽ bị hãm lại vì chậm thời gian, cộng dồn
  const doan = () => {
    const d = s.doan[s.i];
    d.dai ??= Math.max(d.giay ?? 0, giayToiThieu(s.tu, d.toi, s.P, s.cham));
    return d;
  };
  return {
    /** Mã cảnh đang chạy, không chạy thì null. */
    dang: () => s?.ma ?? null,
    tre: () => tre,
    /** tu, toi: { x, z, size }. doan: [{ toi, giay, giu }]. khongBoQua: giây đầu không nhận bỏ qua. chamLai: { giay, con } chậm thời gian đầu cảnh. */
    mo(ma, { tu, doan: ds, P, cham = false, khongBoQua = 0, chamLai = null }) {
      s = { ma, doan: ds.map((d) => ({ ...d })), i: 0, t: 0, qua: 0, tu: { ...tu }, nay: { ...tu }, P, cham, khongBoQua, chamLai, bo: false };
    },
    /** Người chơi bấm mới: bỏ phần còn lại, về chỗ cuối cảnh. Trả false nếu chưa nhận. */
    boQua() {
      if (!s || s.bo || s.qua < s.khongBoQua) return false;
      const cuoi = s.doan.at(-1).toi;
      Object.assign(s, { bo: true, tu: { ...s.nay }, i: 0, t: 0 });
      // shortcut: về trong 0,3 giây như bảng ghi, chênh cỡ lớn thì dài hơn cho khỏi quá trần.
      s.doan = [{ toi: cuoi, giay: VE_BO_QUA, dai: Math.max(VE_BO_QUA, (1.5 * Math.abs(cuoi.size - s.nay.size)) / TRAN_CO[s.cham ? 'cham' : 'may']) }];
      return true;
    },
    xoa() { s = null; },
    /** Trả { x, z, size, xong }. */
    buoc(dt) {
      s.qua += dt;
      if (s.chamLai && !s.bo && s.qua <= s.chamLai.giay) tre += dt * (1 - s.chamLai.con);
      s.t += dt;
      for (;;) {
        const d = doan();
        const k = em(Math.min(1, s.t / d.dai));
        s.nay = { x: tron(s.tu.x, d.toi.x, k), z: tron(s.tu.z, d.toi.z, k), size: tron(s.tu.size, d.toi.size, k) };
        if (s.t < d.dai + (d.giu ?? 0)) return { ...s.nay, xong: false };
        s.t -= d.dai + (d.giu ?? 0);
        s.tu = { ...d.toi };
        if (++s.i >= s.doan.length) { const ra = { ...d.toi, xong: true }; s = null; return ra; }
      }
    },
  };
}
