// Dụng cụ trên tay, tia và tia lửa lúc dùng. Node vỡ ở vo-node.mjs. Chỉ đọc ctx, không đổi mô phỏng.
import { MAU } from './mau.mjs';
import { path } from './khoi.mjs';
import { banTay } from './nguoi.mjs';
import { createVfx } from './vfx.mjs';
import { FLY, creatureHeight } from './song.mjs';
import { raySolid } from '../gear/geometry.mjs';
import { weaponStats } from '../gear/c1.mjs';

const CAO = 0.74; // u, độ cao của bàn tay lúc duỗi ra cầm
const CO = 1; // thu nhỏ hình dụng cụ cho vừa người cao 1 u
const TIA = { 'TOL-601': '#50DCFF', 'TOL-602': '#C79BFF', 'TOL-603': '#FFE65A', 'TOL-604': '#FFD27A', 'TOL-605': '#FF9A3C', 'TOL-606': '#E8F27A' }; // vật cảnh
const GIAY_BAN = 0.12;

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
const CHUC = Math.tan((14 * Math.PI) / 180); // nòng trên hình chúc xuống 14 độ

/** Đầu dụng cụ trên màn: nơi tia bắt đầu. ma: dụng cụ đang cầm, không có số đo thì lấy ngay trước tay. */
export function dauDungCu(cam, pl, ma) {
  const h = huong(cam, pl);
  const k = 108 * cam.scale();
  const [toi, xuong] = NONG[ma] ? [DAY + NONG[ma] * CO, NONG[ma] * CO * CHUC] : [0.36, 0];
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

// Tia lửa văng quanh một điểm. n tia, mỗi tia một vòng đời riêng theo giờ, không cần nhớ gì.
function tiaLua(g, p, time, mau, k, n = 14) {
  g.lineCap = 'round';
  g.strokeStyle = mau;
  for (let i = 0; i < n; i++) {
    const t = (time * 2.6 + i / n) % 1;
    const a = i * 2.4 + Math.floor(time * 2.6 + i / n) * 1.7;
    const r0 = (0.08 + t * 0.55) * k;
    const r1 = r0 + 0.2 * (1 - t) * k;
    g.globalAlpha = 1 - t;
    g.lineWidth = Math.max(2, 0.055 * k * (1 - t));
    g.beginPath();
    g.moveTo(p.x + Math.cos(a) * r0, p.y + Math.sin(a) * r0 * 0.7 - t * 0.12 * k);
    g.lineTo(p.x + Math.cos(a) * r1, p.y + Math.sin(a) * r1 * 0.7 - t * 0.12 * k);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineCap = 'butt';
}

// Salvage Cutter: tia lửa phụt ngược thành quạt, goc là hướng phụt trên màn.
function quatLua(g, p, time, mau, k, goc) {
  g.lineCap = 'round';
  for (let i = 0; i < 20; i++) {
    const t = (time * 3.4 + i * 0.618) % 1;
    const a = goc + ((((i * 0.755) % 1) - 0.5) * 1.3);
    const [r0, r1] = [t * 1.1 * k, (t * 1.1 + 0.22 * (1 - t)) * k];
    const roi = t * t * 0.45 * k;
    g.globalAlpha = 1 - t;
    g.strokeStyle = i % 3 ? mau : '#FFFFFF'; // vật cảnh
    g.lineWidth = Math.max(1.5, 0.045 * k * (1 - t));
    path(g, [[p.x + Math.cos(a) * r0, p.y + Math.sin(a) * r0 * 0.8 + roi], [p.x + Math.cos(a) * r1, p.y + Math.sin(a) * r1 * 0.8 + roi]]);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineCap = 'butt';
}

// Vết cắt nóng đỏ dài dần theo phần đã cắt (0 tới 1), vuông góc với hướng cưa.
function vetCat(g, p, goc, phan, k) {
  const dai = 0.45 * k * phan;
  const [x, y] = [-Math.sin(goc) * dai, Math.cos(goc) * dai];
  g.lineCap = 'round';
  for (const [mau, day] of [['#18181C', 0.09], ['#FF7A2C', 0.05], ['#FFE9B0', 0.02]]) { // vật cảnh
    g.strokeStyle = mau;
    g.lineWidth = day * k;
    path(g, [[p.x - x, p.y - y], [p.x + x, p.y + y]]);
    g.stroke();
  }
  g.lineCap = 'butt';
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

// Tia điện chạy quanh thân con đang tê liệt.
function tiaQuanh(g, x, y, r, time, mau, day) {
  g.strokeStyle = mau;
  g.lineWidth = day;
  const nhip = Math.floor(time * 12);
  for (let c = 0; c < 2; c++) {
    const dau = c * Math.PI + nhip * 0.9;
    g.beginPath(); // path() khép kín hình, ở đây cần đường hở
    for (let i = 0; i < 7; i++) {
      const a = dau + i * 0.28;
      const q = r * (1 + 0.16 * Math.sin(i * 7.3 + nhip * 3.1 + c));
      g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.75);
    }
    g.stroke();
  }
}

function tia(g, a, b, mau, day) {
  g.lineCap = 'round';
  for (const [c, w, alpha] of [[mau, day * 2.6, 0.25], [mau, day, 0.9], ['#FFFFFF', day * 0.4, 0.9]]) { // vật cảnh
    g.globalAlpha = alpha;
    g.strokeStyle = c;
    g.lineWidth = w;
    path(g, [[a.x, a.y], [b.x, b.y]]);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineCap = 'butt';
}

const giuaThan = (c) => FLY + creatureHeight(c) / 2;
const laDa = (s) => s.kind === 'Asteroid' || s.kind === 'Shatterline' || ['bank', 'rim'].includes(s.group);
/** Chỗ phát bắn dừng lại: { x, z, h, ket }, ket là Flesh, Metal, Rock hay Miss. Chỉ để vẽ, mô phỏng đã tính trúng rồi. */
export function choTrung(ctx, { id, dirX, dirZ, hitId }) {
  const p = ctx.player;
  const c = hitId && (ctx.creatures ?? []).find((v) => v.id === hitId);
  if (c) {
    const [dx, dz] = [p.x - c.x, p.z - c.z];
    const r = (c.radius * 0.6) / (Math.hypot(dx, dz) || 1);
    const vo = c.part === 'anchor' || (c.part === 'body' && !ctx.boss?.exposed); // vỏ Scrapmaw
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
export function createDungCu(ctx, { calm, hinh = () => null }) {
  const kimCam = new Map(); // id con trúng Stasis Gun -> { luc, goc }: kim cắm tới khi nó tỉnh
  let ban = null; // phát vừa bắn { luc, ma, so, x, z }: so là dòng RecoilProfile, x z là hướng bắn
  let trung = null; // con vừa trúng { id, luc, x, z }
  let gio = 0;
  const vfx = createVfx(ctx, { calm });
  let cho = null; // phát vừa bắn, chờ khung vẽ tới để biết đầu nòng ở đâu
  let [het, nac, gioVe] = [false, -1, 0]; // đã báo hết đạn, số bước của phản hồi bắt cuối cùng đã vẽ, giờ khung trước
  let giu = null; // chỗ con vật đang bị kéo ở khung trước { id, x, z, h }
  // Những gì đang diễn ra ở súng, đọc từ ctx mỗi khung.
  function sung(g, cam, pl, dau, time) {
    const dt = Math.max(0, time - gioVe);
    gioVe = time;
    const nong = vfx.tuMan(dau, CAO);
    if (cho) vfx.phat('gear:shot', cho.id, cho.den.ket, nong, cho.den);
    cho = null;
    const hetDan = ctx.gear?.notice === 'hết đạn';
    if (hetDan && !het) vfx.phat('gear:empty', dungCuCam(ctx), null, nong);
    het = hetDan;
    const tia = ctx.gear?.beam;
    const c = tia && tia.state !== 'idle' && (ctx.creatures ?? []).find((v) => v.id === tia.targetId);
    for (const f of ctx.gear?.feedback ?? []) {
      if (f.tick <= nac || f.id !== giu?.id) continue;
      nac = f.tick;
      vfx.phat(`beam:${f.kind}`, 'TOL-601', null, nong, giu);
    }
    if ((ctx.gear?.tick ?? 0) < nac) nac = -1; // chuyến mới đếm lại từ đầu
    giu = c ? { id: c.id, x: c.x, z: c.z, h: giuaThan(c) } : null;
    if (!c) return;
    const tuot = tia.state === 'slipping';
    vfx.giu(g, 'beam:hold', 'TOL-601', tuot ? 'Slip' : 'Firm', nong, giu, dt, { cang: tia.progress, long: tuot ? 0.35 + 0.65 * (1 - tia.grace / (tia.graceMax || 1)) : 0 });
  }
  ctx.events.on('gear:shot', ({ id, dirX, dirZ, hitId } = {}) => {
    cho = { id, den: choTrung(ctx, { id, dirX, dirZ, hitId }) };
    ban = { luc: gio, ma: id, so: ctx.c1?.RecoilProfile?.find((r) => r.RecoilProfileID === id) ?? {}, x: dirX, z: dirZ };
    if (hitId && id === 'TOL-602') kimCam.set(hitId, { luc: gio, x: dirX, z: dirZ });
    if (hitId) trung = { id: hitId, luc: gio, x: dirX, z: dirZ };
  });
  // 1 lúc bắn, về 0 sau giay.
  const conLai = (giay) => (ban && giay > 0 ? Math.max(0, 1 - (gio - ban.luc) / giay) : 0);
  // Người xoay mất tới 0,15 giây, đạn thì ra ngay: súng chỉ theo hướng bắn, không chờ thân.
  const ngam = (pl) => (ban && gio - ban.luc < 0.2 ? { ...pl, faceX: ban.x, faceZ: ban.z } : pl);
  return {
    ngam,
    /** Rung màn hình của phát vừa bắn, px. */
    rung: () => (calm() ? 0 : (ban?.so.ShakePx ?? 0) * conLai(ban?.so.ShakeTime)),
    /** Con vừa trúng đạn xê theo hướng bắn rồi trả lại: { x, z } theo phần của HitShift, null là không xê. */
    xe(id, giay) {
      if (trung?.id !== id) return null;
      const k = 1 - (gio - trung.luc) / giay;
      return k > 0 ? { x: trung.x * k, z: trung.z * k } : null;
    },
    /** Gọi đầu mỗi khung. Trả quãng súng thụt về (u). */
    nhip(time) {
      gio = time;
      if (ban && (time - ban.luc > 0.6 || time < ban.luc)) ban = null;
      if (trung && (time - trung.luc > 0.6 || time < trung.luc)) trung = null;
      if (ban) return (ban.so.GunKick ?? 0) * conLai(ban.so.GunTime);
      return ctx.gear?.mining?.nodeId && !calm() ? 0.03 + 0.03 * Math.sin(time * 60) : 0;
    },
    /** Đĩa cưa đang quay của Salvage Cutter, null là không quay. */
    cua(time) {
      if (!ctx.gear?.mining?.nodeId || dungCuCam(ctx) !== 'TOL-606') return null;
      const [dia, than] = [hinh('TOL-606_dia'), hinh('TOL-606_than')];
      return dia && than ? { dia, than, goc: calm() ? 0 : -time * 22 } : null;
    },
    /** Hiệu ứng nằm dưới người và con vật. Gọi trước ve() trong cùng khung. */
    veDuoi(g, cam, time) { vfx.khung(cam, time); vfx.ve(g, 'Under'); },
    ve(g, cam, pl, time, tam) {
      const k = 108 * cam.scale();
      const huongMan = (o) => { const [a, b] = [cam.toScreen(0, 0, 0), cam.toScreen(o.x, o.z, 0)]; return Math.atan2(b.y - a.y, b.x - a.x); };
      const kim = hinh('TOL-602_kim');
      for (const [id, o] of kimCam) {
        const c = (ctx.creatures ?? []).find((v) => v.id === id);
        if (time - o.luc < GIAY_BAN && time >= o.luc) continue; // kim còn đang bay
        if (!c || c.state !== 'stasis') { kimCam.delete(id); continue; }
        const p = cam.toScreen(c.x, c.z, 0.5);
        tiaQuanh(g, p.x, p.y, (c.radius + 0.15) * k, calm() ? 0 : time, TIA['TOL-602'], 0.03 * k);
        const goc = huongMan(o);
        if (kim) veKim(g, kim, p.x - Math.cos(goc) * c.radius * 0.8 * k, p.y - Math.sin(goc) * c.radius * 0.8 * k, goc, k);
      }
      const dau = pl && dauDungCu(cam, ngam(pl), dungCuCam(ctx));
      const node = ctx.gear?.mining?.nodeId && ctx.map.nodes.find((n) => n.id === ctx.gear.mining.nodeId && !n.done);
      if (node && dau) {
        const ma = dungCuCam(ctx);
        const p = cam.toScreen(node.x, node.z, 0.35);
        const L = Math.hypot(p.x - dau.x, p.y - dau.y) || 1;
        const cham = { x: p.x - ((p.x - dau.x) / L) * 0.3 * k, y: p.y - ((p.y - dau.y) / L) * 0.3 * k };
        tia(g, dau, cham, TIA[ma] ?? TIA['TOL-604'], 0.05 * k);
        if (ma === 'TOL-606') {
          const goc = Math.atan2(p.y - dau.y, p.x - dau.x);
          vetCat(g, cham, goc, node.maxDurability > 0 ? 1 - node.durability / node.maxDurability : 0, k);
          quatLua(g, cham, calm() ? 0.3 : time, TIA[ma], k, goc + Math.PI);
        } else tiaLua(g, cham, calm() ? 0.3 : time, TIA[ma] ?? TIA['TOL-604'], k);
      }
      if (ban?.ma === 'TOL-602' && kim && dau && gio - ban.luc < GIAY_BAN) {
        const L = Math.hypot(tam.x - dau.x, tam.y - dau.y) || 1;
        // Kim bay từ nòng tới con trúng, trượt thì bay hết 6 u.
        const c = trung && trung.luc === ban.luc && (ctx.creatures ?? []).find((v) => v.id === trung.id);
        const den = c ? cam.toScreen(c.x, c.z, 0.5) : { x: dau.x + ((tam.x - dau.x) / L) * 6 * k, y: dau.y + ((tam.y - dau.y) / L) * 6 * k };
        const t = (gio - ban.luc) / GIAY_BAN;
        veKim(g, kim, dau.x + (den.x - dau.x) * t, dau.y + (den.y - dau.y) * t, Math.atan2(den.y - dau.y, den.x - dau.x), k);
      }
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
    ra.uon = 0.05;
    ra.pha = t * 5 * nhanh;
  }
  if (c.attack?.phase === 'telegraph') ra.dx = Math.sin(time * 55) * 0.03;
  return ra;
}
