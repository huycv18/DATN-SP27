// GD-208: cảnh ra ngoài 2,6 giây và về trạm 2,4 giây (ban-giao/art/cong-va-chuyen-canh.md). Chỉ là trình diễn:
// về trạm thì đồ đã chốt và lưu trước khi cảnh chạy, ra ngoài thì chuyến mới mở lúc màn đang phủ sáng. Số PROTOTYPE.
import { PX_U, PX_H } from '../core/camera.mjs';

const kep = (x) => Math.max(0, Math.min(1, x));
const doan = (t, a, b) => kep((t - a) / (b - a));
const em = (k) => k * k * (3 - 2 * k);
export const SAN_KHI = { x: 3.9, z: 3.8 }; // chỗ đứng giữa nắp trần và sàn Cửa khí, theo art/C/45-cong-tram/xuat/khi.json
const CAO = 3.6; // u, bay lên khỏi nắp
const LOP = { sau: [[166, 738], [346, 123]], truoc: [[116, 615], [244, 86]], den: [[104, 697], [222, 159]], cam: [[244, 816], [562, 617]] }; // neo theo điểm (0; 0), 108 px bằng 1 u

// bat: giây bắt đầu trên dòng thời gian đầy đủ. doi: đổi chỗ (sau lớp sáng). tra: trả điều khiển. het: hết cảnh.
const MOC = {
  ra: { day: { bat: 0, doi: 1.25, tra: 2.1, het: 2.6 }, gon: { bat: 1.1, doi: 1.25, tra: 2.1, het: 2.4 }, giam: { bat: 0, doi: 0.3, tra: 0.6, het: 0.6 } },
  ve: { day: { bat: 0, doi: 1.05, tra: 2.4, het: 2.4 }, gon: { bat: 0.45, doi: 1.05, tra: 1.45, het: 1.45 }, giam: { bat: 0, doi: 0.3, tra: 0.6, het: 0.6 } },
};

export function createChuyenCanh(ctx, { giam = () => false } = {}) {
  let s = null, van = null, dem = { ra: 0, ve: 0 };
  const tieng = (id) => ctx.events.emit('canh:tieng', { id });
  const mo = (loai, di) => {
    if (van !== ctx.game) { van = ctx.game; dem = { ra: 0, ve: 0 }; }
    const kieu = giam() ? 'giam' : ++dem[loai] >= 4 ? 'gon' : 'day';
    const m = MOC[loai][kieu];
    s = { loai, di, kieu, ...m, t: m.bat, qua: 0 };
    if (loai === 'ra' && kieu === 'day') tieng('SFX_Pod_Lock'); // cửa trong khóa chốt. Tiếng cửa tròn do Dev 3 phát
  };
  // Chỗ nối duy nhất giữa hai nửa cảnh. Ra ngoài: mở chuyến rồi đặt người vào lòng giếng.
  const doiCho = () => {
    s.daDoi = true;
    if (s.loai !== 'ra') return;
    s.di();
    const x = ctx.params?.['ExtractionProfile.DoorX'], z = ctx.params?.['ExtractionProfile.DoorZ'];
    if (ctx.game?.where === 'trip' && Number.isFinite(x)) ctx.events.emit('player:teleport', { x, z });
    else s = null; // không ra được
  };
  const troiChim = () => {
    const c = ctx.cua;
    if (!c || !s || s.kieu === 'giam') return;
    if (s.loai === 've') {
      if (s.daDoi || !s.tren) return;
      c.chim = em(doan(s.t, 0, 0.9));
      c.phan = 1 - doan(s.t, 0.45, 0.9);
    } else if (s.daDoi) {
      c.chim = 1 - em(doan(s.t, 1.4, 2.1));
      c.phan = 1 - doan(s.t, 2.1, 2.5); // cánh khép dưới chân, hết cảnh thì luật cửa mở lại
    }
  };
  const xong = () => {
    if (ctx.cua) ctx.cua.chim = 0;
    s = null;
    ctx.events.emit('canh:xong', {});
  };

  ctx.events.on('trip:end', ({ state, exitKind } = {}) => {
    if (cc.tat || state !== 'extracted' || exitKind !== 'corridor' || ctx.game?.where !== 'station') return;
    mo('ve');
    const x = ctx.params?.['ExtractionProfile.DoorX'], z = ctx.params?.['ExtractionProfile.DoorZ'];
    s.tren = Math.hypot(ctx.player.x - x, ctx.player.z - z) <= 1.75; // bấm nút ở xa cửa thì không có gì để chìm vào
    if (!s.tren && s.kieu !== 'giam') s.t = s.bat = 0.9;
  });

  const cc = {
    tat: false, // công cụ đo đặt true: không chờ cảnh
    dang: () => s?.loai ?? null,
    /** Mô phỏng đứng: chưa trả điều khiển ở chuyến, hay còn đang chiếu bến. */
    dung: () => !!s && s.t < (s.loai === 'ra' ? s.tra : s.doi),
    /** Đã vào trạm nhưng cảnh chưa hết: không nhận lệnh. */
    khoa: () => !!s && s.loai === 've' && s.t < s.tra,
    /** Còn đang chiếu bến dù ctx.game.where đã là station. */
    conNgoai: () => !!s && s.loai === 've' && !s.daDoi,
    ra(di) {
      if (s) return null;
      if (cc.tat) return di();
      mo('ra', di);
      return null;
    },
    buoc(dt) {
      if (!s) return;
      const truoc = s.t;
      s.t += dt;
      s.qua += dt;
      const qua = (moc) => truoc < moc && s.t >= moc;
      if (s.kieu !== 'giam') { // mốc giây theo hai bảng tiếng trong tài liệu
        if (s.loai === 'ra' && qua(0.5)) tieng('SFX_Airlock_Breath');
        if (s.loai === 've' && qua(0.9)) tieng('SFX_Pod_Lock');
        if (s.loai === 've' && s.kieu === 'day' && qua(1.2)) tieng('SFX_Airlock_Breath');
        if (s.loai === 've' && qua(1.9)) tieng('SFX_UI_Click');
      }
      if (!s.daDoi && s.t >= s.doi) doiCho();
      troiChim();
      if (s && s.t >= s.het) xong();
    },
    /** Bấm hay chạm: nhảy tới lúc trả điều khiển. */
    boQua() {
      if (!s || s.qua < 0.2) return false;
      if (!s.daDoi) doiCho();
      if (s) xong();
      ctx.events.emit('canh:ngat', {}); // bỏ qua thì tiếng của cảnh tắt theo
      return true;
    },
    /** Độ đậm lớp sáng vàng phủ kín màn, 0..1. */
    sang() {
      if (!s) return 0;
      if (s.kieu === 'giam') return 1 - Math.abs(s.t - s.doi) / s.doi;
      const [a, b, c, d] = s.loai === 'ra' ? [1.1, 1.24, 1.4, 1.6] : [0.9, 1.04, 1.2, 1.4];
      return Math.min(doan(s.t, a, b), 1 - doan(s.t, c, d));
    },
    /** Hình trong Cửa khí lúc này: cao (u người bay lên), den (ánh cam), hoi (hơi trắng 0..1, 0 là không). null là trạm vẽ như thường. */
    khi() {
      if (!s || s.kieu === 'giam') return null;
      const t = s.t;
      if (s.loai === 'ra') return s.daDoi ? null : { cao: CAO * doan(t, 0.55, 1.1) ** 2, den: doan(t, 0, 0.5), hoi: doan(t, 0.5, 1.1) };
      if (!s.daDoi) return null;
      return { cao: CAO * (1 - em(doan(t, 1.15, 1.85))), den: 1 - doan(t, 1.9, 2.4), hoi: doan(t, 1.7, 2.2) % 1 };
    },
  };
  return cc;
}

/** Nắp trần, người lọt giữa hai nửa vành. veNguoi vẽ người ở chỗ đứng bình thường, hàm này nhấc lên và cắt phần đã chui qua nắp. */
export function veTrongNap(g, cam, v, hinh, veNguoi) {
  const day = cam.toScreen(SAN_KHI.x, SAN_KHI.z, 2.47).y;
  veLop(g, cam, hinh, 'sau');
  g.save();
  g.beginPath(); g.rect(0, day, g.canvas.width * 8, g.canvas.height * 8); g.clip();
  g.translate(0, -v.cao * PX_H * cam.scale());
  veNguoi();
  g.restore();
  veLop(g, cam, hinh, 'truoc');
}

/** Sau mọi người và vật trong trạm: ánh cam, bóng sáng ở nắp, hơi trắng từ sàn. */
export function veAnhKhi(g, cam, v, hinh) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = v.den;
  veLop(g, cam, hinh, 'cam');
  veLop(g, cam, hinh, 'den');
  g.restore();
  if (!v.hoi) return;
  const k = PX_U * cam.scale(), dep = cam.proj().squash, q = cam.toScreen(SAN_KHI.x, SAN_KHI.z);
  g.save();
  g.fillStyle = '#F3EFE6'; // vật cảnh
  g.globalAlpha = 0.55 * Math.sin(Math.PI * v.hoi);
  for (let i = 0; i < 9; i++) {
    const goc = (i * Math.PI * 2) / 9 + 0.4, xa = k * (0.25 + 0.7 * v.hoi);
    g.beginPath(); g.arc(q.x + xa * Math.cos(goc), q.y + xa * dep * Math.sin(goc) - k * 0.3 * v.hoi, k * (0.14 + 0.2 * v.hoi), 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function veLop(g, cam, hinh, ten) {
  const img = hinh(ten);
  if (!img) return;
  const k = (PX_U * cam.scale()) / 108, q = cam.toScreen(0, 0), [[ax, ay], [w, h]] = LOP[ten];
  g.drawImage(img, q.x - ax * k, q.y - ay * k, w * k, h * k);
}
