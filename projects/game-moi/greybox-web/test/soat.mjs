// Soát sau từng bước của một thế giới đang chơi: số hỏng, trùng mã, vật ngoài viền hay nằm trong khối, sinh vật đứng chết, sự kiện bắn dồn.
// Chỉ đọc ctx. taoSoat() -> { gan(w), loi }. loi: Map "loại" -> { n, dau } (lần đầu gặp).
import { penetration } from '../src/player/collision.mjs';
import { ganVien, trongVien } from '../src/map/vien.mjs';
import { veVien } from '../src/map/ria.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { taoBot, taoNguoiChoi } from './bot.mjs';
import { docJson } from './khung.mjs';

const LUN = 0.35; // lún sâu hơn mức này vào khối mới tính
const SAU_HO = 1; // vào khoảng đặc sâu hơn mức này mới tính, mép của nó là vách
const NGOAI = 3; // ra khỏi viền cuốn quá mức này mới tính
const DUNG_YEN = 30 * 50; // sinh vật đang săn mà không nhúc nhích 30 giây
const DON = 8; // một sự kiện cùng mã quá 8 lần trong một giây
const CACH = 25; // số hỏng và trùng mã xét từng bước; hình học đắt nên nửa giây xét một lần

export function taoSoat() {
  const loi = new Map();
  const bao = (loai, dau) => {
    const co = loi.get(loai);
    if (co) co.n++; else loi.set(loai, { n: 1, dau });
  };
  const gan = (w) => {
    const { ctx } = w;
    const o = () => `seed ${ctx.map?.seed}, ngày ${ctx.game?.day} ${ctx.game?.phase}, chuyến ${ctx.game?.tripIndex}, cảnh ${ctx.map?.scene}, bước ${ctx.tick}`;
    const phat = ctx.events.emit;
    const nhip = new Map(); // tên:mã -> các bước đã phát trong một giây qua
    ctx.events.emit = (ten, d = {}) => {
      const khoa = `${ten}:${d.id ?? d.nodeId ?? d.beaconId ?? ''}`;
      const ds = (nhip.get(khoa) ?? []).filter((t) => ctx.tick - t < 50);
      ds.push(ctx.tick);
      nhip.set(khoa, ds);
      if (ds.length > DON) bao(`sự kiện dồn ${ten}`, `${khoa} ${ds.length} lần trong một giây, ${o()}`);
      return phat(ten, d);
    };
    const so = (ten, vat, ...truong) => { for (const t of truong) if (t in vat && !Number.isFinite(vat[t])) bao(`số hỏng ${ten}.${t}`, `${vat.id ?? ''} = ${vat[t]}, ${o()}`); };
    const trung = (ten, ds) => {
      const co = new Set();
      for (const v of ds) { if (v.id != null && co.has(v.id)) bao(`trùng mã ${ten}`, `${v.id}, ${o()}`); co.add(v.id); }
    };
    const dung = new Map(); // mã sinh vật -> { x, z, tu }
    const step = w.step;
    w.step = (input) => {
      const ra = step(input);
      const { map, player: p, game: g } = ctx;
      if (g) so('game', g, 'tally', 'rp', 'day', 'tripIndex');
      if (g && g.where !== 'trip') { dung.clear(); return ra; }
      if (!map || !p) return ra;
      so('player', p, 'x', 'z', 'vx', 'vz', 'oxygen');
      const creatures = ctx.creatures ?? [];
      const drops = ctx.drops ?? [];
      trung('sinh vật', creatures);
      trung('node', map.nodes);
      trung('đồ rơi', drops);
      trung('beacon', map.beacons);
      trung('buồng', ctx.tow?.pods ?? []);
      if (ctx.tick % CACH) return ra;
      const vien = map.rim?.vien;
      const xaNgoai = (v) => (vien ? veVien(map.rim, v.x, v.z).d : Math.max(map.bounds.minX - v.x, v.x - map.bounds.maxX, map.bounds.minZ - v.z, v.z - map.bounds.maxZ));
      const trongKhoi = (v, r) => penetration(map, v.x, v.z, r);
      if (trongKhoi(p, 0.1) > LUN) bao('người chơi lún trong khối', `(${p.x.toFixed(1)}, ${p.z.toFixed(1)}), ${o()}`);
      if (xaNgoai(p) > 8) bao('người chơi ra xa ngoài viền', `${xaNgoai(p).toFixed(1)} u, ${o()}`);
      for (const c of creatures) {
        so('sinh vật', c, 'x', 'z', 'vx', 'vz', 'hp');
        if (c.hp <= 0 || c.speciesId === 'BS-1') continue;
        if (xaNgoai(c) > NGOAI) bao('sinh vật ngoài viền', `${c.id} ${c.speciesId} (${c.x.toFixed(1)}, ${c.z.toFixed(1)}), ${o()}`);
        const ho = vien && map.holes?.find((h) => trongVien(h, c.x, c.z));
        const sau = ho ? ganVien(ho, c.x, c.z).d : 0;
        if (sau > SAU_HO) bao('sinh vật trong khoảng đặc', `${c.id} ${c.speciesId} (${c.x.toFixed(1)}, ${c.z.toFixed(1)}) sâu ${sau.toFixed(1)} u ${c.state}, ${o()}`);
        if (trongKhoi(c, 0.1) > LUN) bao('sinh vật lún trong khối', `${c.id} ${c.speciesId} (${c.x.toFixed(1)}, ${c.z.toFixed(1)}), ${o()}`);
        // Săn hay quay về mà đứng một chỗ là kẹt sau vật.
        const d = dung.get(c.id);
        if (!d || Math.hypot(c.x - d.x, c.z - d.z) > 0.5 || !['chase', 'alert', 'return'].includes(c.state)) dung.set(c.id, { x: c.x, z: c.z, tu: ctx.tick });
        else if (ctx.tick - d.tu >= DUNG_YEN && ctx.tick - d.tu < DUNG_YEN + CACH) bao('sinh vật kẹt', `${c.id} ${c.speciesId} ${c.state} (${c.x.toFixed(1)}, ${c.z.toFixed(1)}), ${o()}`);
      }
      for (const d of drops) {
        so('đồ rơi', d, 'x', 'z');
        if (d.scene !== (map.scene ?? 'wake')) continue;
        if (xaNgoai(d) > NGOAI) bao('đồ rơi ngoài viền', `${d.id} (${d.x.toFixed(1)}, ${d.z.toFixed(1)}), ${o()}`);
        if (trongKhoi(d, 0.05) > LUN) bao('đồ rơi lún trong khối', `${d.id} ${d.stack?.itemId ?? d.specimen?.speciesId} (${d.x.toFixed(1)}, ${d.z.toFixed(1)}), ${o()}`);
      }
      return ra;
    };
  };
  return { gan, loi };
}

// Đúng dữ liệu main.mjs nạp: thiếu MapShape thì ra bản đồ chunk cũ, lỗi của bản đồ thật lọt qua.
export const duLieuThat = () => ({ ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') });

// Một thế giới mới, đi lần lượt từng chuyến trong `chuyen` ([pha, 'cinder'?]): bay tới đàn gần nhất, bắn, bỏ sang đàn khác,
// ngồi yên cho đàn bám theo, rồi hết Oxy để về. Bơm Oxy suốt chuyến nên không đo cân bằng, chỉ tìm lỗi.
export async function diSan(seed, { soat, chuyen, soDan = 6, ban = 150, cho = 500, nhat = true, data = duLieuThat() }) {
  const w = await createWorld(data, { seed: 0 });
  soat.gan(w);
  const bot = taoBot(w);
  const { ctx, toi, buoc } = bot;
  game.choiMoi(ctx, { seed, kho: game.khoBoNho() });
  const nguoi = taoNguoiChoi(bot, game, {});
  const g = ctx.game;
  Object.assign(g.milestones, { 'C1.5': 1, 'C1.6': 1, 'C1.8': 1 }); // mở đêm (đơn đầu, Xưởng) và cửa D2 (đơn đầu, Linh)
  g.rooms.KH04 = true; // mở cổng Cinder
  const hut = []; // chỗ người máy không làm được
  const day = () => { ctx.player.oxygen = ctx.player.oxygenMax; };
  for (const [pha, canh] of chuyen) {
    g.phase = pha;
    const r = game.xuatPhat(ctx);
    if (!r.ok) { hut.push(`${pha}: không xuất phát được, ${r.lyDo}`); continue; }
    buoc();
    day();
    if (canh && !nguoi.quaCua('cinder')) hut.push(`${pha}: không vào được Cinder, seed ${ctx.map.seed}`);
    const daTham = new Set();
    for (let n = 0; n < soDan && ctx.trip.state !== 'failed'; n++) {
      day();
      const p = ctx.player;
      const c = ctx.creatures.filter((q) => q.hp > 0 && !daTham.has(q.groupId)).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
      if (!c) break;
      daTham.add(c.groupId);
      if (!toi(c.x, c.z, { r: 4, han: 45, xong: () => { day(); return false; } })) {
        hut.push(`${pha}: không bay tới được đàn ${c.groupId}, seed ${ctx.map.seed}, người ở (${ctx.player.x.toFixed(1)}, ${ctx.player.z.toFixed(1)}), đàn ở (${c.x.toFixed(1)}, ${c.z.toFixed(1)})`);
        continue;
      }
      for (let k = 0; k < ban; k++) {
        day();
        const d = ctx.creatures.find((q) => q.groupId === c.groupId && q.hp > 0);
        if (!d) break;
        buoc({ slot: 1, aimX: d.x, aimZ: d.z, aimActive: true, fire: k % 40 === 0, fireHeld: k % 40 < 30, brake: true });
      }
    }
    day();
    if (nhat && !canh) nguoi.vet();
    for (let k = 0; k < cho; k++) { day(); buoc({ brake: true }); }
    ctx.player.oxygen = 0.2;
    for (let k = 0; k < 200 && g.where !== 'station'; k++) buoc({});
    if (g.pendingKeep) game.giuMot(ctx, 0);
    if (g.where !== 'station') { hut.push(`${pha}: hết Oxy mà không về trạm, ${ctx.trip.state}`); break; }
  }
  return { hut, ctx };
}
