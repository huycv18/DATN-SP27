// Việt và Niamh bằng hình chụp sẵn từ chính model 3D (tools/nhan-vat-3d/chup-2d.mjs), dùng khi không có WebGL,
// lúc WebGL vừa mất, hoặc khi model chưa nạp xong. Mỗi file: 8 cột theo hướng mặt, mỗi hàng một dáng.
import { gocMat } from './dang.mjs';
import { saiXuong } from './dong-tac.mjs';
import { NGUOI } from './dung.mjs';
import { PX_U } from '../core/camera.mjs';

export const O = 192; // px một ô lúc chụp. Lúc vẽ đọc từ bề rộng tấm, để bộ hình nửa cỡ dùng được
export const RONG_O = 1.9; // u một ô phủ, như khung vẽ của model
export const HUONG = 8;
export const PHA = 6; // số khung một bước đôi
export const HANG = { tram: { dung: 0, di: 1, chay: 1 + PHA, so: 1 + 2 * PHA }, ngoai: { tha: 0, bay: 1, lao: 2, thaCam: 3, bayCam: 4, so: 5 } };
export const TEN_2D = (id, bo) => `${id}-${bo}-2d`;
const YAW_CHUP = 45; // góc camera lúc chụp

/** Ô của tấm hình cho người đang ở trạng thái này. pha: 0 tới 1 trong một bước đôi. */
export function oCua(pl, { bo, dung, tay = 0, yawDeg = YAW_CHUP, di = 1.4, toc = 2.3, pha = 0 }) {
  const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
  const goc = gocMat(pl.faceX ?? 1, pl.faceZ ?? 0) + ((yawDeg - YAW_CHUP) * Math.PI) / 180;
  const cot = ((Math.round((goc * HUONG) / (2 * Math.PI)) % HUONG) + HUONG) % HUONG;
  const h = HANG[bo];
  if (bo === 'tram') return { cot, hang: v < 0.12 || !dung ? h.dung : (v > (di + toc) / 2 ? h.chay : h.di) + (Math.floor(pha * PHA) % PHA) };
  if (pl.dashing) return { cot, hang: h.lao };
  return { cot, hang: v > 1.2 ? (tay ? h.bayCam : h.bay) : tay ? h.thaCam : h.tha };
}

/** dau: người chỉ cần đồ trạm lúc mở trang, ba tấm kia chờ gọi napDu. Bỏ trống thì nạp cả bốn. Thiếu tấm nào thì báo lỗi, chỗ gọi quyết. Trình duyệt chỉ giải nén tấm được vẽ. */
export async function taoHinh2D({ makeCanvas, napAnh, dau = null }) {
  const anh = {};
  const dang = {};
  const nap = (id, bo) => (dang[`${id}|${bo}`] ??= napAnh(TEN_2D(id, bo)).then((a) => { anh[`${id}|${bo}`] = a; }));
  const napDu = (cacBo = ['tram', 'ngoai'], cacNguoi = Object.keys(NGUOI)) => Promise.all(cacNguoi.flatMap((id) => cacBo.map((bo) => nap(id, bo))));
  await (dau ? nap(dau, 'tram') : napDu());
  let to = null;
  let pha = 0;
  let cu = null;
  return {
    napDu,
    hinh: null,
    chamSan: 0, // số lần chân đã chạm sàn, cho tiếng bước
    ve(g, cam, pl, time, { id = 'viet', bo = 'ngoai', dung = false, yen = false, alpha = 1, tay = 0, so = null } = {}) {
      if (!anh[`${id}|${bo}`]) { // tấm này chưa về: mượn tấm đã có, trước hết là của chính người đó, đừng để ra khối trụ (GD-129)
        nap(id, bo).catch(() => {});
        const co = Object.keys(anh);
        [id, bo] = (co.find((k) => k.startsWith(`${id}|`)) ?? co[0]).split('|');
      }
      const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
      const ds = cu ? Math.hypot(pl.x - cu.x, pl.z - cu.z) : 0;
      if (dung && so && ds < 1 && v > 0.12) {
        const moi = (pha + ds / saiXuong(id, v, so)) % 1;
        if (Math.floor(moi * 2) !== Math.floor(pha * 2)) this.chamSan += 1; // hai chân lệch nhau nửa bước đôi (buoc.mjs)
        pha = moi;
      }
      cu = { x: pl.x, z: pl.z };
      const { cot, hang } = oCua(pl, { bo, dung, tay, yawDeg: cam.yawDeg, di: so?.di, toc: so?.toc, pha });
      const tam = anh[`${id}|${bo}`];
      const o = tam.width / HUONG;
      if (!to || to.width !== o) to = makeCanvas(o, o);
      const t = to.getContext('2d');
      t.clearRect(0, 0, o, o);
      t.drawImage(tam, cot * o, hang * o, o, o, 0, 0, o, o);
      const canh = RONG_O * PX_U * cam.scale();
      const nang = dung || yen || v > 1.2 ? 0 : Math.sin(time * 2.094) * 0.08 * PX_U * cam.scale(); // dập dềnh như model
      const p = cam.toScreen(pl.x, pl.z, 0.5);
      const mo = g.globalAlpha;
      g.globalAlpha = mo * alpha;
      g.drawImage(to, p.x - canh / 2, p.y - canh / 2 + nang, canh, canh);
      g.globalAlpha = mo;
      this.hinh = { anh: to, canh, x: p.x - canh / 2, y: p.y - canh / 2 + nang };
      return true;
    },
  };
}
