// Đặt model 3D của người chơi vào cảnh. Trả false thì chỗ gọi vẽ trụ: chưa nạp, không có WebGL, hoặc F9 đang ở chế độ khối.
import { nhanVat, giamChuyenDong } from '../data/cai-dat.mjs';
import { createViec } from '../nhan-vat/viec.mjs';

// Màu theo người đang điều khiển: vòng chân, vạch ngắm, viền khi bị che, đường dóng xuống bóng.
const MAU_NGUOI = { viet: '#F26B1D', niamh: '#D6309B' }; // vật cảnh
export const mauNguoi = () => MAU_NGUOI[nhanVat()];

export const coModel = (ctx) => !!ctx.render?.nhanVat && ctx.render.imageMode !== 'khoi';

const viecCua = new WeakMap(); // ctx -> bộ theo dõi việc đang làm
let tay = null; // bàn tay phải của model ở khung vừa vẽ, u trên màn tính từ giữa người
export function veNguoi(ctx, g, cam, pl, time, them = {}) {
  tay = null;
  if (!coModel(ctx)) return false;
  if (!viecCua.has(ctx)) viecCua.set(ctx, createViec(ctx));
  const viec = viecCua.get(ctx)(pl, time, !!them.dung);
  if (!ctx.render.nhanVat.ve(g, cam, pl, time, { id: nhanVat(), yen: giamChuyenDong(), viec, ...them })) return false;
  tay = ctx.render.nhanVat.banTay;
  return true;
}
/** Bàn tay phải trên màn, null khi không vẽ bằng model. Trễ một khung khi dụng cụ vẽ trước người, mắt không thấy. */
export function banTay(cam, pl) {
  if (!tay) return null;
  const p = cam.toScreen(pl.x, pl.z, 0.5);
  const k = 108 * cam.scale();
  return { x: p.x + tay.x * k, y: p.y + tay.y * k };
}
