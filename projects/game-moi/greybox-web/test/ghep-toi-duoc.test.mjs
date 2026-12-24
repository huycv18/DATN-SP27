// Ghép theo seed: mọi thứ đều bay tới được. File riêng để bộ chạy làm song song với ghep-seed.test.mjs.
import { test, assert, docJson, busGia } from './khung.mjs';
import * as map from '../src/map/index.mjs';

const data = docJson('../ban-giao/greybox-web/greybox-map.json');

function world() {
  const ctx = { data, events: busGia(), player: null, trip: null };
  map.init(ctx);
  return ctx;
}
const ask = (ctx, seed) => { ctx.events.emit('map:request', { layout: 'seed', seed }); return ctx.map; };

// Loang 4 hướng trên lưới 0,25 u cho người bán kính 0,4 u.
function flood(m, from) {
  const CELL = 0.25;
  const x0 = m.bounds.minX;
  const nx = Math.round((m.bounds.maxX - x0) / CELL);
  const z0 = m.bounds.minZ;
  const nz = Math.round((m.bounds.maxZ - z0) / CELL);
  const blocked = new Uint8Array(nx * nz);
  for (const s of m.solids) {
    const a = ((s.rotDeg ?? 0) * Math.PI) / 180;
    const reach = 0.4 + (s.shape === 'circle' ? s.r : Math.hypot(s.w, s.d) / 2);
    for (let j = Math.max(0, Math.floor((s.z - reach - z0) / CELL)); j < Math.min(nz, Math.ceil((s.z + reach - z0) / CELL)); j++) {
      for (let i = Math.max(0, Math.floor((s.x - reach - x0) / CELL)); i < Math.min(nx, Math.ceil((s.x + reach - x0) / CELL)); i++) {
        const dx = x0 + (i + 0.5) * CELL - s.x;
        const dz = z0 + (j + 0.5) * CELL - s.z;
        let d;
        if (s.shape === 'circle') d = Math.hypot(dx, dz) - s.r;
        else {
          const qx = Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) - s.w / 2;
          const qz = Math.abs(-dx * Math.sin(a) + dz * Math.cos(a)) - s.d / 2;
          d = Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0);
        }
        if (d < 0.4) blocked[j * nx + i] = 1;
      }
    }
  }
  const at = (x, z) => Math.floor((z - z0) / CELL) * nx + Math.floor((x - x0) / CELL);
  const seen = new Uint8Array(nx * nz);
  const stack = [at(...from)];
  seen[stack[0]] = 1;
  while (stack.length) {
    const k = stack.pop();
    const i = k % nx;
    for (const n of [i > 0 ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, k - nx, k + nx]) {
      if (n >= 0 && n < nx * nz && !seen[n] && !blocked[n]) { seen[n] = 1; stack.push(n); }
    }
  }
  return (x, z) => seen[at(x, z)] === 1;
}

test('100 seed đầu: node, Driftlife, Cache, Beacon và cửa Cinder đều tới được từ cửa khí', () => {
  const ctx = world();
  for (let seed = 1; seed <= 100; seed++) {
    const m = ask(ctx, seed);
    const reach = flood(m, [0.1, 36.1]);
    for (const t of [...m.nodes, ...m.creatures, ...m.caches, ...m.beacons]) assert.ok(reach(t.x + 0.01, t.z + 0.01), `seed ${m.seed}: không tới được ${t.id}`);
    assert.ok(reach(100.1, 54.9), `seed ${m.seed}: không tới được cửa Cinder`);
  }
});
