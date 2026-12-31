// GD-207: phát tiếng phim mở đầu qua bộ máy âm. Game (index.mjs) và lệnh xuất video (tools/am-thanh/phim-mp4.mjs) dùng chung.
import { lichPhim, mucNhac, DOC } from './phim-nhac.mjs';

export const TAT_HET = { giu: 2, tat: 3 }; // giây: hết phim hay Bỏ qua thì nốt còn ngân trong trạm rồi mới tắt

/** keu(ma): tên tiếng trong gói. 'HET': hết phim hay bỏ qua, nhạc giữ 2 giây rồi tắt theo chữ S.
 * Rỗng: người chơi nhảy cảnh, chỉ tắt tiếng của cảnh. nhip(n, t): gọi mỗi khung với cảnh và giây trong cảnh. */
export function createTiengPhim(may) {
  const dang = new Set();
  const lich = lichPhim();
  let db = null, luc = 0;
  const bien = (x) => (x <= -79 ? 0 : 10 ** (x / 20));
  const dat = (x, loc, tau) => {
    const { muc, loc: f } = may.nhacPhim, gio = may.ac.currentTime;
    muc.cancelScheduledValues?.(gio);
    muc.setTargetAtTime(bien(x), gio, tau);
    f?.setTargetAtTime(loc, gio, tau);
  };
  const ngat = (ten, mo) => { may.ngat(ten, mo); dang.delete(ten); };
  function het() {
    const { muc } = may.nhacPhim, gio = may.ac.currentTime, tu = db ?? 0;
    const { giu, tat } = TAT_HET, dai = giu + tat;
    const duong = Float32Array.from({ length: 201 }, (_, i) => { const t = (i / 200) * dai, k = Math.max(0, Math.min(1, (t - giu) / tat)); return i === 200 ? 0 : bien(tu - 36 * k * k * (3 - 2 * k)) * Math.min(1, (dai - t) / 0.2); });
    muc.cancelScheduledValues?.(gio);
    muc.setValueCurveAtTime(duong, gio, dai);
    for (const ten of dang) if (ten.startsWith('MUS_')) { may.ngat(ten, 0.05, dai); dang.delete(ten); } else ngat(ten, 0.25);
    db = null;
  }
  return {
    keu(ma) {
      if (ma === 'HET') return het();
      if (!ma) { for (const ten of dang) if (!ten.startsWith('MUS_')) ngat(ten, 0.25); return; }
      if (ma === 'MUS_Phim_1') { db = mucNhac(0, lich).db; luc = may.ac.currentTime; dat(db, 18000, 0.005); }
      if (ma === 'MUS_Phim_5') ngat('MUS_Phim_1', 0.05); // đã chìm sau nổ, tắt hẳn để không nổi lại
      if (may.phat(ma)) dang.add(ma);
    },
    nhip(n, t) {
      if (db === null) return;
      const gio = may.ac.currentTime, dt = Math.max(0, Math.min(0.25, gio - luc));
      luc = gio;
      const dich = mucNhac(Math.min(lich.tu[n] + t, (lich.tu[n + 1] ?? lich.het) - 1e-3), lich); // cảnh giữ lâu hơn dự tính thì đứng ở cuối cảnh
      const sau = Math.max(dich.db, -50), truoc = Math.max(db, -50); // dưới -50 dB là lặng, nhảy thẳng
      db = sau === -50 && truoc === -50 ? dich.db : truoc + Math.max(-DOC * dt, Math.min(DOC * dt, sau - truoc));
      dat(db, dich.loc, 0.02);
    },
  };
}
