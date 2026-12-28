// Driftlife, node có độ bền, hòm Cinder và portal:lock của Dev 3. Chạy trên bộ số chương 1 thật.
import { test, assert, gan, docJson, khoaNgauNhien } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import * as creature from '../src/creature/index.mjs';
import { attackDef } from '../src/creature/bang.mjs';
import { createWorld, MODULE_ORDER } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { penetration } from '../src/player/collision.mjs';
import { chamThan, blocked } from '../src/gear/geometry.mjs';
import { isFree, lineOfSight } from '../src/creature/geometry.mjs';

const DT = 0.02;
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const c1 = await napC1();
const c1Attack = (id) => attackDef((t) => c1[t], id);

// Chỉ map và creature. game giả đặt ctx.game, người là một điểm do test điều khiển.
async function world({ seed = null, game = true } = {}) {
  const setup = { init: (ctx) => { if (game) { ctx.game = { where: 'trip' }; ctx.c1 = c1; } else ctx.game = null; } };
  const mods = { params: setup, map, ...(MODULE_ORDER.includes('creature') && { creature }) };
  const { ctx, step } = await createWorld(data, { modules: mods });
  const manual = !mods.creature;
  if (manual) creature.init(ctx);
  const log = [];
  for (const name of ['creature:hit', 'creature:died', 'node:done']) ctx.events.on(name, (d) => log.push({ name, ...d }));
  if (seed !== null) ctx.events.emit('map:request', { layout: 'seed', seed });
  const run = (seconds, each) => {
    for (let i = 0; i < Math.round(seconds / DT); i++) {
      step({});
      if (manual) creature.step(ctx, DT);
      each?.();
    }
  };
  const emit = (name, d) => ctx.events.emit(name, d);
  return { ctx, run, log, emit };
}

const of = (ctx, id) => ctx.creatures.filter((c) => c.speciesId === id);
const place = (ctx, x, z) => { ctx.player = { x, z, radius: 0.4, invulnerable: false }; };
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// Chỗ trống cách con vật d u, nhìn thấy được nó, ở hướng offset độ so với hướng mặt.
function near(ctx, c, d, offset = 0) {
  for (let k = 0; k < 72; k++) {
    const a = ((c.faceDeg + offset + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (offset ? 0.5 : 2)) * Math.PI) / 180;
    const p = { x: c.x + Math.cos(a) * d, z: c.z + Math.sin(a) * d };
    if (isFree(ctx.map, p.x, p.z, 0.4) && lineOfSight(ctx.map, c.x, c.z, p.x, p.z)) return p;
  }
  return null;
}
// Con đầu tiên của loài có chỗ đứng hợp lệ, đặt người vào đó.
function stand(ctx, speciesId, d, offset = 0) {
  for (const c of of(ctx, speciesId)) {
    const p = near(ctx, c, d, offset);
    if (p) { place(ctx, p.x, p.z); return c; }
  }
  throw new Error(`không có chỗ đứng cạnh ${speciesId}`);
}
// Tìm seed có đủ bốn loài.
async function full() {
  for (let seed = 1; seed < 200; seed++) {
    const w = await world({ seed });
    if (['DL-G01', 'DL-G02', 'DL-G04', 'DL-G05'].every((s) => of(w.ctx, s).length)) return w;
  }
  throw new Error('không seed nào đủ 4 loài');
}

test('chế độ Bay thử: không sinh vật, map giữ nguyên dạng', async () => {
  const { ctx, run } = await world({ game: false });
  run(1);
  assert.deepEqual(ctx.creatures, []);
  assert.ok(ctx.map.nodes.every((n) => !('durability' in n) && !('loot' in n)));
  assert.ok(ctx.map.portals.every((p) => !('locked' in p)));
});

test('về màn mở đầu thì map và sinh vật sạch như Bay thử', async () => {
  const w = await world({ seed: 5 });
  assert.ok(w.ctx.map.nodes.some((n) => n.loot));
  w.ctx.game = null;
  w.emit('game:changed', {});
  w.run(DT);
  assert.ok(w.ctx.map.nodes.every((n) => !('loot' in n)));
  assert.deepEqual(w.ctx.creatures, []);
});

test('sinh đàn theo map.creatures và CreatureStats, cùng seed thì giống hệt', async () => {
  await khoaNgauNhien(async () => {
    const a = await world({ seed: 7 });
    const b = await world({ seed: 7 });
    assert.equal(a.ctx.creatures.length, a.ctx.map.creatures.reduce((s, p) => s + p.count, 0));
    for (const c of a.ctx.creatures) {
      const stats = c1.CreatureStats.find((r) => r.CreatureStatsID === c.speciesId);
      assert.ok(c.kg >= stats.MinWeight && c.kg <= stats.MaxWeight, `${c.id} kg ${c.kg}`);
      assert.equal(c.hp, stats.MaxHP);
      assert.equal(c.state, 'drift');
      assert.ok(penetration(a.ctx.map, c.x, c.z, c.radius) < 1e-3, `${c.id} trong vật cản`);
    }
    assert.ok(new Set(a.ctx.creatures.map((c) => c.kg)).size > 5, 'kg riêng từng con');
    a.run(20);
    b.run(20);
    assert.deepEqual(a.ctx.creatures, b.ctx.creatures);
  });
});

test('60 giây trôi và đuổi: không con nào lọt vào vật cản', async () => {
  const w = await full();
  place(w.ctx, w.ctx.map.spawn.x, w.ctx.map.spawn.z);
  for (const c of [...w.ctx.creatures]) w.emit('creature:damage', { id: c.id, amount: 1 });
  const goals = of(w.ctx, 'DL-G05').concat(of(w.ctx, 'DL-G04')).map((c) => ({ x: c.x, z: c.z }));
  let t = 0;
  w.run(60, () => {
    const g = goals[Math.floor(t / 500) % goals.length];
    place(w.ctx, g.x + Math.cos(t / 40) * 3, g.z + Math.sin(t / 40) * 3);
    t++;
    for (const c of w.ctx.creatures) assert.ok(penetration(w.ctx.map, c.x, c.z, c.radius) < 0.02, `${c.id} ${c.state} lún ở ${c.x},${c.z}`);
  });
  assert.ok(w.log.some((e) => e.name === 'creature:hit'));
});

test('Driftmoth: người tới sát vẫn trôi, bị bắn thì cả đám tản ra, không đánh', async () => {
  const w = await full();
  const moth = stand(w.ctx, 'DL-G01', 1.5);
  w.run(2);
  assert.ok(of(w.ctx, 'DL-G01').every((c) => c.state === 'drift' || c.state === 'alert'));
  const before = dist(moth, w.ctx.player);
  w.emit('creature:damage', { id: moth.id, amount: 3 });
  assert.equal(moth.hp, 7, 'trừ HP ngay');
  assert.equal(moth.state, 'flee');
  w.run(1);
  assert.ok(dist(moth, w.ctx.player) > before + 1);
  w.run(10);
  assert.equal(moth.state, 'drift');
  assert.equal(moth.hp, 7, 'HP không hồi');
  assert.equal(w.log.filter((e) => e.name === 'creature:hit').length, 0);
});

test('Skitter Ray: thấy người thì lướt đi 3 giây rồi nghỉ, sau lưng thì không thấy', async () => {
  const w = await full();
  const ray = stand(w.ctx, 'DL-G02', 3, 180);
  w.run(DT);
  assert.equal(ray.state, 'drift', 'đứng sau lưng, góc nhìn 200 độ');
  const p = near(w.ctx, ray, 3);
  place(w.ctx, p.x, p.z);
  w.run(0.2 + DT);
  assert.equal(ray.state, 'flee');
  const start = { x: ray.x, z: ray.z };
  w.run(1);
  assert.ok(dist(start, ray) > 3, `lướt ${dist(start, ray).toFixed(2)} u trong 1 giây`);
  place(w.ctx, -50, -50);
  w.run(2.1);
  assert.equal(ray.state, 'drift');
});

test('Sting Krill: chỉ phản công khi một con bị đánh, cả đàn cùng vào', async () => {
  const w = await full();
  const krill = stand(w.ctx, 'DL-G04', 3);
  const swarm = of(w.ctx, 'DL-G04').filter((c) => c.groupId === krill.groupId);
  w.run(3);
  assert.ok(swarm.every((c) => c.state === 'drift'), 'chưa bị đánh thì bỏ qua');
  w.emit('creature:damage', { id: krill.id, amount: 3 });
  w.run(0.3 + 0.25 * swarm.length + 0.1); // con thứ n chậm n lần GroupAlertDelay
  assert.ok(swarm.every((c) => c.state === 'attack'), swarm.map((c) => c.state).join(','));
  w.run(6);
  const hits = w.log.filter((e) => e.name === 'creature:hit');
  assert.ok(hits.length > 0);
  assert.ok(hits.every((h) => h.type === 'krill_charge' && (h.oxyLoss === 4 || h.oxyLoss === 0)));
  assert.equal(new Set(hits.map((h) => h.hitKey)).size, hits.length, 'mỗi đòn trúng một lần');
  // Rút ra xa hơn 12 u thì bỏ đuổi.
  place(w.ctx, w.ctx.player.x + 100, w.ctx.player.z);
  w.run(3);
  assert.ok(swarm.every((c) => c.state === 'return' || c.state === 'drift'));
});

test('đòn ba pha: báo trước đủ giây, hướng khóa cuối pha báo, đứng né thì trượt', async () => {
  const w = await full();
  const krill = stand(w.ctx, 'DL-G04', 3);
  w.emit('creature:damage', { id: krill.id, amount: 1 });
  let steps = 0;
  while (!krill.attack && steps++ < 500) w.run(DT);
  assert.equal(krill.attack.phase, 'telegraph');
  let telegraph = 0;
  while (krill.attack.phase === 'telegraph') { w.run(DT); telegraph += DT; }
  gan(telegraph, 0.7, DT + 1e-9, 'giây báo trước');
  const locked = krill.attack.dirDeg;
  place(w.ctx, -50, -50);
  w.run(0.2);
  assert.equal(krill.attack.phase, 'active');
  assert.equal(krill.attack.dirDeg, locked);
  assert.ok(!w.log.some((e) => e.name === 'creature:hit' && e.id === krill.id));
});

test('Arc Eel: đe dọa rồi đánh trong lãnh thổ, ra quá 10 u khỏi điểm neo thì quay về', async () => {
  const w = await full();
  const eel = stand(w.ctx, 'DL-G05', 2);
  const anchor = w.ctx.map.creatures.find((p) => p.id === eel.groupId);
  w.run(0.3 + DT);
  assert.equal(eel.state, 'alert');
  w.run(3);
  const hit = w.log.find((e) => e.name === 'creature:hit');
  assert.ok(hit, 'phải trúng người đứng yên');
  const pattern = c1Attack(hit.type);
  assert.equal(hit.oxyLoss, pattern.oxy);
  assert.equal(hit.pushTime, pattern.pushTime);
  assert.deepEqual(hit.interrupt, pattern.interrupt);
  place(w.ctx, anchor.x + 40, anchor.z);
  w.run(15);
  assert.equal(eel.state, 'drift');
  assert.ok(dist(eel, anchor) < 5.5, 'trôi trong PatrolRadius 5 quanh điểm neo');
});

test('chậm lại: trúng đòn thì khựng rồi hồi, trúng liên tục không cộng dồn, yếu máu và bị kéo thì chậm thêm, có sàn', async () => {
  const w = await full();
  const c = stand(w.ctx, 'DL-G02', 4);
  const toc = () => Math.hypot(c.vx, c.vz);
  c.hp = c.maxHp = 1000; // chỉ xét trúng đòn, chưa tới mức yếu máu
  const ban = () => { place(w.ctx, c.x + 3, c.z); w.emit('creature:damage', { id: c.id, amount: 1, source: 'test' }); };
  ban();
  w.run(1);
  const day = toc();
  gan(day, 4.3, 0.05);
  ban();
  w.run(DT);
  assert.ok(toc() < day * 0.55 && toc() > day * 0.45, `khựng ngay: ${toc()}`);
  ban(); ban();
  w.run(DT);
  assert.ok(toc() > day * 0.45, 'trúng liên tục không cộng dồn');
  w.run(0.62);
  gan(toc(), day, 0.05);
  c.hp = 690; w.run(DT); gan(toc(), day * 0.9, 0.05);
  c.hp = 290; w.run(DT); gan(toc(), day * 0.7, 0.05);
  // Bị kéo: từ hệ số của loài (0,7) xuống 0,35 khi thanh bắt đầy, nhân yếu máu 0,7 thì chạm sàn 0,25.
  w.emit('creature:held', { id: c.id, held: true });
  const keo = (progress, hp) => { c.hp = hp; w.ctx.gear = { beam: { targetId: c.id, progress } }; w.run(DT); return toc() / day; };
  gan(keo(0, 1000), 0.7, 0.03);
  gan(keo(1, 1000), 0.35, 0.03);
  gan(keo(1, 290), 0.25, 0.03);
});

test('Sting Krill đi thành đàn: tụ lại, cùng hướng, không chồng nhau', async () => {
  const w = await full();
  const tb = (ds, f) => ds.reduce((s, c) => s + f(c), 0) / ds.length;
  const do_ = { rong: 0, huong: 0, gan: 0, n: 0 };
  w.run(8);
  for (let k = 0; k < 20; k++) {
    w.run(1);
    for (const p of w.ctx.map.creatures.filter((o) => o.contentId === 'DL-G04')) {
      const ds = w.ctx.creatures.filter((c) => c.groupId === p.id);
      if (ds.length < 3) continue;
      const [cx, cz] = [tb(ds, (c) => c.x), tb(ds, (c) => c.z)];
      do_.n++;
      do_.rong += tb(ds, (c) => Math.hypot(c.x - cx, c.z - cz));
      do_.huong += Math.hypot(tb(ds, (c) => Math.cos((c.faceDeg * Math.PI) / 180)), tb(ds, (c) => Math.sin((c.faceDeg * Math.PI) / 180)));
      do_.gan += tb(ds, (c) => Math.min(...ds.filter((o) => o !== c).map((o) => dist(o, c))));
    }
  }
  for (const t of ['rong', 'huong', 'gan']) do_[t] /= do_.n;
  assert.ok(do_.rong < 1.2, `đàn rộng ${do_.rong}`);
  assert.ok(do_.huong > 0.6, `cùng hướng ${do_.huong}`);
  assert.ok(do_.gan > 0.6, `chồng nhau ${do_.gan}`);
});

test('vật cản L1 chặn tầm nhìn', () => {
  const m = { solids: [{ id: 's', shape: 'box', x: 5, z: 0, w: 1, d: 4, rotDeg: 0 }], doors: [] };
  assert.equal(lineOfSight(m, 0, 0, 10, 0), false);
  assert.equal(lineOfSight(m, 0, 3, 10, 3), true);
  m.solids = [{ id: 'c', shape: 'circle', x: 5, z: 0.5, r: 1 }];
  assert.equal(lineOfSight(m, 0, 0, 10, 0), false);
  assert.equal(lineOfSight(m, 0, 0, 3, 0), true);
});

test('tê liệt, bị giữ, bị bắt, chết theo sự kiện', async () => {
  const w = await full();
  const [krill, other] = of(w.ctx, 'DL-G04');
  const eel = of(w.ctx, 'DL-G05')[0];
  w.emit('creature:stasis', { id: eel.id, seconds: 3 });
  assert.equal(eel.state, 'stasis');
  gan(eel.stasisTime, 1.8, 1e-9, 'hệ số 0,6 của Arc Eel');
  w.run(1.8 + 0.6 + 0.1);
  assert.notEqual(eel.state, 'stasis');

  w.emit('creature:held', { id: krill.id, held: true });
  assert.equal(krill.state, 'held');
  place(w.ctx, krill.x + 2, krill.z);
  w.run(0.3 + 0.25 * of(w.ctx, 'DL-G04').length + 0.1);
  assert.equal(krill.state, 'held');
  assert.equal(krill.attack, null, 'con đang bị bắt không ra đòn');
  assert.equal(other.groupId === krill.groupId ? other.state : 'attack', 'attack', 'đàn lao vào người bắt');
  w.emit('creature:held', { id: krill.id, held: false });
  assert.notEqual(krill.state, 'held');

  const n = w.ctx.creatures.length;
  w.emit('creature:captured', { id: krill.id });
  assert.equal(w.ctx.creatures.length, n - 1);
  w.emit('creature:damage', { id: eel.id, amount: 500 });
  assert.equal(w.ctx.creatures.length, n - 2);
  const died = w.log.filter((e) => e.name === 'creature:died');
  assert.equal(died.length, 1);
  assert.deepEqual([died[0].id, died[0].speciesId, died[0].kg], [eel.id, 'DL-G05', eel.kg]);
  w.emit('creature:damage', { id: eel.id, amount: 5 });
  assert.equal(w.log.filter((e) => e.name === 'creature:died').length, 1);
});

test('node: độ bền, dụng cụ, loot quay sẵn đúng bảng và lặp lại được', async () => {
  const a = await world({ seed: 11 });
  const b = await world({ seed: 11 });
  assert.deepEqual(a.ctx.map.nodes.map((n) => n.loot), b.ctx.map.nodes.map((n) => n.loot));
  for (const n of a.ctx.map.nodes) {
    const def = c1.ResourceNode.find((r) => r.ResourceNodeID === n.contentId);
    assert.equal(n.toolTag, def.RequiredToolTags);
    assert.equal(n.toolTier, def.RequiredMiningTier);
    assert.equal(n.maxDurability, def.MaxDurability);
    const groups = c1.LootGroup.filter((g) => g.LootTableID === def.LootTableID);
    const pool = c1.LootEntry.filter((e) => groups.some((g) => g.LootGroupID === e.LootGroupID));
    assert.ok(n.loot.length >= 1 && n.loot.every((l) => l.qty > 0 && pool.some((e) => e.ItemID === l.itemId)), n.id);
  }
  const node = a.ctx.map.nodes.find((n) => n.maxDurability);
  a.emit('node:damage', { nodeId: node.id, amount: 10 });
  assert.equal(node.durability, node.maxDurability - 10);
  assert.equal(node.done, false);
  a.emit('node:damage', { nodeId: node.id, amount: 1000 });
  a.emit('node:damage', { nodeId: node.id, amount: 1000 });
  assert.equal(node.done, true);
  assert.equal(a.log.filter((e) => e.name === 'node:done').length, 1);
  a.emit('trip:reset', {});
  assert.equal(node.done, false);
  assert.equal(node.durability, node.maxDurability);
});

test('Cinder: ba hòm kèm Blueprint, trạng thái giữ khi ra vào, portal:lock và D3', async () => {
  const w = await world({ seed: 3 });
  w.emit('portal:lock', { id: 'cinder-enter', locked: true, text: 'Cần sửa KH04' });
  assert.equal(w.ctx.map.portals[0].locked, true);
  assert.equal(w.ctx.map.portals[0].lockedText, 'Cần sửa KH04');
  w.emit('scene:request', { to: 'cinder' });
  assert.equal(w.ctx.map.scene, 'wake', 'cổng khóa thì không vào');
  w.emit('portal:lock', { id: 'cinder-enter', locked: false });
  assert.equal(w.ctx.map.portals[0].locked, false);

  const outer = w.ctx.map.nodes[0];
  w.emit('node:done', { nodeId: outer.id });
  w.emit('scene:request', { to: 'cinder' });
  w.run(DT);
  assert.equal(w.ctx.map.scene, 'cinder');
  assert.ok(w.ctx.creatures.every((c) => c.speciesId === 'BS-1'), 'Cinder chỉ có Scrapmaw');
  const box = (id) => w.ctx.map.nodes.find((n) => n.id === id);
  assert.deepEqual(w.ctx.map.nodes.map((n) => n.id).sort(), ['BOX-C2', 'BOX-C3', 'BOX-C5', 'BOX-C7']);
  assert.ok(box('BOX-C3').loot.some((l) => l.itemId === 'BPR-111' && l.qty === 1));
  assert.ok(box('BOX-C5').loot.some((l) => l.itemId === 'BPR-112' && l.qty === 1));
  assert.ok(!box('BOX-C2').loot.some((l) => l.itemId.startsWith('BPR')));
  assert.ok(w.ctx.map.nodes.every((n) => n.kind === 'Container' && n.holdSeconds === 3 && n.toolTag === null));
  assert.ok(!w.ctx.map.props.some((p) => p.id.startsWith('BOX-C') && box(p.id)));
  w.emit('node:done', { nodeId: 'BOX-C3' });
  w.emit('boss:down', { id: 'BS-1' });
  assert.equal(w.ctx.map.doors.find((d) => d.id === 'D3').open, true);
  w.emit('scene:request', { to: 'wake' });
  assert.equal(w.ctx.map.nodes[0].done, true);
  w.emit('scene:request', { to: 'cinder' });
  assert.equal(box('BOX-C3').done, true);
});

test('Blueprint đã đem về thì hòm không cho lại', async () => {
  const w = await world({ seed: 3 });
  w.ctx.game.blueprints = ['BPR-111'];
  w.emit('map:request', { layout: 'seed', seed: 4 });
  w.emit('scene:request', { to: 'cinder' });
  const items = (id) => w.ctx.map.nodes.find((n) => n.id === id).loot.map((l) => l.itemId);
  assert.ok(!items('BOX-C3').includes('BPR-111'));
  assert.ok(items('BOX-C5').includes('BPR-112'));
});

test('giữ con vật qua lần ra vào Cinder', async () => {
  const w = await world({ seed: 3 });
  const c = w.ctx.creatures[0];
  const n = w.ctx.creatures.length;
  w.emit('creature:damage', { id: c.id, amount: 1 });
  w.emit('scene:request', { to: 'cinder' });
  w.emit('scene:request', { to: 'wake' });
  assert.equal(w.ctx.creatures.length, n);
  assert.equal(w.ctx.creatures.find((o) => o.id === c.id).hp, c.maxHp - 1);
  w.emit('trip:reset', {});
  assert.equal(w.ctx.creatures.find((o) => o.id === c.id).hp, c.maxHp);
});

// Vào C6 ở chuyến mới, người đứng tại (x, z).
async function arena(x = 44, z = 6) {
  const w = await world({ seed: 3 });
  Object.assign(w.ctx.game, { flags: {}, storage: { items: {} }, rooms: {} });
  w.emit('scene:request', { to: 'cinder' });
  w.emit('door:open', { id: 'D2' });
  place(w.ctx, x, z);
  w.run(DT);
  w.ctx.events.on('boss:down', (d) => w.log.push({ name: 'boss:down', ...d }));
  return w;
}
const part = (ctx, id) => ctx.creatures.find((c) => c.id === id);
const shoot = (w, id, amount = 3, source = 'TOL-601') => w.emit('creature:damage', { id, amount, source });
const breakAnchors = (w) => { for (const id of ['BS-1:NEO-N', 'BS-1:NEO-S', 'BS-1:NEO-E']) shoot(w, id, 24); };
function until(w, cond, each, seconds = 60) {
  for (let t = 0; t < seconds; t += DT) {
    if (cond()) return;
    each?.();
    w.run(DT);
  }
  throw new Error('hết giờ chờ');
}

test('Scrapmaw pha 1: chỉ Tether phá neo, bắn thân không tác dụng, quét trúng người trong 4 u', async () => {
  const w = await arena(45, 8);
  assert.equal(w.ctx.boss.state, 'p1');
  assert.equal(w.ctx.creatures.filter((c) => c.speciesId === 'BS-1').length, 4);
  shoot(w, 'BS-1');
  assert.equal(part(w.ctx, 'BS-1').hp, 75);
  shoot(w, 'BS-1:NEO-N', 3, 'TOL-603');
  assert.equal(part(w.ctx, 'BS-1:NEO-N').hp, 24, 'Rifle không phá neo');
  for (let i = 0; i < 7; i++) shoot(w, 'BS-1:NEO-N');
  assert.equal(part(w.ctx, 'BS-1:NEO-N').hp, 3);
  shoot(w, 'BS-1:NEO-N');
  assert.equal(part(w.ctx, 'BS-1:NEO-N'), undefined, 'vỡ sau 8 phát');
  w.run(4);
  const hit = w.log.find((e) => e.name === 'creature:hit' && e.type === 'scrapmaw_sweep');
  assert.ok(hit && hit.oxyLoss === 8);
});

test('Scrapmaw: chỗ nào trên xúc tu cũng trúng, mỗi xúc tu bắn được từ nhiều phía', async () => {
  const w = await arena(45, 8);
  for (const c of w.ctx.creatures.filter((o) => o.part === 'anchor')) {
    const than = part(w.ctx, 'BS-1');
    let phia = 0;
    for (let k = 0; k < 16; k++) {
      const [ux, uz] = [Math.cos((k * Math.PI) / 8), Math.sin((k * Math.PI) / 8)];
      const giua = { x: (c.x + c.den.x) / 2, z: (c.z + c.den.z) / 2 };
      const [x, z] = [giua.x - ux * 3, giua.z - uz * 3];
      if (x < 40.5 || x > 55.5 || z < 0.5 || z > 11.5 || Math.hypot(x - 48, z - 6) < 2.3) continue;
      const t = chamThan(c, x, z, ux, uz);
      const vo = chamThan(than, x, z, ux, uz);
      if (t !== null && t < 7 && (vo === null || t <= vo) && !blocked(w.ctx.map, x, z, ux, uz, t)) phia++;
    }
    assert.ok(phia >= 2, `${c.id}: ${phia} hướng`);
  }
});

test('Scrapmaw gọi Krill: tối đa 3 con, không rời phòng', async () => {
  const w = await arena(41, 2);
  w.run(21);
  assert.equal(of(w.ctx, 'DL-G04').length, 2);
  w.run(40);
  assert.equal(of(w.ctx, 'DL-G04').length, 3);
  for (const c of of(w.ctx, 'DL-G04')) assert.ok(c.x >= 40 && c.x <= 56 && c.z >= 0 && c.z <= 12);
});

test('Scrapmaw pha 2: lõi chỉ mất máu trong cửa sổ, lao trượt mở cửa sổ A', async () => {
  const w = await arena();
  breakAnchors(w);
  assert.equal(w.ctx.boss.state, 'transition');
  w.run(2.1);
  assert.equal(w.ctx.boss.state, 'p2');
  shoot(w, 'BS-1');
  const body = part(w.ctx, 'BS-1');
  assert.equal(body.hp, 75, 'ngoài cửa sổ');
  until(w, () => body.attack?.name === 'scrapmaw_charge', () => place(w.ctx, body.x - 4, body.z));
  assert.equal(body.attack.phase, 'telegraph');
  until(w, () => body.attack?.phase !== 'telegraph');
  place(w.ctx, body.x, body.z > 6 ? body.z - 4 : body.z + 4); // né ngang
  until(w, () => body.attack?.phase === 'recover');
  assert.equal(w.ctx.boss.exposed, true);
  shoot(w, 'BS-1', 3, 'TOL-603');
  assert.equal(body.hp, 72);
});

test('Scrapmaw pha 2: người đứng thẳng sau trụ lõi thì boss vòng qua, không đứng ép vào trụ', async () => {
  const w = await arena();
  breakAnchors(w);
  w.run(2.1);
  const body = part(w.ctx, 'BS-1');
  let [dung, lau, gan1] = [0, 0, 99];
  for (let t = 0; t < 20; t += DT) {
    const [x, z] = [body.x, body.z];
    place(w.ctx, 52, 6);
    w.run(DT);
    const xa = Math.hypot(body.x - 52, body.z - 6);
    dung = !body.attack && !w.ctx.boss.staggered && xa > 3.5 && Math.hypot(body.x - x, body.z - z) < 0.01 ? dung + DT : 0;
    [lau, gan1] = [Math.max(lau, dung), Math.min(gan1, xa)];
  }
  assert.ok(lau < 0.5, `đứng im ${lau.toFixed(1)} giây`);
  assert.ok(gan1 < 3.5, `gần nhất ${gan1.toFixed(1)} u`);
});

test('Scrapmaw: dụ vào vùng phóng điện của lõi phòng thì khựng và lộ lõi 6 giây', async () => {
  const w = await arena();
  breakAnchors(w);
  w.run(2.1);
  until(w, () => w.ctx.boss.staggered, () => place(w.ctx, 43.2, 6));
  gan(w.ctx.boss.exposedTime, 6, 0.05, 'giây lộ lõi');
});

test('Scrapmaw: rời phòng quá 10 giây thì reset, chưa đủ thì giữ', async () => {
  const w = await arena();
  shoot(w, 'BS-1:NEO-N', 24);
  place(w.ctx, 38, 6);
  w.run(9);
  assert.equal(part(w.ctx, 'BS-1:NEO-N'), undefined);
  w.run(1.5);
  assert.equal(w.ctx.boss.state, 'idle');
  assert.equal(part(w.ctx, 'BS-1:NEO-N').hp, 24);
});

test('Scrapmaw chết: boss:down, mở D3, loot nhặt tay có SMP-191, chuyến sau không sống lại', async () => {
  const w = await arena();
  w.ctx.events.on('boss:down', () => { w.ctx.game.flags.bossDown = true; });
  breakAnchors(w);
  w.run(2.1);
  until(w, () => w.ctx.boss.staggered, () => place(w.ctx, 43.2, 6));
  shoot(w, 'BS-1', 75);
  assert.equal(w.log.filter((e) => e.name === 'boss:down').length, 1);
  assert.equal(w.ctx.boss.state, 'dead');
  assert.equal(part(w.ctx, 'BS-1'), undefined);
  const door = () => w.ctx.map.doors.find((d) => d.id === 'D3');
  const node = (id) => w.ctx.map.nodes.find((n) => n.id === id);
  assert.equal(door().open, true);
  assert.equal(node('BS-1:LOOT').kind, 'Loose');
  assert.deepEqual(node('BS-1:LOOT').loot.map((l) => [l.itemId, l.qty].join(' ')).sort(), ['RES-101 6', 'RES-104 2', 'SMP-191 1']);
  assert.equal(node('BOX-C6').contentId, 'SLV-112');

  // Chuyến sau, chưa đem hạch về: chỉ còn hạch nằm lại, boss không sống lại.
  const again = (seed) => {
    w.emit('map:request', { layout: 'seed', seed });
    w.emit('scene:request', { to: 'cinder' });
    w.run(DT);
  };
  again(4);
  assert.equal(w.ctx.boss.state, 'dead');
  assert.equal(part(w.ctx, 'BS-1'), undefined);
  assert.equal(door().open, true);
  assert.deepEqual(node('BS-1:LOOT').loot, [{ itemId: 'SMP-191', qty: 1 }]);

  // Đã đem về thì không có bản thứ hai.
  w.ctx.game.storage.items['SMP-191'] = 1;
  again(5);
  assert.equal(node('BS-1:LOOT'), undefined);
});
