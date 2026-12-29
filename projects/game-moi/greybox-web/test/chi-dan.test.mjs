// Chỉ dẫn người mới (demo-d4.md): chữ đúng nguồn, bước đúng lúc, học rồi thì thôi.
import { test, assert, docJson } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { CHU, PHIM } from '../src/data/chi-dan.mjs';
import { BUOC, createChiDan, vongSang } from '../src/tools/chi-dan.mjs';
import { tachChu, veDich } from '../src/ui/chi-dan.mjs';
import { createCamera, datRong, RONG_CHUAN } from '../src/core/camera.mjs';

test('chữ: mã tut.* khớp strings.tsv, không câu nào quá 40 ký tự, phím nào cũng có tên', () => {
  const nguon = Object.fromEntries(readFileSync(new URL('../../strings/strings.tsv', import.meta.url), 'utf8').split(/\r?\n/).map((d) => d.split('\t')).map(([ma, chu]) => [ma, chu]));
  for (const [ma, chu] of Object.entries(CHU)) {
    if (ma.startsWith('tut.')) assert.equal(chu, nguon[ma], ma);
    assert.ok(chu.length <= 40, `${ma}: ${chu.length}`);
    for (const [, k] of chu.matchAll(/\{(\w+)\}/g)) assert.ok(PHIM[k] || k === 'slot', k);
  }
  for (const b of BUOC) assert.ok(CHU[b.id], b.id);
  assert.deepEqual(tachChu('demo.drill', { slot: '2' }), ['Bấm ', { phim: '2' }, ' để cầm khoan']);
});

test('T67 chỉ dạy sáng ngày 2 trong trạm, hết sau 8 giây hoặc khi rời trạm', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', day: 1, phase: 'morning' });
  const cd = createChiDan(ctx);
  assert.notEqual(cd.goi('tram', 0).ma, 'tut.t67');
  ctx.game.day = 2;
  ctx.game.phase = 'afternoon';
  assert.notEqual(cd.goi('tram', 1)?.ma, 'tut.t67');
  ctx.game.phase = 'morning';
  assert.notEqual(cd.goi('cuakhi', 2)?.ma, 'tut.t67');
  assert.equal(cd.goi('tram', 4).ma, 'tut.t67');
  for (let i = 1; i <= 16; i++) cd.goi('tram', 4 + i / 2);
  assert.equal(ctx.game.flags.daHoc['tut.t67'], 1);
  assert.notEqual(createChiDan(ctx).goi('tram', 0)?.ma, 'tut.t67');
  ctx.game.flags.daHoc = {};
  const som = createChiDan(ctx);
  assert.equal(som.goi('tram', 0).ma, 'tut.t67');
  ctx.game.where = 'trip';
  som.goi(null, 0.1);
  assert.equal(ctx.game.flags.daHoc['tut.t67'], 1);
});

// ctx giả vừa đủ cho phần chỉ dẫn đọc.
function gia(them = {}) {
  const nghe = {};
  return {
    events: { on: (t, f) => (nghe[t] ??= []).push(f), emit: (t, d) => (nghe[t] ?? []).forEach((f) => f(d)) },
    c1: { Recipe: [] }, input: {}, cargo: { stacks: [] }, creatures: [], trip: { state: 'flying', time: 1 },
    gear: { slots: ['TOL-601', 'TOL-604', null, null], active: 0, beam: { state: 'idle' } },
    game: { where: 'trip', tripIndex: 1, rooms: { KH04: true }, flags: {}, storage: { items: {} } },
    player: { x: 0, z: 0, vx: 0, vz: 0, oxygen: 300, oxygenMax: 330 },
    map: { scene: 'wake', spawn: { x: 0, z: 0 }, solids: [], doors: [], nodes: [], beacons: [], pockets: [], corridor: null, bounds: { minX: -99, maxX: 99, minZ: -99, maxZ: 99 } },
    ...them,
  };
}

test('chuyến đầu: vòng một, dừng trong vòng hai, nhặt, cầm khoan rồi khoan, học rồi không nhắc', () => {
  const ctx = gia();
  const [a, b] = vongSang(ctx.map);
  assert.deepEqual([a.x, b.x], [12, 19]);
  const cd = createChiDan(ctx);
  let t = 0;
  const goi = (n = 1) => { let r; for (let i = 0; i < n; i++) r = cd.goi(null, t += 0.1); return r; };
  const sauNghi = () => goi(25); // giữa hai câu nghỉ 2 giây
  assert.equal(goi().ma, 'tut.t04');
  assert.equal(goi(230).nhay, true, 'quá 20 giây thì đích nhấp nháy');
  Object.assign(ctx.player, { x: 12, vx: 5 });
  assert.equal(goi(), null, 'câu cũ vừa tắt thì nghỉ một nhịp');
  Object.assign(ctx.player, { x: 19, vx: 0 });
  ctx.map.nodes = [{ id: 'p', kind: 'Loose', x: 20, z: 0 }, { id: 'q', kind: 'Node', contentId: 'SLV-102', x: 60, z: 0 }];
  assert.equal(sauNghi().ma, 'tut.t07');
  ctx.map.nodes[0].done = true;
  ctx.events.emit('node:done', { nodeId: 'p' });
  assert.equal(sauNghi().ma, 'tut.t02');
  assert.equal(goi(100), null);
  ctx.player.x = 58;
  sauNghi();
  assert.deepEqual([goi().ma, goi().phim.slot], ['demo.drill', '2']);
  ctx.gear.active = 1;
  assert.equal(goi().ma, 'tut.t08');
  ctx.map.nodes[1].done = true;
  ctx.events.emit('node:done', { nodeId: 'q' });
  assert.equal(goi(), null);
  // Lượt sau của cùng bản lưu không nhắc lại, trừ Oxy sắp hết.
  const sau = gia({ game: ctx.game });
  sau.player.oxygen = 60;
  const cd2 = createChiDan(sau);
  assert.equal(cd2.goi(null, 0).ma, 'tut.t63');
  for (let i = 1; i < 100; i++) cd2.goi(null, i / 10);
  assert.notEqual(cd2.goi(null, 10.1)?.ma, 'tut.t63', 'đọc 8 giây rồi tắt');
  sau.events.emit('trip:start');
  assert.equal(cd2.goi(null, 10.2).ma, 'tut.t63', 'chuyến sau lại báo');
});

test('ở trạm nhắc cách chạy, chạy một lần là thôi (GD-161)', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', flags: { daHoc: { 'tut.t32': 1 } } }); // câu mở bản đồ đứng trước, coi như đã học
  const cd = createChiDan(ctx);
  assert.equal(cd.goi('tram', 0).ma, 'demo.run'); // 'tram' là màn lúc đang đi
  assert.notEqual(cd.goi('khoang', 0.1)?.ma, 'demo.run', 'đang mở màn phòng thì không chen');
  ctx.input.runHeld = true;
  cd.goi('tram', 0.2);
  ctx.input.runHeld = false;
  assert.notEqual(cd.goi('tram', 0.3)?.ma, 'demo.run');
});

test('ngày đầu ở trạm và tối bán đầu: đi tới điểm sáng, mở bán, bình Oxy rồi hình vẽ, có Linh thì không', () => {
  const ctx = gia({ c1: { Recipe: [{ RecipeID: 'RPR-KH04', inputs: [{ itemId: 'RES-101', qty: 1 }] }], ItemDefinition: [] } });
  Object.assign(ctx.game, { where: 'station', tripIndex: 0, rooms: { KH04: false }, milestones: {}, phase: 'morning' });
  const cd = createChiDan(ctx);
  assert.equal(cd.goi('tram', 0).ma, 'tut.t01');
  cd.goi('cuakhi', 0.1);
  assert.equal(cd.goi('cuakhi', 3).ma, 'tut.t03');
  Object.assign(ctx.game, { tripIndex: 1, rooms: { KH04: true }, phase: 'evening' });
  cd.goi('menu', 4);
  assert.equal(cd.goi('menu', 7).ma, 'tut.t21');
  ctx.game.milestones['C1.8'] = 1;
  cd.goi('baocao', 8);
  assert.equal(cd.goi('baocao', 11).ma, 'tut.t64');
  for (let t = 11; t < 20; t += 0.4) cd.goi('baocao', t);
  assert.equal(cd.goi('baocao', 23).ma, 'tut.t65');
  // Đơn hết giờ, chưa giao được: không nói có hình vẽ. Mua bình Oxy rồi thì lời mời tắt ngay.
  const hut = gia();
  Object.assign(hut.game, { where: 'station', tripIndex: 1, rooms: { KH04: true }, milestones: {}, phase: 'sleep', lastTrade: {} });
  const ch = createChiDan(hut);
  ch.goi('baocao', 0);
  assert.equal(ch.goi('baocao', 3).ma, 'tut.t64');
  hut.game.lastTrade.oxy = 1;
  for (let t = 3.4; t < 30; t += 0.4) assert.ok(!['tut.t64', 'tut.t65'].includes(ch.goi('baocao', t)?.ma), `giây ${t.toFixed(1)}`);
  const cu = gia();
  Object.assign(cu.game, { where: 'station', rooms: { KH04: true }, milestones: { 'C1.6': 3 }, phase: 'sleep' });
  assert.equal(createChiDan(cu).goi('baocao', 0), null, 'bản lưu đã có Linh: không nói bình Oxy và hình vẽ');
});

test('GD-181: cạnh đồ nhặt được thì câu nhặt thắng câu bay tới vòng sáng, nhặt món đầu là tắt hẳn', () => {
  const ctx = gia();
  ctx.map.nodes = [{ id: 'n1', kind: 'Loose', x: 8, z: 0 }];
  const cd = createChiDan(ctx);
  let t = 0;
  const goi = (giay) => { let r; for (const het = t + giay; t < het;) r = cd.goi(null, t += 0.4); return r?.ma; };
  assert.equal(goi(1), 'tut.t04');
  ctx.player.x = 6;
  assert.equal(goi(3), 'tut.t07');
  ctx.map.nodes[0].done = true;
  ctx.events.emit('node:done', { nodeId: 'n1' });
  ctx.player.x = 0;
  for (let i = 0; i < 20; i++) assert.notEqual(goi(0.4), 'tut.t04');
});

test('đang đánh Scrapmaw chỉ hiện chỉ dẫn của trận, câu khác chờ xong trận', () => {
  const ctx = gia();
  Object.assign(ctx.map, { scene: 'cinder', beacons: [{ x: 2, z: 0 }] });
  ctx.game.flags.daHoc = { 'tut.t04': 1, 'tut.t02': 1 };
  ctx.boss = { state: 'p2' };
  const cd = createChiDan(ctx);
  assert.equal(cd.goi(null, 0), null, 'đứng cạnh Beacon giữa trận thì không nhắc về trạm');
  ctx.creatures = [{ x: 1, z: 0, hp: 9, part: true, attack: { phase: 'telegraph' } }];
  assert.equal(cd.goi(null, 0.1).ma, 'tut.t14');
  ctx.creatures = [];
  ctx.player.oxygen = 10;
  assert.equal(cd.goi(null, 0.15).ma, 'tut.t63', 'giữa trận vẫn báo sắp hết Oxy');
  ctx.player.oxygen = 300;
  ctx.boss = { state: 'dead' };
  assert.equal(cd.goi(null, 3), null, 'thân boss chưa gục hết');
  assert.equal(cd.goi(null, 7).ma, 'tut.t15');
});

test('đã giao đơn đầu thì không dạy lại bài nhập môn', () => {
  const ctx = gia();
  ctx.map.nodes = [{ id: 'p', kind: 'Loose', x: 1, z: 0 }];
  ctx.game.flags.daHoc = { 'tut.t04': 1 };
  assert.equal(createChiDan(ctx).goi(null, 0).ma, 'tut.t07');
  ctx.game.milestones = { 'C1.8': 3 };
  assert.equal(createChiDan(ctx).goi(null, 0), null);
});

test('cảnh báo chiếm thanh, câu cũ quay lại sau', () => {
  const ctx = gia();
  const cd = createChiDan(ctx);
  assert.equal(cd.goi(null, 0).ma, 'tut.t04');
  ctx.creatures = [{ id: 'c', hp: 5, x: 2, z: 0, attack: { phase: 'telegraph' } }];
  assert.deepEqual([cd.goi(null, 0.1).ma, cd.goi(null, 0.2).canh], ['tut.t14', true]);
  ctx.events.emit('player:dash');
  assert.notEqual(cd.goi(null, 0.3)?.ma, 'tut.t14');
  assert.equal(cd.goi('tamdung', 0.4), null, 'đang mở màn khác thì không nhắc chuyện bay');
});

test('chuyến đầu của lượt chơi mới dùng map chọn sẵn, chuyến sau theo lượt chơi', async () => {
  const { seedChuyen, SEED_DAU } = await import('../src/game/index.mjs');
  assert.deepEqual([seedChuyen(5, 1, false), seedChuyen(99, 1, false)], [SEED_DAU, SEED_DAU]);
  assert.notEqual(seedChuyen(5, 2, true), seedChuyen(99, 2, true));
});

test('Khoang neo còn hỏng: chuyến nào cũng là map chuyến đầu với đồ cố định, sửa xong thì map theo lượt chơi', async () => {
  const [{ createWorld }, game] = await Promise.all(['../src/core/world.mjs', '../src/game/index.mjs'].map((u) => import(u)));
  const { ctx } = await createWorld({ ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') }, { seed: 1 });
  assert.equal(game.choiMoi(ctx, { seed: 5 }).ok, true);
  const bay = (seed) => { ctx.events.emit('map:request', { layout: 'seed', seed, phase: 'Morning' }); return ctx.map; };
  const m = bay(game.seedChuyen(5, 2, true));
  assert.equal(m.seed, game.SEED_DAU);
  assert.equal(m.chuyenDau.length, ctx.c1.FirstTripNode.length);
  const cho = m.chuyenDau.map((id) => m.nodes.find((n) => n.id === id));
  assert.deepEqual([cho[0].loot, cho[7].contentId, cho[9].kind], [[{ itemId: 'RES-101', qty: 2 }], 'SLV-102', 'Container']);
  // Nhặt hết thì dư đủ giá sửa neo.
  const tong = {};
  for (const n of cho) for (const l of n.loot) tong[l.itemId] = (tong[l.itemId] ?? 0) + l.qty;
  for (const i of game.kiemSua(ctx, 'KH04').inputs) assert.ok(tong[i.itemId] >= i.qty, i.itemId);
  ctx.game.rooms.KH04 = true;
  const sau = bay(game.seedChuyen(5, 2, true));
  assert.deepEqual([sau.seed, sau.chuyenDau], [game.seedChuyen(5, 2, true), undefined]);
});

test('dấu hướng chuyến đầu: chỗ kế tiếp, đủ đồ nhưng chưa mở hòm thì chưa chỉ về, mở rồi thì chỉ hành lang', () => {
  const ctx = gia({ c1: { Recipe: [{ RecipeID: 'RPR-KH04', inputs: [{ itemId: 'RES-101', qty: 1 }] }], ItemDefinition: [] } });
  Object.assign(ctx.game, { tripIndex: 2, rooms: { KH04: false }, flags: { daHoc: Object.fromEntries(BUOC.map((b) => [b.id, 1])) } });
  Object.assign(ctx.map, { corridor: { minX: -4, maxX: -2, minZ: -10, maxZ: 10 }, chuyenDau: ['a', 'h', 'b'],
    nodes: [{ id: 'a', kind: 'Loose', x: 10, z: 0 }, { id: 'h', kind: 'Container', x: 20, z: 0 }, { id: 'b', kind: 'Loose', x: 30, z: 0 }] });
  const cd = createChiDan(ctx);
  const x = () => { const r = cd.goi(null, 0); assert.equal(r.ma, null); return r.dich.x; };
  assert.equal(x(), 10);
  ctx.cargo.stacks = [{ itemId: 'RES-101', qty: 1 }];
  ctx.map.nodes[0].done = true;
  assert.equal(x(), 20, 'đủ đồ nhưng chưa mở hòm đầu');
  ctx.map.nodes[2].done = true;
  assert.equal(x(), 20, 'đi quá thì quay lại chỗ sót');
  ctx.map.nodes[1].done = true;
  assert.equal(x(), -3);
});

test('mũi tên cạnh người chỉ hiện khi đích ngoài khung hay dưới ô HUD, đích ở mép không làm nháy, 16:9 và 3:1', () => {
  let to = 0; // mũi tên là hình tô duy nhất, vòng sáng chỉ có nét
  const g = new Proxy({}, { get: (_, k) => () => { if (k === 'fill') to += 1; }, set: () => true });
  let luc = 0;
  const co = (cam, dich, hud) => { luc += 1; to = 0; veDich(g, cam, { x: 0, z: 0 }, { r: 1, ...dich }, false, luc, true, hud); return to === 1; };
  try {
    for (const rong of [1920, 3240]) {
      datRong(rong);
      const cam = createCamera({ x: 0, z: 0, size: 5, smoothTime: 0, deadZone: 0 });
      const mep = rong / 2 / 152.7; // u theo đường ngang màn (x tăng, z giảm)
      assert.equal(co(cam, { x: mep - 0.3, z: 0.3 - mep }), false, `${rong}: xa mà còn thấy thì chỉ có vòng`);
      assert.equal(co(cam, { x: mep + 0.3, z: -mep - 0.3 }), true, `${rong}: ngoài khung`);
      const p = cam.toScreen(3, 3);
      assert.equal(co(cam, { x: 3, z: 3 }, [{ l: p.x - 50, r: p.x + 50, t: p.y - 50, b: p.y + 50 }]), true, 'dưới ô HUD');
      assert.equal(co(cam, { x: 3, z: 3 }), false);
      const nhip = Array.from({ length: 20 }, (_, i) => { to = 0; veDich(g, cam, { x: 0, z: 0 }, { r: 1, x: mep + (i % 4 ? -0.02 : 0.02), z: -mep }, false, luc + 1 + i / 50, true); return to; });
      luc += 2;
      assert.ok(nhip.every((n) => n === 1), nhip.join(''));
    }
  } finally { datRong(RONG_CHUAN); }
});
