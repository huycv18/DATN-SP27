// Chỉ dẫn người mới (demo-d4.md): chữ đúng nguồn, bước đúng lúc, học rồi thì thôi.
import { test, assert } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { CHU, PHIM } from '../src/data/chi-dan.mjs';
import { BUOC, createChiDan, vongSang } from '../src/tools/chi-dan.mjs';
import { tachChu } from '../src/ui/chi-dan.mjs';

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
  assert.equal(goi().ma, 'tut.t04');
  assert.equal(goi(230).nhay, true, 'quá 20 giây thì đích nhấp nháy');
  Object.assign(ctx.player, { x: 12, vx: 5 });
  assert.equal(goi().ma, 'tut.t05');
  Object.assign(ctx.player, { x: 19 });
  assert.equal(goi().ma, 'tut.t05', 'còn bay nhanh thì chưa xong');
  ctx.player.vx = 0;
  ctx.map.nodes = [{ id: 'p', kind: 'Loose', x: 20, z: 0 }, { id: 'q', kind: 'Node', contentId: 'SLV-102', x: 60, z: 0 }];
  assert.equal(goi().ma, 'tut.t07');
  ctx.map.nodes[0].done = true;
  ctx.events.emit('node:done', { nodeId: 'p' });
  assert.equal(goi().ma, 'tut.t02');
  assert.equal(goi(100), null);
  ctx.player.x = 58;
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
  assert.equal(cd2.goi(null, 0).ma, 'demo.oxy25');
  for (let i = 1; i < 100; i++) cd2.goi(null, i / 10);
  assert.notEqual(cd2.goi(null, 10.1)?.ma, 'demo.oxy25', 'đọc 8 giây rồi tắt');
  sau.events.emit('trip:start');
  assert.equal(cd2.goi(null, 10.2).ma, 'demo.oxy25', 'chuyến sau lại báo');
});

test('cảnh báo chiếm thanh, câu cũ quay lại sau', () => {
  const ctx = gia();
  const cd = createChiDan(ctx);
  assert.equal(cd.goi(null, 0).ma, 'tut.t04');
  ctx.creatures = [{ id: 'c', hp: 5, x: 2, z: 0, attack: { phase: 'telegraph' } }];
  assert.deepEqual([cd.goi(null, 0.1).ma, cd.goi(null, 0.2).canh], ['tut.t14', true]);
  ctx.events.emit('player:dash');
  assert.notEqual(cd.goi(null, 0.3).ma, 'tut.t14');
  assert.equal(cd.goi('tamdung', 0.4), null, 'đang mở màn khác thì không nhắc chuyện bay');
});

test('chuyến đầu của lượt chơi mới dùng map chọn sẵn, chuyến sau theo lượt chơi', async () => {
  const { seedChuyen, SEED_DAU } = await import('../src/game/index.mjs');
  assert.deepEqual([seedChuyen(5, 1), seedChuyen(99, 1)], [SEED_DAU, SEED_DAU]);
  assert.notEqual(seedChuyen(5, 2), seedChuyen(99, 2));
});
