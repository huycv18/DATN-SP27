// Đặt model 3D của người chơi vào cảnh. Trả false thì chỗ gọi vẽ trụ: chưa nạp, không có WebGL, hoặc F9 đang ở chế độ khối.
import { nhanVat, giamChuyenDong } from '../data/cai-dat.mjs';

// Màu theo người đang điều khiển: vòng chân, vạch ngắm, viền khi bị che, đường dóng xuống bóng.
const MAU_NGUOI = { viet: '#F26B1D', niamh: '#D6309B' }; // vật cảnh
export const mauNguoi = () => MAU_NGUOI[nhanVat()];

export const coModel = (ctx) => !!ctx.render?.nhanVat && ctx.render.imageMode !== 'khoi';

export function veNguoi(ctx, g, cam, pl, time, them = {}) {
  if (!coModel(ctx)) return false;
  return ctx.render.nhanVat.ve(g, cam, pl, time, { id: nhanVat(), yen: giamChuyenDong(), ...them });
}
