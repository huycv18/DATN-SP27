import { createCamera } from '../src/core/camera.mjs';
import { createEvents } from '../src/core/events.mjs';
import { createRng } from '../src/core/rng.mjs';
import { emptyInput } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { choiMoi, vaoCangTam } from '../src/game/index.mjs';
import { NX, O } from '../src/tram/du-lieu.mjs';
import * as tram from '../src/tram/index.mjs';

const DT = 1 / 60;
const c1 = await napC1();
const phong = Object.keys(tram.PHONG);
const rng = createRng(206);

function tao(sua, runHeld) {
  const ctx = { c1, events: createEvents(), input: { ...emptyInput(), runHeld }, camera: createCamera(), params: {}, tick: 0 };
  choiMoi(ctx);
  if (sua) {
    for (const id of Object.keys(ctx.game.rooms)) ctx.game.rooms[id] = true;
    Object.assign(ctx.game.milestones, { 'C1.4': 1, 'C1.6': 2 });
  }
  tram.init(ctx);
  tram.step(ctx, DT);
  return ctx;
}

// Điểm E có thể nằm ngoài sàn, lấy tâm ô gần nhất như khi vào trạm.
function ganE(san, id) {
  const [x, y] = tram.PHONG[id].e;
  let tot, d = Infinity;
  for (let i = 0; i < san.length; i++) {
    if (!san[i]) continue;
    const a = (i % NX + 0.5) * O, b = (Math.floor(i / NX) + 0.5) * O;
    const v = (a - x) ** 2 + 2 * (b - y) ** 2;
    if (v < d) { d = v; tot = [a, b]; }
  }
  return tot;
}

function lai(ctx, duong, r) {
  const t = ctx.tram;
  let x, z, dau, gan = Infinity;
  for (let i = 1; i < duong.length; i++) {
    const a = duong[i - 1], b = duong[i];
    const dx = b.x - a.x, dz = b.z - a.z;
    const k = Math.max(0, Math.min(1, ((t.x - a.x) * dx + (t.z - a.z) * dz) / (dx * dx + dz * dz)));
    const u = a.x + k * dx, v = a.z + k * dz;
    const d = Math.hypot(t.x - u, t.z - v);
    if (d < gan) { gan = d; dau = i; x = u; z = v; }
  }
  let con = 2;
  for (let i = dau; i < duong.length; i++) {
    const den = duong[i];
    const d = Math.hypot(den.x - x, den.z - z);
    if (d >= con) {
      x += (den.x - x) * con / d;
      z += (den.z - z) * con / d;
      break;
    }
    con -= d;
    x = den.x;
    z = den.z;
  }
  const goc = Math.atan2(z - ctx.tram.z, x - ctx.tram.x) + r.range(-12, 12) * Math.PI / 180;
  const huong = Math.round(goc * 8 / Math.PI) * Math.PI / 8;
  ctx.input.moveX = Math.cos(huong);
  ctx.input.moveZ = Math.sin(huong);
}

function doCap(ctx, san, dau, dich, toi, r, o) {
  const t = ctx.tram;
  const duong = [dau, ...(tram.timDuong(san, dau, dich) ?? [dich])].map((p) => tram.tuTranh(...p));
  Object.assign(t, duong[0]);
  const cuoi = duong.at(-1);
  let den = false;
  let lan = 0, buoc = 0, lau = 0, cho = '';
  const lien = [];
  for (let i = 0; i < 30 / DT; i++) {
    if (i % 9 === 0) lai(ctx, duong, r);
    ctx.tick++;
    tram.step(ctx, DT);
    const muon = tram.nhipDi(ctx, t, 0);
    if (Math.hypot(t.vx, t.vz) < muon / 4) lien.push(tram.sangTranh(t));
    else lien.length = 0;
    if (lien.length * DT >= 0.12) {
      const moi = (lien.length - 1) * DT < 0.12;
      if (moi) lan++;
      for (const { x, y } of moi ? lien : lien.slice(-1)) {
        buoc++;
        const ma = [x, y].map((v) => Math.floor(v / 40) * 40).join(',');
        o.set(ma, (o.get(ma) ?? 0) + 1);
      }
      if (lien.length > lau) {
        lau = lien.length;
        const { x, y } = lien[lau - 1];
        cho = `${Math.round(x)},${Math.round(y)}`;
      }
    }
    // Tới nơi còn tính theo chỗ đứng: ở chỗ E, lời nhắc có thể mang mã phòng bên cạnh hay mã người.
    if (t.prompt?.id === toi || Math.hypot(t.x - cuoi.x, t.z - cuoi.z) < 0.35) { den = true; break; }
  }
  return { den, lan, buoc, cho };
}

const giay = (buoc) => (buoc * DT).toFixed(2);
for (const sua of [true, false]) {
  const { game } = tao(sua, false);
  const san = tram.taoSan(game);
  const e = Object.fromEntries(phong.map((id) => [id, ganE(san, id)]));
  for (const chay of [false, true]) {
    const ten = `${sua ? 'Đã sửa' : 'Ván mới'} ${chay ? 'chạy' : 'đi bộ'}`;
    console.log(`\n${ten}\nTừ\tTới\tLần\tGiây\tpx tranh\tKết quả`);
    const o = new Map();
    let cap = 0, den = 0, lan = 0, buoc = 0;
    for (const tu of phong) {
      for (const toi of phong) {
        if (tu === toi || !(tram.chay(game, toi) || (toi === 'KH07' && vaoCangTam({ game })))) continue;
        const k = doCap(tao(sua, chay), san, e[tu], e[toi], toi, rng.fork(`${tu}-${toi}`), o);
        cap++;
        if (k.den) den++;
        lan += k.lan;
        buoc += k.buoc;
        if (k.lan || !k.den) console.log([tu, toi, k.lan, giay(k.buoc), k.cho, k.den ? 'Tới' : 'KẸT'].join('\t'));
      }
    }
    const nhieu = [...o].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([ma, n]) => `(${ma}) ${giay(n)} s`);
    console.log(`${ten} | ${cap} cặp | ${den} tới | ${lan} lần | ${giay(buoc)} s | Ô 40 px ${nhieu.join(' / ')}`);
  }
}
