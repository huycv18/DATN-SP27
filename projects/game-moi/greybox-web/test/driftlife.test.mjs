// Driftlife, node có độ bền, hòm Cinder và portal:lock của Dev 3. Chạy trên bộ số chương 1 thật.
import { test, assert, gan, docJson, khoaNgauNhien } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import * as creature from '../src/creature/index.mjs';
import { attackDef } from '../src/creature/bang.mjs';
import { BOSS } from '../src/creature/so-tam.mjs';
import { createWorld, MODULE_ORDER } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { penetration } from '../src/player/collision.mjs';
import { chamThan, blocked } from '../src/gear/geometry.mjs';
import { isFree, lineOfSight } from '../src/creature/geometry.mjs';

const DT = 0.02;
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const c1 = await napC1();
const c1Attack = (id) => attackDef((t) => c1[t], id);
// Số của Scrapmaw đọc từ bảng: gd-combat cân lại thì test không phải sửa.
const BOSS_MAU = c1.so.BossDefinition['BS-1'].MaxHP;
const XUC_TU = c1.so.BossPart['BS-1-XT'].PartHP;
const NAC = c1.so.BossPart['BS-1-LOI-NAC'];
const conSauNac = (n) => BOSS_MAU - (n * BOSS_MAU) / NAC.CrackStages;

// Chỉ map và creature. game giả đặt ctx.game, người là một điểm do test điều khiển.
async function world({ seed = null, game = true } = {}) {
  const setup = { init: (ctx) => { if (game) { ctx.game = { where: 'trip', rooms: { KH04: true }, flags: {} }; ctx.c1 = c1; } else ctx.game = null; } };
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
const NEO = ['BS-1:NEO-N', 'BS-1:NEO-S', 'BS-1:NEO-E'];
const breakAnchors = (w) => { for (const id of NEO) shoot(w, id, 30); };
function until(w, cond, each, seconds = 60) {
  for (let t = 0; t < seconds; t += DT) {
    if (cond()) return;
    each?.();
    w.run(DT);
  }
  throw new Error('hết giờ chờ');
}

test('Scrapmaw pha 1: chỉ Tether phá xúc tu, bắn thân không tác dụng, đứng trong 4 u thì ăn quét càng', async () => {
  const w = await arena(45, 8);
  assert.equal(w.ctx.boss.state, 'p1');
  assert.equal(w.ctx.creatures.filter((c) => c.speciesId === 'BS-1').length, 4);
  shoot(w, 'BS-1');
  assert.equal(part(w.ctx, 'BS-1').hp, BOSS_MAU);
  shoot(w, 'BS-1:NEO-N', 3, 'TOL-603');
  assert.equal(part(w.ctx, 'BS-1:NEO-N').hp, XUC_TU, 'Rifle không phá xúc tu');
  const phat = Math.ceil(XUC_TU / 3); // mỗi phát Tether 3
  for (let i = 0; i < phat - 1; i++) shoot(w, 'BS-1:NEO-N');
  assert.equal(part(w.ctx, 'BS-1:NEO-N').hp, XUC_TU - 3 * (phat - 1));
  shoot(w, 'BS-1:NEO-N');
  assert.equal(part(w.ctx, 'BS-1:NEO-N'), undefined, `đứt sau ${phat} phát`);
  w.run(5);
  const hit = w.log.find((e) => e.name === 'creature:hit' && e.type === 'scrapmaw_sweep_near');
  assert.equal(hit?.oxyLoss, c1Attack('scrapmaw_sweep_near').oxy);
});

// Chờ tới lúc thân bắt đầu báo đòn tên name, người đứng theo cho.
const choDon = (w, name, cho, seconds = 30) => {
  const body = part(w.ctx, 'BS-1');
  until(w, () => body.attack?.name === name && body.attack.phase === 'telegraph', cho, seconds);
  return body;
};
const ghiDon = (w, ds) => {
  const body = part(w.ctx, 'BS-1');
  let truoc = null;
  return () => {
    const at = body.attack;
    const khoa = at && at.phase === 'telegraph' && (!truoc || truoc.phase !== 'telegraph' || truoc.name !== at.name || at.t < truoc.t);
    if (khoa) ds.push(at.name);
    truoc = at ? { name: at.name, phase: at.phase, t: at.t } : null;
  };
};

test('Đâm càng: khóa thẳng vào người ngay từ đầu, đứng yên thì trúng, bay ngang 1,3 u thì trượt, thân không nhúc nhích', async () => {
  for (const [ne, trung] of [[0, 1], [1.3, 0]]) {
    const w = await arena(41, 2);
    const body = choDon(w, 'scrapmaw_stab', () => place(w.ctx, 41, 2));
    const huong = Math.atan2(2 - body.z, 41 - body.x);
    gan((body.attack.dirDeg * Math.PI) / 180, huong, 1e-6, 'hướng khóa');
    gan(body.attack.range, 12 + body.radius, 1e-9, '12 u từ thân ra');
    gan(body.attack.radius, 0.8, 1e-9, 'rộng 1,6 u');
    const [x, z] = [body.x, body.z];
    place(w.ctx, 41 - Math.sin(huong) * ne, 2 + Math.cos(huong) * ne);
    w.run(1.4);
    assert.equal(w.log.filter((e) => e.type === 'scrapmaw_stab').length, trung);
    assert.ok(body.x === x && body.z === z);
  }
});

test('Neo vỡ: hủy đòn đang ra, gầm 1,5 giây, rồi mỗi xúc tu đứt thêm một cú quật vào lượt', async () => {
  const w = await arena(41, 2);
  const luot = [];
  const dung = () => place(w.ctx, 41, 2);
  choDon(w, 'scrapmaw_stab', dung);
  for (const [vo, quat] of [[0, 1], [1, 2]]) {
    shoot(w, NEO[vo], 30);
    const body = part(w.ctx, 'BS-1');
    assert.equal(body.attack, null);
    gan(w.ctx.boss.anchors.filter((a) => !a.broken).length, 2 - vo, 0, 'neo còn');
    w.run(1.45);
    assert.equal(body.attack, null, 'đang gầm');
    assert.ok(w.ctx.boss.roar > 0);
    luot.length = 0;
    const ghi = ghiDon(w, luot);
    until(w, () => luot.filter((n) => n === 'scrapmaw_stab').length === 2, () => { dung(); ghi(); });
    assert.deepEqual(luot.slice(0, -1), ['scrapmaw_stab', ...Array(quat).fill('scrapmaw_whip')]);
  }
});

test('Còn 3 neo: mỗi lượt một cú, cách nhau 3 giây', async () => {
  const w = await arena(41, 2);
  const lan = [];
  let t = 0;
  let truoc = null;
  until(w, () => lan.length === 4, () => {
    place(w.ctx, 41, 2);
    t += DT;
    const at = part(w.ctx, 'BS-1').attack;
    if (at?.phase === 'telegraph' && !truoc) lan.push(t);
    truoc = at;
  });
  for (let i = 1; i < 4; i++) gan(lan[i] - lan[i - 1], 3, 0.05, 'nhịp lượt');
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

// Vào pha 2, người đứng yên tại (x, z), gom tên các đòn theo thứ tự.
async function pha2(x = 41, z = 2) {
  const w = await arena(x, z);
  breakAnchors(w);
  w.run(2.02);
  return w;
}
// Né cú lao: bay ngang khỏi vệt, không đi vào trụ lõi.
const neLao = (w) => {
  const body = part(w.ctx, 'BS-1');
  const g = (body.attack.dirDeg * Math.PI) / 180;
  for (let x = 40.6; x < 55.5; x += 0.5) {
    for (const z of [0.6, 11.4, 3, 9]) {
      if (Math.abs((x - body.x) * Math.sin(g) - (z - body.z) * Math.cos(g)) > 3 && Math.hypot(x - 48, z - 6) > 1.5) return place(w.ctx, x, z);
    }
  }
  throw new Error('không còn chỗ né');
};
// Một lượt lao, né hết, trả lại số cú lúc lõi vừa lộ.
function loLoi(w) {
  const body = choDon(w, 'scrapmaw_charge_long', () => {});
  let cu = 0;
  let truoc = null;
  until(w, () => w.ctx.boss.exposed, () => {
    const at = body.attack;
    if (at?.name.startsWith('scrapmaw_charge') && at.phase === 'active' && truoc !== 'active') { cu++; neLao(w); }
    truoc = at?.phase ?? null;
  });
  return cu;
}

test('Pha 2: cú hãm rồi cú đâm, chạm vách mới lộ lõi, hết cửa sổ thì ra đòn khép', async () => {
  const w = await pha2();
  const body = part(w.ctx, 'BS-1');
  const va = [];
  w.ctx.events.on('boss:vach', (d) => va.push(d));
  shoot(w, 'BS-1');
  assert.equal(body.hp, BOSS_MAU, 'ngoài cửa sổ');
  assert.equal(loLoi(w), 2);
  assert.equal(va.length, 1, 'boss:vach đúng một lần');
  assert.ok(['vach', 'tru'].includes(va[0].noi));
  gan(Math.hypot(va[0].x - body.x, va[0].z - body.z), body.radius, 1e-6, 'điểm chạm ở mép thân');
  gan(w.ctx.boss.exposedTime, NAC.VulnerableDuration, 0.03, 'giây lộ lõi');
  assert.ok(w.ctx.boss.staggered);
  shoot(w, 'BS-1', 3, 'TOL-603');
  assert.equal(body.hp, BOSS_MAU - 3);
  w.run(NAC.VulnerableDuration - 0.2);
  assert.equal(body.attack, null, 'vỏ còn mở thì không đánh');
  place(w.ctx, body.x + 2.5, body.z);
  until(w, () => body.attack, () => {}, 1);
  assert.equal(body.attack.name, 'scrapmaw_tail');
  assert.equal(va.length, 1);
});

test('Pha 2: cú đâm trúng người thì dừng tại chỗ, vỏ không mở', async () => {
  const w = await pha2();
  const body = part(w.ctx, 'BS-1');
  let lo = false;
  choDon(w, 'scrapmaw_charge_long', () => {});
  until(w, () => body.attack?.name === 'scrapmaw_charge_wall', () => {});
  // Đứng ngay trước mũi cú đâm.
  until(w, () => body.attack?.phase !== 'telegraph', () => {});
  const g = (body.attack.dirDeg * Math.PI) / 180;
  place(w.ctx, body.x + Math.cos(g) * 1.6, body.z + Math.sin(g) * 1.6);
  until(w, () => !body.attack || body.attack.name !== 'scrapmaw_charge_wall', () => { lo ||= w.ctx.boss.exposed; });
  assert.ok(w.log.some((e) => e.type === 'scrapmaw_charge_wall' && e.oxyLoss > 0), 'cú đâm phải trúng');
  assert.ok(!lo && !w.ctx.boss.exposed);
});

test('Pha 2: cú hãm dừng trước vách rồi mới hồi, người kẹt giữa đầu và vách vẫn trúng', async () => {
  const w = await pha2(40.6, 2);
  const body = choDon(w, 'scrapmaw_charge_long', () => {});
  until(w, () => body.attack.phase === 'active', () => {});
  until(w, () => body.attack?.phase !== 'active', () => {});
  assert.equal(body.attack?.phase, 'recover');
  assert.ok(body.x - body.radius > 40.5 && body.z - body.radius > 0.5, 'mép thân còn cách vách: ' + body.x.toFixed(2) + ', ' + body.z.toFixed(2));
  assert.ok(w.log.some((e) => e.type === 'scrapmaw_charge_long'), 'người ép vách không né được');
  assert.ok(!w.ctx.boss.exposed);
});

test('Trụ lõi phòng chắn đường thì không lao: đâm càng qua trụ, rồi bay vòng', async () => {
  const w = await pha2(54, 6);
  const body = part(w.ctx, 'BS-1');
  const ds = [];
  const ghi = ghiDon(w, ds);
  until(w, () => ds.length > 0, () => { ghi(); });
  assert.equal(ds[0], 'scrapmaw_stab');
  w.run(2);
  assert.ok(w.log.some((e) => e.type === 'scrapmaw_stab' && e.oxyLoss > 0), 'trụ không đỡ đòn đâm');
  until(w, () => ds.includes('scrapmaw_charge_long'), () => { place(w.ctx, 54, 6); ghi(); });
});

test('Lõi rạn bốn nấc: tới nấc thì bỏ sát thương thừa, vỏ khép, ra đòn khép; còn nửa thì lao ba cú', async () => {
  const w = await pha2();
  const body = part(w.ctx, 'BS-1');
  assert.equal(loLoi(w), 2);
  shoot(w, 'BS-1', 100);
  gan(body.hp, conSauNac(1), 1e-9, 'nấc 1');
  assert.equal(w.ctx.boss.cracks, 1);
  w.run(DT);
  assert.ok(!w.ctx.boss.exposed && !w.ctx.boss.staggered);
  shoot(w, 'BS-1');
  gan(body.hp, conSauNac(1), 1e-9, 'vỏ đã khép');
  place(w.ctx, 41, 2);
  until(w, () => body.attack, () => {}, 0.2);
  assert.ok(['scrapmaw_stab', 'scrapmaw_tail'].includes(body.attack.name), body.attack.name);
  place(w.ctx, 41, 2);
  assert.ok(loLoi(w) >= 2);
  shoot(w, 'BS-1', 100);
  gan(body.hp, conSauNac(2), 1e-9, 'nấc 2');
  place(w.ctx, 41, 2);
  assert.ok(loLoi(w) >= 3);
});

test('Scrapmaw pha 2: người đứng thẳng sau trụ lõi thì boss vòng qua, không đứng ép vào trụ', async () => {
  const w = await pha2(44, 6);
  const body = part(w.ctx, 'BS-1');
  let [dung, lau, gan1] = [0, 0, 99];
  for (let t = 0; t < 20; t += DT) {
    const [x, z] = [body.x, body.z];
    place(w.ctx, 52, 6);
    w.run(DT);
    const xa = Math.hypot(body.x - 52, body.z - 6);
    dung = !body.attack && !w.ctx.boss.staggered && !w.ctx.boss.exposed && xa > BOSS.chaseStop + 0.5 && Math.hypot(body.x - x, body.z - z) < 0.01 ? dung + DT : 0;
    [lau, gan1] = [Math.max(lau, dung), Math.min(gan1, xa)];
  }
  assert.ok(lau < 0.5, `đứng im ${lau.toFixed(1)} giây`);
  assert.ok(gan1 < BOSS.chaseStop + 0.5, `gần nhất ${gan1.toFixed(1)} u`);
});

test('Scrapmaw: điện của lõi phòng chỉ đánh người, không làm lộ lõi', async () => {
  const w = await arena();
  breakAnchors(w);
  w.run(2.1);
  let va = 0;
  w.ctx.events.on('boss:vach', () => va++);
  const phong = () => w.log.some((e) => e.type === 'scrapmaw_room_discharge');
  until(w, phong, () => place(w.ctx, 49.6, 6), 30); // nấp sau trụ, trong tầm điện
  w.run(0.5);
  assert.ok(va > 0 || (!w.ctx.boss.exposed && !w.ctx.boss.staggered), 'lộ lõi mà không đâm');
});

test('Scrapmaw: đứng trước trụ rồi né thì nó đâm trụ và lộ lõi', async () => {
  const w = await pha2(54, 6);
  const va = [];
  w.ctx.events.on('boss:vach', (d) => va.push(d));
  const body = part(w.ctx, 'BS-1');
  w.run(DT);
  // Thân ở phía tây trụ, người đứng sát mặt tây của trụ, cú đâm khóa hướng rồi mới né.
  until(w, () => body.attack?.name === 'scrapmaw_charge_wall', () => place(w.ctx, 46.4, 6));
  until(w, () => body.attack?.phase !== 'telegraph', () => neLao(w));
  until(w, () => !body.attack, () => {});
  assert.equal(va.at(-1)?.noi, 'tru');
  assert.ok(w.ctx.boss.exposed);
});

test('Scrapmaw: rời phòng quá 10 giây thì reset, chưa đủ thì giữ', async () => {
  const w = await arena();
  shoot(w, 'BS-1:NEO-N', 30);
  place(w.ctx, 38, 6);
  w.run(9);
  assert.equal(part(w.ctx, 'BS-1:NEO-N'), undefined);
  w.run(1.5);
  assert.equal(w.ctx.boss.state, 'idle');
  assert.equal(part(w.ctx, 'BS-1:NEO-N').hp, XUC_TU);
});

test('Scrapmaw chết: boss:down, mở D3, loot nhặt tay có SMP-191, chuyến sau không sống lại', async () => {
  const w = await arena();
  w.ctx.events.on('boss:down', () => { w.ctx.game.flags.bossDown = true; });
  breakAnchors(w);
  w.run(2.1);
  // Mỗi nấc một cửa sổ.
  for (let i = 0; i < 4; i++) {
    place(w.ctx, 41, 2);
    loLoi(w);
    shoot(w, 'BS-1', 100);
  }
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

test('Scrapmaw: húc xong thì dội ngược 2,8 u không gây sát thương, lõi đang lộ thì phòng không phóng điện', async () => {
  const w = await pha2();
  const body = part(w.ctx, 'BS-1');
  let cham = null;
  w.ctx.events.on('boss:vach', (d) => { cham = { ...d, x0: body.x, z0: body.z }; });
  loLoi(w);
  place(w.ctx, 41, 2);
  const truoc = w.log.filter((e) => e.name === 'creature:hit').length;
  w.run(NAC.VulnerableDuration - 0.2);
  const lui = -((body.x - cham.x0) * cham.dirX + (body.z - cham.z0) * cham.dirZ);
  const P2 = c1.so.BossPhase['BS-1-P2'];
  assert.ok(lui > 0.5 && lui <= P2.ReboundDistance + 1e-6, `dội ${lui.toFixed(2)} u`);
  assert.equal(w.log.filter((e) => e.name === 'creature:hit').length, truoc);
  assert.equal(w.ctx.boss.core.attack, null);
});

test('72a: mỗi lần thua Scrapmaw thì lần sau mọi đòn báo lâu thêm 0,05 giây, tối đa 0,25', async () => {
  const thay = [];
  for (const thua of [0, 1, 4, 9]) {
    const w = await arena(41, 2);
    w.ctx.game.flags.bossThua = thua;
    w.emit('boss:cheat', { lam: 'lai' }); // trận mới đọc lại cờ
    place(w.ctx, 41, 2);
    breakAnchors(w);
    w.run(2.02);
    until(w, () => part(w.ctx, 'BS-1').attack?.name === 'scrapmaw_charge_long', () => { w.ctx.player.invulnerable = true; });
    thay.push(Math.round(part(w.ctx, 'BS-1').attack.telegraph * 100) / 100);
  }
  assert.deepEqual(thay.map((t) => Math.round((t - thay[0]) * 100) / 100), [0, 0.05, 0.2, 0.25]);
});

test('con Driftmoth dạy bắt (45a): đứng yên, trúng đòn không bỏ chạy, hết 20 giây thì thôi và chỉ một lần', async () => {
  const w = await full();
  const g = w.ctx.game;
  Object.assign(g, { flags: {}, storage: { specimens: [] } });
  const con = of(w.ctx, 'DL-G01')[0];
  w.ctx.gear = { slots: ['TOL-601'], beam: { state: 'idle' } };
  place(w.ctx, con.x + 3, con.z);
  w.run(0.5);
  const moi = w.ctx.creatures.find((c) => c.moiBat);
  assert.equal(moi?.speciesId, 'DL-G01');
  const { x, z } = moi;
  w.emit('creature:damage', { id: moi.id, amount: 1 });
  w.run(3);
  assert.ok(dist(moi, { x, z }) < 0.3 && moi.state !== 'flee', `${dist(moi, { x, z })} ${moi.state}`);
  w.run(18);
  assert.deepEqual([moi.moiBat, g.flags.moiBat], [false, 1]);
  w.run(1);
  assert.ok(!w.ctx.creatures.some((c) => c.moiBat));
  g.flags = {};
  w.run(0.5);
  w.emit('creature:damage', { id: w.ctx.creatures.find((c) => c.moiBat).id, amount: 999 });
  assert.equal(g.flags.moiBat, 1, 'con chết cũng tính là đã dùng');
});
