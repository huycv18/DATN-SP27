// Hiệu ứng của Driftlife và Scrapmaw (GD-121, nhóm C): báo đòn, ra đòn, vết thương, chết, neo, lõi lộ, lõi vỡ.
// Chỉ đọc ctx và báo cho vfx.mjs, số ở VfxProfile.csv. Nền và viền vùng báo đòn vẫn ở song.mjs.
import { FLY, creatureHeight } from './song.mjs';
import { createBossFeedback } from './nhac.mjs';

const TAU = Math.PI * 2;
const NGUONG = [0.7, 0.3]; // phần HP đổi mức thương tích (combat-driftlife.md mục 7)
const TIA = 8; // số tia điện tỏa ra của đòn phóng điện
const CAO_LOI = 0.4; // u, tinh thể trong ngực Scrapmaw
const LECH_LOI = 0.3; // u theo x và ngược z: ở dáng đứng của Art, tinh thể nằm bên phải giữa thân. Dáng khựng thì ở ngay giữa
const CAO_NEO = 0.9; // u

const giua = (c) => ({ x: c.x, z: c.z, h: FLY + creatureHeight(c) / 2 });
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

export function createHieuUngSong(ctx, vfx, { calm }) {
  const boss = createBossFeedback();
  let phaCu = new Map(); // con đang ra đòn -> pha ở khung trước
  let mucCu = new Map(); // con vật -> mức thương tích ở khung trước
  let chet = []; // con vừa chết, vẽ ở khung tới
  let [gio, loi, giayBao] = [0, null, null]; // loi: { con: giây lõi còn lộ } ở khung trước
  ctx.events.on('creature:died', (o) => { if (ctx.game) chet.push(o); });

  const baoTruoc = (ten) => {
    if (!giayBao && ctx.c1?.AttackPattern) giayBao = new Map(ctx.c1.AttackPattern.map((r) => [r.AttackPatternID, r.TelegraphDuration]));
    return giayBao?.get(ten) || 1;
  };
  const phong = () => (ctx.boss?.core?.attack ? [{ id: 'LOI', x: ctx.boss.core.x, z: ctx.boss.core.z, radius: 0.5, attack: ctx.boss.core.attack }] : []); // lõi năng lượng của phòng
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
          if (at.shape === 'circle') for (let i = 0; i < TIA; i++) vfx.phat('creature:discharge', at.name, ket, o, { ...quanh(at, 0.1, (i / TIA) * TAU + 0.3, at.range * (i % 2 ? 0.75 : 0.95)) });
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
  }

  function scrapmaw(g, dt) {
    const v = boss(ctx);
    const b = ctx.boss;
    if (!v || !b) { loi = null; return; }
    const p = ctx.player ?? b;
    const lech = b.staggered ? 0 : LECH_LOI;
    for (const f of v.fx) {
      const s = f.neo || !['hurt', 'death'].includes(f.kind) ? 0 : lech;
      const o = { x: f.x + s, z: f.z - s, h: f.neo ? CAO_NEO : CAO_LOI };
      vfx.phat(`boss:${f.kind}`, 'BS-1', f.neo ? 'Anchor' : 'Core', { ...o, x: p.x, z: p.z }, o); // tia văng về phía người bắn
    }
    const san = { x: b.x, z: b.z, h: 0.1 };
    if (b.state === 'transition') vfx.giu(g, 'boss:roar', 'BS-1', null, san, san, dt);
    const o = { x: b.x + lech, z: b.z - lech, h: CAO_LOI };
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
