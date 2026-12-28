// Đánh cả trận Scrapmaw bằng phím và con trỏ, chỉ có Plasma Tether cấp 1 (combat-driftlife.md 2.12 luật 65).
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { GIUA } from '../../tools/chup-man/trang.mjs';
import { taoBot, taoNguoiChoi } from './bot.mjs';
import { planMenu, products } from '../src/trade/menu.mjs';

const DATA = docJson('../ban-giao/greybox-web/greybox-map.json');

// Bản lưu giữa chương, chỉ cầm Plasma Tether cấp 1, bình Oxy gốc, không Oxy Cell. Người vào tới Khoang máy.
async function vaoPhong(seed) {
  const w = await createWorld(DATA, { seed });
  const { ctx } = w;
  const bot = taoNguoiChoi(taoBot(w), game, { planMenu, products });
  assert.equal(game.choiMoi(ctx, { seed, kho: game.khoBoNho() }).ok, true);
  Object.assign(ctx.game, structuredClone({ ...GIUA, equipment: { 'TOL-601': 1 }, loadout: ['TOL-601', null, null, null], suit: { oxygen: 0, cargo: 0, thruster: 0, suit: 0 }, bottles: 0 }));
  ctx.events.emit('game:changed', {});
  const ra = game.xuatPhat(ctx);
  assert.equal(ra.ok, true, ra.lyDo);
  w.step({});
  ctx.events.emit('scene:request', { to: 'cinder' });
  ctx.events.emit('door:open', { id: 'D2' });
  ctx.events.emit('player:teleport', { x: 42, z: 6 });
  w.step({});
  return { w, ctx, bot };
}

export async function danhChiTether(seed) {
  const { ctx, bot } = await vaoPhong(seed);
  const trung = {};
  ctx.events.on('creature:hit', (d) => { if (d.oxyLoss) trung[d.type] = (trung[d.type] ?? 0) + 1; });
  const [t0, o0] = [ctx.tick, ctx.player.oxygen];
  bot.danhBoss();
  return { ha: ctx.game.flags.bossDown, giay: (ctx.tick - t0) / 50, oxyMat: Math.round(o0 - ctx.player.oxygen), oxyCon: Math.round(ctx.player.oxygen), trung, boss: ctx.boss, lech: ctx.trip.state };
}

test('Thắng cả trận Scrapmaw chỉ với Plasma Tether cấp 1', async () => {
  const k = await danhChiTether(1);
  console.log(`            ${k.giay.toFixed(0)} giây, mất ${k.oxyMat} Oxy, còn ${k.oxyCon}, trúng ${JSON.stringify(k.trung)}`);
  assert.ok(k.ha, `chưa hạ: ${JSON.stringify(k.boss)}, ${k.lech}`);
});

test('Trong trận hai cáp Khoang máy mất điện, trận reset thì có lại, hạ Scrapmaw rồi thì tắt luôn', async () => {
  const { w, ctx } = await vaoPhong(1);
  const cap = () => ctx.hazards.filter((h) => h.type === 'H02');
  const chay = (giay, x, z) => { for (let i = 0; i < giay * 50; i++) { ctx.events.emit('player:teleport', { x, z }); w.step({}); } };
  let trung = 0;
  ctx.events.on('hazard:hit', (d) => { if (String(d.id ?? d.hazardId).includes('H02')) trung++; });
  assert.equal(cap().length, 2);
  chay(8, 44, 10);
  assert.equal(ctx.boss.state, 'p1');
  assert.ok(cap().every((h) => h.off && h.phase === 'idle'));
  assert.equal(trung, 0, 'đứng giữa cáp không mất Oxy');
  chay(12, 36, 6);
  assert.equal(ctx.boss.state, 'idle');
  assert.ok(cap().every((h) => !h.off));
  ctx.game.flags.bossDown = true;
  chay(0.1, 36, 6);
  assert.ok(cap().every((h) => h.off));
});

test('Trong trận camera lùi ra và lệch về phía Scrapmaw, cả thân nằm trong khung', async () => {
  const { w, ctx } = await vaoPhong(1);
  for (const [x, z] of [[41, 1], [41, 11], [55, 1], [44, 6]]) {
    ctx.events.emit('player:teleport', { x, z });
    for (let i = 0; i < 150; i++) w.step({});
    const q = ctx.camera.toScreen(ctx.boss.x, ctx.boss.z, 1);
    const p = ctx.camera.toScreen(ctx.player.x, ctx.player.z);
    assert.ok(ctx.camera.size >= 5.9, `cỡ khung ${ctx.camera.size}`);
    for (const [ten, m] of [['boss', q], ['người', p]]) assert.ok(m.x > 200 && m.x < 1720 && m.y > 150 && m.y < 930, `${x}, ${z}: ${ten} ở ${m.x.toFixed(0)}, ${m.y.toFixed(0)}`);
  }
});
