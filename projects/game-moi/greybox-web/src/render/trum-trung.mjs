// Hình Scrapmaw lúc trúng đòn (GD-165) và lúc đâm vách (GD-164). Chỉ chỉnh phần hình, vùng va chạm và cú dội do boss.mjs lo.
import { MAU } from './mau.mjs';
import { daiTrongPhong } from './tay.mjs';
import { raySolid } from '../gear/geometry.mjs';

const CACH_CHOP = 0.34; // không quá ba chớp mỗi giây trên một bộ phận
/** Độ trắng của bộ phận vừa mất máu: 85% trong 0,06 giây rồi tắt trong 0,1 giây. */
export const mucChop = (t) => (t >= 0 && t < 0.16 ? 0.85 * Math.min(1, (0.16 - t) / 0.1) : 0);

const VACH = 'scrapmaw_charge_wall';
const GIU = 0.08; // giây hình còn dính vách trong lúc thân đã dội
const NHA = 0.22; // rồi nhả về theo thân
const TOI_DA = 3; // u, hình xê nhiều nhất
const DAU_R = 1; // u, nửa bề ngang đầu
const LUI = 0.4; // u, hình lùi lúc hãm (GD-167)
const kep = (v) => Math.max(0, Math.min(1, v));

// Rời tổ (GD-167). doi: giây từ lúc vỡ tổ. Tấm pha 2 hiện ở giây 1,2: rơi từ trên xuống trong 0,3 giây và bung quá cỡ 1,15, gầm, rồi về cỡ thật trước giây 2.
const muot = (k) => kep(k) * kep(k) * (3 - 2 * kep(k));
export const bung = (doi) => ({ to: doi < 1.5 ? 0.8 + 0.35 * muot((doi - 1.2) / 0.3) : 1.15 - 0.15 * muot((doi - 1.85) / 0.15), cao: 1.3 * (1 - kep((doi - 1.2) / 0.3) ** 2) });

/** Bóng loang ra ở chỗ sắp đáp, trước khi thân chạm sàn. */
export function veBongBung(g, cam, x, z, doi) {
  const to = muot((doi - 0.5) / 0.9);
  const dam = 0.55 * to * (1 - muot((doi - 1.6) / 0.4));
  if (dam <= 0) return;
  const r = 0.4 + 2.4 * to;
  g.beginPath();
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const k = r * (1 + 0.12 * Math.sin(a * 5 + 1)); // mép loang, không tròn đều
    const p = cam.toScreen(x + Math.cos(a) * k, z + Math.sin(a) * k, 0);
    g[i ? 'lineTo' : 'moveTo'](p.x, p.y);
  }
  g.closePath();
  g.globalAlpha = dam;
  g.fillStyle = MAU.ink;
  g.fill();
  g.globalAlpha = 1;
}

// Bộ phận chớp cùng lõi khi vỏ mở (GD-165). Ngực và hai nửa vỏ là một nhóm.
const NHOM = [['dau'], ['than'], ['dot1', 'duoi1', 'duoi2', 'duoi3'], ['c1Goc', 'c1Khuyu', 'c1Mong'], ['c2Goc', 'c2Khuyu', 'c2Mong'], ['c3Goc', 'c3Khuyu', 'c3Mong'], ['voT', 'voP']];
const NGUC = NHOM.at(-1);
const nhomCua = (ten) => (ten === 'khoang' ? NGUC : NHOM.find((n) => n.includes(ten)));

/**
 * Nhóm bộ phận tia chạm đầu tiên trên đường từ người bắn vào ngực. tu: người bắn, px của rig tính từ điểm neo.
 * Lấy hình bầu dục trong ô của từng bộ phận lúc nghỉ, chỗ chồng nhau thì lớp trên cùng.
 */
export function boCham(rig, tu) {
  const [nx, ny] = rig.khung.neo;
  const ds = rig.boPhan.filter((b) => nhomCua(b.ten)).map((b) => ({
    ten: b.ten, z: b.z, x: b.dat[0] + b.o[2] / 2 - nx, y: b.dat[1] + b.o[3] / 2 - ny, rx: b.o[2] / 2, ry: b.o[3] / 2,
  })).sort((p, q) => q.z - p.z);
  const nguc = ds.find((b) => b.ten === 'khoang');
  if (!nguc) return NGUC;
  const [dx, dy] = [tu[0] - nguc.x, tu[1] - nguc.y];
  const dai = Math.hypot(dx, dy);
  for (let d = Math.min(dai, 540); d > 0; d -= 4) { // 540 px: tới đầu càng của tấm phase 2
    const [x, y] = [nguc.x + (dx / dai) * d, nguc.y + (dy / dai) * d];
    const b = ds.find((v) => ((x - v.x) / v.rx) ** 2 + ((y - v.y) / v.ry) ** 2 <= 1);
    if (b) return nhomCua(b.ten);
  }
  return NGUC;
}

export function createTrumTrung() {
  const mau = new Map(); // id -> { hp, luc: lúc bắt đầu chớp }
  let events = null;
  let dam = null; // cú đâm vừa xong { x, z, noi, luc, off }
  let moCu = false;
  let khepLuc = -9;
  let cham = { luc: -9, bo: [] }; // giữ nguyên bộ phận suốt một nhịp chớp
  let lui = null; // cú hãm đang chạy { k, huong }: hình lùi lại cho thấy rõ là chưa chạm vách

  const phong = (ctx, x, z) => ctx.map.zones?.find((v) => x >= v.minX && x <= v.maxX && z >= v.minZ && z <= v.maxZ);
  const tru = (ctx) => ctx.map.solids?.find((s) => s.id === 'CINDER:CORE');
  // Khoảng từ mép thân tới vách hoặc trụ theo hướng lao.
  const khe = (ctx, cr, ux, uz) => {
    const den = daiTrongPhong(30, phong(ctx, cr.x, cr.z), cr.x, cr.z, Math.atan2(uz, ux));
    const t = tru(ctx) ? raySolid(tru(ctx), cr.x, cr.z, ux, uz) : null;
    const noi = t !== null && t < den ? 'tru' : 'vach';
    return { gap: Math.max(0, (noi === 'tru' ? t : den) - cr.radius), noi };
  };
  // Pháp tuyến đi vào vách: đâm xiên 10 tới 15 độ thì đầu vẫn ngoặt thẳng vào.
  const phapTuyen = (ctx, x, z, noi) => {
    const s = noi === 'tru' && tru(ctx);
    if (s) { const d = Math.hypot(s.x - x, s.z - z) || 1; return [(s.x - x) / d, (s.z - z) / d]; }
    const p = phong(ctx, x, z);
    if (!p) return [1, 0];
    const [dx, dz] = [Math.min(x - p.minX, p.maxX - x), Math.min(z - p.minZ, p.maxZ - z)];
    return dx < dz ? [x - p.minX < p.maxX - x ? -1 : 1, 0] : [0, z - p.minZ < p.maxZ - z ? -1 : 1];
  };
  // Hướng n trên màn (đơn vị, y xuống).
  const tren = (cam, x, z, [nx, nz]) => {
    const [a, b] = [cam.toScreen(x, z, 0), cam.toScreen(x + nx, z + nz, 0)];
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return [(b.x - a.x) / d, (b.y - a.y) / d];
  };

  return {
    /** Gọi mỗi khung cho thân và từng xúc tu. Chỉ mất máu mới trắng: muc là độ trắng, mat: khung này vừa mất máu. */
    trung(id, hp, time, giam) {
      const cu = mau.get(id) ?? { hp, luc: -9 };
      const mat = hp < cu.hp;
      mau.set(id, { hp, luc: mat && time - cu.luc >= CACH_CHOP ? time : cu.luc });
      return { muc: mucChop(time - mau.get(id).luc) * (giam ? 0.5 : 1), mat };
    },

    /** Bộ phận chớp cùng lõi trong nhịp chớp đang chạy. */
    bo(rig, cam, cr, nguoi, lat, fly) {
      const luc = mau.get(cr.id)?.luc ?? -9;
      if (luc !== cham.luc) {
        const [a, b] = [cam.toScreen(cr.x, cr.z, fly), cam.toScreen(nguoi.x, nguoi.z, fly)];
        const k = rig.pxPerU / (108 * cam.scale());
        cham = { luc, bo: boCham(rig, [(b.x - a.x) * k * (lat ? -1 : 1), (b.y - a.y) * k]) };
      }
      return cham.bo;
    },

    /** Trước khi chọn dáng. vuaDam: đang dồn người vào vách. ham: 0 đến 1, càng phóng ra chống lúc sắp tới vách của cú hãm. */
    truoc(ctx, cr, time) {
      if (ctx.events && ctx.events !== events) {
        events = ctx.events;
        events.on('boss:vach', (o) => { dam = { ...o, luc: null, off: null }; });
      }
      if (dam) dam.luc ??= time;
      if (dam && !(time - dam.luc >= 0 && time - dam.luc < GIU + NHA)) dam = null;
      const a = cr.attack;
      let ham = 0;
      lui = null;
      // Cú hãm: 1,5 u cuối trước chỗ dừng (WallStopGap) thì càng phóng ra, và giữ thêm 0,25 giây sau khi dừng.
      if (a && a.name !== VACH && a.name.startsWith('scrapmaw_charge') && (a.phase === 'active' || (a.phase === 'recover' && a.t < 0.6))) {
        const goc = (a.dirDeg * Math.PI) / 180;
        const dung = ctx.c1?.AttackPattern?.find((p) => p.AttackPatternID === a.name)?.WallStopGap ?? 0;
        const sat = kep(1 - (khe(ctx, cr, Math.cos(goc), Math.sin(goc)).gap - dung) / 1.5);
        if (a.phase === 'active' || a.t < 0.25) ham = sat;
        const k = sat * (a.phase === 'active' ? 1 : kep((0.6 - a.t) / 0.35)); // thả dần, không nhảy
        if (k > 0) lui = { k, huong: [Math.cos(goc), Math.sin(goc)] };
      }
      return { vuaDam: !!dam, ham };
    },

    /** Sau khi có góc khớp: sửa goc tại chỗ, trả độ dời và độ dồn của cả hình { dx, dy, sx, sy } theo u. */
    sau(ctx, cam, cr, rig, goc, { dang, time, lat, giam, fly }) {
      const ra = { dx: 0, dy: 0, sx: 1, sy: 1 };
      const cong = (ten, them) => { goc[ten] = [0, 1, 2, 3].map((i) => (goc[ten]?.[i] ?? (i === 1 ? 1 : 0)) + (them[i] ?? 0)); };
      const lat1 = lat ? -1 : 1;
      const a = cr.attack;
      // Đang lao tới (k tăng dần trong 1,2 u cuối) hoặc vừa đâm.
      let toi = null;
      if (dam) {
        const n = phapTuyen(ctx, dam.x, dam.z, dam.noi);
        const t = time - dam.luc;
        toi = { n, x: dam.x, z: dam.z, tam: [dam.x - n[0] * cr.radius, dam.z - n[1] * cr.radius], k: t < GIU ? 1 : kep(1 - (t - GIU) / NHA), t };
      } else if (a?.phase === 'active' && a.name === VACH) {
        const g = (a.dirDeg * Math.PI) / 180;
        const [ux, uz] = [Math.cos(g), Math.sin(g)];
        const { gap, noi } = khe(ctx, cr, ux, uz);
        const [x, z] = [cr.x + ux * (cr.radius + gap), cr.z + uz * (cr.radius + gap)];
        const k = kep(1 - gap / 1.2);
        if (k > 0) toi = { n: phapTuyen(ctx, x, z, noi), x, z, tam: [cr.x, cr.z], k, t: -1 };
      }
      const dau = rig?.boPhan.find((b) => b.ten === 'dau');
      if (toi && dau) {
        const u = 108 * cam.scale();
        const [sx, sy] = tren(cam, toi.x, toi.z, toi.n);
        // Đầu trong tấm nằm đâu so với tâm hình, u.
        const hx = ((dau.dat[0] + dau.o[2] / 2 - rig.khung.neo[0]) / rig.pxPerU) * lat1;
        const hy = (dau.dat[1] + dau.o[3] / 2 - rig.khung.neo[1]) / rig.pxPerU;
        if (!toi.off || !dam?.off) {
          const [goc0, cham] = [cam.toScreen(...toi.tam, fly), cam.toScreen(toi.x, toi.z, fly + 0.6)];
          toi.off = [(cham.x - goc0.x) / u - sx * DAU_R - hx, (cham.y - goc0.y) / u - sy * DAU_R - hy];
          if (dam) dam.off = toi.off;
        }
        const off = dam?.off ?? toi.off;
        // Thân đã dội mà hình còn dính vách: bù đúng quãng thân vừa đi.
        const [p, q] = [cam.toScreen(...toi.tam, fly), cam.toScreen(cr.x, cr.z, fly)];
        let dx = off[0] + (p.x - q.x) / u;
        let dy = off[1] + (p.y - q.y) / u;
        const dai = Math.hypot(dx, dy);
        if (dai > TOI_DA) { dx *= TOI_DA / dai; dy *= TOI_DA / dai; }
        ra.dx = dx * toi.k;
        ra.dy = -dy * toi.k;
        cong('dau', [22 * sx * lat1 * toi.k, 0, 14 * sx * lat1 * toi.k, 14 * sy * toi.k]); // đầu ngoặt và rướn vào vách
        if (!giam && toi.t >= 0 && toi.t < 0.2) { // thân dồn lại theo hướng đâm
          const k = 1 - toi.t / 0.2;
          const ngang = Math.abs(sx) > Math.abs(sy);
          ra.sx = 1 + (ngang ? -0.18 : 0.1) * k;
          ra.sy = 1 + (ngang ? 0.1 : -0.18) * k;
        }
      }
      if (lui && !toi) {
        const [sx, sy] = tren(cam, cr.x, cr.z, lui.huong);
        ra.dx = -sx * LUI * lui.k;
        ra.dy = sy * LUI * lui.k;
      }
      // Hết lộ: nửa giây cuối hai mảnh vỏ rung báo sắp khép, khép xong lắc đầu.
      const { exposed, exposedTime } = ctx.boss;
      if (moCu && !exposed) khepLuc = time;
      moCu = !!exposed;
      if (dang === 'troi' && ctx.player) { // rình: đầu bám theo người (GD-167)
        const [p, q] = [cam.toScreen(cr.x, cr.z, fly), cam.toScreen(ctx.player.x, ctx.player.z, fly)];
        const d = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        const [ux, uy] = [(q.x - p.x) / d, (q.y - p.y) / d];
        cong('dau', [-10 * uy, 0, 10 * ux * lat1, 10 * uy]);
      }
      if (giam) return ra;
      if (dang === 'mo' && exposed && exposedTime < 0.5) { const r = 5 * Math.sin(time * 55); cong('voT', [r]); cong('voP', [-r]); }
      const lac = (time - khepLuc) / 0.4;
      if (lac >= 0 && lac < 1) cong('dau', [12 * Math.sin(time * 28) * (1 - lac)]);
      return ra;
    },
  };
}
