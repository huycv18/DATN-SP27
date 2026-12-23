// Ba kịch bản ghép A, B, C. Người bay là một con bot chỉ dùng phím, chạy trên bản đóng băng greybox-map.json.
// Chạy thẳng: node test/du-lieu/kich-ban.mjs A  -> in JSON kết quả (để so giữa hai tiến trình).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createWorld } from '../../src/core/world.mjs';
import { xuatChuyen } from '../../src/metrics/index.mjs';
import { taoLuoi, truongKhoangCach } from '../../src/metrics/duong.mjs';

export const DU_LIEU = JSON.parse(readFileSync(new URL('./greybox-map.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));

const SU_KIEN = ['player:dash', 'player:collide', 'hazard:hit', 'recall:start', 'recall:cancel', 'recall:done', 'trip:end', 'oxygen:warning'];

async function moChuyen(data, { layers } = {}) {
  const w = await createWorld(data, { seed: 0 });
  const { ctx } = w;
  if (layers) Object.assign(ctx.debug.layers, layers);
  const log = [];
  for (const ten of SU_KIEN) ctx.events.on(ten, (d) => log.push({ ten, tick: ctx.tick, ...d }));
  const b = ctx.map.bounds;
  const luoi = taoLuoi({ solids: ctx.map.solids, ...b, banKinh: 0.6 });
  const o = (x, z) => {
    const i = Math.floor((x - luoi.minX) / luoi.o);
    const j = Math.floor((z - luoi.minZ) / luoi.o);
    return i < 0 || j < 0 || i >= luoi.nx || j >= luoi.nz ? -1 : j * luoi.nx + i;
  };
  const dangBay = () => !['extracted', 'failed', 'quit'].includes(ctx.trip.state);
  const buoc = (input = {}) => w.step(input);
  // Giữ một bộ phím trong `giay` giây, dừng sớm khi xong() đúng.
  const giu = (input, giay, xong = () => false) => {
    for (let n = 0; n < Math.round(giay * 50) && dangBay(); n++) {
      buoc(input);
      if (xong()) return true;
    }
    return false;
  };
  // Bay tới (x, z) theo lưới, né vật rắn.
  const toi = (x, z, { r = 1, han = 60 } = {}) => {
    const truong = truongKhoangCach(luoi, (a, c) => Math.hypot(a - x, c - z) <= r * 0.7);
    for (let n = 0; n < han * 50 && dangBay(); n++) {
      const p = ctx.player;
      const xa = Math.hypot(x - p.x, z - p.z);
      if (xa <= r) return true;
      let huong = { x: (x - p.x) / xa, z: (z - p.z) / xa };
      let tot = Infinity;
      for (let k = 0; k < 16; k++) {
        const a = (k * Math.PI) / 8;
        const q = o(p.x + Math.cos(a) * 1.2, p.z + Math.sin(a) * 1.2);
        if (q >= 0 && truong[q] < tot) { tot = truong[q]; huong = { x: Math.cos(a), z: Math.sin(a) }; }
      }
      buoc({ moveX: huong.x, moveZ: huong.z });
    }
    return false;
  };
  return { w, ctx, log, buoc, giu, toi };
}

const coSuKien = (log, ten, loc = () => true) => log.some((e) => e.ten === ten && loc(e));
const ketQua = (c, them) => ({ trip: { ...c.ctx.trip }, tick: c.ctx.tick, log: c.log, tep: xuatChuyen(c.ctx), ...them });

export const KICH_BAN = {
  // Bay về đông, Dash, Brake, qua cáp điện, đâm vật cản, tới Beacon, giữ F.
  async A(tuyChon) {
    const c = await moChuyen(DU_LIEU, tuyChon);
    c.buoc({ moveX: 1, dash: true });
    c.giu({ moveX: 1 }, 1);
    c.giu({ brake: true }, 1);
    const sauPhanh = Math.hypot(c.ctx.player.vx, c.ctx.player.vz);

    const cap = c.ctx.hazards.find((h) => h.id === 'G-H01:H02');
    c.toi(cap.x, cap.z, { r: 0.6 });
    c.giu({ brake: true }, 15, () => coSuKien(c.log, 'hazard:hit', (e) => e.type === 'H02'));

    const p = c.ctx.player;
    const vat = c.ctx.map.solids.filter((s) => s.kind !== 'Invisible')
      .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
    const truocVa = c.log.length;
    for (let n = 0; n < 500 && !c.log.slice(truocVa).some((e) => e.ten === 'player:collide'); n++) {
      const d = Math.hypot(vat.x - p.x, vat.z - p.z) || 1;
      c.buoc({ moveX: (vat.x - p.x) / d, moveZ: (vat.z - p.z) / d });
    }

    const den = c.ctx.map.beacons[0];
    const toiDen = c.toi(den.x, den.z, { r: 1.2, han: 90 });
    c.giu({ brake: true }, 1);
    const batDauGiu = c.ctx.tick;
    c.giu({ recallHeld: true, brake: true }, 8);
    return ketQua(c, { sauPhanh, toiDen, giuF: c.ctx.tick - batDauGiu });
  },

  // Bay ra 30 u rồi quay về Corridor, bấm E.
  async B(tuyChon) {
    const c = await moChuyen(DU_LIEU, tuyChon);
    c.toi(30, 36, { r: 1 });
    c.ctx.events.emit('tester:mark', { kind: 'return' });
    const chRa = { x: c.ctx.player.x, z: c.ctx.player.z };
    c.toi(-3, 36, { r: 1 });
    c.giu({ brake: true }, 0.5);
    c.buoc({ interact: true });
    return ketQua(c, { chRa });
  },

  // Bình Oxy 30, đứng yên tới khi hết.
  async C(tuyChon) {
    const c = await moChuyen({ ...DU_LIEU, ParamOverrides: { 'OxygenProfile.OxygenCapacity': 30 } }, tuyChon);
    c.giu({}, 40);
    return ketQua(c, {});
  },
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(await KICH_BAN[process.argv[2]]()));
}
