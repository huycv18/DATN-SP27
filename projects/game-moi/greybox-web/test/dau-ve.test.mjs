// GD-208, HUD-23: dấu chỉ đường về. Điều kiện hiện tắt, chỗ đặt, và bay theo dấu từ 40 tới 80 u có về tới cửa không.
import { test, assert } from './khung.mjs';
import { dauVe, choDau } from '../src/render/dau-ve.mjs';
import { createWorld } from '../src/core/world.mjs';
import { STEPS_PER_SECOND } from '../src/core/loop.mjs';
import { taoLuoi, oToiDuoc } from '../src/metrics/duong.mjs';
import * as game from '../src/game/index.mjs';
import { DU_LIEU } from './du-lieu/kich-ban.mjs';

const ctxMau = () => ({
  game: { where: 'trip' }, trip: { state: 'flying', beaconsFound: [] }, gear: { beam: { state: 'idle' } },
  map: { scene: 'wake', spawn: { x: 0, z: 0 }, beacons: [{ id: 'BC-1', x: 30, z: 0 }] },
  player: { x: 50, z: 0, oxygen: 50, oxygenMax: 100, mode: 'flying' },
});

test('hiện từ nửa Oxy, ba mức, tắt đúng lúc, Beacon gần hơn thì chỉ Beacon', () => {
  const c = ctxMau();
  assert.deepEqual(dauVe(c), { x: 0, z: 0, moc: false, bac: 0, muc: 'cam' });
  for (const [o, muc] of [[25, 'vang'], [10, 'do']]) { c.player.oxygen = o; assert.equal(dauVe(c).muc, muc); }
  for (const o of [51, 0]) { c.player.oxygen = o; assert.equal(dauVe(c), null); }
  c.player.oxygen = 40;
  c.trip.beaconsFound = ['BC-1'];
  assert.equal(dauVe(c).moc, true);
  c.player.x = 10; // cửa gần hơn Beacon
  assert.equal(dauVe(c).moc, false);
  for (const sua of [(d) => { d.map.scene = 'cinder'; }, (d) => { d.player.mode = 'suffocating'; }, (d) => { d.gear.beam.state = 'slipping'; }, (d) => { d.game.where = 'station'; }]) {
    const d = ctxMau(); sua(d); assert.equal(dauVe(d), null);
  }
});

test('chỗ đặt: cách 70 px, đè HUD thì trượt vào, không gần hơn 44 px', () => {
  const vung = { l: 0, t: 0, r: 1920, b: 1080 }, tam = { x: 500, y: 500 };
  assert.equal(choDau(tam, 0, 1, 44, vung, []).x, 570);
  assert.ok(choDau(tam, 0, 1, 44, vung, [{ l: 580, t: 400, r: 700, b: 600 }]).x <= 558);
  assert.equal(choDau(tam, 0, 1, 44, vung, [{ l: 300, t: 300, r: 700, b: 700 }]).x, 544); // kín hết thì chịu nằm dưới lời nhắc
  const duoi = choDau(tam, Math.PI / 2, 1, 44, vung, [{ l: 200, t: 528, r: 800, b: 590 }]); // câu chỉ dẫn ngay dưới người
  assert.ok(duoi.y + 22 <= 528 && Math.abs(duoi.x - 500) > 40, JSON.stringify(duoi));
  // Đúng các ô đo trên điện thoại 750x260: câu chỉ dẫn, ô nhiệm vụ, cần trái, Dash. Trạm ở quanh phía dưới, thẻ và mũi không bị ô nào đè.
  const o = [[280, 145, 470, 170], [43, 50, 434, 90], [35, 115, 148, 228], [531, 125, 593, 178], [225, 190, 525, 242]].map(([l, t, r, b2]) => ({ l, t, r, b: b2 }));
  for (let do_ = 40; do_ <= 140; do_ += 5) {
    const g = (do_ * Math.PI) / 180;
    const c = choDau({ x: 375, y: 108 }, g, 1, 44, { l: 32, t: 8, r: 718, b: 252 }, o);
    const [mx, my] = [c.x + Math.cos(g) * 44, c.y + Math.sin(g) * 44];
    assert.ok(!o.some((h) => (c.x - 22 < h.r && c.x + 22 > h.l && c.y - 22 < h.b && c.y + 22 > h.t) || (mx > h.l && mx < h.r && my > h.t && my < h.b)), `${do_} độ: ${JSON.stringify(c)}`);
  }
});

// Người lái chỉ biết hướng của dấu và thấy vật cản trong 8 u quanh mình, như người đang nhìn màn hình, không nhìn bản đồ.
// Hướng theo dấu bị chắn thì lệch dần sang một bên và giữ bên đó tới khi thẳng lại được. Lâu không gần thêm thì đổi bên.
const MAP = new Set();
async function bayVe(seed) {
  const w = await createWorld(DU_LIEU, { seed });
  const { ctx } = w;
  assert.equal(game.choiMoi(ctx, { seed, kho: game.khoBoNho() }).ok, true);
  Object.assign(ctx.game, { tripIndex: 3, day: 3 }); // qua chuyến đầu: map sinh theo seed, không phải map dạy chơi
  ctx.game.rooms.KH04 = true;
  assert.equal(game.xuatPhat(ctx).ok, true);
  w.step({});
  const { map, player: p } = ctx, b = map.bounds;
  const luoi = taoLuoi({ solids: map.solids, ...b, banKinh: 0.7, vien: map.rim?.vien });
  const toiDuoc = oToiDuoc(luoi, map.spawn.x, map.spawn.z);
  const cho = [];
  for (let q = 0; q < toiDuoc.length; q++) {
    const x = luoi.tamX(q % luoi.nx), z = luoi.tamZ(Math.floor(q / luoi.nx)), xa = Math.hypot(x - map.spawn.x, z - map.spawn.z);
    if (toiDuoc[q] && xa >= 40 && xa <= 80) cho.push({ x, z });
  }
  const dau = cho[(seed * 7919) % cho.length];
  MAP.add(map.solids.map((s) => `${Math.round(s.x)},${Math.round(s.z)}`).join(' '));
  Object.assign(p, { x: dau.x, z: dau.z });
  const c = map.corridor;
  const o = luoi.o;
  const trong = (goc) => {
    for (let q = 1; q <= 8; q += o) {
      const i = Math.floor((p.x + Math.cos(goc) * q - luoi.minX) / o), j = Math.floor((p.z + Math.sin(goc) * q - luoi.minZ) / o);
      if (i < 0 || j < 0 || i >= luoi.nx || j >= luoi.nz || luoi.chan[j * luoi.nx + i]) return false;
    }
    return true;
  };
  let tot = Infinity, lucTot = 0, ben = 0, huong = 1;
  for (let n = 0; n < 240 * STEPS_PER_SECOND; n++) {
    if (p.x >= c.minX && p.x <= c.maxX && p.z >= c.minZ && p.z <= c.maxZ) return { giay: n / STEPS_PER_SECOND, xa: Math.hypot(dau.x - map.spawn.x, dau.z - map.spawn.z) };
    p.oxygen = p.oxygenMax * 0.45; // chỉ đo đường về, không đo Oxy
    const d = dauVe(ctx);
    assert.ok(d, `seed ${seed}: mất dấu ở bước ${n}, ${p.mode}`);
    const xa = Math.hypot(d.x - p.x, d.z - p.z);
    if (d.moc && xa < 2) return { giay: n / STEPS_PER_SECOND, xa: Math.hypot(dau.x - map.spawn.x, dau.z - map.spawn.z), moc: true }; // tới Beacon thì giữ E là về
    if (xa < tot - 1) { tot = xa; lucTot = n; }
    if (n - lucTot > 12 * STEPS_PER_SECOND) { huong = -huong; ben = 0; lucTot = n; tot = xa; }
    const thang = Math.atan2(d.z - p.z, d.x - p.x);
    let goc = thang;
    if (trong(thang)) ben = 0;
    else {
      ben ||= huong;
      for (let k = 1; k <= 17; k++) if (trong(thang + ben * k * 0.18)) { goc = thang + ben * k * 0.18; break; }
    }
    w.step({ moveX: Math.cos(goc), moveZ: Math.sin(goc) });
  }
  return null;
}

test('bay theo dấu từ 40 tới 80 u về tới cửa ít nhất 19 trên 20 lượt ở map khác nhau', async () => {
  const luot = [];
  for (let seed = 1; seed <= 20; seed++) luot.push(await bayVe(seed));
  const ve = luot.filter(Boolean);
  console.log(`về ${ve.length}/20 (qua Beacon ${ve.filter((v) => v.moc).length}), quãng xa ${Math.round(Math.min(...ve.map((v) => v.xa)))} tới ${Math.round(Math.max(...ve.map((v) => v.xa)))} u, giây lâu nhất ${Math.round(Math.max(...ve.map((v) => v.giay)))}`);
  assert.equal(MAP.size, 20, 'mỗi lượt một map');
  assert.ok(ve.length >= 19, `chỉ về ${ve.length}/20`);
});
