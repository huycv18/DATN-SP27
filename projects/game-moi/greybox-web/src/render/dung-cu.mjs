// Dụng cụ trên tay, tia và tia lửa lúc dùng, mảnh văng khi node vỡ. Chỉ đọc ctx, không đổi mô phỏng.
import { MAU } from './mau.mjs';
import { path } from './khoi.mjs';
import { banTay } from './nguoi.mjs';

const CAO = 0.74; // u, độ cao của bàn tay lúc duỗi ra cầm
const CO = 1; // thu nhỏ hình dụng cụ cho vừa người cao 1 u
const TIA = { 'TOL-601': '#50DCFF', 'TOL-602': '#C79BFF', 'TOL-603': '#FFE65A', 'TOL-604': '#FFD27A', 'TOL-605': '#FF9A3C', 'TOL-606': '#E8F27A' }; // vật cảnh
const GIAY_BAN = 0.12;
const GIAY_VO = 0.5;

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

/** Đầu dụng cụ trên màn: nơi tia bắt đầu. */
export function dauDungCu(cam, pl) {
  const h = huong(cam, pl);
  const k = 108 * cam.scale();
  return { x: h.a.x + h.x * 0.36 * k, y: h.a.y + h.y * 0.36 * k };
}

/** Hình dụng cụ xoay theo hướng mặt. Hình gốc quay sang trái. giat: u, súng thụt về phía người. */
export function veTayCam(g, cam, pl, entry, giat = 0) {
  const h = huong(cam, pl);
  const k = 108 * cam.scale();
  const s = (k / entry.pxPerU) * CO;
  g.save();
  g.translate(h.a.x + h.x * (0.1 - giat) * k, h.a.y + h.y * (0.1 - giat) * k);
  g.rotate(Math.atan2(h.y, h.x) + Math.PI);
  if (h.x > 0) g.scale(1, -1); // quay sang phải thì lật để báng vẫn nằm dưới
  g.drawImage(entry.img, (-entry.img.width * s) / 2, (-entry.img.height * s) / 2, entry.img.width * s, entry.img.height * s);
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

// Đầu nòng: chớp hình sao trong khoảng một khung, rồi vài hạt văng về hướng bắn.
function loeNong(g, cam, pl, dau, ban, t, k) {
  const [a, b] = [cam.toScreen(pl.x, pl.z, 0), cam.toScreen(pl.x + ban.x, pl.z + ban.z, 0)];
  const goc = Math.atan2(b.y - a.y, b.x - a.x);
  g.fillStyle = TIA[ban.ma] ?? MAU.star;
  const manh = 0.6 + 6 * (ban.so.GunKick ?? 0); // súng giật mạnh thì chớp to
  if (t < 0.035) {
    path(g, Array.from({ length: 10 }, (_, i) => { const r = (i % 2 ? 0.07 : i === 0 ? 0.34 : 0.2) * k * manh; const c = goc + (i * Math.PI) / 5; return [dau.x + Math.cos(c) * r, dau.y + Math.sin(c) * r]; }));
    g.fill();
  }
  for (let i = 0; i < 6; i++) {
    const c = goc + (i - 2.5) * 0.16;
    const xa = (0.15 + (2.2 + (i % 3) * 0.8) * t) * k * manh;
    const s = 0.05 * k * (1 - t / 0.25);
    g.globalAlpha = 1 - t / 0.25;
    g.fillRect(dau.x + Math.cos(c) * xa - s / 2, dau.y + Math.sin(c) * xa - s / 2, s, s);
  }
  g.globalAlpha = 1;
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

/** Hiệu ứng nhớ qua các khung: phát bắn vừa rồi và node vừa vỡ. calm: Giảm chuyển động. */
export function createDungCu(ctx, { calm }) {
  let ban = null; // phát vừa bắn { luc, ma, so, x, z }: so là dòng RecoilProfile, x z là hướng bắn
  let trung = null; // con vừa trúng { id, luc, x, z }
  let vo = []; // { x, z, luc }
  let gio = 0;
  ctx.events.on('node:done', ({ nodeId } = {}) => {
    const n = ctx.map?.nodes?.find((o) => o.id === nodeId);
    if (n?.kind === 'Node') vo.push({ x: n.x, z: n.z, luc: gio });
  });
  ctx.events.on('gear:shot', ({ id, dirX, dirZ, hitId } = {}) => {
    ban = { luc: gio, ma: id, so: ctx.c1?.RecoilProfile?.find((r) => r.RecoilProfileID === id) ?? {}, x: dirX, z: dirZ };
    if (hitId) trung = { id: hitId, luc: gio, x: dirX, z: dirZ };
  });
  // 1 lúc bắn, về 0 sau giay.
  const conLai = (giay) => (ban && giay > 0 ? Math.max(0, 1 - (gio - ban.luc) / giay) : 0);
  return {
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
      vo = vo.filter((v) => time - v.luc < GIAY_VO && time >= v.luc);
      if (ban) return (ban.so.GunKick ?? 0) * conLai(ban.so.GunTime);
      return ctx.gear?.mining?.nodeId && !calm() ? 0.03 + 0.03 * Math.sin(time * 60) : 0;
    },
    ve(g, cam, pl, time, tam) {
      const k = 108 * cam.scale();
      const dau = pl && dauDungCu(cam, pl);
      const node = ctx.gear?.mining?.nodeId && ctx.map.nodes.find((n) => n.id === ctx.gear.mining.nodeId && !n.done);
      if (node && dau) {
        const ma = dungCuCam(ctx);
        const p = cam.toScreen(node.x, node.z, 0.35);
        const L = Math.hypot(p.x - dau.x, p.y - dau.y) || 1;
        const cham = { x: p.x - ((p.x - dau.x) / L) * 0.3 * k, y: p.y - ((p.y - dau.y) / L) * 0.3 * k };
        tia(g, dau, cham, TIA[ma] ?? TIA['TOL-604'], 0.05 * k);
        tiaLua(g, cham, calm() ? 0.3 : time, TIA[ma] ?? TIA['TOL-604'], k);
      }
      if (ban && dau && gio - ban.luc < GIAY_BAN) {
        // Vệt đạn ngắn theo hướng ngắm và chớp ở đầu nòng.
        const L = Math.hypot(tam.x - dau.x, tam.y - dau.y) || 1;
        const d = Math.min(L, 3.2 * k);
        g.globalAlpha = 1;
        tia(g, dau, { x: dau.x + ((tam.x - dau.x) / L) * d, y: dau.y + ((tam.y - dau.y) / L) * d }, TIA[ban.ma] ?? MAU.star, 0.045 * k);
        g.fillStyle = TIA[ban.ma] ?? MAU.star;
        g.beginPath(); g.arc(dau.x, dau.y, 0.09 * k, 0, Math.PI * 2); g.fill();
      }
      if (ban && dau && gio - ban.luc < 0.25) loeNong(g, cam, pl, dau, ban, gio - ban.luc, k);
      for (const v of vo) {
        const t = (time - v.luc) / GIAY_VO;
        const p = cam.toScreen(v.x, v.z, 0.3);
        g.fillStyle = MAU.nodeShard;
        g.globalAlpha = 1 - t;
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4;
          const r = (0.15 + (0.5 + (i % 4) * 0.22) * Math.sqrt(t)) * k;
          const s = 0.07 * k * (1 - t * 0.6);
          g.fillRect(p.x + Math.cos(a) * r - s / 2, p.y + Math.sin(a) * r * 0.7 - s / 2, s, s);
        }
        g.globalAlpha = 1;
      }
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
