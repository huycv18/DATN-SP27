// Hiệu ứng của Driftlife và Scrapmaw (GD-121, nhóm C): báo đòn, ra đòn, vết thương, chết, neo, lõi lộ, lõi vỡ.
// Chỉ đọc ctx và báo cho vfx.mjs, số ở VfxProfile.csv. Nền và viền vùng báo đòn vẫn ở song.mjs.
import { FLY, creatureHeight } from './song.mjs';
import { createBossFeedback } from './nhac.mjs';
import { GIAY_CHET, GIAY_LOI_VO } from './khop.mjs';

const TAU = Math.PI * 2;
const NGUONG = [0.7, 0.3]; // phần HP đổi mức thương tích (combat-driftlife.md mục 7)
const TIA = 6; // số tia điện tỏa ra của đòn phóng điện
const KHUC = { x: 86, y: 158, w: 68, h: 88 }; // px, khúc xúc tu đứt trên hình BS-1_NEO-N_broken của Art
const VIEN_KHUC = [[2, 4], [40, 0], [67, 46], [44, 62], [24, 88], [8, 48]];
const CAO_LOI = 0.4; // u, tinh thể trong ngực Scrapmaw
const LECH_LOI = 0.3; // u theo x và ngược z: ở dáng đứng của Art, tinh thể nằm bên phải giữa thân. Dáng khựng thì ở ngay giữa
const CAO_NEO = 0.9; // u

const giua = (c) => ({ x: c.x, z: c.z, h: FLY + creatureHeight(c) / 2 });
const lech = (n) => { const v = Math.sin(n * 91.7) * 9137.3; return v - Math.floor(v) - 0.5; }; // -0,5 tới 0,5
const mucThuong = (c) => NGUONG.filter((n) => c.hp / c.maxHp < n).length;
/** Khóa Result của một đòn: đòn hẹp là Line, ConeShort (vàng), đòn vùng là Circle, Cone (đỏ). Cùng luật với mauDon ở song.mjs. */
export const ketDon = (at) => (at.shape === 'line' ? 'Line' : at.shape === 'circle' ? 'Circle' : at.range > 3 ? 'Cone' : 'ConeShort');

/** Số nhịp đập còn lại của lõi khi còn T giây: 1 nhịp mỗi giây, hai giây cuối nhanh dần tới 3 (trần chớp của phòng). */
export const nhipLoi = (T) => (T >= 2 ? 2 + T : 3 * T - (T * T) / 2);

/** Vạch chạy trong vùng báo đòn, điểm [x, z]. p 0 tới 1, tới 1 là đòn ra. Vòng thì co từ mép vào thân, nón và lao thì chạy từ thân ra mép. */
export function vachBao(at, p, than = 0.3) {
  const a = ((at.dirDeg ?? 0) * Math.PI) / 180;
  const cung = (r, tu, den, n) => Array.from({ length: n + 1 }, (_, i) => { const q = tu + ((den - tu) * i) / n; return [at.x + Math.cos(q) * r, at.z + Math.sin(q) * r]; });
  if (at.shape === 'circle') return cung(at.range + (than - at.range) * p, 0, TAU, 40);
  if (at.shape === 'cone') { const nua = ((at.coneDeg ?? 90) * Math.PI) / 360; return cung(at.range * p, a - nua, a + nua, 16); }
  const [u, w, d] = [[Math.cos(a), Math.sin(a)], at.radius * 0.8, at.range * p];
  return [[-0.4, -w], [0, 0], [-0.4, w]].map(([lui, ngang]) => { const s = Math.max(0, d + lui); return [at.x + u[0] * s - u[1] * ngang, at.z + u[1] * s + u[0] * ngang]; });
}

/** Tâm tinh thể của Scrapmaw lúc lõi lộ. */
export const choLoi = (than, boss) => { const s = boss?.staggered ? 0 : LECH_LOI; return { x: than.x + s, z: than.z - s, h: CAO_LOI }; };

export function createHieuUngSong(ctx, vfx, { calm, hinh = () => null, makeCanvas = null }) {
  let khuc = null; // khúc xúc tu cắt ra dùng lại
  function khucDut() {
    const img = !khuc && makeCanvas && hinh('BS-1:NEO-N', { state: 'broken' })?.img;
    if (img) {
      khuc = makeCanvas(KHUC.w, KHUC.h);
      const c = khuc.getContext('2d');
      c.beginPath();
      for (const [x, y] of VIEN_KHUC) c.lineTo(x, y);
      c.clip();
      c.drawImage(img, -KHUC.x, -KHUC.y);
    }
    return khuc;
  }
  let phaBoss = null;
  let chetCho = null; // mảnh vỡ chờ thân gục xong
  let xacCho = 0; // giây tới lúc đổi sang tranh xác
  const boss = createBossFeedback();
  let phaCu = new Map(); // con đang ra đòn -> pha ở khung trước
  let mucCu = new Map(); // con vật -> mức thương tích ở khung trước
  let chet = []; // con vừa chết, vẽ ở khung tới
  let dam = []; // con vừa lao trúng vật cản
  let [gio, loi, giayBao] = [0, null, null]; // loi: { con: giây lõi còn lộ } ở khung trước
  ctx.events.on('creature:died', (o) => { if (ctx.game) chet.push(o); });
  ctx.events.on('creature:bump', (o) => { if (ctx.game) dam.push(o); });
  let vach = null; // Scrapmaw vừa đâm vách (GD-164)
  ctx.events.on('boss:vach', (o) => { if (ctx.game) vach = o; });

  const baoTruoc = (ten) => {
    if (!giayBao && ctx.c1?.AttackPattern) giayBao = new Map(ctx.c1.AttackPattern.map((r) => [r.AttackPatternID, r.TelegraphDuration]));
    return giayBao?.get(ten) || 1;
  };
  const phong = () => (ctx.boss?.core?.attack ? [{ id: 'LOI', x: ctx.boss.core.x, z: ctx.boss.core.z, radius: 1, attack: ctx.boss.core.attack }] : []); // lõi năng lượng của phòng
  const tam = (c) => (c.id === 'LOI' ? { x: c.x, z: c.z, h: 1 } : giua(c));
  const man = (cam, net) => net.map(([x, z]) => { const p = cam.toScreen(x, z, 0); return [p.x, p.y]; });
  const quanh = (c, h, a, r) => ({ x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r, h });

  function don(g, cam, time, dt) {
    const moi = new Map();
    for (const c of [...(ctx.creatures ?? []), ...phong()]) {
      const at = c.attack;
      if (!at) continue;
      moi.set(c.id, at.phase);
      const ket = ketDon(at);
      const o = tam(c);
      const a = ((at.dirDeg ?? 0) * Math.PI) / 180;
      const toi = quanh(c, o.h, a, 1);
      const vua = phaCu.get(c.id) !== at.phase;
      if (at.phase === 'telegraph') {
        const p = Math.min(1, at.t / baoTruoc(at.name));
        vfx.giu(g, 'creature:mark', at.name, ket, o, o, dt, { net: man(cam, vachBao(at, p, c.radius)) });
        // Hạt tụ về thân từ các phía, đổi chỗ theo nhịp để tia điện không nháy.
        vfx.giu(g, 'creature:telegraph', at.name, ket, quanh(c, o.h, Math.floor(time * (calm() ? 2 : 8)) * 2.4, c.radius + 0.45), o, dt, { dam: 0.4 + 0.6 * p });
      } else if (at.phase === 'active') {
        if (vua) {
          vfx.phat('creature:strike', at.name, ket, o, toi, { lon: at.range });
          // Tia ra từ quanh thân, dài ngắn và góc lệch nhau, nằm dưới con vật.
          if (at.shape === 'circle') for (let i = 0; i < TIA; i++) {
            const [r1, r2] = [lech(i + time), lech(i * 3.7 + time)];
            const goc = ((i + r1 * 0.7) / TIA) * TAU + 0.3;
            vfx.phat('creature:discharge', at.name, ket, quanh(at, 0.15, goc, (c.radius ?? 0.5) * 0.7), quanh(at, 0.1, goc + r2 * 0.25, at.range * (0.78 + r2 * 0.4)), { ma: i + 1 });
          }
        }
        vfx.giu(g, 'creature:active', at.name, ket, o, toi, dt);
      } else if (vua && c.id !== 'LOI') vfx.phat('creature:recover', at.name, ket, o);
    }
    phaCu = moi;
  }

  // Quét xúc tu: vệt cong chạy hết góc nón trong lúc gây đòn, vẽ trên con vật.
  function quet(g, cam, dt) {
    for (const c of ctx.creatures ?? []) {
      const at = c.attack;
      if (at?.phase !== 'active' || at.shape !== 'cone') continue;
      const nua = ((at.coneDeg ?? 90) * Math.PI) / 360;
      const p = Math.min(1, at.t / 0.2);
      const cung = Array.from({ length: 13 }, (_, i) => { const q = ((at.dirDeg ?? 0) * Math.PI) / 180 - nua + 2 * nua * Math.max(0, p - 0.55 * (1 - i / 12)); return [at.x + Math.cos(q) * at.range * 0.88, at.z + Math.sin(q) * at.range * 0.88]; });
      vfx.giu(g, 'creature:slash', at.name, ketDon(at), giua(c), giua(c), dt, { net: man(cam, cung), nhon: true });
    }
  }

  function thuong(g, dt) {
    const moi = new Map();
    for (const c of ctx.creatures ?? []) {
      if (c.part) continue;
      const [muc, cu] = [mucThuong(c), mucCu.get(c.id) ?? mucThuong(c)];
      moi.set(c.id, muc);
      const o = giua(c);
      if (muc > cu) vfx.phat('creature:wound', c.speciesId, null, o);
      if (muc === NGUONG.length) vfx.giu(g, 'creature:bleed', c.speciesId, null, o, o, dt);
    }
    mucCu = moi;
    for (const o of chet) vfx.phat('creature:died', o.speciesId, null, giua(o));
    chet = [];
    for (const o of dam) vfx.phat('creature:bump', o.speciesId, null, { ...giua(o), x: o.x - o.dirX, z: o.z - o.dirZ }, giua(o)); // vụn bật ngược về phía con vật
    dam = [];
  }

  function scrapmaw(g, dt) {
    const v = boss(ctx);
    const b = ctx.boss;
    if (!v || !b) { loi = phaBoss = chetCho = null; xacCho = 0; return; }
    const p = ctx.player ?? b;
    if (vach) { // mảnh vỡ và bụi bật ngược khỏi vách
      const o = { x: vach.x, z: vach.z, h: 0.9 };
      vfx.phat('boss:vach', 'BS-1', null, { x: o.x - vach.dirX, z: o.z - vach.dirZ, h: o.h }, o);
      vach = null;
    }
    if (chetCho && (chetCho.con -= dt) <= 0) { const { o } = chetCho; chetCho = null; vfx.phat('boss:death', 'BS-1', 'Core', { ...o, x: p.x, z: p.z }, o); }
    for (const f of v.fx) {
      const o = !f.neo && ['hurt', 'death'].includes(f.kind) ? choLoi(f, b) : { x: f.x, z: f.z, h: f.neo ? CAO_NEO : CAO_LOI };
      if (f.kind === 'death') { chetCho = { o, con: GIAY_LOI_VO }; xacCho = GIAY_CHET; continue; } // mảnh bung lúc lõi vỡ
      vfx.phat(`boss:${f.kind}`, 'BS-1', f.neo ? 'Anchor' : 'Core', { ...o, x: p.x, z: p.z }, o, f.kind === 'break' ? { img: khucDut() } : undefined); // tia văng về phía người bắn
    }
    const san = { x: b.x, z: b.z, h: 0.1 };
    if (xacCho > 0 && (xacCho -= dt) <= 0) vfx.phat('boss:phase', 'BS-1', 'Roar', san); // chớp che cú đổi một khung (Art)
    if (phaBoss && phaBoss !== b.state && ['transition', 'p2'].includes(b.state)) vfx.phat('boss:phase', 'BS-1', b.state === 'p2' ? 'Free' : 'Roar', san);
    phaBoss = b.state;
    if (b.state === 'transition') vfx.giu(g, 'boss:roar', 'BS-1', null, san, san, dt);
    const o = choLoi(b, b);
    // Lõi lộ: vỏ bật ra, lõi đập nhanh dần trước khi khép.
    const con = b.state === 'p2' && b.exposed ? b.exposedTime ?? 0 : 0;
    if (con > 0) {
      if (!loi?.con) vfx.phat('boss:open', 'BS-1', null, o);
      else if (Math.ceil(nhipLoi(con)) < Math.ceil(nhipLoi(loi.con))) vfx.phat('boss:beat', 'BS-1', null, o);
      vfx.giu(g, 'boss:exposed', 'BS-1', null, o, o, dt);
    } else if (loi?.con && b.state === 'p2') vfx.phat('boss:close', 'BS-1', null, o);
    loi = { con };
  }

  return {
    /** Dưới người và con vật: vạch báo đòn trên sàn, hạt tụ, đòn ra. Gọi sau vfx.khung. */
    duoi(g, cam, time) {
      const dt = Math.max(0, time - gio);
      gio = time;
      if (!ctx.game) { chet = []; return; }
      don(g, cam, time, dt);
      thuong(g, dt);
      scrapmaw(g, dt);
    },
    /** Trên con vật. */
    tren(g, cam) { if (ctx.game) quet(g, cam, 0); },
  };
}
