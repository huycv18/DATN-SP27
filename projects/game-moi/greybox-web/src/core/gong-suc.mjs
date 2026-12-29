// Camera gồng sức khi Plasma Tether kéo con vật (GD-131, dot44-gong-suc.md). Chỉ là hình: không đổi thời gian bắt, tầm, tỉ lệ.
// Mỗi bước cỡ khung được đặt lại từ đầu rồi mới nhân phần phóng, nên không bao giờ dồn sai số hay kẹt ở cỡ đang phóng.
import { SCREEN_W, SCREEN_H, RONG_CHUAN } from './camera.mjs';

export const GONG = {
  nhich: 0.02, nhichGiay: 0.08, // vừa trúng
  toiDa: 0.14, toiDaCoDich: 0.07, doiTranGiay: 0.25, // có con khác lao vào ở mép màn thì phóng ít hơn
  tam: 0.35, // phần quãng từ người tới con vật
  rungTu: 0.7, rungPx: 2, lacPx: 6,
  day: 0.03, dayGiay: 0.06, bungGiay: 0.35, // bắt được
  veGiay: 0.3, // tuột hay thả
  khung: 0.9, // người và con vật nằm trong chừng này của nửa màn
};
const em = (k) => k * k * (3 - 2 * k);
const kep = (v, a = -Infinity, b = Infinity) => Math.max(a, Math.min(b, v));

/** Độ phóng theo tiến độ bắt: đầu chậm, gần xong thì nhanh. */
export const duongPhong = (p) => GONG.nhich + (GONG.toiDa - GONG.nhich) * p * p;

export function createGongSuc() {
  const moi = () => ({ id: null, bat: null, t: 0, phong: 0, tam: 0, tu: { phong: 0, tam: 0 }, tran: GONG.toiDa, dx: 0, dz: 0, rung: 0, lac: 0, ve: false, daBat: false });
  let s = moi();
  return {
    /** Đổi nơi, dịch chuyển, chuyến mới: về mức thường ngay. */
    xoa() { if (s.id !== null || s.ve || s.bat) s = moi(); },
    /** Sự kiện bắt được con vật, tới trước lần buoc() kế. */
    batDuoc(id) { s.bat = id; },
    /** tia: ctx.gear.beam khi đang giữ, không thì null. con: con đang giữ. coDich: có con khác lao vào ở mép màn. */
    buoc(dt, { tia = null, con = null, pl, coDich = false }) {
      if (tia && con) {
        if (s.id !== con.id) Object.assign(s, { id: con.id, t: 0, tu: { phong: s.phong, tam: s.tam }, ve: false });
        s.t += dt;
        const tran = coDich ? GONG.toiDaCoDich : GONG.toiDa;
        const doi = ((GONG.toiDa - GONG.toiDaCoDich) / GONG.doiTranGiay) * dt;
        s.tran += kep(tran - s.tran, -doi, doi);
        const k = em(Math.min(1, s.t / GONG.nhichGiay));
        s.phong = s.tu.phong + (Math.min(duongPhong(tia.progress), s.tran) - s.tu.phong) * k;
        s.tam = s.tu.tam + (GONG.tam * tia.progress - s.tu.tam) * k;
        [s.dx, s.dz] = [con.x - pl.x, con.z - pl.z];
        const tuot = tia.state === 'slipping';
        s.rung = tuot ? 0 : GONG.rungPx * Math.max(0, (tia.progress - GONG.rungTu) / (1 - GONG.rungTu));
        s.lac += ((tuot ? GONG.lacPx : 0) - s.lac) * (1 - Math.exp(-dt / 0.06));
      } else if (s.id !== null) {
        Object.assign(s, { daBat: s.bat === s.id, id: null, t: 0, tu: { phong: s.phong, tam: s.tam }, ve: true, rung: 0 });
      }
      s.bat = null;
      if (!s.ve) return;
      s.t += dt;
      const day = s.daBat ? GONG.dayGiay : 0;
      const k = (s.t - day) / (s.daBat ? GONG.bungGiay : GONG.veGiay);
      if (k >= 1 - 1e-9) { s = moi(); return; }
      s.lac *= Math.exp(-dt / 0.06);
      const dinh = s.tu.phong + (s.daBat ? GONG.day : 0);
      s.phong = k < 0 ? s.tu.phong + GONG.day * (s.t / day) : dinh * (1 - em(k));
      s.tam = s.tu.tam * (1 - em(Math.max(0, k)));
    },
    /** Đặt phần phóng lên camera vừa bám người xong. giam: Giảm rung và chuyển động. bien: biên tâm camera. */
    dat(cam, { pl, con = null, bien = null, giam = false, giuTam = false }) {
      if (s.id === null && !s.ve) return;
      const tam = giuTam ? 0 : s.tam; // màn chạm: người đứng yên giữa màn (GD-160), chỉ phóng
      cam.x = kep(cam.x + s.dx * tam, bien?.minX, bien?.maxX);
      cam.z = kep(cam.z + s.dz * tam, bien?.minZ, bien?.maxZ);
      // Người, con vật và vòng tiến độ (chừa 1 u) luôn trong khung.
      let xa = 0;
      for (const v of [pl, con]) {
        if (!v) continue;
        const p = cam.toScreen(v.x, v.z);
        const le = 108 * cam.scale();
        xa = Math.max(xa, (Math.abs(p.x - SCREEN_W / 2) + le) / (RONG_CHUAN / 2), (Math.abs(p.y - SCREEN_H / 2) + le) / (SCREEN_H / 2));
      }
      const phong = Math.min(s.phong * (giam ? 0.5 : 1), xa ? Math.max(0, GONG.khung / xa - 1) : Infinity);
      cam.size /= 1 + phong;
      if (giam || (!s.rung && s.lac < 0.01)) return;
      const L = Math.hypot(cam.proj().X(s.dx, s.dz), cam.proj().Y(s.dx, s.dz)) || 1;
      const lac = s.lac * Math.sin(s.t * 26);
      const c = cam.toWorld(
        SCREEN_W / 2 + s.rung * Math.sin(s.t * 71) + (lac * cam.proj().X(s.dx, s.dz)) / L,
        SCREEN_H / 2 + s.rung * Math.cos(s.t * 83) * 0.7 + (lac * cam.proj().Y(s.dx, s.dz)) / L);
      [cam.x, cam.z] = [c.x, c.z];
    },
    get phong() { return s.phong; },
  };
}

/** Có con vật khác đang tấn công ở quanh mép màn không. */
export function dichOMep(cam, creatures, tru) {
  return (creatures ?? []).some((c) => {
    if (!c.attack || c.id === tru) return false;
    const p = cam.toScreen(c.x, c.z);
    const xa = Math.max(Math.abs(p.x - SCREEN_W / 2) / (RONG_CHUAN / 2), Math.abs(p.y / (SCREEN_H / 2) - 1));
    return xa > 0.6 && xa < 1.4;
  });
}
