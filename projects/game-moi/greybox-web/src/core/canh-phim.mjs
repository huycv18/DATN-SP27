// GD-184: máy chạy cảnh quay kiểu phim (kich-ban-camera.md). Thuần tính toán: chỉ tính khung hình theo thời gian.
// Đang chạy cảnh thì world.mjs đứng mô phỏng. P3 và P4 dùng chung, P1, P2, P5 sẽ dùng lại.
import { SCREEN_W, SCREEN_H, TRAN_CO, BASE_SIZE } from './camera.mjs';

export const TRAN_LIA = 0.35; // bề ngang màn mỗi giây, tính ở chỗ nhanh nhất
const VE_ITNHAT = 0.3; // s, bỏ qua mà khung gần như đã đúng chỗ thì cũng không giật về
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
  let ve = null; // đã bỏ qua: khung đang trôi về trong lúc người chơi lái
  const doan = () => {
    const d = s.doan[s.i];
    d.dai ??= Math.max(d.giay ?? 0, giayToiThieu(s.tu, d.toi, s.P, s.cham));
    return d;
  };
  return {
    /** Mã cảnh đang chạy, không chạy thì null. */
    dang: () => s?.ma ?? null,
    tre: () => tre,
    /** Tên nơi để hiện lúc đang giữ khung ở đó, không có thì null. */
    ten() { const d = s?.doan[s.i]; return d && !s.bo && s.t >= d.dai ? d.ten ?? null : null; },
    /** Khung đã tới điểm nhìn đầu tiên chưa. P3 bản 3D giữ cú đổ tới lúc đó (Art: thấy đầu boss rồi mới đổ). */
    toiNoi: () => !!s && (s.i > 0 || s.t >= s.doan[0].dai),
    /** tu, toi: { x, z, size }. doan: [{ toi, giay, giu }]. khongBoQua: giây đầu không nhận bỏ qua. chamLai: { giay, con } chậm thời gian đầu cảnh. */
    mo(ma, { tu, doan: ds, P, cham = false, khongBoQua = 0, chamLai = null }) {
      ve = null;
      s = { ma, doan: ds.map((d) => ({ ...d })), i: 0, t: 0, qua: 0, tu: { ...tu }, nay: { ...tu }, P, cham, khongBoQua, chamLai, bo: false };
    },
    /** Người chơi bấm mới: cảnh hết ngay ở bước kế, khung trôi về sau bằng troVe. Trả false nếu chưa nhận. */
    boQua() {
      if (!s || s.bo || s.qua < s.khongBoQua) return false;
      s.bo = true;
      return true;
    },
    xoa() { s = ve = null; },
    /** Thôi trôi về (đổi cảnh, nhảy chỗ). */
    huyVe() { ve = null; },
    /** Sau khi bỏ qua: khung đang xem trôi về khung chơi thường (thuong) mà vẫn giữ trần. Người nằm ngoài khung thì dời tâm trước,
     *  đổi cỡ sau. Gọi mỗi bước, trả { x, z, size } để vẽ, hoặc null khi đã về. */
    troVe(thuong, dt, nguoi) {
      if (!ve) return null;
      if (!ve.lech) {
        const { tu, P, cham } = ve;
        const giay = (den) => Math.max(VE_ITNHAT, giayToiThieu(tu, den, P, cham));
        const k = BASE_SIZE / tu.size;
        const [dx, dz] = [nguoi.x - tu.x, nguoi.z - tu.z];
        const ngoai = Math.abs(P.X(dx, dz)) * k > SCREEN_W * 0.45 || Math.abs(P.Y(dx, dz)) * k > SCREEN_H * 0.45;
        ve.lech = { x: tu.x - thuong.x, z: tu.z - thuong.z, size: tu.size - thuong.size };
        const tam = ngoai ? giay({ x: thuong.x, z: thuong.z, size: tu.size }) : giay(thuong);
        ve.dai = ngoai ? { tam, cho: tam, co: giay({ ...tu, size: thuong.size }) } : { tam, cho: 0, co: tam };
      }
      ve.t += dt;
      const { lech, dai, t } = ve;
      const con = (tu, giay) => 1 - em(Math.max(0, Math.min(1, (t - tu) / giay)));
      const a = con(0, dai.tam), b = con(dai.cho, dai.co);
      if (!a && !b) { ve = null; return null; }
      return { x: thuong.x + lech.x * a, z: thuong.z + lech.z * a, size: thuong.size + lech.size * b };
    },
    /** Trả { x, z, size, xong }. */
    buoc(dt) {
      if (s.bo) {
        ve = { tu: { ...s.nay }, P: s.P, cham: s.cham, t: 0 };
        const ra = { ...s.nay, xong: true, bo: true };
        s = null;
        return ra;
      }
      s.qua += dt;
      if (s.chamLai && s.qua <= s.chamLai.giay) tre += dt * (1 - s.chamLai.con);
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
