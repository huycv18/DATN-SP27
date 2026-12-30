// Dụng cụ trên tay, và báo cho vfx.mjs biết súng đang làm gì, ở đâu. Node vỡ ở vo-node.mjs. Chỉ đọc ctx, không đổi mô phỏng.
import { banTay, dauNong } from './nguoi.mjs';
import { createVfx } from './vfx.mjs';
import { createHieuUngNguoi } from './hieu-ung-nguoi.mjs';
import { createHieuUngCanh } from './hieu-ung-canh.mjs';
import { choLoi, createHieuUngSong } from './hieu-ung-song.mjs';
import { FLY, creatureHeight } from './song.mjs';
import { chamThan, raySolid } from '../gear/geometry.mjs';
import { weaponStats } from '../gear/c1.mjs';

const CAO = 0.74; // u, độ cao của bàn tay lúc duỗi ra cầm
const CO = 1; // thu nhỏ hình dụng cụ cho vừa người cao 1 u

export const dungCuCam = (ctx) => ctx.gear?.slots?.[ctx.gear.active] ?? null;

const TAY = 0.17; // u, tay phải lệch sang bên từ giữa người
const TOI = 0.36; // u, tay duỗi ra trước

// Bàn tay phải và hướng mặt trên màn. Có model thì lấy đúng bàn tay của nó, vẽ trụ thì ước theo số đo.
function huong(cam, pl) {
  const [x, z] = [pl.x + pl.faceZ * TAY + pl.faceX * TOI, pl.z - pl.faceX * TAY + pl.faceZ * TOI];
  const uoc = cam.toScreen(x, z, CAO);
  const b0 = cam.toScreen(x + pl.faceX, z + pl.faceZ, CAO);
  const a = banTay(cam, pl) ?? uoc;
  const b = { x: a.x + b0.x - uoc.x, y: a.y + b0.y - uoc.y };
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { a, x: (b.x - a.x) / L, y: (b.y - a.y) / L };
}

/** u, ngang từ tay sau tới đầu nòng trên hình: cột "tới đầu nòng" ở vu-khi-bac-1.md của Art. */
export const NONG = { 'TOL-601': 0.768, 'TOL-602': 0.817, 'TOL-603': 1.094, 'TOL-604': 0.508, 'TOL-605': 0.9, 'TOL-606': 0.746 };
const DAY = 0.1; // u, hình được đẩy ra trước tay
const GOC_CHUC = (14 * Math.PI) / 180; // nòng trên hình chúc xuống 14 độ, lúc dùng thì nâng lên cho thẳng hướng bắn (pl.thang)
const CHUC = Math.tan(GOC_CHUC);

/** Đầu dụng cụ trên màn: nơi tia bắt đầu. ma: dụng cụ đang cầm, không có số đo thì lấy ngay trước tay. */
export function dauDungCu(cam, pl, ma) {
  const that = dauNong(cam, pl); // món đã có bản 3D (GD-122)
  if (that) return that;
  const h = huong(cam, pl);
  const k = 108 * cam.scale();
  const D = (NONG[ma] ?? 0) * CO * Math.hypot(1, CHUC); // u, từ tay tới đầu nòng dọc theo nòng
  const goc = GOC_CHUC * (1 - (pl.thang ?? 0));
  const [toi, xuong] = D ? [DAY + D * Math.cos(goc), D * Math.sin(goc)] : [0.36, 0];
  const phia = h.x > 0 ? 1 : -1; // hình lật để báng nằm dưới, nòng luôn chúc xuống dưới màn
  return { x: h.a.x + (h.x * toi - h.y * phia * xuong) * k, y: h.a.y + (h.y * toi + h.x * phia * xuong) * k };
}

const TAM_DIA = [-0.489, 0.047]; // u, tâm đĩa cưa tính từ tay sau, vu-khi-bac-1.md

/** Hình dụng cụ xoay theo hướng mặt. Hình gốc quay sang trái. giat: u, súng thụt về phía người. cua: { dia, than, goc } lúc cưa đang quay. */
export function veTayCam(g, cam, pl, entry, giat = 0, cua = null) {
  const h = huong(cam, pl);
  const k = 108 * cam.scale();
  const s = (k / entry.pxPerU) * CO;
  g.save();
  g.translate(h.a.x + h.x * (DAY - giat) * k, h.a.y + h.y * (DAY - giat) * k);
  g.rotate(Math.atan2(h.y, h.x) + Math.PI);
  if (h.x > 0) g.scale(1, -1); // quay sang phải thì lật để báng vẫn nằm dưới
  g.rotate(GOC_CHUC * (pl.thang ?? 0));
  const dat = (img) => g.drawImage(img, (-img.width * s) / 2, (-img.height * s) / 2, img.width * s, img.height * s);
  if (cua) {
    g.save();
    g.translate(TAM_DIA[0] * k * CO, TAM_DIA[1] * k * CO);
    g.rotate(cua.goc);
    dat(cua.dia.img);
    g.restore();
  }
  dat(cua ? cua.than.img : entry.img);
  g.restore();
}

const MUI_KIM = Math.PI - (14 * Math.PI) / 180; // hướng mũi kim trên hình gốc
function veKim(g, kim, x, y, goc, k) {
  const s = (k / kim.pxPerU) * CO;
  g.save();
  g.translate(x, y);
  g.rotate(goc - MUI_KIM);
  g.drawImage(kim.img, (-kim.img.width * s) / 2, (-kim.img.height * s) / 2, kim.img.width * s, kim.img.height * s);
  g.restore();
}

const NUA_VAT = 0.4; // u, nửa bề rộng mặt vật mà vết cắt chạy qua
const giuaThan = (c) => FLY + creatureHeight(c) / 2;
const laDa = (s) => s.kind === 'Asteroid' || s.kind === 'Shatterline' || ['bank', 'rim'].includes(s.group);
/** Chỗ phát bắn dừng lại: { x, z, h, ket }, ket là Flesh, Metal, Rock hay Miss. Chỉ để vẽ, mô phỏng đã tính trúng rồi. */
export function choTrung(ctx, { id, dirX, dirZ, hitId }) {
  const p = ctx.player;
  if (hitId === 'phao') return { x: ctx.gear.phaoVo.x, z: ctx.gear.phaoVo.z, h: 0.55, ket: 'Metal' }; // phao GD-209 vừa vỡ
  const c = hitId && (ctx.creatures ?? []).find((v) => v.id === hitId);
  if (c) {
    if (c.part === 'body' && ctx.boss?.exposed) return { ...choLoi(ctx.boss, ctx.render?.trum3D), ket: 'Flesh' };
    const t = c.den && chamThan(c, p.x, p.z, dirX, dirZ); // xúc tu: tóe đúng chỗ tia chạm
    if (t !== null && t !== undefined) return { x: p.x + dirX * t, z: p.z + dirZ * t, h: giuaThan(c), ket: 'Metal' };
    const [dx, dz] = [p.x - c.x, p.z - c.z];
    const r = (c.radius * 0.6) / (Math.hypot(dx, dz) || 1);
    const vo = c.part; // vỏ Scrapmaw và neo
    return { x: c.x + dx * r, z: c.z + dz * r, h: giuaThan(c), ket: vo ? 'Metal' : 'Flesh' };
  }
  let [xa, vat] = [weaponStats(ctx, id)?.EffectiveRange ?? 6, null];
  for (const s of [...(ctx.map?.solids ?? []), ...(ctx.map?.doors ?? []).filter((d) => !d.open)]) {
    const t = raySolid(s, p.x, p.z, dirX, dirZ);
    if (t !== null && t < xa) [xa, vat] = [t, s];
  }
  return { x: p.x + dirX * xa, z: p.z + dirZ * xa, h: 0.3, ket: !vat ? 'Miss' : laDa(vat) ? 'Rock' : 'Metal' };
}

/** Hiệu ứng nhớ qua các khung: phát bắn vừa rồi. calm: Giảm chuyển động. */
export function createDungCu(ctx, { calm, hinh = () => null, makeCanvas = null }) {
  const kimCam = new Map(); // id con trúng Stasis Gun -> { luc, x, z, day }: kim cắm tới khi nó tỉnh, day là số giây Tê liệt lúc đầu
  let ban = null; // phát vừa bắn { luc, ma, so, x, z }: so là dòng RecoilProfile, x z là hướng bắn
  let trung = null; // con vừa trúng { id, luc, x, z }
  let gio = 0;
  const vfx = createVfx(ctx, { calm, makeCanvas });
  const nguoi = createHieuUngNguoi(ctx, vfx, { calm, makeCanvas });
  const canhVat = createHieuUngCanh(ctx, vfx);
  const song = createHieuUngSong(ctx, vfx, { calm, hinh, makeCanvas });
  let cho = null; // phát vừa bắn, chờ khung vẽ tới để biết đầu nòng ở đâu
  let [het, nac, gioVe] = [false, -1, 0]; // đã báo hết đạn, số bước của phản hồi bắt cuối cùng đã vẽ, giờ khung trước
  let khoan = null; // node đang khoan ở khung trước
  let nhipKhoan = false; // vừa trừ độ bền
  let cua = null; // cửa vừa được cấp nguồn
  const KEP = 0.26; // u, mỗi kẹp cách giữa ổ cắm
  const O_CAM = { x: -0.07, z: 0.37, h: 0.67 }; // u, ổ cắm trên vách so với giữa trụ, đo trên hình C2 của Art
  const CAO_CUA = 1.5; // u, mép trên khung cửa D1
  let giu = null; // chỗ con vật đang bị kéo ở khung trước { id, x, z, h }
  // Bộ kích nguồn: hồ quang giữa hai kẹp bám ổ cắm trên vách, sóng sáng sang cửa rồi dọc khung, khung sáng lên, hai cánh trượt kèm bụi.
  const kep = (o, d) => ({ x: o.x + O_CAM.x + d * KEP, z: o.z + O_CAM.z, h: O_CAM.h });
  function capNguon(o) {
    const doc = o.w >= o.d; // cửa nằm ngang theo x hay theo z
    const nua = (doc ? o.w : o.d) / 2;
    const phia = Math.sign(doc ? o.socket.x - o.x : o.socket.z - o.z) || 1;
    const mep = (d, h) => ({ x: o.x + (doc ? d * nua : 0), z: o.z + (doc ? 0 : d * nua), h });
    const bao = (ket, a, b) => vfx.phat('door:open', 'TOL-401', ket, a, b);
    bao('Clamp', kep(o.socket, -1), kep(o.socket, 1));
    bao('Cable', kep(o.socket, -phia), mep(phia, O_CAM.h));
    bao('Frame', mep(phia, CAO_CUA), mep(-phia, CAO_CUA));
    for (const [a, b] of [[mep(1, 0), mep(1, CAO_CUA)], [mep(1, CAO_CUA), mep(-1, CAO_CUA)], [mep(-1, CAO_CUA), mep(-1, 0)]]) bao('Glow', a, b);
    for (const d of [-1, 1]) bao('Dust', mep(0, 0.1), mep(d * 0.9, 0.1));
  }
  const nongNay = { x: 0, z: 0, h: CAO }; // đầu nòng ở khung đang vẽ
  const BAM = { theoA: () => nongNay };
  // Những gì đang diễn ra ở súng, đọc từ ctx mỗi khung.
  function sung(g, cam, pl, dau, time) {
    const dt = Math.max(0, time - gioVe);
    gioVe = time;
    const nong = vfx.tuMan(dau, CAO);
    Object.assign(nongNay, nong);
    if (cho) vfx.phat('gear:shot', cho.id, cho.den.ket, nong, cho.den, BAM);
    cho = null;
    const hetDan = ctx.gear?.notice === 'hết đạn';
    if (hetDan && !het) vfx.phat('gear:empty', dungCuCam(ctx), null, nong);
    het = hetDan;
    const tia = ctx.gear?.beam;
    const c = tia && tia.state !== 'idle' && (ctx.creatures ?? []).find((v) => v.id === tia.targetId);
    for (const f of ctx.gear?.feedback ?? []) {
      if (f.tick <= nac) continue;
      nac = f.tick;
      if (f.kind === 'immune') vfx.phat('gear:immune', null, null, nong, { x: f.x, z: f.z, h: 0.5 });
      else if (f.id === giu?.id) vfx.phat(`beam:${f.kind}`, 'TOL-601', null, nong, giu, BAM);
      else if (f.kind === 'captured') vfx.phat('hand:captured', null, null, nong, { x: f.x, z: f.z, h: 0.4 }, BAM);
    }
    if ((ctx.gear?.tick ?? 0) < nac) nac = -1; // chuyến mới đếm lại từ đầu
    // Khoan thì chạm trước giữa node 0,3 u. Dao và cưa đi dần từ mép này sang mép kia theo phần đã cắt.
    const node = ctx.gear?.mining?.nodeId && ctx.map.nodes.find((n) => n.id === ctx.gear.mining.nodeId && !n.done);
    if (node) {
      const ma = dungCuCam(ctx);
      const L = Math.hypot(node.x - pl.x, node.z - pl.z) || 1;
      const [ux, uz] = [(node.x - pl.x) / L, (node.z - pl.z) / L];
      const phan = node.maxDurability > 0 ? 1 - node.durability / node.maxDurability : 0;
      const sau = ma === 'TOL-604' ? -0.3 : NUA_VAT * (2 * phan - 1); // u, chỗ chạm so với giữa node theo hướng nhìn
      const cham = { x: node.x + ux * sau, z: node.z + uz * sau, h: 0.35 };
      // Đứng sát thì nòng đã vượt quá chỗ chạm: lùi điểm phát về trước nó, để vụn và tia vẫn văng về phía người.
      if ((cham.x - nong.x) * ux + (cham.z - nong.z) * uz < 0.1) Object.assign(nong, { x: cham.x - ux * 0.1, z: cham.z - uz * 0.1 });
      if (khoan !== node.id) vfx.phat('mine:start', ma, null, nong, cham);
      vfx.giu(g, 'mine:hold', ma, null, nong, cham, dt, { r: Math.max(0.1, 2 * NUA_VAT * phan) * 108 * cam.scale() });
      if (nhipKhoan) vfx.phat('mine:hit', ma, null, nong, cham);
    }
    khoan = node ? node.id : null;
    nhipKhoan = false;
    giu = c ? { id: c.id, x: c.x, z: c.z, h: giuaThan(c) } : null;
    if (!c) return;
    const tuot = tia.state === 'slipping';
    vfx.giu(g, 'beam:hold', 'TOL-601', tuot ? 'Slip' : 'Firm', nong, giu, dt, { cang: tia.progress, long: tuot ? 0.35 + 0.65 * (1 - tia.grace / (tia.graceMax || 1)) : 0 });
  }
  // Đèn lập lòe chập (GD-120): phần ánh sáng phát { x, z, h } của bóng đèn.
  ctx.events.on('light:spark', (o) => vfx.phat('light:spark', null, null, o, undefined, { vh: -1.8 }));
  ctx.events.on('node:damage', () => { nhipKhoan = true; });
  ctx.events.on('door:open', ({ id, by } = {}) => { if (by === 'socket') cua = ctx.map?.doors?.find((d) => d.id === id && d.socket) ?? null; }); // vừa kích, không phải cửa đã mở từ trước
  ctx.events.on('gear:shot', ({ id, dirX, dirZ, hitId } = {}) => {
    cho = { id, den: choTrung(ctx, { id, dirX, dirZ, hitId }) };
    ban = { luc: gio, ma: id, so: ctx.c1?.RecoilProfile?.find((r) => r.RecoilProfileID === id) ?? {}, x: dirX, z: dirZ };
    if (hitId && id === 'TOL-602') kimCam.set(hitId, { luc: gio, x: dirX, z: dirZ, day: 0 });
    if (hitId) { trung = { id: hitId, luc: gio, x: dirX, z: dirZ, den: cho.den }; vfx.phat('creature:struck', id, null, cho.den); }
  });
  // 1 lúc bắn, về 0 sau giay.
  const conLai = (giay) => (ban && giay > 0 ? Math.max(0, 1 - (gio - ban.luc) / giay) : 0);
  // Người xoay mất tới 0,15 giây, đạn thì ra ngay: súng chỉ theo hướng bắn, không chờ thân.
  // Đang dùng thì nòng nâng thẳng theo hướng bắn, thôi dùng 0,25 giây thì về dáng cầm chúc xuống.
  let lucDung = -9;
  const ngam = (pl) => {
    if (ban && gio - ban.luc < 0.2) return { ...pl, faceX: ban.x, faceZ: ban.z, thang: 1 };
    const thang = Math.max(0, 1 - (gio - lucDung) / 0.25);
    return thang > 0 && gio >= lucDung ? { ...pl, thang } : pl;
  };
  return {
    ngam,
    phut: nguoi.phut,
    /** Cho model biết cách cầm món 3D (vu-khi.mjs): món gì, đang dùng không, vừa bắn không, súng thụt về bao nhiêu, chỉ hướng nào. */
    tay3d(pl, giat) {
      const kich = pl.hold?.type === 'socket'; // Bộ kích nguồn không nằm trong ô, chỉ đưa ra lúc đang kích trụ
      const [ma, h] = [kich ? 'TOL-401' : dungCuCam(ctx), ngam(pl)];
      const vuaBan = !!ban && ban.ma === ma && gio - ban.luc < 0.6;
      return { ma, bac: ctx.game?.equipment?.[ma], dung: kich || !!pl.aiming || vuaBan || h.thang > 0, ban: vuaBan && gio - ban.luc < 0.2, giat: giat * 0.35, x: h.faceX, z: h.faceZ, quay: ctx.gear?.mining?.nodeId && !calm() ? gio * 22 : 0 }; // báng tì vào vai nên chỉ thụt một phần, phần còn lại là thân ngả
    },
    /** Rung màn hình lúc này, px: phát vừa bắn, trúng đòn nặng, boss đổi pha. */
    rung: () => Math.max(calm() ? 0 : (ban?.so.ShakePx ?? 0) * conLai(ban?.so.ShakeTime), vfx.rung() * 108),
    giuHinh: vfx.giuHinh,
    /** Chùm tia trắng ở chỗ đạn vừa ăn vào con id (Scrapmaw, GD-165). */
    tia(id) { if (trung?.id === id) vfx.phat('boss:trung', 'BS-1', null, { x: ctx.player.x, z: ctx.player.z, h: trung.den.h }, trung.den); },
    /** Con vừa trúng đạn xê theo hướng bắn rồi trả lại: { x, z } theo phần của HitShift, null là không xê. */
    xe(id, giay) {
      if (trung?.id !== id) return null;
      const k = 1 - (gio - trung.luc) / giay;
      return k > 0 ? { x: trung.x * k, z: trung.z * k } : null;
    },
    /** Gọi đầu mỗi khung. Trả quãng súng thụt về (u). */
    nhip(time) {
      gio = time;
      if (ctx.gear?.mining?.nodeId || (ctx.gear?.beam && ctx.gear.beam.state !== 'idle') || (ban && time - ban.luc < 0.2)) lucDung = time;
      if (ban && (time - ban.luc > 0.6 || time < ban.luc)) ban = null;
      if (trung && (time - trung.luc > 0.6 || time < trung.luc)) trung = null;
      if (ban) return (ban.so.GunKick ?? 0) * conLai(ban.so.GunTime);
      return ctx.gear?.mining?.nodeId && !calm() ? 0.03 + 0.03 * Math.sin(time * 60) : 0;
    },
    /** Đĩa cưa đang quay của Salvage Cutter, null là không quay. */
    cua(time) {
      // shortcut: cưa bậc 2 dùng hình phẳng không quay, thêm TOL-606_b2_dia và _than khi Art cắt rời.
      if (!ctx.gear?.mining?.nodeId || dungCuCam(ctx) !== 'TOL-606' || ctx.game?.equipment?.['TOL-606'] >= 2) return null;
      const [dia, than] = [hinh('TOL-606_dia'), hinh('TOL-606_than')];
      return dia && than ? { dia, than, goc: calm() ? 0 : -time * 22 } : null;
    },
    /** Hiệu ứng nằm dưới người và con vật. Gọi trước ve() trong cùng khung. */
    veDuoi(g, cam, time) {
      vfx.khung(cam, time);
      if (ctx.render) ctx.render.denTam = vfx.den(); // GD-120, đặt trước lúc phủ sáng
      if (cua) capNguon(cua);
      cua = null;
      canhVat.ngoai(g, ctx.game && ctx.player, time, Math.max(0, time - gioVe));
      song.duoi(g, cam, time);
      vfx.ve(g, 'Under');
    },
    /** Trong trạm và ở cảng không có súng: chỉ vẽ hiệu ứng của cảnh. */
    veCanh(g, cam, time) {
      vfx.khung(cam, time, ctx.game?.where ?? 'station');
      if (ctx.render) ctx.render.denTam = vfx.den();
      canhVat.trong(time);
      vfx.ve(g, 'Under');
      vfx.ve(g, 'Over');
    },
    ve(g, cam, pl, time) {
      const k = 108 * cam.scale();
      const huongMan = (o) => { const [a, b] = [cam.toScreen(0, 0, 0), cam.toScreen(o.x, o.z, 0)]; return Math.atan2(b.y - a.y, b.x - a.x); };
      const kim = hinh('TOL-602_kim');
      for (const [id, o] of kimCam) {
        const c = (ctx.creatures ?? []).find((v) => v.id === id);
        if (c?.state !== 'stasis' && time - o.luc < 0.1 && time >= o.luc) continue; // lệnh Tê liệt tới sau phát bắn một nhịp
        if (c?.state !== 'stasis') {
          if (c && o.day) vfx.phat('stasis:end', 'TOL-602', null, { x: c.x, z: c.z, h: giuaThan(c) });
          kimCam.delete(id);
          continue;
        }
        const giua = { x: c.x, z: c.z, h: giuaThan(c) };
        o.day = Math.max(o.day, c.stasisTime ?? 0);
        vfx.giu(g, 'stasis:hold', 'TOL-602', null, giua, giua, Math.max(0, time - gioVe), { r: c.radius * k, con: o.day ? c.stasisTime / o.day : 1, tuoi: time - o.luc });
        const p = cam.toScreen(c.x, c.z, 0.5);
        const goc = huongMan(o);
        if (kim) veKim(g, kim, p.x - Math.cos(goc) * c.radius * 0.8 * k, p.y - Math.sin(goc) * c.radius * 0.8 * k, goc, k);
      }
      const tru = pl?.hold?.type === 'socket' && ctx.map?.doors?.find((d) => d.id === pl.hold.targetId)?.socket;
      if (tru) vfx.giu(g, 'socket:hold', 'TOL-401', null, kep(tru, -1), kep(tru, 1), Math.max(0, time - gioVe));
      song.tren(g, cam);
      nguoi.ve(g, cam, pl, time, Math.max(0, time - gioVe));
      const dau = pl && dauDungCu(cam, ngam(pl), dungCuCam(ctx));
      if (dau) sung(g, cam, pl, dau, time);
      vfx.ve(g, 'Over');
    },
  };
}

// ---- Chuyển động riêng của từng loài: hình tĩnh, code lo phần sống động. Trôi lên xuống nằm ở dap-denh.mjs.
// time là giờ riêng của con vật, canh là phần co ngang lúc vỗ cánh. Trả { dx, dy, xoay, sx, sy, uon } tính theo u và radian. ----
const DUNG_YEN = { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1, uon: 0, pha: 0 };
export function nhipLoai(c, time, calm = false, canh = 0.12) {
  if (calm || c.state === 'stasis') return DUNG_YEN;
  let h = 0;
  for (const ch of String(c.id)) h = (h * 31 + ch.charCodeAt(0)) % 997;
  const t = time + h * 0.13; // mỗi con lệch nhịp
  const nhanh = c.state === 'flee' || c.state === 'attack' ? 1.7 : 1;
  const ra = { ...DUNG_YEN };
  if (c.speciesId === 'DL-G01') { // Driftmoth đập cánh
    ra.sx = 1 - canh * Math.abs(Math.sin(t * 7 * nhanh));
  } else if (c.speciesId === 'DL-G02') { // Skitter Ray lượn
    ra.sy = 1 + Math.sin(t * 4.4 * nhanh) * 0.07;
  } else if (c.speciesId === 'DL-G04') { // Sting Krill giật từng cú
    const nhip = (t * 1.6 * nhanh) % 1;
    const giat = nhip < 0.18 ? Math.sin((nhip / 0.18) * Math.PI) : 0;
    ra.xoay = giat * 0.16;
    ra.sx = 1 - giat * 0.1;
  } else if (c.speciesId === 'DL-G05') { // Arc Eel uốn dọc thân
    ra.uon = 0; // dải uốn của tấm khớp lo phần uốn: uốn thêm cả tấm thì mép thân răng cưa (Art, GDM)
    ra.pha = t * 5 * nhanh;
  }
  if (c.attack?.phase === 'telegraph') ra.dx = Math.sin(time * 55) * 0.03;
  return ra;
}
