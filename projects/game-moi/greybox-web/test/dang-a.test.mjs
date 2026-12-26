// Map Vành đai ngoài có hình dáng (map.md 2.14, 3.11): dựng được, chơi được, dòng cuốn đúng trên viền cong.
import { test, assert, docJson } from './khung.mjs';
import { createWorld, loadModules, DT } from '../src/core/index.mjs';
import { trongVien, ganVien } from '../src/map/vien.mjs';
import { veVien } from '../src/map/ria.mjs';
import { penetration } from '../src/player/collision.mjs';
import { denNgach } from '../src/render/ngach.mjs';

const data = () => ({ ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json'), MapNames: docJson('../ban-giao/art/map-dang-a-ten.json') });
const modules = await loadModules(['params', 'map', 'hazard', 'player', 'metrics']);
const the = async () => (await createWorld(data(), { seed: 1, modules }));
const phim = (them = {}) => ({ moveX: 0, moveZ: 0, brake: false, dash: false, interact: false, interactHeld: false, recallHeld: false, useOxygenHeld: false, ...them });

test('dựng map: mọi thứ nằm trong viền, không nằm trong khối, đủ mười ngách và ba khu có Driftlife', async () => {
  const { ctx: { map } } = await the();
  assert.equal(map.pockets.length, 10);
  assert.equal(denNgach(map).length, 22); // chín ngách một miệng, Bụng Tàu hai miệng
  for (const [ten, list] of Object.entries({ nodes: map.nodes, beacons: map.beacons, caches: map.caches, creatures: map.creatures })) {
    assert.ok(list.length, ten);
    for (const o of list) {
      assert.ok(trongVien(map.rim.vien, o.x, o.z), `${o.id} ngoài viền`);
      assert.ok(!map.holes.some((h) => trongVien(h, o.x, o.z)), `${o.id} trong khoảng đặc`);
      assert.ok(penetration(map, o.x, o.z, 0.1) <= 0, `${o.id} nằm trong khối`);
    }
  }
  for (const khu of ['Near', 'Mid', 'Far']) assert.ok(map.creatures.filter((c) => map.areas.find((a) => a.id === khu).rings.some((r) => trongVien(r, c.x, c.z))).length >= 4, khu);
  const again = (await the()).ctx.map;
  assert.deepEqual(again.creatures, map.creatures, 'cùng seed cùng chỗ');
});

test('300 chuyến: không vật nào trùng mã với vật cùng loại', async () => {
  const { ctx } = await the();
  for (let i = 1; i <= 300; i++) {
    ctx.events.emit('map:request', { layout: 'seed', seed: Math.imul(i, 2654435761) >>> 0 });
    for (const loai of ['creatures', 'nodes', 'beacons', 'caches']) { const ma = ctx.map[loai].map((v) => v.id); assert.equal(new Set(ma).size, ma.length, `${loai}, chuyến ${ctx.map.seed}`); }
  }
});

// Bay thẳng ra từ các điểm trên viền mở, giữ phím suốt: phải bị đưa vào lại, không vượt quá dải bay lố.
test('dòng cuốn: ra ở mọi đoạn viền đều bị đưa về gần chỗ vừa ra, kể cả góc lõm và mũi nhô', async () => {
  const world = await the();
  const { ctx } = world;
  const { vien } = ctx.map.rim;
  let thu = 0;
  let xaNhat = 0;
  for (let i = 0; i < vien.length; i += 2) {
    const [a, b] = [vien[i], vien[(i + 1) % vien.length]];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len];
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const ra = trongVien(vien, m[0] + n[0] * 0.3, m[1] + n[1] * 0.3) ? [-n[0], -n[1]] : n;
    const from = [m[0] - ra[0] * 2, m[1] - ra[1] * 2];
    if (penetration(ctx.map, ...from, 0.4) > 0 || !trongVien(vien, ...from)) continue;
    if ([...Array(24)].some((_, k) => penetration(ctx.map, m[0] + ra[0] * k * 0.5, m[1] + ra[1] * k * 0.5, 0.4) > 0)) continue; // có khối chặn
    ctx.events.emit('player:teleport', { x: from[0], z: from[1] });
    ctx.player.oxygen = 300;
    let cuon = false;
    let ngoai = 0;
    for (let k = 0; k < 8 / DT; k++) {
      world.step(phim({ moveX: ra[0], moveZ: ra[1] }));
      ngoai = Math.max(ngoai, veVien(ctx.map.rim, ctx.player.x, ctx.player.z).d);
      cuon ||= ctx.rimFlow.active;
    }
    thu++;
    xaNhat = Math.max(xaNhat, ngoai);
    // Vẫn đè phím ra ngoài nên người lượn quanh viền cuốn: không được đi xa hơn quãng bay lố.
    if (cuon) assert.ok(ngoai <= 3.6, `đỉnh ${i} (${m.map((v) => v.toFixed(0))}): lố ${ngoai.toFixed(1)} u`);
    for (let k = 0; k < 4 / DT && ctx.rimFlow.active; k++) world.step(phim());
    assert.ok(!ctx.rimFlow.active && veVien(ctx.map.rim, ctx.player.x, ctx.player.z).d === 0, `đỉnh ${i}: thả phím vẫn chưa vào lại`);
  }
  assert.ok(thu >= 25, `chỉ thử được ${thu} chỗ`);
  assert.ok(xaNhat > 0, 'có chỗ thật sự ra ngoài');
});

test('Bụng Tàu: bay xuyên từ miệng này sang miệng kia theo lòng, không kẹt', async () => {
  const { ctx: { map } } = await the();
  const [m1, m2] = map.pockets.find((p) => p.id === 'NG-4').mouths;
  // Loang trong lòng tàu bằng bước 1 u, người bán kính 0,4.
  const seen = new Set();
  const queue = [[Math.round(m1.x), Math.round(m1.z)]];
  let toi = false;
  while (queue.length) {
    const [x, z] = queue.pop();
    const k = `${x},${z}`;
    if (seen.has(k) || !trongVien(map.belly.interior, x, z) || penetration(map, x, z, 0.4) > 0) continue;
    seen.add(k);
    toi ||= Math.hypot(x - m2.x, z - m2.z) < 2;
    queue.push([x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]);
  }
  assert.ok(toi, 'không thông');
  assert.ok(ganVien(map.belly.interior, map.belly.hull.x, map.belly.hull.z).d > 5, 'giữa thân là khoang rỗng');
});

test('về trạm: hành lang chỉ dài hết rìa gần, bay ra rồi vào lại thì về được', async () => {
  const world = await the();
  const { ctx } = world;
  assert.deepEqual([ctx.map.corridor.minZ, ctx.map.corridor.maxZ], [0, 72]);
  for (let k = 0; k < 3 / DT; k++) world.step(phim({ moveX: 1 }));
  assert.ok(ctx.player.x > 6);
  ctx.events.emit('player:teleport', { x: -3, z: 50 });
  world.step(phim());
  assert.equal(ctx.player.prompt?.type, 'return');
});

test('lưới ngoài viền: khớp phép đo từng điểm, ô xa quá dải tự do thì chặn', async () => {
  const { luoiNgoaiVien } = await import('../src/map/vien.mjs');
  const { vien } = (await the()).ctx.map.rim;
  const luoi = { minX: -20, minZ: -140, nx: 270, nz: 190, o: 2 };
  const g = luoiNgoaiVien(vien, luoi, 8);
  for (let q = 0; q < g.length; q += 7) {
    const [x, z] = [luoi.minX + ((q % luoi.nx) + 0.5) * 2, luoi.minZ + (Math.floor(q / luoi.nx) + 0.5) * 2];
    const d = trongVien(vien, x, z) ? 0 : ganVien(vien, x, z).d;
    if (Math.abs(d - 8) > 3) assert.equal(g[q], d > 8 ? 1 : 0, `${x}, ${z}: cách ${d.toFixed(1)}`);
  }
});

test('ghép theo seed: cùng seed cùng map, khác seed khác map, ngách đóng bị bịt và tắt đèn, không lộ trên bản đồ', async () => {
  const world = await the();
  const { ctx } = world;
  const lay = (seed) => { ctx.events.emit('map:request', { layout: 'seed', seed }); return ctx.map; };
  const gon = (m) => JSON.stringify([m.solids, m.nodes, m.creatures, m.beacons, m.caches, m.hazardSites, m.sights, m.pockets]);
  const a = lay(7);
  const b = lay(8);
  assert.notEqual(gon(a), gon(b));
  assert.equal(gon(lay(7)), gon(a));
  assert.equal(a.usedFallback, false);
  assert.equal(a.pockets.filter((p) => p.open).length, 7);
  assert.equal(denNgach(a).length, 7 * 2 + 2); // Bụng Tàu có hai miệng
  for (const p of a.pockets) assert.equal(a.solids.some((s) => s.id.startsWith(`BIT-${p.id}-`)), !p.open, p.id);
  assert.deepEqual(a.rim.vien, b.rim.vien, 'viền trên bản đồ như nhau ở mọi chuyến');
  assert.ok(a.sights.length >= 10 && a.sights.every((s) => trongVien(a.rim.vien, s.x, s.z)));
});

test('camera lùi ở Vực Trống: mặc định tắt, bật thì khung lớn thêm 2 giữa vùng và về cỡ thường ở ngoài', async () => {
  const { step, ctx } = await the();
  const { wide } = ctx.map;
  const o = (x, z) => { ctx.events.emit('player:teleport', { x, z }); step(phim()); return ctx.camera.size; };
  const thuong = ctx.params['Camera.Size'];
  assert.equal(o(wide.x, wide.z), thuong);
  ctx.debug ??= {};
  ctx.debug.wideView = true;
  assert.equal(o(wide.x, wide.z), thuong + 2);
  assert.equal(o(20, 36), thuong);
});

test('hình Demo: bảng ảnh thật đủ khóa cho map có hình dáng, vật rắn nào cũng tìm được hình', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const bao = [];
  const store = createImageStore({ load: async () => ({ width: 100, height: 100 }), warn: (s) => bao.push(s) });
  await store.load(docJson('anh/bang-anh.json'));
  assert.deepEqual(bao, []);
  const { ctx } = await the();
  ctx.events.emit('map:request', { layout: 'seed', seed: 7 });
  const daVe = new Set(store.all('canh:wake').flatMap((e) => e.room.thay ?? []));
  for (const s of ctx.map.solids) {
    if (s.id === 'shatterline') continue; // vẽ bằng cụm
    if (daVe.has(s.id)) continue; // cảnh PhotoCraft đã vẽ sẵn vật này
    assert.ok(store.find([s.id, s.group, s.kind], { box: s.shape !== 'circle' }), `${s.id} (${s.group ?? s.kind}) chưa có hình`);
  }
  for (const p of ctx.map.pockets) assert.ok(store.find([`pocket:${p.id}`]), p.id);
  for (const k of ['Shatterline:cluster', 'corridor:buoy', 'H02:end', 'beacon', 'cache', 'H01', 'L2:outer_belt_near', 'L2:outer_belt_mid', 'L2:outer_belt_far']) assert.ok(store.find([k]), k);
  for (let g = 0; g < 360; g += 45) assert.ok(store.find([`H03:${g}`]), `H03:${g}`);
  for (const n of ctx.map.nodes) assert.ok(store.find([n.contentId]), n.contentId);
  for (const id of ['DL-G01', 'DL-G02', 'DL-G04', 'DL-G05']) assert.ok(store.find([id], { state: 'alert' }), id);
});

test('thân tàu: vát và gãy nằm trong hộp va chạm, boong phủ chỗ gãy, The Keel chia lát không mất diện tích', async () => {
  const { duongBao, dungThan, chiaLat } = await import('../src/render/than.mjs');
  const F = docJson('anh/bang-anh.json').formula.hull;
  const dt = (p) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0) / 2;
  assert.ok(Math.abs(dt(duongBao([[0, 0, 4, 2], [4, 0.5, 13, 3.5]])[0]) - 35) < 1e-9);
  const vong = duongBao([[0, 0, 9, 2], [0, 2, 2, 7], [7, 2, 9, 7], [0, 7, 9, 9]]); // khung có lỗ giữa
  assert.deepEqual(vong.map(dt).sort((a, b) => a - b), [-25, 81]);
  const hop = [-6, -2, 6, 2];
  const geo = dungThan([hop], 2.4, F, { id: 'thu' });
  assert.deepEqual(geo.lang.map((l) => l.loai), ['boong', 'than']);
  assert.equal(geo.lang[1].vong[0].g.some(Boolean), true, 'thân 12 u phải gãy đầu');
  for (const l of geo.lang) for (const v of l.vong) for (const [x, z] of [...v.p, ...v.q]) assert.ok(Math.abs(x) <= 6 + 1e-6 && Math.abs(z) <= 2 + 1e-6, `${l.loai} thò ra ngoài hộp`);
  assert.equal(dungThan([hop], 2.4, F, { id: 'thu', ho: () => null }).lang.length, 1, 'đầu bị vật khác bịt thì không gãy');
  const lat = [[-6, -2, 0.01, 2], [0, -2, 6, 1]];
  const lon = dungThan(lat, 3, F, { lon: true, id: 'keel' });
  const noc = chiaLat(lon, [[-6, -2, 0, 2], [0, -2, 6, 1]]).flatMap((o) => o.lang.at(-1).noc);
  assert.ok(Math.abs(noc.reduce((s, p) => s + dt(p), 0) - lon.lang.at(-1).vong.reduce((s, v) => s + dt(v.q), 0)) < 0.05);
});

test('dò va chạm theo ô và theo dải cho kết quả y hệt dò hết, trên map Vành đai thật', async () => {
  const { isFree } = await import('../src/creature/geometry.mjs');
  const { contactWith } = await import('../src/player/collision.mjs');
  const { map } = (await the()).ctx;
  const vien = map.rim.vien;
  assert.ok(vien.length > 40 && map.solids.length > 40);
  const dem = [0, 0];
  for (let i = 0; i < 4000; i++) {
    const x = -20 + ((i * 7.31) % 520);
    const z = i % 5 ? -130 + ((i * 3.77) % 360) : vien[i % vien.length][1]; // cả điểm ngang đúng đỉnh viền
    let trong = false;
    for (let a = 0, b = vien.length - 1; a < vien.length; b = a++) {
      const [[ax, az], [bx, bz]] = [vien[a], vien[b]];
      if ((az > z) !== (bz > z) && x < ((bx - ax) * (z - az)) / (bz - az) + ax) trong = !trong;
    }
    assert.equal(trongVien(vien, x, z), trong, `viền ${x} ${z}`);
    const r = 0.3 + (i % 4) * 0.5;
    const trongTrai = ![...map.solids, ...(map.doors ?? []).filter((d) => !d.open)].some((s) => contactWith(s, x, z, r));
    assert.equal(isFree(map, x, z, r), trongTrai, `vật rắn ${x} ${z} ${r}`);
    dem[0] += trong; dem[1] += !trongTrai;
  }
  assert.ok(dem[0] > 100 && dem[1] > 100, `mẫu thử quá lệch: ${dem}`);
});
