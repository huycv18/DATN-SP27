// GD-209: phao tập, vạch ngắm và cờ tut.ban, chạy trên thế giới thật của chuyến đầu.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { hutCua } from '../src/gear/hut.mjs';
import { theoMan } from '../src/core/input.mjs';
import { datManCham } from '../src/data/cai-dat.mjs';
import { createChiDan } from '../src/tools/chi-dan.mjs';

async function ra() {
  const w = await createWorld({ ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') }, { seed: 1 });
  assert.equal(game.choiMoi(w.ctx, { seed: 5 }).ok, true);
  const r = game.xuatPhat(w.ctx);
  assert.ok(r.ok, r.reason);
  for (let i = 0; i < 100; i++) w.step({});
  return w;
}
// Như ngón kéo cần: hướng tới đích, qua đúng độ hút của màn chạm.
const keo = (ctx, v, lech = 0, them = {}) => {
  const me = ctx.player;
  const a = Math.atan2(v.z - me.z, v.x - me.x) + lech;
  const h = hutCua(ctx)({ x: Math.cos(a), z: Math.sin(a) });
  return { aimActive: true, aimX: me.x + h.x * 8, aimZ: me.z + h.z * 8, ...them };
};

test('phao: có ở chuyến đầu, cách cửa 16 u, không lọt vào con vật, vỡ rồi không hiện lại', async () => {
  datManCham(true);
  const w = await ra();
  const { ctx } = w;
  const p = { ...ctx.gear.phao };
  assert.ok(Math.abs(Math.hypot(p.x - ctx.map.spawn.x, p.z - ctx.map.spawn.z) - 16) < 1e-6);
  assert.ok(!ctx.creatures.some((c) => c.phao));
  Object.assign(ctx.player, { x: p.x - 4, z: p.z });
  const cd = createChiDan(ctx);
  cd.goi(null, 0);
  w.step(keo(ctx, p));
  assert.equal(ctx.gear.ngam.kieu, 'trung');
  assert.equal(ctx.gear.ngam.id, 'phao');
  w.step(keo(ctx, p, 0, { fire: true, fireHeld: true }));
  assert.equal(ctx.gear.phao, null);
  assert.equal(ctx.game.flags.daHoc['tut.ban'], 1);
  ctx.events.emit('map:request', { layout: 'seed', seed: 9, phase: 'Morning' });
  ctx.trip.state = 'ready';
  w.step({});
  assert.equal(ctx.gear.phao, null);
  datManCham(false);
});

test('phao: ai đã giao đơn đầu thì không có, và bỏ qua thì chuyến sau còn', async () => {
  const w = await ra();
  const { ctx } = w;
  assert.ok(ctx.gear.phao);
  ctx.trip.state = 'ready';
  w.step({});
  assert.ok(ctx.gear.phao, 'bỏ qua: còn đó');
  ctx.game.milestones = { ...ctx.game.milestones, 'C1.8': 2 };
  ctx.trip.state = 'ready';
  w.step({});
  assert.equal(ctx.gear.phao, null);
});

test('vạch báo trúng thì bắn trúng ít nhất 99 trên 100 phát, cả lúc con vật đang bơi', async () => {
  datManCham(true);
  const w = await ra();
  const { ctx } = w;
  const ban = [];
  ctx.events.on('gear:shot', (s) => ban.push(s.hitId));
  const goc = { ...ctx.player };
  let [dung, tong, i] = [0, 0, 0];
  const nguon = ctx.creatures.find((c) => c.speciesId === 'DL-G01') ?? ctx.creatures[0];
  assert.ok(nguon, 'chuyến đầu có con vật');
  while (tong < 100 && i < 1000) {
    i++;
    const a = i * 2.39996; // rải đều các hướng
    const d = 1.5 + (i % 11) * 0.5;
    ctx.creatures = [{ ...nguon, id: `thu:${i}`, hp: 999, maxHp: 999, x: goc.x + Math.cos(a) * d, z: goc.z + Math.sin(a) * d }];
    Object.assign(ctx.player, { x: goc.x, z: goc.z, vx: 0, vz: 0, hitStun: 0, stunTime: 0, oxygen: ctx.player.oxygenMax });
    for (let k = 0; k < 45; k++) w.step({}); // hết hồi, nhả luồng
    const c = ctx.creatures[0];
    if (!c) continue;
    const lech = ((i % 7) - 3) * 0.12;
    w.step(keo(ctx, c, lech));
    w.step(keo(ctx, ctx.creatures[0] ?? c, lech));
    if (ctx.gear.ngam?.kieu !== 'trung') continue;
    const id = ctx.gear.ngam.id;
    const n = ban.length;
    w.step(keo(ctx, ctx.creatures[0] ?? c, lech, { fire: true, fireHeld: true }));
    if (ban.length === n) continue;
    tong++;
    if (ban.at(-1) === id) dung++;
  }
  console.log(`vạch trúng ${dung}/${tong}`);
  assert.equal(tong, 100);
  assert.ok(dung >= 99, `${dung}/${tong}`);
  datManCham(false);
});

test('tay ma kéo theo hướng trên màn tới phao: đứng phía nào trong tầm dạy cũng trúng', async () => {
  datManCham(true);
  const w = await ra();
  const { ctx } = w;
  const p = ctx.gear.phao;
  const sai = [];
  for (let i = 0; i < 24; i++) for (const d of [3, 5.9]) {
    const a = (i / 24) * Math.PI * 2;
    ctx.creatures = [];
    Object.assign(ctx.player, { x: p.x + Math.cos(a) * d, z: p.z + Math.sin(a) * d });
    const [m, t] = [ctx.camera.toScreen(ctx.player.x, ctx.player.z), ctx.camera.toScreen(p.x, p.z)];
    const h = theoMan(t.x - m.x, m.y - t.y);
    w.step(keo(ctx, { x: ctx.player.x + h.x, z: ctx.player.z + h.z }));
    if (!['trung', 'chan'].includes(ctx.gear.ngam?.kieu)) sai.push(`${i * 15} độ ${d} u: ${ctx.gear.ngam?.kieu}`);
  }
  assert.deepEqual(sai, []);
  datManCham(false);
});
