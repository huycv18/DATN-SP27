// Lớp bối cảnh xuất từ file cảnh PhotoCraft (tools/canh/xuat.mjs, GD-113), phần không xếp cùng vật đứng: tiền cảnh, ánh sáng, lớp sâu.
// Sàn và L1 đi chung đường với hình phòng cũ. Chỉ là hình.
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { profilesOf } from './lop.mjs';

const SAU = ['L4', 'L3', 'L2'];

/** Chia các lớp đang hiện: nen nằm dưới chân, che xếp cùng vật đứng, khac vẽ riêng ở đây. */
export function chiaLop(ds) {
  const ra = { nen: [], che: [], khac: [] };
  for (const d of ds) {
    const { lop, foot } = d.entry.room;
    (lop && lop !== 'san' && lop !== 'L1' ? ra.khac : foot ? ra.che : ra.nen).push(d);
  }
  return ra;
}

/** Đoạn trôi của một lớp so với mặt chơi (px màn cơ sở): cảnh đúng chỗ khi camera ở tâm cảnh. */
export const doanTroi = (f, tam, cam, P) => [(1 - f) * P.X(cam.x - tam[0], cam.z - tam[1]), (1 - f) * P.Y(cam.x - tam[0], cam.z - tam[1])];

export function createCanh({ g, painter, ctx, calm }) {
  const nuong = new Map(); // hình lớp sâu đã phủ sương
  let banCu = null;
  const ve = (cam, ds, P, { time = 0, che = null } = {}) => {
    const k = cam.scale();
    const [ox, oy] = [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)];
    const prof = profilesOf(ctx.data, ctx.params);
    for (const { entry, box } of ds) {
      const { lop, tam, chop } = entry.room;
      if (chop && !calm() && time % chop > Math.min(1, chop / 2)) continue; // sáng tối đa 1 giây mỗi chu kỳ, Giảm chuyển động thì sáng đều
      const [tx, ty] = tam ? doanTroi(prof[lop]?.Parallax ?? 1, tam, cam, P) : [0, 0];
      const x = (box.x0 + tx - ox) * k + SCREEN_W / 2;
      const y = (box.y0 + ty - oy) * k + SCREEN_H / 2;
      const w = (box.x1 - box.x0) * k;
      const h = (box.y1 - box.y0) * k;
      if (x > SCREEN_W || y > SCREEN_H || x + w < 0 || y + h < 0) continue;
      let img = entry.img;
      if (SAU.includes(lop) && prof[lop]) {
        if (!nuong.has(entry)) nuong.set(entry, painter.bake(entry.img, prof[lop], 1, 1));
        img = nuong.get(entry);
      }
      g.globalAlpha = (che && che.x > x && che.x < x + w && che.y > y && che.y < y + h ? 0.55 : 1);
      g.drawImage(img, x, y, w, h);
    }
    g.globalAlpha = 1;
  };
  const loc = (ds, lop) => ds.filter((d) => d.entry.room.lop === lop);
  return {
    sau(cam, ds, P, ban) {
      if (ban !== banCu) { nuong.clear(); banCu = ban; }
      for (const lop of SAU) ve(cam, loc(ds, lop), P);
    },
    sang(cam, ds, P, time) {
      g.save();
      g.globalCompositeOperation = 'lighter';
      ve(cam, loc(ds, 'sang'), P, { time });
      g.restore();
    },
    truoc: (cam, ds, P, che) => ve(cam, loc(ds, 'L0'), P, { che }),
  };
}
