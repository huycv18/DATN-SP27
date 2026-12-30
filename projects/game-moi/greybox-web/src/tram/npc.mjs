// GD-182: NPC 3D đi lại trên trạm, bật mặc định, ?npc3d=0 để tắt. Tắt hay máy không dựng được 3D thì trạm y như cũ. Vị trí không lưu vào ván.
// Luật: gdd/he-thong/ho-so-nhan-vat.md mục 2b.2. Mọi số ở đây là PROPOSED.
import { NPC, PHONG, choNPC, sangTranh, tuTranh, timDuong, diTheoDuong, xoayBo, chanQuanh } from './index.mjs';
import { mucTieu } from '../game/muc-tieu.mjs';
import { soBuoc } from '../render/nguoi.mjs';

export const SINH_HOAT = {
  'NPC-INGRID': {
    id: 'ingrid',
    toc: 1.2, // u/s
    lam: [25, 45], // s một lượt làm
    diSau: [60, 90], // s làm việc thì đi một vòng
    dung: [6, 12], // s đứng ở chỗ hay tới
    ngoi: [9, 18], // s ngồi ghế
    cho: [[724, 648], [764, 413], [1094, 678]], // px tranh: bàn bản đồ, bảng phía bắc, Khoang liên lạc
    ghe: [[-3.01, 0.87], [-1.77, 1.83]], // u: tâm ghế xếp phía bắc và đông bàn bản đồ (chân đế món Ghế 2, 4)
    nhin: { gan: 2, xa: 2.5, goc: 70 }, // u, u, độ: quay đầu theo người chơi
    sauNoi: 1, // s đứng thêm sau khi đóng thoại
  },
  'NPC-LINH': {
    id: 'linh',
    toc: 1.4,
    lam: [25, 45],
    diSau: [60, 90],
    dung: [6, 12],
    ngoi: [9, 18], // s ngồi ghế
    cho: [[600, 620], [840, 420], [610, 300]], // px tranh: bàn bản đồ, bảng phía bắc, Xưởng
    ghe: [[-5.01, 2.65], [-3.84, 3.46]], // u: ghế phía tây và nam (Ghế 1, 3)
    nhin: { gan: 2, xa: 2.5, goc: 70 },
    sauNoi: 1,
    toiOBan: true, // tối có phiên bán: ở bàn liên lạc, không đi vòng
    ngoai: 4, // s: đang đi thì cứ chừng này ngoái nhìn một bên 0,6 s
  },
};
const [BAN_DO, TRUOC_GHE] = [[-4.45, 1.62, -2.35, 2.97], 0.17]; // u: mặt bàn bản đồ (VAT.HUB), bàn chân đặt trước ghế chừng này (khớp hz của ngoiNPC)
// Hai người gặp nhau: dừng nhìn nhau. u, s, s.
const GAP = { gan: 1.2, nhin: 3, nghi: 60 };

/** Những NPC đang đi lại: công tắc không tắt và có model. Còn lại đứng yên bằng hình 2D và chặn đường như cũ. */
export const dangDong = (ctx) => new Set(ctx.npc3d ?? !/[?&]npc3d=0/.test(globalThis.location?.search ?? '') ? Object.keys(SINH_HOAT).filter((ma) => ctx.render?.nhanVat?.coNPC?.(SINH_HOAT[ma].id)) : []);

// Người chơi đứng chắn: còn cách GAN_NGUOI thì vòng qua vùng TRANH quanh họ, không có đường vòng thì đứng chờ. u, s.
const [GAN_NGUOI, TRANH, CHO_LAU] = [0.75, 0.55, 5];
const kho = new WeakMap(); // ctx.tram -> { mã: trạng thái }, vào trạm lại thì người đã ở sẵn chỗ
const giua = ([a, b]) => a + Math.random() * (b - a);
const lechGoc = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function moi(ctx, ma) {
  const nha = choNPC(ctx.game, ma);
  if (!nha) return null;
  const huong = NPC[ma].lat ? 1 : -1; // hướng mặt lúc đứng việc, như hình 2D
  return {
    ma, ...tuTranh(...nha), faceX: huong * Math.SQRT1_2, faceZ: huong * Math.SQRT1_2, nhinX: huong * Math.SQRT1_2, nhinZ: huong * Math.SQRT1_2,
    nha: tuTranh(...nha), duong: [], v: 0, vx: 0, vz: 0, mode: 'normal',
    viec: 'lam', gio: 0, doi: 0, con: giua(SINH_HOAT[ma].lam), daLam: 0, nguong: giua(SINH_HOAT[ma].diSau), han: 0, noi: 0, dau: 0, gan: false, xem: 0, hoi: false, gap: 0, hetGap: -GAP.nghi,
  };
}

const cua = (ctx, ma) => {
  if (!ctx.tram) return null;
  const ds = kho.get(ctx.tram) ?? kho.set(ctx.tram, {}).get(ctx.tram);
  return (ds[ma] ??= moi(ctx, ma));
};

/** Chỗ NPC đang đứng, px tranh. Chưa cứu thì null. */
export function viTriNPC(ctx, ma, dong = dangDong(ctx)) {
  const n = dong.has(ma) ? cua(ctx, ma) : null;
  if (!n) return choNPC(ctx.game, ma);
  const p = sangTranh(n);
  return [p.x, p.y];
}

/** Người chơi vừa bấm nói chuyện: dừng lại, quay về phía họ. */
export function noiChuyen(ctx, ma) {
  const n = dangDong(ctx).has(ma) && cua(ctx, ma);
  if (n) n.noi = SINH_HOAT[ma].sauNoi;
}

function diToi(st, n, dich, viec, toc) {
  const p = sangTranh(n);
  const q = sangTranh(dich);
  const duong = timDuong(st.san, [p.x, p.y], [q.x, q.y]);
  if (!duong) return false;
  let dai = 0;
  let a = n;
  for (const b of duong.map(([x, y]) => tuTranh(x, y))) { dai += Math.hypot(b.x - a.x, b.z - a.z); a = b; }
  Object.assign(n, { duong, viec, dai, han: dai / toc + 5 });
  return true;
}

/** Chỗ kế trên đường có người chơi ngay trước mặt không. */
function vuong(n, me, duong = n.duong) {
  const d = Math.hypot(me.x - n.x, me.z - n.z);
  if (d >= GAN_NGUOI || !duong.length) return false;
  const b = tuTranh(...duong[0]);
  return ((me.x - n.x) * (b.x - n.x) + (me.z - n.z) * (b.z - n.z)) / (d * Math.hypot(b.x - n.x, b.z - n.z) || 1) > 0.3;
}

/** Tìm đường vòng quanh người chơi tới đúng chỗ đang đi. Trả false thì phải đứng chờ. */
function vongQua(st, n, me) {
  const p = sangTranh(n);
  const duong = timDuong(chanQuanh(st.san, me, TRANH), [p.x, p.y], n.duong.at(-1));
  if (!duong || vuong(n, me, duong)) return false;
  n.duong = duong;
  return true;
}

const veNha = (st, n, toc) => {
  if (Math.hypot(n.x - n.nha.x, n.z - n.nha.z) < 0.05) return Object.assign(n, { viec: 'lam', duong: [] });
  // shortcut: hết đường về thì đặt thẳng về chỗ, chỉ xảy ra khi sàn đổi dưới chân.
  if (!diToi(st, n, n.nha, 've', toc)) Object.assign(n, n.nha, { viec: 'lam', duong: [] });
  return n;
};

/** Hai người tới gần nhau thì cùng dừng, quay mặt nhìn nhau. */
function gapNhau(a, b) {
  const d = Math.hypot(b.x - a.x, b.z - a.z);
  if (d >= GAP.gan || d < 0.05 || (!a.duong.length && !b.duong.length) || a.noi || b.noi || a.viec === 'ngoi' || b.viec === 'ngoi' || a.gio - a.hetGap < GAP.nghi || b.gio - b.hetGap < GAP.nghi) return;
  for (const [n, k] of [[a, b], [b, a]]) Object.assign(n, { gap: GAP.nhin, hetGap: n.gio + GAP.nhin, nhinX: (k.x - n.x) / d, nhinZ: (k.z - n.z) / d });
}

/** Chỗ đặt chân để ngồi một ghế: lùi từ ghế về phía bàn, mặt quay vào bàn. */
export function truocGhe(ghe) {
  const [x, z] = ghe, [x0, z0, x1, z1] = BAN_DO;
  const [dx, dz] = [Math.max(x0, Math.min(x1, x)) - x, Math.max(z0, Math.min(z1, z)) - z], l = Math.hypot(dx, dz); // hướng vuông góc tới cạnh bàn
  return { x: x + (dx / l) * TRUOC_GHE, z: z + (dz / l) * TRUOC_GHE, hx: dx / l, hz: dz / l, ghe };
}

/** Ghế NPC đang ngồi, [x, z] u, để vẽ ghế đó dưới người. */
export function gheDangNgoi(ctx, ma) {
  const n = cua(ctx, ma);
  return n?.viec === 'ngoi' && n.gio - n.ngoiTu > 0.35 ? n.ghe.ghe : null; // còn đang hạ người thì ghế vẫn che, kẻo chân nằm trên mặt ghế
}

/** Một bước sinh hoạt. me: người chơi ở trạm. */
export function buocNPC(ctx, st, me, dt) {
  const so = soBuoc(ctx);
  const ds = [...dangDong(ctx)].map((ma) => cua(ctx, ma)).filter(Boolean);
  if (ds.length === 2) gapNhau(...ds);
  for (const ma of dangDong(ctx)) {
    const n = cua(ctx, ma);
    if (!n) continue;
    const S = SINH_HOAT[ma];
    const cu = { x: n.x, z: n.z };
    n.gio += dt;
    const nha = choNPC(ctx.game, ma);
    const nhaMoi = tuTranh(...nha);
    if (Math.hypot(nhaMoi.x - n.nha.x, nhaMoi.z - n.nha.z) > 0.05) { n.nha = nhaMoi; veNha(st, n, S.toc); } // khoang vừa sửa xong

    const xaToi = Math.hypot(me.x - n.x, me.z - n.z);
    n.gan = n.gan ? xaToi < S.nhin.xa : xaToi < S.nhin.gan;
    const veToi = Math.atan2(me.x - n.x, -(me.z - n.z));
    const ngoai = S.ngoai && n.v > 0.1 && n.gio % S.ngoai < 0.6 ? (Math.floor(n.gio / S.ngoai) % 2 ? 0.8 : -0.8) : 0; // rad, ngoái nhìn một bên lúc đi
    const dichDau = n.gan && !n.noi ? Math.max(-1, Math.min(1, lechGoc(veToi - Math.atan2(n.faceX, -n.faceZ)) / (S.nhin.goc * Math.PI / 180))) * (S.nhin.goc * Math.PI / 180) : ngoai;
    n.dau += (dichDau - n.dau) * Math.min(1, dt / 0.1); // tới nơi trong khoảng 0,3 giây

    if (n.noi > 0) {
      n.noi = Math.max(0, n.noi - dt);
      n.v = 0;
      if (xaToi > 0.05) Object.assign(n, { nhinX: (me.x - n.x) / xaToi, nhinZ: (me.z - n.z) / xaToi });
    } else if (n.gap > 0) { // đang nhìn người kia, việc đang dở để nguyên
      n.gap = Math.max(0, n.gap - dt);
      n.v = 0;
      const q = n.duong[0] && tuTranh(...n.duong[0]), h = (NPC[ma].lat ? 1 : -1) * Math.SQRT1_2;
      const l = q ? Math.hypot(q.x - n.x, q.z - n.z) || 1 : 1;
      if (!n.gap) Object.assign(n, q ? { nhinX: (q.x - n.x) / l, nhinZ: (q.z - n.z) / l } : { nhinX: h, nhinZ: h });
    } else {
      // Ở buồng ngủ đông thì chỉ đứng. Cuối ngày về phòng mình nghỉ. Dấu mục tiêu chỉ vào phòng thì chờ ở chỗ làm.
      const oBuong = !ctx.game.rooms[NPC[ma].kh];
      if (!oBuong && n.gio >= n.xem) { const m = mucTieu(ctx); Object.assign(n, { xem: n.gio + 0.5, hoi: m.phong === NPC[ma].kh || m.dich === NPC[ma].kh }); } // hỏi công thức mỗi nửa giây là đủ
      const cho = !oBuong && ctx.game.phase !== 'sleep' && !(S.toiOBan && ctx.game.phase === 'evening') && !n.hoi;
      if (!cho && ['di', 'dung', 'ngoi'].includes(n.viec)) veNha(st, n, S.toc);
      if (n.duong.length && vuong(n, me) && !(n.doi % 0.5 < dt && vongQua(st, n, me))) {
        n.v = 0;
        n.doi += dt;
        if (n.doi > CHO_LAU && n.viec === 'di') { n.doi = 0; veNha(st, n, S.toc); } // thôi không tới đó nữa, quay về
      } else if (n.duong.length) {
        n.doi = 0;
        n.han -= dt;
        let con = 0;
        let p0 = sangTranh(n);
        for (const [x, y] of n.duong) { const a = tuTranh(p0.x, p0.y), b = tuTranh(x, y); con += Math.hypot(b.x - a.x, b.z - a.z); p0 = { x, y }; }
        n.v = Math.min(S.toc, n.v + 4 * dt, Math.sqrt(2 * 4 * con) + 0.2); // 4 u/s^2: nặng hơn người chơi
        diTheoDuong(n, n.v * dt);
        if (n.han < 0 && n.viec === 'di') veNha(st, n, S.toc);
        if (!n.duong.length) {
          if (n.viec === 'di' && n.ghe) Object.assign(n, { viec: 'ngoi', con: giua(S.ngoi), ngoiTu: n.gio });
          else if (n.viec === 'di') Object.assign(n, { viec: 'dung', con: giua(S.dung) });
          else Object.assign(n, { viec: 'lam', con: giua(S.lam), daLam: 0, nguong: giua(S.diSau) });
        }
      } else {
        n.v = 0;
        n.con -= dt;
        if (n.viec === 'ngoi') Object.assign(n, { nhinX: n.ghe.hx, nhinZ: n.ghe.hz }); // nói chuyện xong thì quay lại đúng hướng ghế
        if ((n.viec === 'dung' || n.viec === 'ngoi') && n.con <= 0) veNha(st, n, S.toc);
        else if (n.viec === 'lam') {
          if (cho) n.daLam += dt;
          if (n.con <= 0) {
            n.con = giua(S.lam);
            if (cho && n.daLam >= n.nguong) {
              const i = Math.floor(Math.random() * (S.cho.length + S.ghe.length)); // chỗ đứng hay một ghế
              n.ghe = i < S.cho.length ? null : truocGhe(S.ghe[i - S.cho.length]);
              diToi(st, n, n.ghe ?? tuTranh(...S.cho[i]), 'di', S.toc);
            }
          }
          const h = (NPC[ma].lat ? 1 : -1) * Math.SQRT1_2;
          Object.assign(n, { nhinX: h, nhinZ: h });
        }
      }
    }
    xoayBo(ctx, n, n.nhinX, n.nhinZ, dt);
    n.vx = dt > 0 ? (n.x - cu.x) / dt : 0;
    n.vz = dt > 0 ? (n.z - cu.z) / dt : 0;
    n.so = so && { ...so, di: S.toc };
  }
}

/** Việc đang diễn, [tên khung, giây] cho bộ vẽ. */
export const dienNPC = (ctx, n) => (n.duong.length || n.noi || n.gap ? null : n.viec === 'ngoi' ? [`ngoiNPC-${SINH_HOAT[n.ma].id}`, n.gio] : n.viec === 'dung' ? [`nghiNPC-${SINH_HOAT[n.ma].id}`, n.gio] : n.viec === 'lam' && ctx.game.rooms[NPC[n.ma].kh] && ctx.game.phase !== 'sleep' ? [`lamNPC-${SINH_HOAT[n.ma].id}`, n.gio] : null);

/** Vẽ một NPC đang đi lại. time: giờ thật, để lúc thoại (game đứng) người vẫn thở. Trả tấm cho giuNguoi, null nếu không vẽ được. */
export function veNPC3D(ctx, g, cam, ma, me, time) {
  const n = cua(ctx, ma);
  if (!n) return null;
  if (ctx.render.thoaiTen?.toLowerCase() === SINH_HOAT[ma].id) { // game đứng nên quay người ở bước vẽ
    const d = Math.hypot(me.x - n.x, me.z - n.z) || 1;
    Object.assign(n, { noi: SINH_HOAT[ma].sauNoi, vx: 0, vz: 0, dau: 0 });
    xoayBo(ctx, n, (me.x - n.x) / d, (me.z - n.z) / d, 1 / 60);
  }
  return ctx.render.nhanVat.veNPC(g, cam, n, time, { id: SINH_HOAT[ma].id, so: n.so ?? soBuoc(ctx), viec: dienNPC(ctx, n), quayDau: n.dau });
}
